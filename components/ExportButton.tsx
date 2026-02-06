'use client'

import { useRef, useState } from 'react'
import { useEditorStore } from '@/store/editor'

export default function ExportButton() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [format, setFormat] = useState<'png' | 'jpeg' | 'webp'>('png')
  const [quality, setQuality] = useState(1.0)
  const [isExporting, setIsExporting] = useState(false)

  const originalImage = useEditorStore((state) => state.originalImage)
  const filters = useEditorStore((state) => state.filters)

  const handleExport = async () => {
    if (!originalImage || !canvasRef.current) return

    setIsExporting(true)

    try {
      const canvas = canvasRef.current
      const ctx = canvas.getContext('2d')
      if (!ctx) return

      canvas.width = originalImage.width
      canvas.height = originalImage.height

      ctx.drawImage(originalImage, 0, 0)

      let imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)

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

      const enabledFilters = filters.filter((f) => f.enabled)

      for (const filter of enabledFilters) {
        const handler = filterHandlers[filter.type]
        if (handler) {
          imageData = handler(imageData, filter.params)
        }
      }

      ctx.putImageData(imageData, 0, 0)

      const dataUrl = canvas.toDataURL(`image/${format}`, quality)

      const link = document.createElement('a')
      link.download = `PixelFlow-export.${format === 'jpeg' ? 'jpg' : format}`
      link.href = dataUrl
      link.click()
    } catch (error) {
      console.error('Export failed:', error)
    } finally {
      setIsExporting(false)
    }
  }

  if (!originalImage) {
    return null
  }

  return (
    <div className="flex items-center gap-3">
      <select
        value={format}
        onChange={(e) => setFormat(e.target.value as 'png' | 'jpeg' | 'webp')}
        className="px-3 py-2 bg-gray-800 text-white rounded-lg border border-gray-700 shadow-md focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all duration-200"
      >
        <option value="png">PNG</option>
        <option value="jpeg">JPG</option>
        <option value="webp">WEBP</option>
      </select>
      {format === 'jpeg' && (
        <div className="flex items-center gap-2">
          <span className="text-gray-400 text-sm">Quality:</span>
          <input
            type="range"
            min={0.1}
            max={1}
            step={0.1}
            value={quality}
            onChange={(e) => setQuality(parseFloat(e.target.value))}
            className="w-24 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, #8b5cf6 0%, #06b6d4 ${quality * 100}%, #4b5563 ${quality * 100}%, #4b5563 100%)`
            }}
          />
          <span className="text-white text-sm w-10 font-medium">{Math.round(quality * 100)}%</span>
        </div>
      )}
      <button
        onClick={handleExport}
        disabled={isExporting}
        className="px-6 py-2 bg-gradient-to-r from-green-600 to-emerald-700 hover:from-green-700 hover:to-emerald-800 disabled:bg-gray-600 text-white rounded-lg font-medium transition-all duration-200 shadow-md hover:shadow-lg border border-green-500 shadow-green-500/20 disabled:border-gray-500 disabled:shadow-none"
      >
        {isExporting ? 'Exporting...' : 'Export Image'}
      </button>
      <canvas ref={canvasRef} className="hidden" />
    </div>
  )
}
