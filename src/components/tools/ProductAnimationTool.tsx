'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Upload, Play, Download, Zap, Settings, Image as ImageIcon, Video, Clock, Maximize } from 'lucide-react';

interface ProductAnimationToolProps {
  onBack: () => void;
}

export default function ProductAnimationTool({ onBack }: ProductAnimationToolProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedImageFile, setSelectedImageFile] = useState<File | null>(null);
  const [selectedAudioFile, setSelectedAudioFile] = useState<File | null>(null);
  const [selectedAudio, setSelectedAudio] = useState<string | null>(null);
  const [selectedModel, setSelectedModel] = useState('fal-ai/minimax-video/image-to-video');
  const [animationPrompt, setAnimationPrompt] = useState('The product slowly rotates 360 degrees showcasing all angles');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState('');
  const [generatedVideo, setGeneratedVideo] = useState<string | null>(null);
  const [taskId, setTaskId] = useState<string | null>(null);
  const [showFullscreenVideo, setShowFullscreenVideo] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const audioInputRef = useRef<HTMLInputElement>(null);

  // fal API configuration
  const FAL_API_KEY = '03859179-ef94-4494-805a-cb33d8c4c68d:feb1991e89f9ca6718f0f5f00e852993';

  // Predefined animation prompts for different models
  const animationPrompts = {
    'rotation': 'The product slowly rotates 360 degrees, showing all angles and details in smooth motion',
    'floating': 'The product gently floats and rotates in mid-air with soft lighting effects',
    'zoom': 'Camera slowly zooms in to show product details, then zooms out to show full view',
    'bounce': 'The product bounces gently up and down with natural physics motion',
    'reveal': 'The product emerges from darkness with dramatic lighting, revealing its features',
    'lifestyle': 'The product is showcased in a modern lifestyle setting with ambient movement',
    'explosion': 'Dynamic product showcase with parts exploding outward and reassembling',
    'water': 'The product is surrounded by flowing water or liquid effects'
  };

  // Available fal models for video generation
  const videoModels = [
    {
      id: 'fal-ai/minimax-video/image-to-video',
      name: 'MiniMax Video',
      description: 'High-quality video generation with excellent detail preservation (Default)'
    },
    {
      id: 'fal-ai/luma-dream-machine/image-to-video',
      name: 'Luma Dream Machine v1.5',
      description: 'Creative video generation with dream-like quality and smooth motion'
    },
    {
      id: 'fal-ai/kling-video/v1/standard/image-to-video',
      name: 'Kling 1.0 Standard',
      description: 'Fast and reliable video generation with advanced motion control'
    },
    {
      id: 'fal-ai/bytedance/omnihuman',
      name: 'OmniHuman',
      description: 'Generate human speech videos from image + audio (requires audio file)'
    }
  ];

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedImageFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAudioUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedAudioFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedAudio(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Upload file to fal storage and get URL
  const uploadFileToHost = async (file: File): Promise<string> => {
    console.log('📤 Uploading file to fal storage...');
    
    try {
      // Use fal storage upload
      const { fal } = await import('@fal-ai/client');
      
      // Configure fal with API key
      fal.config({
        credentials: FAL_API_KEY,
      });

      console.log('🔑 fal client configured for upload');

      // Upload file using fal storage
      const url = await fal.storage.upload(file);
      console.log('✅ File uploaded successfully to fal storage:', url);
      return url;
      
    } catch (error) {
      console.error('❌ fal storage upload error:', error);
      
      // Fallback: try direct upload to fal.run/files/upload
      try {
        const formData = new FormData();
        formData.append('file', file);

        const response = await fetch('https://fal.run/files/upload', {
          method: 'POST',
          headers: {
            'Authorization': `Key ${FAL_API_KEY}`,
          },
          body: formData,
        });

        if (!response.ok) {
          throw new Error(`Upload failed: ${response.status}`);
        }

        const result = await response.json();
        console.log('✅ File uploaded via direct API:', result);
        return result.file_url || result.url;
        
      } catch (directError) {
        console.error('❌ Direct upload also failed:', directError);
        
        // Final fallback: return data URL (not ideal but works for testing)
        console.log('🔄 Using data URL as final fallback');
        return new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = (e) => resolve(e.target?.result as string);
          reader.readAsDataURL(file);
        });
      }
    }
  };

  // Generate video using fal API with dynamic import
  const generateVideoWithFal = async (imageUrl: string, prompt: string, audioUrl?: string): Promise<any> => {
    console.log('🎬 Starting fal video generation with:', { model: selectedModel, prompt, audioUrl });
    
    try {
      // Dynamic import of fal client
      const { fal } = await import('@fal-ai/client');
      
      // Configure fal with API key
      fal.config({
        credentials: FAL_API_KEY,
      });

      console.log('🔑 fal client configured');

      // Build input based on model type
      let input: any = {};
      
      if (selectedModel === 'fal-ai/bytedance/omnihuman') {
        // OmniHuman requires image_url and audio_url
        input = {
          image_url: imageUrl,
          audio_url: audioUrl
        };
      } else {
        // Other models use prompt and image_url
        input = {
          prompt: prompt,
          image_url: imageUrl,
          // Model-specific parameters following official documentation
          ...(selectedModel === 'fal-ai/luma-dream-machine/image-to-video' && {
            aspect_ratio: '16:9'
            // loop: false (optional, leaving default)
          }),
          ...(selectedModel === 'fal-ai/minimax-video/image-to-video' && {
            // MiniMax specific parameters
            duration: 5,
            fps: 24,
            seed: Math.floor(Math.random() * 1000000)
          }),
          ...(selectedModel === 'fal-ai/kling-video/v1/standard/image-to-video' && {
            // Kling specific parameters
            duration: "5", // String enum: "5" or "10"
            negative_prompt: "blur, distort, and low quality",
            cfg_scale: 0.5
          })
        };
      }

      // Subscribe to the video generation endpoint
      const result = await fal.subscribe(selectedModel, {
        input,
        logs: true,
        onQueueUpdate: (update) => {
          console.log('🔄 Queue update:', update);
          if (update.status === 'IN_PROGRESS') {
            setProcessingStep('Processing video (AI is working)...');
            // Log progress messages if available (as shown in documentation)
            if (update.logs && update.logs.length > 0) {
              const latestLog = update.logs[update.logs.length - 1];
              console.log('📝 Latest log:', latestLog.message);
              // Update processing step with latest log message
              if (latestLog.message) {
                setProcessingStep(`AI Processing: ${latestLog.message}`);
              }
            }
          } else if (update.status === 'COMPLETED') {
            setProcessingStep('Video generation complete!');
          } else if (update.status === 'IN_QUEUE') {
            setProcessingStep('Queued for processing...');
          }
        },
      });

      console.log('✅ fal video generation result:', result);
      return result;
      
    } catch (error) {
      console.error('❌ fal video generation error:', error);
      
      // Fallback to direct API call if fal client fails
      console.log('� Falling back to direct API call...');
      return await generateVideoDirectAPI(imageUrl, prompt);
    }
  };

  // Fallback direct API call
  const generateVideoDirectAPI = async (imageUrl: string, prompt: string, audioUrl?: string): Promise<any> => {
    console.log('🌐 Using direct API call for video generation');
    
    // Build request body based on model type
    let requestBody: any = {};
    
    if (selectedModel === 'fal-ai/bytedance/omnihuman') {
      // OmniHuman requires image_url and audio_url
      requestBody = {
        image_url: imageUrl,
        audio_url: audioUrl
      };
    } else {
      // Other models use prompt and image_url
      requestBody = {
        prompt: prompt,
        image_url: imageUrl,
        // Model-specific parameters following official documentation
        ...(selectedModel === 'fal-ai/luma-dream-machine/image-to-video' && {
          aspect_ratio: '16:9'
        }),
        ...(selectedModel === 'fal-ai/minimax-video/image-to-video' && {
          duration: 5,
          fps: 24,
          seed: Math.floor(Math.random() * 1000000)
        }),
        ...(selectedModel === 'fal-ai/kling-video/v1/standard/image-to-video' && {
          duration: "5",
          negative_prompt: "blur, distort, and low quality",
          cfg_scale: 0.5
        })
      };
    }
    
    const response = await fetch(`https://fal.run/${selectedModel}`, {
      method: 'POST',
      headers: {
        'Authorization': `Key ${FAL_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ Direct API error:', errorText);
      throw new Error(`API error: ${response.status} - ${errorText}`);
    }

    const result = await response.json();
    console.log('✅ Direct API response:', result);
    return result;
  };

  const handleGenerateVideo = async () => {
    // Check requirements based on selected model
    if (selectedModel === 'fal-ai/bytedance/omnihuman') {
      if (!selectedImageFile || !selectedAudioFile) {
        alert('Please upload both an image and audio file for OmniHuman model');
        return;
      }
    } else {
      if (!selectedImageFile || !animationPrompt.trim()) {
        alert('Please upload an image and enter an animation prompt');
        return;
      }
    }

    setIsProcessing(true);
    setProcessingStep('Preparing for video generation...');

    try {
      // Step 1: Upload image to get public URL
      setProcessingStep('Uploading image to cloud...');
      const imageUrl = await uploadFileToHost(selectedImageFile);
      console.log('📤 Image uploaded to:', imageUrl);

      // Step 2: Upload audio if using OmniHuman
      let audioUrl = undefined;
      if (selectedModel === 'fal-ai/bytedance/omnihuman' && selectedAudioFile) {
        setProcessingStep('Uploading audio to cloud...');
        audioUrl = await uploadFileToHost(selectedAudioFile);
        console.log('📤 Audio uploaded to:', audioUrl);
      }

      // Step 3: Generate video with fal
      setProcessingStep('Starting AI video generation...');
      const result = await generateVideoWithFal(imageUrl, animationPrompt, audioUrl);

      // Step 3: Extract video URL from result
      let videoUrl = null;
      
      if (result.video?.url) {
        videoUrl = result.video.url;
      } else if (result.video) {
        videoUrl = result.video;
      } else if (result.data?.video?.url) {
        videoUrl = result.data.video.url;
      } else if (result.data?.video) {
        videoUrl = result.data.video;
      }

      if (videoUrl) {
        console.log('✅ Video generation successful! URL:', videoUrl);
        setGeneratedVideo(videoUrl);
        setProcessingStep('Video generation complete!');
        
        // Reset processing step after 2 seconds
        setTimeout(() => {
          if (!isProcessing) setProcessingStep('');
        }, 2000);
      } else {
        throw new Error('No video URL found in response');
      }

    } catch (error) {
      console.error('❌ Video generation error:', error);
      alert(`Error generating video: ${error instanceof Error ? error.message : 'Unknown error occurred'}`);
      setProcessingStep('');
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadVideo = () => {
    if (generatedVideo) {
      const link = document.createElement('a');
      link.href = generatedVideo;
      link.download = 'product-animation.mp4';
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Panel - Controls */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Upload Image */}
            <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Upload className="w-5 h-5" />
                  Upload Product Image
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-gray-600 rounded-xl p-8 text-center cursor-pointer hover:border-orange-500 transition-colors duration-200"
                >
                  <ImageIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-300 mb-2">Click to upload product image</p>
                  <p className="text-sm text-gray-500">JPG, PNG (max 10MB)</p>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </CardContent>
            </Card>

            {/* Upload Audio (for OmniHuman model) */}
            {selectedModel === 'fal-ai/bytedance/omnihuman' && (
              <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Upload className="w-5 h-5" />
                    Upload Audio File
                    <Badge variant="outline" className="border-purple-500 text-purple-400">
                      Required for OmniHuman
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div
                    onClick={() => audioInputRef.current?.click()}
                    className="border-2 border-dashed border-gray-600 rounded-xl p-8 text-center cursor-pointer hover:border-purple-500 transition-colors duration-200"
                  >
                    <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                      </svg>
                    </div>
                    <p className="text-gray-300 mb-2">
                      {selectedAudioFile ? selectedAudioFile.name : 'Click to upload audio file'}
                    </p>
                    <p className="text-sm text-gray-500">MP3, WAV (max 30s, max 10MB)</p>
                  </div>
                  <input
                    ref={audioInputRef}
                    type="file"
                    accept="audio/*"
                    onChange={handleAudioUpload}
                    className="hidden"
                  />
                  {selectedAudioFile && (
                    <div className="mt-4 p-3 bg-purple-500/10 border border-purple-500/30 rounded-lg">
                      <div className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-purple-400 text-sm font-medium">Audio file selected</span>
                      </div>
                      <p className="text-gray-300 text-sm mt-1">{selectedAudioFile.name}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Video Generation Settings */}
            <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Video Generation Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Model Selection */}
                <div>
                  <label className="text-gray-300 text-sm font-medium mb-2 block">
                    AI Video Model
                  </label>
                  <Select value={selectedModel} onValueChange={setSelectedModel}>
                    <SelectTrigger className="bg-gray-700/50 border-gray-600 text-white">
                      <SelectValue placeholder="Select a video generation model">
                        <div className="flex items-center gap-2">
                          <Video className="w-4 h-4 text-purple-400" />
                          <span>{videoModels.find(m => m.id === selectedModel)?.name || 'Select Model'}</span>
                        </div>
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent className="bg-gray-800 border-gray-700 max-h-96 overflow-y-auto">
                      {videoModels.map((model) => (
                        <SelectItem 
                          key={model.id} 
                          value={model.id} 
                          className="py-3 hover:bg-gray-100 hover:text-black focus:bg-gray-100 focus:text-black cursor-pointer"
                        >
                          <div className="flex flex-col">
                            <div className="flex items-center gap-2">
                              <Video className="w-3 h-3 text-purple-400" />
                              <span className="font-medium">{model.name}</span>
                            </div>
                            <div className="text-xs text-gray-400 mt-1 max-w-xs hover:text-gray-600">
                              {model.description}
                            </div>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  
                  {/* Current Model Info */}
                  <div className="mt-2 p-3 bg-gray-700/30 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <Video className="w-3 h-3 text-purple-400" />
                      <span className="text-xs font-medium text-purple-400">Selected Model</span>
                    </div>
                    <div className="text-white text-sm font-medium">
                      {videoModels.find(m => m.id === selectedModel)?.name}
                    </div>
                    <div className="text-gray-400 text-xs mt-1">
                      {videoModels.find(m => m.id === selectedModel)?.description}
                    </div>
                  </div>
                </div>

                {/* Animation Type Quick Select - Hidden for OmniHuman */}
                {selectedModel !== 'fal-ai/bytedance/omnihuman' && (
                  <div>
                    <label className="text-gray-300 text-sm font-medium mb-2 block">
                      Animation Style
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {Object.entries(animationPrompts).map(([key, prompt]) => (
                        <button
                          key={key}
                          onClick={() => setAnimationPrompt(prompt)}
                          className={`p-3 rounded-lg border text-left transition-all duration-200 ${
                            animationPrompt === prompt
                              ? 'border-orange-500 bg-orange-500/10 text-orange-400'
                              : 'border-gray-600 hover:border-gray-500 bg-gray-700/30 text-gray-300'
                          }`}
                        >
                          <div className="text-sm font-medium capitalize">{key.replace('_', ' ')}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Custom Prompt - Hidden for OmniHuman */}
                {selectedModel !== 'fal-ai/bytedance/omnihuman' && (
                  <div>
                    <label className="text-gray-300 text-sm font-medium mb-2 block">
                      Custom Animation Prompt
                    </label>
                    <textarea
                      value={animationPrompt}
                      onChange={(e) => setAnimationPrompt(e.target.value)}
                      className="w-full p-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 resize-none"
                      rows={3}
                      placeholder="Describe how you want the product to be animated..."
                    />
                  </div>
                )}

                {/* OmniHuman Instructions */}
                {selectedModel === 'fal-ai/bytedance/omnihuman' && (
                  <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4">
                    <h4 className="text-purple-400 font-medium mb-2 flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      OmniHuman Instructions
                    </h4>
                    <p className="text-gray-300 text-sm">
                      Upload an image of a human figure and an audio file. The AI will animate the person in the image to speak the audio with realistic lip-sync and emotions.
                    </p>
                    <ul className="mt-2 space-y-1 text-xs text-gray-400">
                      <li>• Image should contain a clear human face</li>
                      <li>• Audio must be under 30 seconds</li>
                      <li>• Works best with clear speech audio</li>
                    </ul>
                  </div>
                )}

                {/* Generate Button */}
                <div className="flex gap-3">
                  <Button
                    onClick={handleGenerateVideo}
                    disabled={
                      !selectedImage || 
                      isProcessing || 
                      (selectedModel === 'fal-ai/bytedance/omnihuman' ? !selectedAudioFile : !animationPrompt.trim())
                    }
                    className="flex-1 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white"
                  >
                    {isProcessing ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
                        />
                        {processingStep || 'Processing...'}
                      </>
                    ) : (
                      <>
                        <Video className="w-4 h-4 mr-2" />
                        Generate Video
                      </>
                    )}
                  </Button>

                  {generatedVideo && (
                    <Button
                      onClick={downloadVideo}
                      variant="outline"
                      className="border-gray-600 text-gray-300 hover:bg-gray-700/50"
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* AI Features */}
            <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">AI Video Features</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    'High-quality video generation',
                    'Multiple AI models available',
                    'Custom animation prompts',
                    'Professional product showcase',
                    'Smooth motion effects',
                    'Ready for social media'
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-purple-500 rounded-full" />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Right Panel - Preview */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-sm h-full">
              <CardHeader>
                <CardTitle className="text-white flex items-center justify-between">
                  Video Preview
                  <Badge variant="secondary" className="bg-purple-500/20 text-purple-400">
                    <Clock className="w-3 h-3 mr-1" />
                    AI Generated
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Original Image */}
                <div>
                  <h3 className="text-gray-300 text-sm font-medium mb-3">Original Image</h3>
                  <div className="aspect-square bg-gray-900/50 rounded-xl border border-gray-600 flex items-center justify-center overflow-hidden">
                    {selectedImage ? (
                      <img
                        src={selectedImage}
                        alt="Product"
                        className="max-w-full max-h-full object-contain"
                      />
                    ) : (
                      <div className="text-center">
                        <ImageIcon className="w-12 h-12 text-gray-500 mx-auto mb-3" />
                        <p className="text-gray-400 text-sm">Upload product image</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Generated Video */}
                <div>
                  <h3 className="text-gray-300 text-sm font-medium mb-3">Generated Video</h3>
                  <div className="aspect-square bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl border border-gray-600 flex items-center justify-center overflow-hidden relative">
                    {generatedVideo ? (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="w-full h-full"
                      >
                        <video
                          src={generatedVideo}
                          controls
                          autoPlay
                          loop
                          muted
                          preload="metadata"
                          controlsList=""
                          className="w-full h-full object-cover rounded-xl"
                          style={{ maxHeight: '100%', maxWidth: '100%' }}
                          onContextMenu={(e) => e.preventDefault()}
                        />
                        <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-sm rounded-lg p-3">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-white text-sm font-medium">Generated Video</p>
                              <p className="text-gray-300 text-xs">Model: {videoModels.find(m => m.id === selectedModel)?.name}</p>
                            </div>
                            <button
                              onClick={() => setShowFullscreenVideo(true)}
                              className="p-2 bg-purple-500 hover:bg-purple-600 rounded-lg transition-colors"
                              title="View Fullscreen"
                            >
                              <Maximize className="w-4 h-4 text-white" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <div className="text-center">
                        <Video className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                        <p className="text-gray-400 text-sm">
                          {selectedImage ? 'Click "Generate Video" to create animation' : 'Upload an image first'}
                        </p>
                      </div>
                    )}

                    {isProcessing && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute inset-0 bg-black/80 rounded-xl flex items-center justify-center"
                      >
                        <div className="bg-gray-800 rounded-2xl p-8 border border-gray-600 max-w-md w-full mx-4">
                          {/* Header */}
                          <div className="text-center mb-6">
                            <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-3">
                              <Video className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-white text-xl font-bold mb-2">AI Video Generation</h3>
                            <p className="text-gray-300 text-sm">Creating your product animation</p>
                          </div>
                          
                          {/* Progress Steps */}
                          <div className="space-y-4 mb-6">
                            <div className="flex items-center gap-3">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                                processingStep.includes('Upload') || processingStep.includes('Generating') || processingStep.includes('Processing') || processingStep.includes('complete') 
                                  ? 'bg-green-500 text-white' : 'bg-gray-600 text-gray-300'
                              }`}>
                                {processingStep.includes('Upload') || processingStep.includes('Generating') || processingStep.includes('Processing') || processingStep.includes('complete') ? '✓' : '1'}
                              </div>
                              <span className="text-gray-300 text-sm">Upload Image</span>
                            </div>
                            
                            <div className="flex items-center gap-3">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                                processingStep.includes('Generating') || processingStep.includes('Processing') || processingStep.includes('complete')
                                  ? 'bg-green-500 text-white' : processingStep.includes('Upload') ? 'bg-purple-500 text-white' : 'bg-gray-600 text-gray-300'
                              }`}>
                                {processingStep.includes('Generating') || processingStep.includes('Processing') || processingStep.includes('complete') ? '✓' : processingStep.includes('Upload') ? '⟳' : '2'}
                              </div>
                              <span className="text-gray-300 text-sm">AI Video Generation</span>
                            </div>
                            
                            <div className="flex items-center gap-3">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                                processingStep.includes('complete')
                                  ? 'bg-green-500 text-white' : processingStep.includes('Processing') ? 'bg-purple-500 text-white' : 'bg-gray-600 text-gray-300'
                              }`}>
                                {processingStep.includes('complete') ? '✓' : processingStep.includes('Processing') ? '⟳' : '3'}
                              </div>
                              <span className="text-gray-300 text-sm">Finalize Video</span>
                            </div>
                          </div>
                          
                          {/* Current Step */}
                          <div className="bg-gray-700 rounded-lg p-4 mb-6">
                            <div className="flex items-center gap-3 mb-3">
                              <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                className="w-5 h-5 border-2 border-purple-500 border-t-transparent rounded-full"
                              />
                              <span className="text-purple-400 font-medium text-sm">Current Step</span>
                            </div>
                            <p className="text-white font-medium">{processingStep}</p>
                            
                            {/* Progress Bar */}
                            <div className="w-full bg-gray-600 rounded-full h-2 mt-3">
                              <motion.div
                                className="bg-gradient-to-r from-purple-500 to-purple-400 h-2 rounded-full"
                                initial={{ width: 0 }}
                                animate={{ 
                                  width: processingStep.includes('Upload') ? '33%' :
                                         processingStep.includes('Generating') ? '66%' :
                                         processingStep.includes('Processing') ? '90%' :
                                         processingStep.includes('complete') ? '100%' : '10%'
                                }}
                                transition={{ duration: 0.5 }}
                              />
                            </div>
                          </div>
                          
                          {/* Time Estimate */}
                          <div className="text-center">
                            <p className="text-gray-400 text-xs">
                              Estimated time: {
                                processingStep.includes('Upload') ? '10-30 seconds' :
                                processingStep.includes('Generating') ? '1-3 minutes' :
                                processingStep.includes('Processing') ? '2-5 minutes' :
                                processingStep.includes('complete') ? 'Complete!' : '3-8 minutes total'
                              }
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>

                {/* Video Info */}
                {generatedVideo && (
                  <div className="bg-gray-700/30 rounded-xl p-4">
                    <h4 className="text-white text-sm font-medium mb-2">Video Details</h4>
                    <div className="space-y-1 text-xs text-gray-400">
                      <p>Model: {videoModels.find(m => m.id === selectedModel)?.name}</p>
                      <p>Duration: ~5 seconds</p>
                      <p>Format: MP4</p>
                      <p>Quality: HD</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
      
      {/* Fullscreen Video Modal */}
      {showFullscreenVideo && generatedVideo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/95 flex items-center justify-center z-50"
          onClick={() => setShowFullscreenVideo(false)}
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            className="relative max-w-7xl max-h-[95vh] w-full h-full flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setShowFullscreenVideo(false)}
              className="absolute top-4 right-4 z-10 p-3 bg-black/60 hover:bg-black/80 rounded-full transition-colors"
            >
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            {/* Fullscreen Video */}
            <video
              src={generatedVideo}
              controls
              autoPlay
              loop
              muted={false}
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
              style={{ maxWidth: '100%', maxHeight: '100%' }}
            />
            
            {/* Video Info Overlay */}
            <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-sm rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-white text-lg font-bold">Generated Product Video</h3>
                  <p className="text-gray-300 text-sm">Model: {videoModels.find(m => m.id === selectedModel)?.name}</p>
                  <p className="text-gray-400 text-xs mt-1">Click anywhere outside to close fullscreen</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={downloadVideo}
                    className="p-3 bg-purple-500 hover:bg-purple-600 rounded-lg transition-colors"
                    title="Download Video"
                  >
                    <Download className="w-5 h-5 text-white" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
