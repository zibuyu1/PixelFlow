'use client'

import ImageUpload from './ImageUpload'
import CanvasPreview from './CanvasPreview'
import FilterLibrary from './FilterLibrary'
import FilterList from './FilterList'
import Toolbar from './Toolbar'
import ExportButton from './ExportButton'
import PresetSelector from './PresetSelector'
import { useEditorStore } from '@/store/editor'
import { useState } from 'react'

export default function ImageEditor() {
  const filters = useEditorStore((state) => state.filters)
  const toggleCompare = useEditorStore((state) => state.toggleCompare)
  const isComparing = useEditorStore((state) => state.isComparing)
  const resetFilters = useEditorStore((state) => state.resetFilters)
  const [isExporting, setIsExporting] = useState(false)

  return (
    <div className="flex flex-col h-full bg-gray-950">
      {/* 桌面端顶部工具栏 */}
      <div className="hidden md:block bg-gray-900 border-b border-gray-800 px-8 py-4">
        <div className="flex items-center justify-between">
          <Toolbar />
          <div className="flex items-center gap-4">
            <ImageUpload />
            <ExportButton />
          </div>
        </div>
      </div>

      {/* 移动端布局 */}
      <div className="md:hidden flex flex-col h-full">
        {/* 移动端画布区域 */}
        <div className="flex-1 relative min-h-[300px]">
          <div className="h-full">
            <CanvasPreview />
          </div>
          
          {/* 移动端画布上方浮动工具栏 */}
          <div className="absolute top-2 left-2 right-2 flex items-center justify-between gap-2 bg-gray-900/80 backdrop-blur-sm rounded-lg p-1.5 border border-gray-800">
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement
                  if (fileInput) fileInput.click()
                }}
                className="p-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded"
                title="Upload Image"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={toggleCompare}
                className={`p-1.5 rounded ${isComparing
                  ? 'bg-green-600 hover:bg-green-700 text-white'
                  : 'bg-gray-700 hover:bg-gray-600 text-white'
                }`}
                title={isComparing ? 'Show Effect' : 'Compare Original'}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
              </button>
              <button
                onClick={resetFilters}
                className="p-1.5 bg-red-600 hover:bg-red-700 text-white rounded"
                title="Reset"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        
        {/* 移动端底部可滚动编辑面板 */}
        <div className="bg-gray-900 border-t border-gray-800 max-h-[400px] overflow-y-auto">
          <div className="p-2 space-y-3">
            {/* 预设样式 */}
            <div className="bg-gray-850 rounded-lg border border-gray-800 p-2.5">
              <h3 className="text-xs font-medium text-gray-300 mb-2 flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                Preset Styles
              </h3>
              <PresetSelector />
            </div>

            {/* 滤镜库 */}
            <div className="bg-gray-850 rounded-lg border border-gray-800 p-2.5">
              <h3 className="text-xs font-medium text-gray-300 mb-2 flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
                Filter Library
              </h3>
              <FilterLibrary />
            </div>

            {/* 调整工具 */}
            {filters.length > 0 && (
              <div className="bg-gray-850 rounded-lg border border-gray-800 p-2.5">
                <h3 className="text-xs font-medium text-gray-300 mb-2 flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z" />
                </svg>
                Adjustment Tools
              </h3>
                <div className="filter-list-section">
                  <FilterList />
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* 移动端底部操作栏 */}
        <div className="bg-gray-900 border-t border-gray-800 px-3 py-2">
          <div className="flex items-center gap-1.5">
            <button
              onClick={async () => {
                setIsExporting(true)
                try {
                  const canvas = document.createElement('canvas')
                  const ctx = canvas.getContext('2d')
                  if (!ctx) return

                  const originalImage = useEditorStore.getState().originalImage
                  if (!originalImage) return

                  canvas.width = originalImage.width
                  canvas.height = originalImage.height
                  ctx.drawImage(originalImage, 0, 0)

                  let imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)

                  const filters = useEditorStore.getState().filters
                  const enabledFilters = filters.filter((f) => f.enabled)

                  if (enabledFilters.length > 0) {
                    const { applySepia } = await import('@/lib/renderer/filters/sepia')
                    const { applyGrain } = await import('@/lib/renderer/filters/grain')
                    const { applyVignette } = await import('@/lib/renderer/filters/vignette')
                    const { applyScratch } = await import('@/lib/renderer/filters/scratch')
                    const { applyFade } = await import('@/lib/renderer/filters/fade')
                    const { applyVintageTone } = await import('@/lib/renderer/filters/vintageTone')
                    const { applyOldPhotoBorder } = await import('@/lib/renderer/filters/oldPhotoBorder')
                    const { applyBlackAndWhite } = await import('@/lib/renderer/filters/blackAndWhite')
                    const { applyBasicAdjustment } = await import('@/lib/renderer/filters/basicAdjustment')
                    const { applyRgbSplit } = await import('@/lib/renderer/filters/rgbSplit')
                    const { applyScanlines } = await import('@/lib/renderer/filters/scanlines')
                    const { applyBlockShift } = await import('@/lib/renderer/filters/blockShift')
                    const { applyGlitchWarp } = await import('@/lib/renderer/filters/glitchWarp')
                    const { applyComicEdge } = await import('@/lib/renderer/filters/comicEdge')
                    const { applySketch } = await import('@/lib/renderer/filters/sketch')
                    const { applyWatercolor } = await import('@/lib/renderer/filters/watercolor')
                    const { applyOilPaint } = await import('@/lib/renderer/filters/oilPaint')
                    const { applyCrease } = await import('@/lib/renderer/filters/crease')

                    const filterHandlers: Record<string, (imageData: ImageData, params: { intensity: number; seed?: number; saturation?: number; contrast?: number; shadows?: number; highlights?: number; temperature?: number; tint?: number }) => ImageData> = {
                      sepia: applySepia,
                      grain: applyGrain,
                      vignette: applyVignette,
                      scratch: applyScratch,
                      fade: applyFade,
                      vintageTone: applyVintageTone,
                      oldPhotoBorder: applyOldPhotoBorder,
                      blackAndWhite: applyBlackAndWhite,
                      basicAdjustment: applyBasicAdjustment,
                      rgbSplit: applyRgbSplit,
                      scanlines: applyScanlines,
                      blockShift: applyBlockShift,
                      glitchWarp: applyGlitchWarp,
                      comicEdge: applyComicEdge,
                      sketch: applySketch,
                      watercolor: applyWatercolor,
                      oilPaint: applyOilPaint,
                      crease: applyCrease,
                    }

                    for (const filter of enabledFilters) {
                      const handler = filterHandlers[filter.type]
                      if (handler) {
                        imageData = handler(imageData, filter.params)
                      }
                    }

                    ctx.putImageData(imageData, 0, 0)
                  }

                  const dataUrl = canvas.toDataURL('image/png', 1.0)
                  const link = document.createElement('a')
                  link.download = 'PixelFlow-export.png'
                  link.href = dataUrl
                  link.click()
                } catch (error) {
                  console.error('Export failed:', error)
                } finally {
                  setIsExporting(false)
                }
              }}
              disabled={isExporting}
              className="flex-1 flex items-center justify-center p-3 bg-gray-700 hover:bg-gray-600 disabled:bg-gray-600 text-white rounded font-medium text-xs"
              title="Export PNG"
            >
              <svg className="w-3.5 h-3.5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              PNG
            </button>

            <button
              onClick={async () => {
                setIsExporting(true)
                try {
                  const canvas = document.createElement('canvas')
                  const ctx = canvas.getContext('2d')
                  if (!ctx) return

                  const originalImage = useEditorStore.getState().originalImage
                  if (!originalImage) return

                  canvas.width = originalImage.width
                  canvas.height = originalImage.height
                  ctx.drawImage(originalImage, 0, 0)

                  let imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)

                  const filters = useEditorStore.getState().filters
                  const enabledFilters = filters.filter((f) => f.enabled)

                  if (enabledFilters.length > 0) {
                    const { applySepia } = await import('@/lib/renderer/filters/sepia')
                    const { applyGrain } = await import('@/lib/renderer/filters/grain')
                    const { applyVignette } = await import('@/lib/renderer/filters/vignette')
                    const { applyScratch } = await import('@/lib/renderer/filters/scratch')
                    const { applyFade } = await import('@/lib/renderer/filters/fade')
                    const { applyVintageTone } = await import('@/lib/renderer/filters/vintageTone')
                    const { applyOldPhotoBorder } = await import('@/lib/renderer/filters/oldPhotoBorder')
                    const { applyBlackAndWhite } = await import('@/lib/renderer/filters/blackAndWhite')
                    const { applyBasicAdjustment } = await import('@/lib/renderer/filters/basicAdjustment')
                    const { applyRgbSplit } = await import('@/lib/renderer/filters/rgbSplit')
                    const { applyScanlines } = await import('@/lib/renderer/filters/scanlines')
                    const { applyBlockShift } = await import('@/lib/renderer/filters/blockShift')
                    const { applyGlitchWarp } = await import('@/lib/renderer/filters/glitchWarp')
                    const { applyComicEdge } = await import('@/lib/renderer/filters/comicEdge')
                    const { applySketch } = await import('@/lib/renderer/filters/sketch')
                    const { applyWatercolor } = await import('@/lib/renderer/filters/watercolor')
                    const { applyOilPaint } = await import('@/lib/renderer/filters/oilPaint')
                    const { applyCrease } = await import('@/lib/renderer/filters/crease')

                    const filterHandlers: Record<string, (imageData: ImageData, params: { intensity: number; seed?: number; saturation?: number; contrast?: number; shadows?: number; highlights?: number; temperature?: number; tint?: number }) => ImageData> = {
                      sepia: applySepia,
                      grain: applyGrain,
                      vignette: applyVignette,
                      scratch: applyScratch,
                      fade: applyFade,
                      vintageTone: applyVintageTone,
                      oldPhotoBorder: applyOldPhotoBorder,
                      blackAndWhite: applyBlackAndWhite,
                      basicAdjustment: applyBasicAdjustment,
                      rgbSplit: applyRgbSplit,
                      scanlines: applyScanlines,
                      blockShift: applyBlockShift,
                      glitchWarp: applyGlitchWarp,
                      comicEdge: applyComicEdge,
                      sketch: applySketch,
                      watercolor: applyWatercolor,
                      oilPaint: applyOilPaint,
                      crease: applyCrease,
                    }

                    for (const filter of enabledFilters) {
                      const handler = filterHandlers[filter.type]
                      if (handler) {
                        imageData = handler(imageData, filter.params)
                      }
                    }

                    ctx.putImageData(imageData, 0, 0)
                  }

                  const dataUrl = canvas.toDataURL('image/jpeg', 0.9)
                  const link = document.createElement('a')
                  link.download = 'PixelFlow-export.jpg'
                  link.href = dataUrl
                  link.click()
                } catch (error) {
                  console.error('Export failed:', error)
                } finally {
                  setIsExporting(false)
                }
              }}
              disabled={isExporting}
              className="flex-1 flex items-center justify-center p-3 bg-gray-700 hover:bg-gray-600 disabled:bg-gray-600 text-white rounded font-medium text-xs"
              title="Export JPG"
            >
              <svg className="w-3.5 h-3.5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              JPG
            </button>

            <button
              onClick={async () => {
                setIsExporting(true)
                try {
                  const canvas = document.createElement('canvas')
                  const ctx = canvas.getContext('2d')
                  if (!ctx) return

                  const originalImage = useEditorStore.getState().originalImage
                  if (!originalImage) return

                  canvas.width = originalImage.width
                  canvas.height = originalImage.height
                  ctx.drawImage(originalImage, 0, 0)

                  let imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)

                  const filters = useEditorStore.getState().filters
                  const enabledFilters = filters.filter((f) => f.enabled)

                  if (enabledFilters.length > 0) {
                    const { applySepia } = await import('@/lib/renderer/filters/sepia')
                    const { applyGrain } = await import('@/lib/renderer/filters/grain')
                    const { applyVignette } = await import('@/lib/renderer/filters/vignette')
                    const { applyScratch } = await import('@/lib/renderer/filters/scratch')
                    const { applyFade } = await import('@/lib/renderer/filters/fade')
                    const { applyVintageTone } = await import('@/lib/renderer/filters/vintageTone')
                    const { applyOldPhotoBorder } = await import('@/lib/renderer/filters/oldPhotoBorder')
                    const { applyBlackAndWhite } = await import('@/lib/renderer/filters/blackAndWhite')
                    const { applyBasicAdjustment } = await import('@/lib/renderer/filters/basicAdjustment')
                    const { applyRgbSplit } = await import('@/lib/renderer/filters/rgbSplit')
                    const { applyScanlines } = await import('@/lib/renderer/filters/scanlines')
                    const { applyBlockShift } = await import('@/lib/renderer/filters/blockShift')
                    const { applyGlitchWarp } = await import('@/lib/renderer/filters/glitchWarp')
                    const { applyComicEdge } = await import('@/lib/renderer/filters/comicEdge')
                    const { applySketch } = await import('@/lib/renderer/filters/sketch')
                    const { applyWatercolor } = await import('@/lib/renderer/filters/watercolor')
                    const { applyOilPaint } = await import('@/lib/renderer/filters/oilPaint')
                    const { applyCrease } = await import('@/lib/renderer/filters/crease')

                    const filterHandlers: Record<string, (imageData: ImageData, params: { intensity: number; seed?: number; saturation?: number; contrast?: number; shadows?: number; highlights?: number; temperature?: number; tint?: number }) => ImageData> = {
                      sepia: applySepia,
                      grain: applyGrain,
                      vignette: applyVignette,
                      scratch: applyScratch,
                      fade: applyFade,
                      vintageTone: applyVintageTone,
                      oldPhotoBorder: applyOldPhotoBorder,
                      blackAndWhite: applyBlackAndWhite,
                      basicAdjustment: applyBasicAdjustment,
                      rgbSplit: applyRgbSplit,
                      scanlines: applyScanlines,
                      blockShift: applyBlockShift,
                      glitchWarp: applyGlitchWarp,
                      comicEdge: applyComicEdge,
                      sketch: applySketch,
                      watercolor: applyWatercolor,
                      oilPaint: applyOilPaint,
                      crease: applyCrease,
                    }

                    for (const filter of enabledFilters) {
                      const handler = filterHandlers[filter.type]
                      if (handler) {
                        imageData = handler(imageData, filter.params)
                      }
                    }

                    ctx.putImageData(imageData, 0, 0)
                  }

                  const dataUrl = canvas.toDataURL('image/webp', 0.9)
                  const link = document.createElement('a')
                  link.download = 'PixelFlow-export.webp'
                  link.href = dataUrl
                  link.click()
                } catch (error) {
                  console.error('Export failed:', error)
                } finally {
                  setIsExporting(false)
                }
              }}
              disabled={isExporting}
              className="flex-1 flex items-center justify-center p-3 bg-gray-700 hover:bg-gray-600 disabled:bg-gray-600 text-white rounded font-medium text-xs"
              title="Export WEBP"
            >
              <svg className="w-3.5 h-3.5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              WEBP
            </button>
          </div>
        </div>
      </div>
      
      {/* 桌面端布局 */}
      <div className="hidden flex-1 md:flex flex-row overflow-hidden">
        {/* 画布区域 */}
        <div className="flex-1 relative min-h-[400px]">
          <div className="h-full">
            <CanvasPreview />
          </div>
        </div>

        {/* 桌面端侧边栏 */}
        <aside className="w-[400px] overflow-hidden bg-gray-900 border-l border-gray-800 flex flex-col">
          <div className="flex-1 overflow-y-auto p-4 space-y-6 max-h-full">
            {/* 预设样式 */}
            <div className="bg-gray-850 rounded-lg border border-gray-800 p-4">
              <h3 className="text-base font-medium text-gray-300 mb-4 flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                Preset Styles
              </h3>
              <PresetSelector />
            </div>

            {/* 滤镜库 */}
            <div className="bg-gray-850 rounded-lg border border-gray-800 p-4">
              <h3 className="text-base font-medium text-gray-300 mb-4 flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
                Filter Library
              </h3>
              <FilterLibrary />
            </div>

            {/* 调整工具 */}
            {filters.length > 0 && (
              <div className="bg-gray-850 rounded-lg border border-gray-800 p-4">
                <h3 className="text-base font-medium text-gray-300 mb-4 flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z" />
                </svg>
                Adjustment Tools
              </h3>
                <div className="filter-list-section">
                  <FilterList />
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  )
}
