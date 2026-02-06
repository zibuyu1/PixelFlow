'use client'

import { useRef } from 'react'
import { useEditorStore } from '@/store/editor'
import { limitImageSize } from '@/lib/utils'

export default function ImageUpload() {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const setOriginalImage = useEditorStore((state) => state.setOriginalImage)

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    console.log('File selected:', file)

    // 检查文件大小（限制为10MB）
    const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB
    if (file.size > MAX_FILE_SIZE) {
      alert('图片大小超过限制，最大支持10MB的图片')
      console.error('File size exceeds limit:', file.size)
      return
    }

    // 使用 FileReader 读取文件
    const reader = new FileReader()
    reader.onload = function(e) {
      try {
        const img = new Image()
        img.onload = function() {
          try {
            console.log('Image loaded:', this.width, 'x', this.height)
            
            // 检查图片尺寸（限制为4096x4096）
            const MAX_DIMENSION = 4096
            if (this.width > MAX_DIMENSION || this.height > MAX_DIMENSION) {
              console.log('Image dimension exceeds limit, resizing...')
              
              const { width, height } = limitImageSize(this.width, this.height, MAX_DIMENSION)
              console.log('Resized to:', width, 'x', height)

              const canvas = document.createElement('canvas')
              canvas.width = width
              canvas.height = height
              const ctx = canvas.getContext('2d')
              if (ctx) {
                ctx.drawImage(this, 0, 0, width, height)

                const resizedImg = new Image()
                resizedImg.onload = function() {
                  try {
                    console.log('Resized image loaded')
                    setOriginalImage(this)
                    console.log('Image uploaded successfully!')
                  } catch (error) {
                    console.error('Error in resizedImg onload:', error)
                  }
                }
                resizedImg.onerror = function(error) {
                  console.error('Error loading resized image:', error)
                }
                resizedImg.src = canvas.toDataURL('image/png')
              } else {
                console.error('Failed to get canvas context')
              }
            } else {
              // 直接使用原始图片
              setOriginalImage(this)
              console.log('Image uploaded successfully!')
            }
          } catch (error) {
            console.error('Error in img onload:', error)
          }
        }
        img.onerror = function(error) {
          console.error('Error loading image:', error)
        }
        img.src = e.target?.result as string
      } catch (error) {
        console.error('Error in reader onload:', error)
      }
    }
    reader.onerror = function(error) {
      console.error('Error reading file:', error)
    }
    reader.readAsDataURL(file)
  }

  const handleClick = () => {
    console.log('Upload button clicked')
    if (fileInputRef.current) {
      console.log('Triggering file input click')
      fileInputRef.current.click()
    } else {
      console.error('File input ref is null')
    }
  }

  return (
    <div className="flex items-center gap-4">
      <button
        onClick={handleClick}
        className="px-6 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-lg font-medium transition-all duration-200 shadow-md hover:shadow-lg border border-blue-500 shadow-blue-500/20"
      >
        Upload Image
      </button>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  )
}
