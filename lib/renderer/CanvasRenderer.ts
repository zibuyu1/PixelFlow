import { Filter, FilterType, FilterParams } from '@/types'
import { applySepia } from './filters/sepia'
import { applyGrain } from './filters/grain'
import { applyVignette } from './filters/vignette'
import { applyScratch } from './filters/scratch'
import { applyFade } from './filters/fade'
import { applyVintageTone } from './filters/vintageTone'
import { applyOldPhotoBorder } from './filters/oldPhotoBorder'
import { applyBlackAndWhite } from './filters/blackAndWhite'
import { applyBasicAdjustment } from './filters/basicAdjustment'
import { applyRgbSplit } from './filters/rgbSplit'
import { applyScanlines } from './filters/scanlines'
import { applyBlockShift } from './filters/blockShift'
import { applyGlitchWarp } from './filters/glitchWarp'
import { applyComicEdge } from './filters/comicEdge'
import { applySketch } from './filters/sketch'
import { applyWatercolor } from './filters/watercolor'
import { applyOilPaint } from './filters/oilPaint'
import { applyCrease } from './filters/crease'
import { applyNeon } from './filters/neon'
import { applyHologram } from './filters/hologram'
import { applyPixelate } from './filters/pixelate'
import { applySkinSmooth } from './filters/skinSmooth'
import { applyWhiten } from './filters/whiten'
import { applySlimFace } from './filters/slimFace'
import { applyBigEyes } from './filters/bigEyes'
import { applyFog } from './filters/fog'
import { applySunlight } from './filters/sunlight'
import { applyRain } from './filters/rain'
import { applyNight } from './filters/night'
import { applyInvertColors } from './filters/invertColors'

const filterHandlers: Record<FilterType, (imageData: ImageData, params: FilterParams) => ImageData> = {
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
  neon: applyNeon,
  hologram: applyHologram,
  pixelate: applyPixelate,
  invertColors: applyInvertColors,
  skinSmooth: applySkinSmooth,
  whiten: applyWhiten,
  slimFace: applySlimFace,
  bigEyes: applyBigEyes,
  fog: applyFog,
  sunlight: applySunlight,
  rain: applyRain,
  night: applyNight,
}

export class CanvasRenderer {
  private canvas: HTMLCanvasElement
  private ctx: CanvasRenderingContext2D

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas
    const ctx = canvas.getContext('2d')
    if (!ctx) {
      throw new Error('Failed to get 2D context')
    }
    this.ctx = ctx
  }

  render(image: HTMLImageElement, filters: Filter[]): void {
    try {
      const { width, height } = image

      this.canvas.width = width
      this.canvas.height = height

      // 绘制原始图片
      this.ctx.drawImage(image, 0, 0)

      // 尝试获取图片数据，如果遇到跨域问题则跳过滤镜处理
      let imageData: ImageData | null = null
      try {
        imageData = this.ctx.getImageData(0, 0, width, height)
      } catch (error) {
        console.warn('Cross-origin error when getting image data, skipping filters:', error)
        // 如果遇到跨域问题，只绘制原始图片，不应用滤镜
        return
      }

      const enabledFilters = filters.filter((f) => f.enabled)

      for (const filter of enabledFilters) {
        const handler = filterHandlers[filter.type]
        if (handler && imageData) {
          // 添加调试信息
          console.log('Applying filter:', filter.type, 'with params:', filter.params)
          const startTime = performance.now()
          imageData = handler(imageData, filter.params)
          const endTime = performance.now()
          console.log('Filter applied in:', endTime - startTime, 'ms')
        }
      }

      if (imageData) {
        this.ctx.putImageData(imageData, 0, 0)
      }
    } catch (error) {
      console.error('Error in render method:', error)
    }
  }

  export(format: 'png' | 'jpeg' = 'png', quality: number = 1.0): string {
    return this.canvas.toDataURL(`image/${format}`, quality)
  }

  getCanvas(): HTMLCanvasElement {
    return this.canvas
  }
}
