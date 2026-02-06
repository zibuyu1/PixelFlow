'use client'

import { useState, useEffect, useRef, useCallback } from 'react'

interface CaseExample {
  name: string
  originalImage?: string
  filter: string
  description: string
  prompt: string
}

interface CasesConfig {
  examples?: CaseExample[]
}

interface ImageComparisonProps {
  originalImage: string
  processedImage: string
  alt: string
}

export function ImageComparison({ originalImage, processedImage, alt }: ImageComparisonProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [position, setPosition] = useState(50)
  const containerRef = useRef<HTMLDivElement>(null)
  const animationFrameRef = useRef<number>(0)
  const dragPositionRef = useRef<number>(50)

  // 实时更新拖拽位置（用于指示器）
  const updateDragPosition = useCallback((clientX: number) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect()
      const newPosition = ((clientX - rect.left) / rect.width) * 100
      dragPositionRef.current = Math.max(0, Math.min(100, newPosition))
    }
  }, [])

  // 更新实际画面位置（用于clip-path）
  const updateVisualPosition = useCallback(() => {
    setPosition(dragPositionRef.current)
  }, [])

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault() // 阻止默认拖拽行为
    e.stopPropagation() // 阻止事件冒泡到父级链接
    setIsDragging(true)
    updateDragPosition(e.clientX)
    updateVisualPosition()
  }, [updateDragPosition, updateVisualPosition])

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (isDragging) {
      updateDragPosition(e.clientX)
      
      // 使用requestAnimationFrame更新视觉位置，确保流畅
      if (!animationFrameRef.current) {
        animationFrameRef.current = requestAnimationFrame(() => {
          updateVisualPosition()
          animationFrameRef.current = 0
        })
      }
    }
  }, [isDragging, updateDragPosition, updateVisualPosition])

  const handleMouseUp = useCallback(() => {
    setIsDragging(false)
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current)
      animationFrameRef.current = 0
    }
    // 确保最终位置被更新
    updateVisualPosition()
  }, [updateVisualPosition])

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('mouseup', handleMouseUp)
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current)
          animationFrameRef.current = 0
        }
      }
    }
  }, [isDragging, handleMouseMove, handleMouseUp])

  // 获取当前应该显示的位置（拖拽时使用实时位置，否则使用状态位置）
  const currentPosition = isDragging ? dragPositionRef.current : position

  return (
    <div 
      ref={containerRef}
      className="relative w-full aspect-square cursor-ew-resize overflow-hidden rounded-lg shadow-lg"
      onMouseDown={handleMouseDown}
      onClick={(e) => e.stopPropagation()}
    >
      {/* 原始图片 */}
      <div className="absolute inset-0">
        <img
          src={originalImage}
          alt={`Before - ${alt}`}
          className="w-full h-full object-cover bg-gray-900"
          draggable="false"
        />
      </div>
      
      {/* 处理后图片（叠加层） */}
      <div 
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - currentPosition}% 0 0)` }}
      >
        <img
          src={processedImage}
          alt={`After - ${alt}`}
          className="w-full h-full object-cover bg-gray-900"
          draggable="false"
        />
      </div>
      
      {/* 分割线 */}
      <div 
        className="absolute top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white to-transparent z-10 transition-all duration-200"
        style={{ left: `${currentPosition}%` }}
      >
        <div className={`absolute top-1/2 -translate-y-1/2 -left-3 w-6 h-6 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg transition-all duration-200 ${isDragging ? 'scale-110 shadow-xl' : 'hover:scale-105'}`}>
          <div className="w-2 h-2 bg-gray-700 rounded-full"></div>
        </div>
      </div>
      
      {/* 标签 */}
      <div className="absolute top-3 left-3 bg-black/70 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm shadow-md">
        Before
      </div>
      <div className="absolute top-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm shadow-md">
        After
      </div>
    </div>
  )
}

export default function CaseShowcase() {
  const [examples, setExamples] = useState<CaseExample[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadCases = async () => {
      try {
        const response = await fetch('/examples/cases.json')
        if (response.ok) {
          const data: CasesConfig = await response.json()
          if (data.examples) {
            setExamples(data.examples)
          }
        }
      } catch (error) {
        console.error('Failed to load cases:', error)
      } finally {
        setLoading(false)
      }
    }

    loadCases()
  }, [])

  if (loading) {
    return (
      <div className="p-6">
        <div className="text-center text-gray-400">加载案例中...</div>
      </div>
    )
  }

  return (
    <div className="md:p-4">
      {/* 案例列表 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {examples.map((example, index) => (
          <div key={index} className="border border-gray-700 rounded-xl overflow-hidden bg-gray-800 hover:border-gray-600 transition-all duration-300 hover:shadow-lg hover:shadow-violet-900/10">
            <div className="p-1.5 md:p-2 bg-gray-800">
              {example.originalImage ? (
                <ImageComparison
                  originalImage={`/examples/${example.originalImage}`}
                  processedImage={`/examples/${example.name}`}
                  alt={example.description || example.filter}
                />
              ) : (
                <div className="w-full aspect-square bg-gray-600 rounded-lg flex items-center justify-center text-gray-400 text-xs md:text-sm">
                  Original Image
                </div>
              )}
            </div>

            <div className="px-3 py-1.5 md:px-4 md:py-2 bg-gray-800/50 border-t border-gray-700">
              <div className="text-xs text-gray-400 flex items-center gap-1">
                <span className="text-gray-500">Filter:</span> 
                <span className="text-gray-300 font-medium">{example.filter}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
