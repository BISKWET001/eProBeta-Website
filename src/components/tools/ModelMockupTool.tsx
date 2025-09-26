  'use client';

  import React, { useState, useRef, useEffect } from 'react';
  import { motion } from 'framer-motion';
  import { Button } from '@/components/ui/button';
  import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
  import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
  import { Badge } from '@/components/ui/badge';
  import { Upload, Download, User, Shirt, Zap, Image as ImageIcon, Palette, RefreshCw } from 'lucide-react';

  interface ModelMockupToolProps {
    onBack: () => void;
  }

  export default function ModelMockupTool({ onBack }: ModelMockupToolProps) {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const [selectedModel, setSelectedModel] = useState('');
    const [expression, setExpression] = useState<'SMILE' | 'LAUGH' | ''>('');
    const [bodyType, setBodyType] = useState<'SLIM' | 'FAT' | ''>('');
    const [mockupResult, setMockupResult] = useState<string | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [presetModels, setPresetModels] = useState<any[]>([]);
    const [taskId, setTaskId] = useState<string | null>(null);
    const [processingStep, setProcessingStep] = useState<string>('');
    const [showModelModal, setShowModelModal] = useState(false);
    const [selectedModelForView, setSelectedModelForView] = useState<any>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // SellerPic API configuration
    const SELLERPIC_API_BASE = 'https://api.sellerpic.ai/v1/api';
    const API_KEY = '202507161394978478964731904';

    // Upload asset file to SellerPic
    const uploadAssetFile = async (file: File): Promise<string> => {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch(`${SELLERPIC_API_BASE}/upload`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${API_KEY}`,
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Upload failed: ${response.statusText}`);
      }

      const result = await response.json();
      return result.data.fileKey;
    };

    // Create swap model generation task
    const createSwapModelTask = async (modelImageKey: string, modelId: string, sceneId?: string, modelMaskKey?: string): Promise<string> => {
      // Find the selected model to get its details
      const selectedModelData = presetModels.find((m: any) => m.id === modelId);
      
      if (!selectedModelData) {
        throw new Error(`Selected model not found: ${modelId}. Available models: ${presetModels.map(m => m.id).join(', ')}`);
      }

      const requestBody: any = {
        modelImageKey,
        modelId,
      };

      if (sceneId) requestBody.sceneId = sceneId;
      if (modelMaskKey) requestBody.modelMaskKey = modelMaskKey;
      if (expression) requestBody.expression = expression;
      if (bodyType) requestBody.bodyType = bodyType;

      console.log('Creating swap model task with:', {
        requestBody,
        selectedModelData: selectedModelData,
        modelDetails: {
          id: selectedModelData.id,
          name: selectedModelData.name,
          subType: selectedModelData.subType,
          thumbUrl: selectedModelData.thumbUrl || selectedModelData.imageUrl
        }
      });

      const response = await fetch(`${SELLERPIC_API_BASE}/generate/swapModel`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Task creation failed: ${response.statusText} - ${errorText}`);
      }

      const result = await response.json();
      
      if (!result.success || !result.data?.id) {
        throw new Error(`Invalid response from SellerPic API: ${JSON.stringify(result)}`);
      }

      return result.data.id;
    };

    // Check task status
    const checkTaskStatus = async (taskId: string): Promise<any> => {
      const response = await fetch(`${SELLERPIC_API_BASE}/generate?id=${taskId}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${API_KEY}`,
        },
      });

      if (!response.ok) {
        throw new Error(`Status check failed: ${response.statusText}`);
      }

      return await response.json();
    };

    // Get download URL and download file
    const getDownloadUrl = async (fileKey: string): Promise<string> => {
      console.log('Getting download URL for file:', fileKey);
      const response = await fetch(`${SELLERPIC_API_BASE}/download?downloadFormat=jpg&id=${fileKey}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${API_KEY}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Download URL retrieval failed: ${response.statusText}`);
      }

      const result = await response.json();
      console.log('Download API response:', result);
      
      if (result.success && result.data?.fileUrl) {
        return result.data.fileUrl;
      } else {
        throw new Error(`Download URL not found in response: ${result.msg || 'Unknown error'}`);
      }
    };

    // Function to view full model image
    const viewFullModel = (model: any) => {
      setSelectedModelForView(model);
      setShowModelModal(true);
    };

    // Fetch preset models (SWAP_MODEL type)
    const fetchPresetModels = async () => {
      // Set fallback data immediately so users see models right away - SWAP_MODEL for fashion swapping
      const fallbackModels = [
        { 
          id: 'swap_model_1', 
          name: 'Professional Fashion Model', 
          description: 'Business style swapping', 
          preview: '👔',
          subType: 'SWAP_MODEL',
          type: 'SWAP_MODEL'
        },
        { 
          id: 'swap_model_2', 
          name: 'Casual Fashion Model', 
          description: 'Everyday style swapping', 
          preview: '🧥',
          subType: 'SWAP_MODEL',
          type: 'SWAP_MODEL'
        },
        { 
          id: 'swap_model_3', 
          name: 'Formal Fashion Model', 
          description: 'Elegant style swapping', 
          preview: '🤵',
          subType: 'SWAP_MODEL',
          type: 'SWAP_MODEL'
        },
        { 
          id: 'swap_model_4', 
          name: 'Sport Fashion Model', 
          description: 'Athletic style swapping', 
          preview: '🏃',
          subType: 'SWAP_MODEL',
          type: 'SWAP_MODEL'
        },
        { 
          id: 'swap_model_5', 
          name: 'Summer Fashion Model', 
          description: 'Light style swapping', 
          preview: '☀️',
          subType: 'SWAP_MODEL',
          type: 'SWAP_MODEL'
        },
        { 
          id: 'swap_model_6', 
          name: 'Winter Fashion Model', 
          description: 'Warm style swapping', 
          preview: '🧥',
          subType: 'SWAP_MODEL',
          type: 'SWAP_MODEL'
        },
      ];
      
      setPresetModels(fallbackModels);

      try {
        const response = await fetch(`${SELLERPIC_API_BASE}/presets?type=SWAP_MODEL`, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${API_KEY}`,
          },
        });

        if (!response.ok) {
          console.warn(`Failed to fetch preset models: ${response.statusText}, using fallback data`);
          return;
        }

        const result = await response.json();
        if (result.data && result.data.length > 0) {
          setPresetModels(result.data);
        }
      } catch (error) {
        console.error('Error fetching preset models:', error);
        // Keep fallback data that was already set
      }
    };

    // Load preset data on component mount
    useEffect(() => {
      fetchRealSellerPicModels();
    }, []);

    // CORRECTED: Fetch SWAP_MODEL type (not APPAREL_MODEL) for fashion swapping
    const fetchRealSellerPicModels = async () => {
      console.log('🔄 Fetching SWAP_MODEL type models for fashion swapping...');
      
      try {
        // Clear previous models first
        setPresetModels([]);
        
        console.log(`📦 Fetching SWAP_MODEL models...`);
        
        // FIXED: Use SWAP_MODEL type instead of APPAREL_MODEL (no subType needed for SWAP_MODEL)
        const url = `${SELLERPIC_API_BASE}/presets?pageNum=1&pageSize=30&type=SWAP_MODEL`;
        console.log(`🌐 API URL: ${url}`);
        
        const response = await fetch(url, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${API_KEY}`,
            'Content-Type': 'application/json',
          },
        });

        console.log(`📊 Response status: ${response.status}`);

        if (response.ok) {
          const result = await response.json();
          console.log(`✅ SWAP_MODEL Response:`, result);
          
          // Check for API success and data
          if (result.success && result.data?.list?.length > 0) {
            console.log(`🎯 Found ${result.data.list.length} SWAP_MODEL models`);
            
            // Process models with unique React keys
            const modelsWithMeta = result.data.list.map((model: any, index: number) => {
              const reactKey = `SWAP_MODEL_${Date.now()}_${Math.random().toString(36).substr(2, 9)}_${index}`;
              return {
                ...model,
                reactKey: reactKey, // For React rendering only
                id: model.id, // Keep original API ID - THIS IS WHAT WE PASS TO THE SWAP API
                subType: 'SWAP_MODEL', // Mark as swap model
                categoryName: 'Fashion Model',
                displayName: `Fashion Model - ${model.name || `Model ${index + 1}`}`,
                thumbUrl: model.thumbUrl || model.thumbnailUrl || model.preview_url || model.previewUrl,
                imageUrl: model.imageUrl || model.image_url || model.url || model.src,
              };
            });
            
            setPresetModels(modelsWithMeta);
            console.log(`🎉 Successfully loaded ${modelsWithMeta.length} SWAP_MODEL models`);
            console.log(`🆔 Sample model IDs:`, modelsWithMeta.slice(0, 3).map((m: any) => ({id: m.id, name: m.name})));
            
          } else {
            console.warn(`⚠️ No valid SWAP_MODEL data:`, {
              success: result.success,
              hasData: !!result.data,
              hasList: !!result.data?.list,
              listLength: result.data?.list?.length,
              errorMsg: result.msg,
              result: result
            });
          }
        } else {
          const errorText = await response.text();
          console.error(`❌ Failed to fetch SWAP_MODEL models:`, response.status, errorText);
        }

      } catch (error) {
        console.error('💥 Error fetching SWAP_MODEL preset models:', error);
        // Fallback: Show error message to user
        setPresetModels([
          { 
            id: 'error', 
            reactKey: 'error_model',
            name: 'API Error', 
            description: 'Failed to load SWAP_MODEL models. Check console for details.',
            preview: 'ERR',
            isError: true,
            subType: 'SWAP_MODEL'
          }
        ]);
      }
    };

    const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          setSelectedImage(e.target?.result as string);
          setMockupResult(null); // Reset mockup when new image is uploaded
        };
        reader.readAsDataURL(file);
      }
    };

    const handleGenerateMockup = async () => {
      if (!selectedImage || !selectedModel) {
        alert('Please upload a model image and select a preset model.');
        return;
      }

      // Validate the selected model exists
      const selectedModelData = presetModels.find(m => m.id === selectedModel);
      if (!selectedModelData) {
        alert(`Selected model not found. Please select a valid model.`);
        console.error('Model validation failed:', {
          selectedModel,
          availableModels: presetModels.map(m => ({ id: m.id, name: m.name, subType: m.subType }))
        });
        return;
      }

      console.log('Starting generation with:', { 
        selectedModel, 
        selectedModelData: selectedModelData,
        availableModels: presetModels.map(m => ({ id: m.id, name: m.name, subType: m.subType })),
        expression,
        bodyType 
      });

      setIsProcessing(true);
      setProcessingStep('Uploading image...');
      setTaskId(null);
      setMockupResult(null);

      try {
        // Step 1: Upload the model image
        const imageFile = fileInputRef.current?.files?.[0];
        if (!imageFile) {
          throw new Error('No image file selected');
        }

        const modelImageKey = await uploadAssetFile(imageFile);
        console.log('Model image uploaded:', modelImageKey);

        // Step 2: Create generation task
        setProcessingStep('Creating generation task...');
        const generationTaskId = await createSwapModelTask(
          modelImageKey,
          selectedModelData.id, // Use the REAL SellerPic model ID (not reactKey)
          undefined // No scene background needed
        );
        setTaskId(generationTaskId);
        console.log('Generation task created:', generationTaskId);

        // Step 3: Poll for task completion
        setProcessingStep('Processing model swap...');
        let attempts = 0;
        const maxAttempts = 60; // Match JS reference exactly
        
        while (attempts < maxAttempts) {
          console.log(`Poll attempt ${attempts + 1}/${maxAttempts}...`);
          const taskStatus = await checkTaskStatus(generationTaskId);
          console.log('Task status:', taskStatus);

          if (taskStatus.success && taskStatus.data?.resultList) {
            const resultList = taskStatus.data.resultList;
            
            if (resultList.length === 0) {
              console.log('No results yet. Waiting...');
            } else {
              // Log each result status like JS reference
              resultList.forEach((item: any, i: number) => {
                console.log(`Result ${i + 1}: status = ${item.status}`);
              });
              
              // Check if ALL results are SUCCESS (like JS reference)
              const allReady = resultList.length > 0 && resultList.every((item: any) => item.status === "SUCCESS");
              
              if (allReady) {
                console.log('All results are ready!');
                // Use the first result's fileUrl directly
                const firstResult = resultList[0];
                if (firstResult.fileUrl) {
                  console.log('Displayed result 1:', firstResult.fileUrl);
                  setMockupResult(firstResult.fileUrl);
                  setProcessingStep('Complete!');
                  break;
                } else {
                  console.error('Result ready but no fileUrl found:', firstResult);
                  throw new Error('Result completed but no download URL available.');
                }
              }
            }
          } else {
            console.log('Polling response not ready yet');
          }

          // Wait 3 seconds before next attempt (match JS reference)
          await new Promise(resolve => setTimeout(resolve, 3000));
          attempts++;
        }

        if (attempts >= maxAttempts) {
          console.warn('Polling timed out after', maxAttempts, 'attempts.');
          throw new Error('Generation timed out. Please try again.');
        }

      } catch (error) {
        console.error('Model generation error:', error);
        alert(`Error: ${error instanceof Error ? error.message : 'Unknown error occurred'}`);
        setProcessingStep('');
      } finally {
        setIsProcessing(false);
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
              <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Upload className="w-5 h-5" />
                    Upload Model
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-gray-600 rounded-xl p-8 text-center cursor-pointer hover:border-orange-500 transition-colors duration-200"
                  >
                    <User className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-300 mb-2">Click to upload your model image</p>
                    <p className="text-sm text-gray-500">JPG, PNG, WEBP (max 10MB, max 4096px resolution)</p>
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

              <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <User className="w-5 h-5" />
                    Choose Model Template
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Organize models by subType with scroll */}
                  <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                    {/* Fashion Models Section */}
                    {presetModels.filter(m => m.subType === 'SWAP_MODEL').length > 0 && (
                      <div>
                        <h4 className="text-white text-sm font-medium mb-3 flex items-center gap-2">
                          <svg className="w-4 h-4 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M7 2a1 1 0 011 1v1h3a1 1 0 110 2H9.578a.402.402 0 01-.4.4H7.823a.402.402 0 01-.4-.4H5a1 1 0 110-2h3V3a1 1 0 011-1zM4 9a1 1 0 011-1h1V7a1 1 0 012 0v1h4V7a1 1 0 112 0v1h1a1 1 0 110 2h-1v2a1 1 0 11-2 0v-2H8v2a1 1 0 11-2 0v-2H5a1 1 0 01-1-1z"/>
                          </svg>
                          Fashion Models (for Swapping)
                        </h4>
                        <div className="grid grid-cols-2 gap-3 mb-4">
                          {presetModels.filter(m => m.subType === 'SWAP_MODEL').map((model) => (
                            <div key={model.id} className="relative">
                              <button
                                onClick={() => setSelectedModel(model.id)}
                                className={`w-full p-4 rounded-lg border transition-all duration-200 text-left h-96 flex flex-col ${
                                  selectedModel === model.id
                                    ? 'border-orange-500 bg-orange-500/10'
                                    : 'border-gray-600 hover:border-gray-500 bg-gray-700/30'
                                }`}
                              >
                                {model.thumbUrl || model.imageUrl ? (
                                  <div className="w-full h-80 mb-3 rounded overflow-hidden bg-gray-700 relative group flex-shrink-0">
                                    <img 
                                      src={model.thumbUrl || model.imageUrl} 
                                      alt={model.name || 'Model'} 
                                      className="w-full h-full object-cover"
                                    />
                                    <div 
                                      className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-200 flex items-center justify-center cursor-pointer"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        viewFullModel(model);
                                      }}
                                    >
                                      <svg className="w-4 h-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                                      </svg>
                                    </div>
                                  </div>
                                ) : (
                                  <div className="h-80 flex items-center justify-center bg-gray-600 rounded mb-3 flex-shrink-0">
                                    <div className="text-4xl font-bold text-gray-300">FM</div>
                                  </div>
                                )}
                                <div className="flex-1 flex flex-col justify-center">
                                  <div className="text-white text-sm font-medium truncate">Fashion Model {model.id.slice(-3)}</div>
                                  <div className="text-gray-400 text-sm">For Fashion Swapping</div>
                                </div>
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Error state */}
                    {presetModels.length === 1 && presetModels[0].isError && (
                      <div className="text-center py-8">
                        <svg className="w-12 h-12 text-red-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <div className="text-white font-medium mb-2">Failed to Load Models</div>
                        <div className="text-gray-400 text-sm">Check console for details</div>
                      </div>
                    )}
                  </div>

                  {/* Debug info - show current selection */}
                  {selectedModel && (
                    <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-3">
                      <p className="text-blue-300 text-xs font-medium mb-1">Selected Model Debug:</p>
                      <p className="text-blue-200 text-xs">ID: {selectedModel}</p>
                      <p className="text-blue-200 text-xs">
                        Model Found: {presetModels.find(m => m.id === selectedModel) ? 'Yes' : 'No'}
                      </p>
                      {presetModels.find(m => m.id === selectedModel) && (
                        <p className="text-blue-200 text-xs">
                          Name: Model {selectedModel.slice(-3)} ({presetModels.find(m => m.id === selectedModel)?.subType})
                        </p>
                      )}
                    </div>
                  )}

                  {/* Expression and Body Type Controls */}
                  <Card className="bg-gray-700/30 border-gray-600/50">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-white text-sm flex items-center gap-2">
                        <Palette className="w-4 h-4" />
                        Additional Options
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <label className="text-gray-300 text-sm font-medium mb-2 block">Facial Expression</label>
                        <div className="grid grid-cols-3 gap-2">
                          <button
                            onClick={() => setExpression('')}
                            className={`p-2 rounded-lg border text-center transition-all duration-200 ${
                              expression === ''
                                ? 'border-orange-500 bg-orange-500/10 text-orange-400'
                                : 'border-gray-600 hover:border-gray-500 bg-gray-700/30 text-gray-300'
                            }`}
                          >
                            <div className="text-sm">Natural</div>
                          </button>
                          <button
                            onClick={() => setExpression('SMILE')}
                            className={`p-2 rounded-lg border text-center transition-all duration-200 ${
                              expression === 'SMILE'
                                ? 'border-orange-500 bg-orange-500/10 text-orange-400'
                                : 'border-gray-600 hover:border-gray-500 bg-gray-700/30 text-gray-300'
                            }`}
                          >
                            <div className="text-lg mb-1">😊</div>
                            <div className="text-sm">Smile</div>
                          </button>
                          <button
                            onClick={() => setExpression('LAUGH')}
                            className={`p-2 rounded-lg border text-center transition-all duration-200 ${
                              expression === 'LAUGH'
                                ? 'border-orange-500 bg-orange-500/10 text-orange-400'
                                : 'border-gray-600 hover:border-gray-500 bg-gray-700/30 text-gray-300'
                            }`}
                          >
                            <div className="text-lg mb-1">😄</div>
                            <div className="text-sm">Laugh</div>
                          </button>
                        </div>
                      </div>

                      <div>
                        <label className="text-gray-300 text-sm font-medium mb-2 block">Body Type</label>
                        <div className="grid grid-cols-3 gap-2">
                          <button
                            onClick={() => setBodyType('')}
                            className={`p-2 rounded-lg border text-center transition-all duration-200 ${
                              bodyType === ''
                                ? 'border-orange-500 bg-orange-500/10 text-orange-400'
                                : 'border-gray-600 hover:border-gray-500 bg-gray-700/30 text-gray-300'
                            }`}
                          >
                            <div className="text-sm">Default</div>
                          </button>
                          <button
                            onClick={() => setBodyType('SLIM')}
                            className={`p-2 rounded-lg border text-center transition-all duration-200 ${
                              bodyType === 'SLIM'
                                ? 'border-orange-500 bg-orange-500/10 text-orange-400'
                                : 'border-gray-600 hover:border-gray-500 bg-gray-700/30 text-gray-300'
                            }`}
                          >
                            <div className="text-sm">Slim</div>
                          </button>
                          <button
                            onClick={() => setBodyType('FAT')}
                            className={`p-2 rounded-lg border text-center transition-all duration-200 ${
                              bodyType === 'FAT'
                                ? 'border-orange-500 bg-orange-500/10 text-orange-400'
                                : 'border-gray-600 hover:border-gray-500 bg-gray-700/30 text-gray-300'
                            }`}
                          >
                            <div className="text-sm">Full</div>
                          </button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <div className="flex gap-3">
                    <Button
                      onClick={handleGenerateMockup}
                      disabled={!selectedImage || isProcessing}
                      className="flex-1 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white"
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
                          <Zap className="w-4 h-4 mr-2" />
                          Generate Model Swap
                        </>
                      )}
                    </Button>

                    {mockupResult && (
                      <Button
                        variant="outline"
                        className="border-gray-600 text-gray-300 hover:bg-gray-700/50"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Export
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white">AI Features</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      'Realistic model generation',
                      'Perfect product placement',
                      'Multiple pose options',
                      'Custom lighting effects',
                      'High-resolution output',
                      'Batch mockup creation'
                    ].map((feature, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-orange-500 rounded-full" />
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
                    Mockup Preview
                    <Badge variant="secondary" className="bg-orange-500/20 text-orange-400">
                      AI Generated
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Original Design */}
                  <div>
                    <h3 className="text-gray-300 text-sm font-medium mb-3">Your Design</h3>
                    <div className="aspect-square bg-gray-900/50 rounded-xl border border-gray-600 flex items-center justify-center overflow-hidden">
                      {selectedImage ? (
                        <img
                          src={selectedImage}
                          alt="Design"
                          className="max-w-full max-h-full object-contain"
                        />
                      ) : (
                        <div className="text-center">
                          <Shirt className="w-12 h-12 text-gray-500 mx-auto mb-3" />
                          <p className="text-gray-400 text-sm">Upload your design</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Mockup Result */}
                  <div>
                    <h3 className="text-gray-300 text-sm font-medium mb-3">Generated Mockup</h3>
                    <div className="aspect-square bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl border border-gray-600 flex items-center justify-center overflow-hidden relative">
                      {mockupResult ? (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="w-full h-full"
                        >
                          <img
                            src={mockupResult}
                            alt="Generated Model Swap"
                            className="w-full h-full object-cover rounded-xl"
                          />
                          <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-sm rounded-lg p-3">
                            <p className="text-white text-sm font-medium">Generated Result</p>
                            <p className="text-gray-300 text-xs">Model: {selectedModel?.slice(-3) || 'Unknown'}</p>
                          </div>
                        </motion.div>
                      ) : (
                        <div className="text-center">
                          <svg className="w-16 h-16 text-gray-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          <p className="text-gray-400 text-sm">
                            {selectedImage ? 'Click "Generate Model Swap" to create' : 'Upload a model image first'}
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
                              <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-3">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
                                </svg>
                              </div>
                              <h3 className="text-white text-xl font-bold mb-2">AI Model Swap</h3>
                              <p className="text-gray-300 text-sm">Creating your model transformation</p>
                            </div>
                            
                            {/* Progress Steps */}
                            <div className="space-y-4 mb-6">
                              <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                                  processingStep.includes('Upload') || processingStep.includes('Creating') || processingStep.includes('Processing') || processingStep.includes('Download') || processingStep.includes('Complete') 
                                    ? 'bg-green-500 text-white' : 'bg-gray-600 text-gray-300'
                                }`}>
                                  {processingStep.includes('Upload') || processingStep.includes('Creating') || processingStep.includes('Processing') || processingStep.includes('Download') || processingStep.includes('Complete') ? (
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                  ) : '1'}
                                </div>
                                <span className="text-gray-300 text-sm">Upload Model Image</span>
                              </div>
                              
                              <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                                  processingStep.includes('Creating') || processingStep.includes('Processing') || processingStep.includes('Download') || processingStep.includes('Complete')
                                    ? 'bg-green-500 text-white' : processingStep.includes('Upload') ? 'bg-orange-500 text-white' : 'bg-gray-600 text-gray-300'
                                }`}>
                                  {processingStep.includes('Creating') || processingStep.includes('Processing') || processingStep.includes('Download') || processingStep.includes('Complete') ? (
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                  ) : processingStep.includes('Upload') ? (
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                                    </svg>
                                  ) : '2'}
                                </div>
                                <span className="text-gray-300 text-sm">Create Generation Task</span>
                              </div>
                              
                              <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                                  processingStep.includes('Download') || processingStep.includes('Complete')
                                    ? 'bg-green-500 text-white' : processingStep.includes('Processing') ? 'bg-orange-500 text-white' : 'bg-gray-600 text-gray-300'
                                }`}>
                                  {processingStep.includes('Download') || processingStep.includes('Complete') ? (
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                  ) : processingStep.includes('Processing') ? (
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                                    </svg>
                                  ) : '3'}
                                </div>
                                <span className="text-gray-300 text-sm">AI Model Processing</span>
                              </div>
                              
                              <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                                  processingStep.includes('Complete')
                                    ? 'bg-green-500 text-white' : processingStep.includes('Download') ? 'bg-orange-500 text-white' : 'bg-gray-600 text-gray-300'
                                }`}>
                                  {processingStep.includes('Complete') ? (
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                  ) : processingStep.includes('Download') ? (
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                                    </svg>
                                  ) : '4'}
                                </div>
                                <span className="text-gray-300 text-sm">Download Result</span>
                              </div>
                            </div>
                            
                            {/* Current Step */}
                            <div className="bg-gray-700 rounded-lg p-4 mb-6">
                              <div className="flex items-center gap-3 mb-3">
                                <motion.div
                                  animate={{ rotate: 360 }}
                                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                  className="w-5 h-5 border-2 border-orange-500 border-t-transparent rounded-full"
                                />
                                <span className="text-orange-400 font-medium text-sm">Current Step</span>
                              </div>
                              <p className="text-white font-medium">{processingStep}</p>
                              
                              {/* Progress Bar */}
                              <div className="w-full bg-gray-600 rounded-full h-2 mt-3">
                                <motion.div
                                  className="bg-gradient-to-r from-orange-500 to-orange-400 h-2 rounded-full"
                                  initial={{ width: 0 }}
                                  animate={{ 
                                    width: processingStep.includes('Upload') ? '25%' :
                                          processingStep.includes('Creating') ? '50%' :
                                          processingStep.includes('Processing') ? '75%' :
                                          processingStep.includes('Download') ? '90%' :
                                          processingStep.includes('Complete') ? '100%' : '10%'
                                  }}
                                  transition={{ duration: 0.5 }}
                                />
                              </div>
                            </div>
                            
                            {/* Time Estimate */}
                            <div className="text-center">
                              <p className="text-gray-400 text-xs">
                                Estimated time: {
                                  processingStep.includes('Upload') ? '30-60 seconds' :
                                  processingStep.includes('Creating') ? '30-60 seconds' :
                                  processingStep.includes('Processing') ? '2-5 minutes' :
                                  processingStep.includes('Download') ? '10-30 seconds' :
                                  processingStep.includes('Complete') ? 'Complete!' : '3-6 minutes total'
                                }
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </div>

                  {/* Model Info */}
                  {selectedModel && (
                    <div className="bg-gray-700/30 rounded-xl p-4">
                      <h4 className="text-white text-sm font-medium mb-2">Selected Model</h4>
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{presetModels.find((m: any) => m.id === selectedModel)?.categoryPreview || '👤'}</span>
                        <div>
                          <p className="text-white text-sm font-medium">
                            Model {selectedModel.slice(-3)}
                          </p>
                          <p className="text-gray-400 text-xs">
                            {presetModels.find((m: any) => m.id === selectedModel)?.subType?.replace(/_/g, ' ') || 'Preset Model'}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
        
        {/* Full Model Image Modal */}
        {showModelModal && selectedModelForView && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
            onClick={() => setShowModelModal(false)}
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className="bg-gray-800 rounded-2xl p-6 max-w-2xl max-h-[90vh] overflow-auto border border-gray-600"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-white text-lg font-bold">Model {selectedModelForView.id.slice(-3)}</h3>
                  <p className="text-gray-400 text-sm">{selectedModelForView.subType?.replace(/_/g, ' ')}</p>
                </div>
                <button
                  onClick={() => setShowModelModal(false)}
                  className="text-gray-400 hover:text-white transition-colors p-2"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              {/* Full Size Image */}
              <div className="bg-gray-700 rounded-lg overflow-hidden">
                <img
                  src={selectedModelForView.imageUrl || selectedModelForView.thumbUrl}
                  alt={`Model ${selectedModelForView.id.slice(-3)}`}
                  className="w-full h-auto max-h-[70vh] object-contain"
                />
              </div>
              
              {/* Model Details */}
              <div className="mt-4 text-center">
                <button
                  onClick={() => {
                    setSelectedModel(selectedModelForView.id);
                    setShowModelModal(false);
                  }}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                >
                  Select This Model
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    );
  }
