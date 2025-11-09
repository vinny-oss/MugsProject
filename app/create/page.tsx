'use client'

import { useState } from 'react'
import ImageGenerator from '@/components/ImageGenerator'
import MugPreview from '@/components/MugPreview'
import Link from 'next/link'

interface Design {
  id: string
  imageUrl: string
  prompt: string
  revisedPrompt?: string
}

export default function CreatePage() {
  const [design, setDesign] = useState<Design | null>(null)
  const [mugSize, setMugSize] = useState<'11oz' | '15oz'>('11oz')
  const [mugColor, setMugColor] = useState('white')
  const [imageScale, setImageScale] = useState(1)
  const [imageX, setImageX] = useState(0)
  const [imageY, setImageY] = useState(0)
  const [addingToCart, setAddingToCart] = useState(false)

  const mugColors = [
    { name: 'White', value: 'white' },
    { name: 'Black', value: 'black' },
  ]

  const handleImageGenerated = (newDesign: Design) => {
    setDesign(newDesign)
  }

  const handleAddToCart = async () => {
    if (!design) return

    setAddingToCart(true)

    try {
      // For now, we'll store in localStorage
      // In production, this would call an API to add to cart
      const cartItems = JSON.parse(localStorage.getItem('cart') || '[]')

      const newItem = {
        designId: design.id,
        imageUrl: design.imageUrl,
        prompt: design.prompt,
        mugSize,
        mugColor,
        imageScale,
        imageX,
        imageY,
        quantity: 1,
        price: mugSize === '11oz' ? 14.99 : 17.99,
      }

      cartItems.push(newItem)
      localStorage.setItem('cart', JSON.stringify(cartItems))

      alert('Added to cart!')
      // In production, redirect to cart or show a toast notification
    } catch (error) {
      console.error('Error adding to cart:', error)
      alert('Failed to add to cart')
    } finally {
      setAddingToCart(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      {/* Navigation */}
      <nav className="border-b bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              MugAI
            </Link>
            <div className="flex items-center gap-4">
              <Link href="/cart" className="text-gray-600 hover:text-gray-900">
                Cart
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Create Your Custom Mug
          </h1>
          <p className="text-lg text-gray-600">
            Design it. Preview it. Love it. Order it.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Image Generator or Customization */}
          <div className="flex flex-col items-center">
            {!design ? (
              <ImageGenerator onImageGenerated={handleImageGenerated} />
            ) : (
              <div className="w-full max-w-2xl space-y-6">
                {/* Design Info */}
                <div className="bg-white rounded-2xl shadow-xl p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Your Design</h3>
                      <p className="text-sm text-gray-600">{design.prompt}</p>
                    </div>
                    <button
                      onClick={() => setDesign(null)}
                      className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition"
                    >
                      New Design
                    </button>
                  </div>
                </div>

                {/* Customization Options */}
                <div className="bg-white rounded-2xl shadow-xl p-6 space-y-6">
                  <h3 className="font-semibold text-lg">Customize Your Mug</h3>

                  {/* Mug Size */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Mug Size
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {(['11oz', '15oz'] as const).map((size) => (
                        <button
                          key={size}
                          onClick={() => setMugSize(size)}
                          className={`py-3 px-4 rounded-lg border-2 transition ${
                            mugSize === size
                              ? 'border-purple-600 bg-purple-50 text-purple-700'
                              : 'border-gray-300 hover:border-gray-400'
                          }`}
                        >
                          <div className="font-semibold">{size}</div>
                          <div className="text-xs text-gray-600">
                            ${size === '11oz' ? '14.99' : '17.99'}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Mug Color */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Mug Color
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {mugColors.map((color) => (
                        <button
                          key={color.value}
                          onClick={() => setMugColor(color.value)}
                          className={`py-3 px-4 rounded-lg border-2 transition ${
                            mugColor === color.value
                              ? 'border-purple-600 bg-purple-50 text-purple-700'
                              : 'border-gray-300 hover:border-gray-400'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <div
                              className={`w-6 h-6 rounded-full border-2 ${
                                color.value === 'white' ? 'bg-white border-gray-300' : 'bg-black'
                              }`}
                            />
                            <span>{color.name}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Image Scale */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Image Size: {imageScale.toFixed(1)}x
                    </label>
                    <input
                      type="range"
                      min="0.5"
                      max="1.5"
                      step="0.1"
                      value={imageScale}
                      onChange={(e) => setImageScale(parseFloat(e.target.value))}
                      className="w-full"
                    />
                  </div>

                  {/* Image Position */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Image Position
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs text-gray-600">Horizontal</label>
                        <input
                          type="range"
                          min="-50"
                          max="50"
                          value={imageX}
                          onChange={(e) => setImageX(parseInt(e.target.value))}
                          className="w-full"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-600">Vertical</label>
                        <input
                          type="range"
                          min="-50"
                          max="50"
                          value={imageY}
                          onChange={(e) => setImageY(parseInt(e.target.value))}
                          className="w-full"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Add to Cart Button */}
                  <button
                    onClick={handleAddToCart}
                    disabled={addingToCart}
                    className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-blue-700 transition disabled:opacity-50"
                  >
                    {addingToCart ? 'Adding...' : `Add to Cart - $${mugSize === '11oz' ? '14.99' : '17.99'}`}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Mug Preview */}
          <div className="flex items-center justify-center">
            {design ? (
              <MugPreview
                imageUrl={design.imageUrl}
                mugColor={mugColor}
                mugSize={mugSize}
                imageScale={imageScale}
                imageX={imageX}
                imageY={imageY}
              />
            ) : (
              <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
                <div className="text-6xl mb-4">☕</div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  Your Mug Preview
                </h3>
                <p className="text-gray-500">
                  Generate a design to see it on your mug
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
