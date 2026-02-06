import { FilterType, FilterCategory } from '@/types'

export interface FilterDefinition {
  type: FilterType
  name: string
  category: FilterCategory
  defaultParams: {
    intensity: number
    seed?: number
    saturation?: number
    contrast?: number
    shadows?: number
    highlights?: number
    temperature?: number
    tint?: number
  }
  minIntensity: number
  maxIntensity: number
}

export const filterDefinitions: FilterDefinition[] = [
  {
    type: 'sepia',
    name: 'Sepia',
    category: 'vintage',
    defaultParams: { intensity: 0.5 },
    minIntensity: 0,
    maxIntensity: 1,
  },
  {
    type: 'grain',
    name: 'Film Grain',
    category: 'vintage',
    defaultParams: { intensity: 0.3, seed: 0 },
    minIntensity: 0,
    maxIntensity: 1,
  },
  {
    type: 'vignette',
    name: 'Vignette',
    category: 'vintage',
    defaultParams: { intensity: 0.5 },
    minIntensity: 0,
    maxIntensity: 1,
  },
  {
    type: 'scratch',
    name: 'Film Scratch',
    category: 'vintage',
    defaultParams: { intensity: 0.5, seed: 0 },
    minIntensity: 0,
    maxIntensity: 1,
  },
  {
    type: 'crease',
    name: 'Crease Effect',
    category: 'vintage',
    defaultParams: { intensity: 0.5, seed: 0 },
    minIntensity: 0,
    maxIntensity: 1,
  },
  {
    type: 'fade',
    name: 'Fade Effect',
    category: 'vintage',
    defaultParams: { intensity: 0.5 },
    minIntensity: 0,
    maxIntensity: 1,
  },
  {
    type: 'vintageTone',
    name: 'Vintage Tone',
    category: 'vintage',
    defaultParams: { intensity: 0.5 },
    minIntensity: 0,
    maxIntensity: 1,
  },
  {
    type: 'oldPhotoBorder',
    name: 'Old Photo Border',
    category: 'vintage',
    defaultParams: { intensity: 0.5 },
    minIntensity: 0,
    maxIntensity: 1,
  },
  {
    type: 'blackAndWhite',
    name: 'Black & White',
    category: 'vintage',
    defaultParams: { intensity: 1.0 },
    minIntensity: 0,
    maxIntensity: 1,
  },
  {
    type: 'basicAdjustment',
    name: 'Basic Adjustment',
    category: 'vintage',
    defaultParams: {
      intensity: 1.0,
      saturation: -20,
      contrast: -8,
      shadows: 15,
      highlights: -10,
      temperature: 15,
      tint: 0
    },
    minIntensity: 0,
    maxIntensity: 1,
  },
  {
    type: 'rgbSplit',
    name: 'RGB Split',
    category: 'glitch',
    defaultParams: { intensity: 0.5 },
    minIntensity: 0,
    maxIntensity: 1,
  },
  {
    type: 'scanlines',
    name: 'Scanlines',
    category: 'glitch',
    defaultParams: { intensity: 0.5 },
    minIntensity: 0,
    maxIntensity: 1,
  },
  {
    type: 'blockShift',
    name: 'Block Shift',
    category: 'glitch',
    defaultParams: { intensity: 0.5, seed: 0 },
    minIntensity: 0,
    maxIntensity: 1,
  },
  {
    type: 'glitchWarp',
    name: 'Glitch Warp',
    category: 'glitch',
    defaultParams: { intensity: 0.5, seed: 0 },
    minIntensity: 0,
    maxIntensity: 1,
  },
  {
    type: 'comicEdge',
    name: 'Comic Edge',
    category: 'stylized',
    defaultParams: { intensity: 0.5 },
    minIntensity: 0,
    maxIntensity: 1,
  },
  {
    type: 'sketch',
    name: 'Sketch',
    category: 'stylized',
    defaultParams: { intensity: 0.5 },
    minIntensity: 0,
    maxIntensity: 1,
  },
  {
    type: 'oilPaint',
    name: 'Oil Paint',
    category: 'stylized',
    defaultParams: { intensity: 0.5 },
    minIntensity: 0,
    maxIntensity: 1,
  },
  {
    type: 'watercolor',
    name: 'Watercolor',
    category: 'stylized',
    defaultParams: { intensity: 0.5 },
    minIntensity: 0,
    maxIntensity: 1,
  },
  // 创意效果类别
  {
    type: 'neon',
    name: 'Neon',
    category: 'creative',
    defaultParams: { intensity: 0.5 },
    minIntensity: 0,
    maxIntensity: 1,
  },
  {
    type: 'hologram',
    name: 'Hologram',
    category: 'creative',
    defaultParams: { intensity: 0.5 },
    minIntensity: 0,
    maxIntensity: 1,
  },
  {
    type: 'pixelate',
    name: 'Pixelate',
    category: 'creative',
    defaultParams: { intensity: 0.5 },
    minIntensity: 0,
    maxIntensity: 1,
  },
  {
    type: 'invertColors',
    name: 'Color Invert',
    category: 'creative',
    defaultParams: { intensity: 0.5 },
    minIntensity: 0,
    maxIntensity: 1,
  },
  // 美颜/人像类别
  {
    type: 'skinSmooth',
    name: 'Skin Smooth',
    category: 'beauty',
    defaultParams: { intensity: 0.5 },
    minIntensity: 0,
    maxIntensity: 1,
  },
  {
    type: 'whiten',
    name: 'Whiten',
    category: 'beauty',
    defaultParams: { intensity: 0.5 },
    minIntensity: 0,
    maxIntensity: 1,
  },
  {
    type: 'slimFace',
    name: 'Slim Face',
    category: 'beauty',
    defaultParams: { intensity: 0.5 },
    minIntensity: 0,
    maxIntensity: 1,
  },
  {
    type: 'bigEyes',
    name: 'Big Eyes',
    category: 'beauty',
    defaultParams: { intensity: 0.5 },
    minIntensity: 0,
    maxIntensity: 1,
  },
  // 氛围/情绪类别
  {
    type: 'fog',
    name: 'Fog',
    category: 'atmosphere',
    defaultParams: { intensity: 0.5 },
    minIntensity: 0,
    maxIntensity: 1,
  },
  {
    type: 'sunlight',
    name: 'Sunlight',
    category: 'atmosphere',
    defaultParams: { intensity: 0.5 },
    minIntensity: 0,
    maxIntensity: 1,
  },
  {
    type: 'rain',
    name: 'Rain',
    category: 'atmosphere',
    defaultParams: { intensity: 0.5 },
    minIntensity: 0,
    maxIntensity: 1,
  },
  {
    type: 'night',
    name: 'Night',
    category: 'atmosphere',
    defaultParams: { intensity: 0.5 },
    minIntensity: 0,
    maxIntensity: 1,
  },
]

export const filterCategories: FilterCategory[] = ['vintage', 'glitch', 'stylized', 'creative', 'beauty', 'atmosphere']

export const categoryNames: Record<FilterCategory, string> = {
  vintage: 'Vintage / Film',
  glitch: 'Glitch / Art',
  stylized: 'Stylized',
  creative: 'Creative Effects',
  beauty: 'Beauty / Portrait',
  atmosphere: 'Atmosphere / Mood',
}
