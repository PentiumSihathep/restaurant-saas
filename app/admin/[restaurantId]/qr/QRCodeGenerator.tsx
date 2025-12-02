'use client'

import { QRCodeSVG } from 'qrcode.react'
import { useState } from 'react'

interface QRCodeGeneratorProps {
  menuUrl: string
  restaurantName: string
  restaurantNameLao?: string
}

export default function QRCodeGenerator({ 
  menuUrl, 
  restaurantName,
  restaurantNameLao 
}: QRCodeGeneratorProps) {
  const [size, setSize] = useState(256)
  const [includeText, setIncludeText] = useState(true)

  const downloadQRCode = () => {
    const svg = document.getElementById('qr-code-svg')
    if (!svg) return

    const svgData = new XMLSerializer().serializeToString(svg)
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    const img = new Image()

    canvas.width = size + (includeText ? 100 : 0)
    canvas.height = size + (includeText ? 120 : 0)

    img.onload = () => {
      if (!ctx) return

      // White background
      ctx.fillStyle = 'white'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Draw QR code
      const qrX = (canvas.width - size) / 2
      const qrY = includeText ? 50 : (canvas.height - size) / 2
      ctx.drawImage(img, qrX, qrY, size, size)

      // Add text if enabled
      if (includeText) {
        ctx.fillStyle = 'black'
        ctx.font = 'bold 24px Arial'
        ctx.textAlign = 'center'
        ctx.fillText(restaurantName, canvas.width / 2, 30)

        if (restaurantNameLao) {
          ctx.font = '20px Arial'
          ctx.fillText(restaurantNameLao, canvas.width / 2, canvas.height - 60)
        }

        ctx.font = '16px Arial'
        ctx.fillText('Scan to view menu', canvas.width / 2, canvas.height - 30)
        
        if (restaurantNameLao) {
          ctx.font = '14px Arial'
          ctx.fillText('ສະແກນເພື່ອເບິ່ງເມນູ', canvas.width / 2, canvas.height - 10)
        }
      }

      // Download
      const pngFile = canvas.toDataURL('image/png')
      const downloadLink = document.createElement('a')
      downloadLink.download = `${restaurantName.replace(/\s+/g, '-')}-qr-code.png`
      downloadLink.href = pngFile
      downloadLink.click()
    }

    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)))
  }

  return (
    <div className="bg-white rounded-lg shadow-sm p-8">
      {/* Controls */}
      <div className="mb-8 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            QR Code Size
          </label>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="128"
              max="512"
              step="64"
              value={size}
              onChange={(e) => setSize(parseInt(e.target.value))}
              className="flex-1"
            />
            <span className="text-sm text-gray-600 w-20">{size}x{size}px</span>
          </div>
        </div>

        <div>
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={includeText}
              onChange={(e) => setIncludeText(e.target.checked)}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">
              Include restaurant name and instructions
            </span>
          </label>
        </div>
      </div>

      {/* QR Code Preview */}
      <div className="flex flex-col items-center gap-6">
        <div 
          className="bg-white p-8 rounded-lg border-2 border-gray-200"
          style={{
            width: size + 64,
          }}
        >
          {includeText && (
            <div className="text-center mb-4">
              <h3 className="text-xl font-bold text-gray-900">{restaurantName}</h3>
              {restaurantNameLao && (
                <p className="text-lg text-gray-700">{restaurantNameLao}</p>
              )}
            </div>
          )}

          <div className="flex justify-center">
            <QRCodeSVG
              id="qr-code-svg"
              value={menuUrl}
              size={size}
              level="H"
              includeMargin={false}
            />
          </div>

          {includeText && (
            <div className="text-center mt-4">
              <p className="text-sm font-medium text-gray-700">Scan to view menu</p>
              {restaurantNameLao && (
                <p className="text-sm text-gray-600">ສະແກນເພື່ອເບິ່ງເມນູ</p>
              )}
            </div>
          )}
        </div>

        {/* Download Button */}
        <button
          onClick={downloadQRCode}
          className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Download QR Code
        </button>
      </div>

      {/* Size Presets */}
      <div className="mt-8 pt-6 border-t">
        <p className="text-sm font-medium text-gray-700 mb-3">Quick Sizes:</p>
        <div className="flex gap-2">
          <button
            onClick={() => setSize(128)}
            className="px-3 py-1.5 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
          >
            Small (128px)
          </button>
          <button
            onClick={() => setSize(256)}
            className="px-3 py-1.5 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
          >
            Medium (256px)
          </button>
          <button
            onClick={() => setSize(384)}
            className="px-3 py-1.5 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
          >
            Large (384px)
          </button>
          <button
            onClick={() => setSize(512)}
            className="px-3 py-1.5 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
          >
            X-Large (512px)
          </button>
        </div>
      </div>
    </div>
  )
}