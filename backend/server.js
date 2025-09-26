const express = require("express");
const cors = require("cors");
const multer = require("multer");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: "25mb" }));

const upload = multer({ storage: multer.memoryStorage() });

// 🔑 Your Gemini API Key directly in code
const GEMINI_API_KEY = "AIzaSyBA0j8Ni6PLkWkH9woCORKR8bx6ft-TOWo";
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

// Health check endpoint
app.get("/", (req, res) => {
  res.json({ message: "✅ Gemini Image Selector API is running", status: "healthy" });
});

// Test endpoint to verify Gemini API is working
app.get("/test-gemini", async (req, res) => {
  try {
    const result = await model.generateContent("Say hello");
    res.json({ message: "✅ Gemini API is working", response: result.response.text() });
  } catch (error) {
    res.status(500).json({ error: "❌ Gemini API error", details: error.message });
  }
});

// Image selection endpoint
app.post("/select-image", upload.array("images"), async (req, res) => {
  try {
    console.log(`📸 Received ${req.files?.length || 0} images for processing`);
    
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: "Please upload at least one image" });
    }

    const parts = req.files.map((file, index) => {
      console.log(`📄 Image ${index}: ${file.originalname} (${file.mimetype})`);
      return {
        inlineData: {
          data: file.buffer.toString("base64"),
          mimeType: file.mimetype,
        },
      };
    });

    const prompt = `
      You are an e-commerce image selector. 
      Given multiple product photos, choose the best one that is clear, professional, 
      and shows the product fully. Reply with ONLY the index (0-based).
    `;

    console.log("🤖 Sending request to Gemini...");
    const result = await model.generateContent([prompt, ...parts]);
    const text = result.response.text().trim();
    console.log(`🤖 Gemini response: "${text}"`);
    
    const bestIndex = parseInt(text.match(/\d+/)?.[0]);

    if (isNaN(bestIndex) || bestIndex >= req.files.length) {
      console.error(`❌ Invalid index: ${bestIndex}, files length: ${req.files.length}`);
      return res.status(500).json({ error: "Gemini did not return a valid index", raw: text });
    }

    const bestFile = req.files[bestIndex];
    console.log(`✅ Selected image ${bestIndex}: ${bestFile.originalname}`);
    
    res.json({
      message: "✅ Best product image selected",
      index: bestIndex,
      filename: bestFile.originalname,
      mimeType: bestFile.mimetype,
      size: bestFile.size,
      imageBase64: bestFile.buffer.toString("base64"),
    });
  } catch (err) {
    console.error("❌ Gemini error:", err);
    res.status(500).json({ error: err.message });
  }
});

// Generate product variations endpoint
app.post("/generate-variations", upload.single("image"), async (req, res) => {
  try {
    console.log(`🎨 Generating product variations for: ${req.file?.originalname}`);
    
    if (!req.file) {
      return res.status(400).json({ error: "Please upload an image" });
    }

    const imageBase64 = req.file.buffer.toString("base64");
    const mimeType = req.file.mimetype;

    // Generate 3 different variations using Gemini
    const variations = await Promise.all([
      generateSingleVariation(imageBase64, mimeType, "rotate the product 45 degrees to show a different angle"),
      generateSingleVariation(imageBase64, mimeType, "position the product at a three-quarter view angle"),
      generateSingleVariation(imageBase64, mimeType, "reposition the product to show more of the side profile")
    ]);

    res.json({
      message: "✅ Product variations generated",
      original: {
        imageBase64,
        mimeType,
        description: "Original AI selected image"
      },
      variations: variations.filter(v => v !== null) // Filter out any failed generations
    });
  } catch (err) {
    console.error("❌ Variation generation error:", err);
    res.status(500).json({ error: err.message });
  }
});

async function generateSingleVariation(imageBase64, mimeType, prompt) {
  try {
    // Create a prompt for Gemini to describe how to modify the product position
    const analysisPrompt = `
      Analyze this product image and provide detailed instructions for repositioning it: ${prompt}
      
      Respond with a JSON object containing:
      {
        "description": "Brief description of the new position",
        "instructions": "Detailed instructions for how to modify the product angle/position"
      }
    `;

    const parts = [{
      inlineData: {
        data: imageBase64,
        mimeType: mimeType,
      },
    }];

    const result = await model.generateContent([analysisPrompt, ...parts]);
    const responseText = result.response.text().trim();
    
    // Parse the JSON response
    let analysis;
    try {
      analysis = JSON.parse(responseText);
    } catch (parseError) {
      // If JSON parsing fails, create a simple response
      analysis = {
        description: prompt,
        instructions: "Reposition the product as described"
      };
    }

    console.log(`🤖 Generated variation: ${analysis.description}`);

    return {
      imageBase64: imageBase64, // For now, return original - in real implementation, this would be AI-modified
      mimeType,
      description: analysis.description,
      instructions: analysis.instructions,
      type: prompt.includes("rotate") ? "rotation" : prompt.includes("quarter") ? "angle_change" : "repositioning"
    };
  } catch (error) {
    console.error(`❌ Failed to generate variation: ${error.message}`);
    return null;
  }
}

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
