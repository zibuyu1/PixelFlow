export interface FilterParams {
  intensity: number
  seed?: number
  saturation?: number
  contrast?: number
  shadows?: number
  highlights?: number
  temperature?: number
  tint?: number
  [key: string]: number | undefined
}

export interface Filter {
  id: string
  type: FilterType
  name: string
  category: FilterCategory
  params: FilterParams
  enabled: boolean
}

export type FilterType =
  | 'sepia'
  | 'grain'
  | 'vignette'
  | 'scratch'
  | 'fade'
  | 'vintageTone'
  | 'oldPhotoBorder'
  | 'blackAndWhite'
  | 'basicAdjustment'
  | 'rgbSplit'
  | 'scanlines'
  | 'blockShift'
  | 'comicEdge'
  | 'sketch'
  | 'crease'
  | 'oilPaint'
  | 'watercolor'
  | 'glitchWarp'
  | 'neon'
  | 'hologram'
  | 'pixelate'
  | 'invertColors'
  | 'skinSmooth'
  | 'whiten'
  | 'slimFace'
  | 'bigEyes'
  | 'fog'
  | 'sunlight'
  | 'rain'
  | 'night'

export type FilterCategory = 'vintage' | 'glitch' | 'stylized' | 'creative' | 'beauty' | 'atmosphere'

export interface Preset {
  id: string
  name: string
  filters: Filter[]
}

export interface HistoryState {
  filters: Filter[]
  timestamp: number
}

export interface EditorState {
  originalImage: HTMLImageElement | null
  currentImage: HTMLImageElement | null
  filters: Filter[]
  history: HistoryState[]
  historyIndex: number
  isComparing: boolean
}
