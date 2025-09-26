'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Upload, Download, Wand2, Image as ImageIcon, Sparkles, Package, DollarSign, Hash, Layers, Brain, X, Check, RotateCcw, Move3D } from 'lucide-react';

interface BackgroundEditingToolProps {
  onBack: () => void;
}

export default function BackgroundEditingTool({ onBack }: BackgroundEditingToolProps) {
  const [uploadMode, setUploadMode] = useState<'single' | 'bulk'>('single');
  const [uploadedImages, setUploadedImages] = useState<File[]>([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [sku, setSku] = useState('');
  const [isSelectingBest, setIsSelectingBest] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isGeneratingVariations, setIsGeneratingVariations] = useState(false);
  const [geminiResult, setGeminiResult] = useState<any>(null);
  const [showVariationsModal, setShowVariationsModal] = useState(false);
  const [productVariations, setProductVariations] = useState<Array<{id: string, imageUrl: string, label: string}>>([]);
  const [selectedVariation, setSelectedVariation] = useState<string | null>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (files.length === 0) return;

    setUploadedImages(files);
    setSelectedImage(null);
    setProcessedImage(null);
    setGeminiResult(null);

    // For single upload, directly set the image
    if (uploadMode === 'single' && files.length === 1) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
      };
      reader.readAsDataURL(files[0]);
    }
  };

  const selectBestImageWithGemini = async () => {
    if (uploadedImages.length === 0) return;

    setIsSelectingBest(true);
    try {
      const formData = new FormData();
      uploadedImages.forEach((file) => {
        formData.append('images', file);
      });

      const response = await fetch('http://localhost:3001/select-image', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      
      // Validate the response has required fields
      if (!result.imageBase64 || !result.mimeType) {
        throw new Error('Invalid response from Gemini API - missing image data');
      }
      
      setGeminiResult(result);
      setSelectedImage(`data:${result.mimeType};base64,${result.imageBase64}`);
      
      // After selecting best image, generate variations automatically
      await generateProductVariations(`data:${result.mimeType};base64,${result.imageBase64}`);
      
    } catch (error) {
      console.error('Gemini selection error:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      alert(`Failed to select best image with AI: ${errorMessage}`);
    } finally {
      setIsSelectingBest(false);
    }
  };

  const generateProductVariations = async (originalImage: string) => {
    setIsGeneratingVariations(true);
    try {
      // Convert base64 back to file for API
      const base64Data = originalImage.replace(/^data:image\/[a-z]+;base64,/, '');
      const byteCharacters = atob(base64Data);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const file = new File([byteArray], 'selected-image.jpg', { type: 'image/jpeg' });

      const formData = new FormData();
      formData.append('image', file);

      const response = await fetch('http://localhost:3001/generate-variations', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      
      // Format variations for display with unique identifiers
      const formattedVariations = [
        { id: 'original', imageUrl: originalImage, label: 'Original AI Pick' },
        ...result.variations.map((v: any, index: number) => ({
          id: `variation_${index}`,
          imageUrl: `data:${v.mimeType};base64,${v.imageBase64}`,
          label: ['Rotated View', 'Different Angle', 'Repositioned'][index] || `Variation ${index + 1}`
        }))
      ];
      
      setProductVariations(formattedVariations);
      setShowVariationsModal(true);
    } catch (error) {
      console.error('Variation generation error:', error);
      alert('Failed to generate product variations. Using original image.');
      // Fallback to just showing the original
      setProductVariations([{ id: 'original', imageUrl: originalImage, label: 'Original AI Pick' }]);
      setShowVariationsModal(true);
    } finally {
      setIsGeneratingVariations(false);
    }
  };

  const selectVariation = (variationId: string) => {
    const selectedVar = productVariations.find(v => v.id === variationId);
    if (selectedVar) {
      setSelectedVariation(variationId);
      setSelectedImage(selectedVar.imageUrl);
      setShowVariationsModal(false);
    }
  };

  const processWithPebblely = async (imageBase64: string): Promise<string> => {
    try {
      // Remove the data URL prefix if present
      const base64Data = imageBase64.replace(/^data:image\/[a-z]+;base64,/, '');

      // First, remove background
      const removeResponse = await fetch('https://pebblely.onrender.com/api/remove-background', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ image: base64Data }),
      });

      if (!removeResponse.ok) {
        throw new Error('Failed to remove background');
      }

      const removeData = await removeResponse.json();
      
      // Then create new background
      const createResponse = await fetch('https://pebblely.onrender.com/api/create-background', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          image: removeData.data,
          theme: 'minimal',
          description: 'Clean product photography background',
          transforms: []
        }),
      });

      if (!createResponse.ok) {
        throw new Error('Failed to create background');
      }

      const createData = await createResponse.json();
      return createData.data;
    } catch (error) {
      console.error('Pebblely API error:', error);
      throw error;
    }
  };

  const handleProcessImage = async () => {
    if (!selectedImage) return;

    setIsProcessing(true);
    try {
      const processedBase64 = await processWithPebblely(selectedImage);
      setProcessedImage(`data:image/png;base64,${processedBase64}`);
    } catch (error) {
      console.error('Processing failed:', error);
      alert('Failed to process image. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadProcessedImage = () => {
    if (!processedImage) return;
    
    const link = document.createElement('a');
    link.href = processedImage;
    link.download = `processed-${sku || 'product'}.png`;
    link.click();
  };

  const resetAll = () => {
    setUploadedImages([]);
    setSelectedImage(null);
    setProcessedImage(null);
    setGeminiResult(null);
    setProductVariations([]);
    setSelectedVariation(null);
    setShowVariationsModal(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-orange-900 relative">
      {/* Background Animation - Same as Main Dashboard */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-orange-400/30 rounded-full"
            animate={{
              x: [0, 100, 0],
              y: [0, -100, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 8,
              delay: i * 0.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto p-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Product Background Editor</h1>
              <p className="text-gray-400">Upload images, let AI select the best, then enhance with professional backgrounds</p>
            </div>
            <div className="flex gap-2">
              <Badge variant="secondary" className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                <Brain className="w-3 h-3 mr-1" />
                Gemini AI
              </Badge>
              <Badge variant="secondary" className="bg-green-500/20 text-green-400 border-green-500/30">
                <Wand2 className="w-3 h-3 mr-1" />
                Pebblely AI
              </Badge>
            </div>
          </div>
        </motion.div>

        {/* Upload Mode Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <Tabs value={uploadMode} onValueChange={(value) => setUploadMode(value as 'single' | 'bulk')}>
            <TabsList className="bg-gray-800/50 border-gray-700">
              <TabsTrigger 
                value="single" 
                className="data-[state=active]:bg-blue-500/20 data-[state=active]:text-blue-400"
                onClick={resetAll}
              >
                <ImageIcon className="w-4 h-4 mr-2" />
                Single Upload
              </TabsTrigger>
              <TabsTrigger 
                value="bulk" 
                className="data-[state=active]:bg-purple-500/20 data-[state=active]:text-purple-400"
                onClick={resetAll}
              >
                <Layers className="w-4 h-4 mr-2" />
                Bulk Upload
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Panel - Product Details & Upload */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Product Details */}
            <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Package className="w-5 h-5" />
                  Product Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="price" className="text-gray-300 flex items-center gap-1">
                    <DollarSign className="w-4 h-4" />
                    Price
                  </Label>
                  <Input
                    id="price"
                    type="text"
                    placeholder="$99.99"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="bg-gray-700/50 border-gray-600 text-white placeholder-gray-400"
                  />
                </div>

                <div>
                  <Label htmlFor="stock" className="text-gray-300 flex items-center gap-1">
                    <Package className="w-4 h-4" />
                    Stock
                  </Label>
                  <Input
                    id="stock"
                    type="number"
                    placeholder="100"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    className="bg-gray-700/50 border-gray-600 text-white placeholder-gray-400"
                  />
                </div>

                <div>
                  <Label htmlFor="sku" className="text-gray-300 flex items-center gap-1">
                    <Hash className="w-4 h-4" />
                    SKU
                  </Label>
                  <Input
                    id="sku"
                    type="text"
                    placeholder="PROD-001"
                    value={sku}
                    onChange={(e) => setSku(e.target.value)}
                    className="bg-gray-700/50 border-gray-600 text-white placeholder-gray-400"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Image Upload */}
            <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Upload className="w-5 h-5" />
                  {uploadMode === 'single' ? 'Upload Image' : 'Upload Images'}
                  {uploadedImages.length > 0 && (
                    <Badge variant="secondary">
                      {uploadedImages.length} image{uploadedImages.length !== 1 ? 's' : ''}
                    </Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-gray-600 rounded-xl p-6 text-center cursor-pointer hover:border-blue-500 transition-colors duration-200"
                >
                  <ImageIcon className="w-10 h-10 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-300 mb-2">
                    {uploadMode === 'single' ? 'Upload one image' : 'Upload multiple images'}
                  </p>
                  <p className="text-sm text-gray-500">PNG, JPG up to 10MB each</p>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple={uploadMode === 'bulk'}
                  onChange={handleImageUpload}
                  className="hidden"
                />

                {/* Show uploaded images count for bulk upload */}
                {uploadMode === 'bulk' && uploadedImages.length > 0 && (
                  <div className="text-center">
                    <p className="text-gray-300 text-sm mb-3">
                      {uploadedImages.length} images uploaded
                    </p>
                    
                    {!geminiResult ? (
                      <Button
                        onClick={selectBestImageWithGemini}
                        disabled={isSelectingBest}
                        className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white"
                      >
                        {isSelectingBest ? (
                          <>
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                              className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
                            />
                            AI Selecting Best Image...
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4 mr-2" />
                            Select Best with AI
                          </>
                        )}
                      </Button>
                    ) : isGeneratingVariations ? (
                      <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-6 h-6 border-2 border-purple-400 border-t-transparent rounded-full mx-auto mb-2"
                        />
                        <p className="text-purple-400 text-sm font-medium">Generating Product Variations...</p>
                        <p className="text-gray-400 text-xs">AI is creating different positions and angles</p>
                      </div>
                    ) : (
                      <Button
                        onClick={() => setShowVariationsModal(true)}
                        className="w-full bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white"
                      >
                        <Sparkles className="w-4 h-4 mr-2" />
                        View AI Variations
                      </Button>
                    )}
                  </div>
                )}

                {/* Gemini Selection Result */}
                {geminiResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-3"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Brain className="w-4 h-4 text-purple-400" />
                      <span className="text-purple-400 text-sm font-medium">AI Selection Result</span>
                    </div>
                    <p className="text-gray-300 text-sm">
                      Selected: <span className="text-white">{geminiResult.filename}</span>
                    </p>
                    <p className="text-gray-400 text-xs">
                      Image {geminiResult.index + 1} of {uploadedImages.length} chosen as best quality
                    </p>
                  </motion.div>
                )}

                {/* Process Button */}
                {selectedImage && (
                  <Button
                    onClick={handleProcessImage}
                    disabled={isProcessing}
                    className="w-full bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white"
                  >
                    {isProcessing ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
                        />
                        Processing with Pebblely...
                      </>
                    ) : (
                      <>
                        <Wand2 className="w-4 h-4 mr-2" />
                        Enhance Background
                      </>
                    )}
                  </Button>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Right Panel - Preview */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-sm h-full">
              <CardHeader>
                <CardTitle className="text-white flex items-center justify-between">
                  Image Preview
                  {sku && (
                    <Badge variant="outline" className="border-gray-600 text-gray-300">
                      {sku}
                    </Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {!selectedImage ? (
                  <div className="flex items-center justify-center h-96 border-2 border-dashed border-gray-600 rounded-xl">
                    <div className="text-center">
                      <ImageIcon className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                      <p className="text-gray-400 text-lg">
                        {uploadedImages.length === 0 
                          ? 'No images uploaded' 
                          : uploadMode === 'bulk' 
                            ? 'Click "Select Best with AI" to choose the optimal image'
                            : 'Processing upload...'
                        }
                      </p>
                      <p className="text-gray-500 text-sm">
                        {uploadMode === 'single' 
                          ? 'Upload one image to get started'
                          : 'Upload multiple images and let AI pick the best one'
                        }
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Original */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <h4 className="text-gray-300 text-sm font-medium">
                          {uploadMode === 'bulk' ? 'AI Selected Image' : 'Original Image'}
                        </h4>
                        {uploadMode === 'bulk' && (
                          <Badge variant="secondary" className="bg-purple-500/20 text-purple-400 text-xs">
                            AI Pick
                          </Badge>
                        )}
                      </div>
                      <div className="aspect-square bg-gray-900/50 rounded-xl border border-gray-600 overflow-hidden">
                        <img
                          src={selectedImage}
                          alt="Selected"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    {/* Processed */}
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-gray-300 text-sm font-medium">AI Enhanced</h4>
                        {processedImage && (
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={downloadProcessedImage}
                            className="text-orange-400 hover:text-orange-300 hover:bg-orange-400/10 border border-orange-400/30 hover:border-orange-400/50"
                          >
                            <Download className="w-3 h-3 mr-1" />
                            Download
                          </Button>
                        )}
                      </div>
                      <div className="aspect-square bg-gray-900/50 rounded-xl border border-gray-600 overflow-hidden">
                        {processedImage ? (
                          <motion.img
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            src={processedImage}
                            alt="Processed"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <div className="text-center">
                              <Wand2 className="w-8 h-8 text-gray-500 mx-auto mb-2" />
                              <p className="text-gray-400 text-sm">Click &ldquo;Enhance Background&rdquo; to process</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Product Variations Modal */}
        {showVariationsModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowVariationsModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-gray-800/95 border border-gray-700 rounded-2xl p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-2">Choose Product Variation</h2>
                  <p className="text-gray-400">AI has generated different positions and angles of your product</p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowVariationsModal(false)}
                  className="text-gray-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              {isGeneratingVariations ? (
                <div className="text-center py-12">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full mx-auto mb-4"
                  />
                  <p className="text-white font-medium mb-2">AI Generating Product Variations...</p>
                  <p className="text-gray-400 text-sm">Creating different positions and angles</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {productVariations.map((variation, index) => (
                    <motion.div
                      key={variation.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="group relative"
                    >
                      <div
                        className={`relative aspect-square rounded-xl overflow-hidden border-2 cursor-pointer transition-all duration-200 ${
                          selectedVariation === variation.id
                            ? 'border-purple-500 ring-2 ring-purple-500/20'
                            : 'border-gray-600 hover:border-gray-500'
                        }`}
                        onClick={() => setSelectedVariation(variation.id)}
                      >
                        <img
                          src={variation.imageUrl}
                          alt={`Variation ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                        
                        {/* Overlay with icon */}
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                          {index === 0 ? (
                            <div className="bg-green-500/90 px-2 py-1 rounded-lg text-white text-xs font-medium">
                              Original AI Pick
                            </div>
                          ) : (
                            <div className="text-white">
                              {index === 1 && <RotateCcw className="w-8 h-8" />}
                              {index === 2 && <Move3D className="w-8 h-8" />}
                              {index === 3 && <Sparkles className="w-8 h-8" />}
                            </div>
                          )}
                        </div>

                        {/* Selection indicator */}
                        {selectedVariation === variation.id && (
                          <div className="absolute top-2 right-2 bg-purple-500 rounded-full p-1">
                            <Check className="w-4 h-4 text-white" />
                          </div>
                        )}
                      </div>

                      <div className="mt-2 text-center">
                        <p className="text-sm text-gray-300 font-medium">
                          {index === 0 ? 'Original' : `Variation ${index}`}
                        </p>
                        <p className="text-xs text-gray-500">
                          {variation.label}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {!isGeneratingVariations && productVariations.length > 0 && (
                <div className="flex gap-3 mt-8 pt-6 border-t border-gray-700">
                  <Button
                    variant="ghost"
                    onClick={() => setShowVariationsModal(false)}
                    className="flex-1 text-orange-400 hover:text-orange-300 hover:bg-orange-400/10 border border-orange-400/30 hover:border-orange-400/50"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={() => selectedVariation && selectVariation(selectedVariation)}
                    disabled={!selectedVariation}
                    className="flex-1 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white"
                  >
                    <Check className="w-4 h-4 mr-2" />
                    Use This Variation
                  </Button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
