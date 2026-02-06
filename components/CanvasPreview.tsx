'use client'

import { useEffect, useRef } from 'react'
import { useEditorStore } from '@/store/editor'
import { CanvasRenderer } from '@/lib/renderer/CanvasRenderer'

export default function CanvasPreview() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rendererRef = useRef<CanvasRenderer | null>(null)
  const originalImage = useEditorStore((state) => state.originalImage)
  const filters = useEditorStore((state) => state.filters)
  const isComparing = useEditorStore((state) => state.isComparing)

  // 触发文件选择对话框
  const triggerFileInput = () => {
    const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement
    if (fileInput) {
      fileInput.click()
    }
  }

  useEffect(() => {
    if (canvasRef.current) {
      console.log('Canvas element found:', canvasRef.current)
      rendererRef.current = new CanvasRenderer(canvasRef.current)
      console.log('CanvasRenderer initialized')
    }
  }, [])

  useEffect(() => {
    console.log('Render effect triggered:', {
      rendererRef: rendererRef.current,
      originalImage: originalImage,
      filters: filters.length,
      isComparing: isComparing
    })
    
    // 确保 rendererRef.current 已初始化
    if (!rendererRef.current && canvasRef.current) {
      console.log('Initializing CanvasRenderer...')
      rendererRef.current = new CanvasRenderer(canvasRef.current)
      console.log('CanvasRenderer initialized')
    }
    
    if (rendererRef.current && originalImage) {
      console.log('Rendering with filters:', filters.length, 'filters')
      
      // 确保图片完全加载后再渲染
      if (originalImage.complete) {
        console.log('Image is complete, rendering now...')
        if (isComparing) {
          rendererRef.current.render(originalImage, [])
          console.log('Rendering original image (no filters)')
        } else {
          rendererRef.current.render(originalImage, filters)
          console.log('Rendering with filters applied')
        }
      } else {
        console.log('Image not yet complete, waiting...')
        // 监听图片加载完成事件
        const handleLoad = () => {
          console.log('Image loaded event triggered')
          if (isComparing) {
            rendererRef.current?.render(originalImage, [])
            console.log('Rendering original image (no filters) after load')
          } else {
            rendererRef.current?.render(originalImage, filters)
            console.log('Rendering with filters applied after load')
          }
        }
        originalImage.onload = handleLoad
      }
    }
  }, [originalImage, filters, isComparing])

  if (!originalImage) {
    return (
      <div 
        className="flex items-center justify-center h-full cursor-pointer hover:bg-gray-750 transition-colors"
        onClick={triggerFileInput}
      >
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-gray-700 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <p className="text-gray-400 mb-2">Please upload an image to start editing</p>
          <p className="text-gray-500 text-sm">Click here to select an image</p>
        </div>
      </div>
    )
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      <canvas
        ref={canvasRef}
        className="max-w-full max-h-full object-contain"
        width={originalImage?.width || 800}
        height={originalImage?.height || 600}
      />
      {isComparing && (
        <div className="absolute top-4 left-4 px-3 py-1 bg-black bg-opacity-70 text-white text-sm rounded">
          Original
        </div>
      )}
    </div>
  )
}
