'use client'

import { useRef, useCallback } from 'react'

export default function TestUpload() {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      try {
        const file = event.target.files?.[0]
        if (!file) return

        console.log('File selected:', file)

        const reader = new FileReader()
        reader.onload = (e) => {
          try {
            const img = document.createElement('img')
            img.onload = () => {
              try {
                console.log('Image loaded:', img.width, 'x', img.height)
                document.getElementById('test-image')?.setAttribute('src', e.target?.result as string)
                console.log('Image displayed successfully')
              } catch (error) {
                console.error('Error in img onload:', error)
              }
            }
            img.onerror = (error) => {
              console.error('Error loading image:', error)
            }
            img.src = e.target?.result as string
          } catch (error) {
            console.error('Error in reader onload:', error)
          }
        }
        reader.onerror = (error) => {
          console.error('Error reading file:', error)
        }
        reader.readAsDataURL(file)
      } catch (error) {
        console.error('Error in handleFileChange:', error)
      }
    },
    []
  )

  const handleClick = () => {
    try {
      console.log('Upload button clicked')
      if (fileInputRef.current) {
        console.log('File input found, triggering click')
        fileInputRef.current.click()
        console.log('Click triggered successfully')
      } else {
        console.error('File input ref is null')
      }
    } catch (error) {
      console.error('Error in handleClick:', error)
    }
  }

  return (
    <div className="p-6">
      <button
        onClick={handleClick}
        className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
      >
        Test Upload
      </button>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        onChange={handleFileChange}
        className="hidden"
      />
      <div className="mt-4">
        <img id="test-image" className="max-w-full max-h-64" alt="Test upload preview" />
      </div>
    </div>
  )
}
