'use client'

import { useState, useCallback } from 'react'
import { Shirt, Brain, Upload, X, Loader2 } from 'lucide-react'

interface AICostData {
  materialType: string
  complexity: string
  materialCost: number
  laborCost: number
  overhead: number
  totalCost: number
  analysis: string
}

export default function Home() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    department: '',
    category: ''
  })
  const [aiAnalysis, setAiAnalysis] = useState<AICostData | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleImageUpload = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image file.')
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      setSelectedImage(e.target?.result as string)
      setAiAnalysis(null)
      setError(null)
    }
    reader.readAsDataURL(file)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    const files = e.dataTransfer.files
    if (files.length > 0) {
      handleImageUpload(files[0])
    }
  }, [handleImageUpload])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
  }, [])

  const removeImage = () => {
    setSelectedImage(null)
    setAiAnalysis(null)
    setError(null)
  }

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    setAiAnalysis(null)
    setError(null)
  }

  const getCategories = () => {
    const categories = {
      mens: ['shirts', 'pants', 'jackets', 't-shirts', 'jeans', 'suits'],
      womens: ['dresses', 'skirts', 'shirts', 'pants', 'jackets', 't-shirts'],
      kids: ['t-shirts', 'shirts', 'pants', 'dresses', 'jackets'],
      accessories: ['bags', 'belts', 'scarves', 'jewelry'],
      footwear: ['shoes', 'boots', 'sandals', 'sneakers']
    }
    return categories[formData.department as keyof typeof categories] || []
  }

  const analyzeWithAI = async () => {
    if (!selectedImage || !formData.department || !formData.category) {
      setError('Please upload an image and select both department and category.')
      return
    }

    setIsAnalyzing(true)
    setError(null)

    try {
      const response = await fetch('/api/analyze-garment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          imageUrl: selectedImage,
          department: formData.department,
          category: formData.category
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'Failed to analyze image')
      }

      if (result.success && result.parsed && result.data) {
        setAiAnalysis(result.data)
      } else if (result.success && !result.parsed) {
        // Handle raw response if JSON parsing failed
        setError('AI analysis completed but response format was unexpected. Please try again.')
      } else {
        throw new Error('Unexpected response format')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to analyze image with AI')
    } finally {
      setIsAnalyzing(false)
    }
  }

  const isFormValid = formData.department && formData.category
  const hasImage = !!selectedImage

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800 flex items-center justify-center gap-3">
            <Shirt className="w-12 h-12 text-blue-600" />
            AI Garment Costing
          </h1>
          <p className="text-lg text-gray-600 max-w-xl mx-auto">Upload reference image and get intelligent cost estimates</p>
        </header>

        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Image Upload Section */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 card-hover">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Reference Image</h3>
              <div className="text-center">
                {!selectedImage ? (
                  <div
                    className="border-2 border-dashed border-gray-300 rounded-xl p-8 cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-all duration-200"
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onClick={() => document.getElementById('imageInput')?.click()}
                  >
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h4 className="text-lg font-medium text-gray-700 mb-2">Upload Reference Image</h4>
                    <p className="text-sm text-gray-500 mb-4">Drag & drop or click to browse</p>
                    <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                      Choose File
                    </button>
                    <input
                      id="imageInput"
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => e.target.files?.[0] && handleImageUpload(e.target.files[0])}
                    />
                  </div>
                ) : (
                  <div className="relative">
                    <img
                      src={selectedImage}
                      alt="Preview"
                      className="max-w-full h-auto max-h-64 rounded-xl shadow-md"
                    />
                    <button
                      onClick={removeImage}
                      className="absolute -top-2 -right-2 bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Form Section */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 card-hover">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Garment Details</h3>
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                  <select
                    value={formData.department}
                    onChange={(e) => updateFormData('department', e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all duration-200 text-gray-700"
                  >
                    <option value="">Select Department</option>
                    <option value="mens">Men's Wear</option>
                    <option value="womens">Women's Wear</option>
                    <option value="kids">Kids Wear</option>
                    <option value="accessories">Accessories</option>
                    <option value="footwear">Footwear</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => updateFormData('category', e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all duration-200 text-gray-700 disabled:bg-gray-100 disabled:cursor-not-allowed"
                    disabled={!formData.department}
                  >
                    <option value="">Select Category</option>
                    {getCategories().map((cat) => (
                      <option key={cat} value={cat}>
                        {cat.charAt(0).toUpperCase() + cat.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={analyzeWithAI}
                  disabled={!isFormValid || !hasImage || isAnalyzing}
                  className={`w-full py-4 rounded-lg font-semibold text-lg transition-all duration-200 ${
                    isFormValid && hasImage && !isAnalyzing
                      ? 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-md'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {isAnalyzing ? (
                    <div className="flex items-center justify-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      AI Analyzing...
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-2">
                      <Brain className="w-5 h-5" />
                      Analyze with AI
                    </div>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Error Display */}
          {error && (
            <div className="mt-6 bg-red-50 border border-red-200 rounded-xl p-4">
              <p className="text-red-700 text-center">{error}</p>
            </div>
          )}

          {/* AI Analysis Results */}
          {aiAnalysis && (
            <div className="mt-8 bg-white rounded-2xl p-6 shadow-lg border border-gray-200 card-hover">
              <h3 className="text-2xl font-bold text-center mb-6 text-gray-800 flex items-center justify-center gap-3">
                <Brain className="w-8 h-8 text-blue-600" />
                AI Cost Analysis
              </h3>
              
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <span className="text-sm font-medium text-gray-500">Material Type</span>
                    <p className="text-lg font-semibold text-gray-900">{aiAnalysis.materialType}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <span className="text-sm font-medium text-gray-500">Complexity</span>
                    <p className="text-lg font-semibold text-gray-900 capitalize">{aiAnalysis.complexity}</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <span className="text-sm font-medium text-gray-500">Material Cost</span>
                    <p className="text-lg font-semibold text-gray-900">${aiAnalysis.materialCost.toFixed(2)}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <span className="text-sm font-medium text-gray-500">Labor Cost</span>
                    <p className="text-lg font-semibold text-gray-900">${aiAnalysis.laborCost.toFixed(2)}</p>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-blue-900">Total Cost per Unit</span>
                  <span className="text-2xl font-bold text-blue-900">${aiAnalysis.totalCost.toFixed(2)}</span>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <span className="text-sm font-medium text-gray-500 block mb-2">AI Analysis</span>
                <p className="text-gray-700">{aiAnalysis.analysis}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
