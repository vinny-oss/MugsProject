'use client'

import { useState } from 'react'
import Image from 'next/image'

interface MugPreviewProps {
  imageUrl: string
  mugColor?: string
  mugSize?: '11oz' | '15oz'
  imageScale?: number
  imageX?: number
  imageY?: number
  rotationAngle?: number
}

export default function MugPreview({
  imageUrl,
  mugColor = 'white',
  mugSize = '11oz',
  imageScale = 1,
  imageX = 0,
  imageY = 0,
  rotationAngle = 0,
}: MugPreviewProps) {
  const [currentAngle, setCurrentAngle] = useState(rotationAngle)

  // Mug dimensions based on size
  const mugDimensions = mugSize === '11oz' ? { width: 400, height: 500 } : { width: 450, height: 550 }

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Main Mug Preview */}
      <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl p-8 shadow-2xl">
        <div
          className="relative"
          style={{
            width: `${mugDimensions.width}px`,
            height: `${mugDimensions.height}px`,
          }}
        >
          {/* Mug Background/Base */}
          <div
            className={`absolute inset-0 rounded-2xl shadow-inner`}
            style={{
              background:
                mugColor === 'white'
                  ? 'linear-gradient(to right, #ffffff 0%, #f5f5f5 50%, #ffffff 100%)'
                  : mugColor === 'black'
                  ? 'linear-gradient(to right, #1a1a1a 0%, #000000 50%, #1a1a1a 100%)'
                  : `linear-gradient(to right, ${mugColor} 0%, ${mugColor} 50%, ${mugColor} 100%)`,
              transform: `perspective(1000px) rotateY(${currentAngle}deg)`,
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Handle (right side) */}
            <div
              className="absolute right-0 top-1/2 -translate-y-1/2"
              style={{
                width: '80px',
                height: '120px',
                transform: 'translateX(40px)',
              }}
            >
              <div
                className={`w-full h-full rounded-r-full border-8 ${
                  mugColor === 'black' ? 'border-black' : 'border-white'
                }`}
                style={{
                  borderLeft: 'none',
                  boxShadow: 'inset -5px 0 10px rgba(0,0,0,0.1)',
                }}
              />
            </div>

            {/* Design Area */}
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-lg"
              style={{
                width: '60%',
                height: '70%',
                transform: `translate(-50%, -50%) scale(${imageScale}) translate(${imageX}px, ${imageY}px) perspective(1000px) rotateY(${currentAngle}deg)`,
                transformOrigin: 'center center',
              }}
            >
              {imageUrl && (
                <Image
                  src={imageUrl}
                  alt="Mug design"
                  fill
                  className="object-contain"
                  style={{
                    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
                  }}
                />
              )}
            </div>

            {/* Mug shine/highlight effect */}
            <div
              className="absolute inset-0 rounded-2xl pointer-events-none"
              style={{
                background:
                  'linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 50%, rgba(0,0,0,0.1) 100%)',
              }}
            />
          </div>
        </div>
      </div>

      {/* Rotation Controls */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => setCurrentAngle((prev) => prev - 45)}
          className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
        >
          ← Rotate Left
        </button>
        <span className="text-sm text-gray-600">View: {currentAngle}°</span>
        <button
          onClick={() => setCurrentAngle((prev) => prev + 45)}
          className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
        >
          Rotate Right →
        </button>
      </div>

      {/* Size and Color Info */}
      <div className="flex gap-4 text-sm text-gray-600">
        <span className="px-3 py-1 bg-white rounded-full shadow">Size: {mugSize}</span>
        <span className="px-3 py-1 bg-white rounded-full shadow capitalize">
          Color: {mugColor}
        </span>
      </div>
    </div>
  )
}
