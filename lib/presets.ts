import { Preset } from '@/types'

export const presets: Preset[] = [
  {
    id: 'oldPhoto',
    name: 'Old Photo',
    filters: [
      {
        id: 'basicAdjustment',
        type: 'basicAdjustment',
        name: 'Basic Adjustment',
        category: 'vintage',
        params: {
          intensity: 1.0,
          saturation: -25,
          contrast: -8,
          shadows: 15,
          highlights: -10,
          temperature: 15,
          tint: 0
        },
        enabled: true
      },
      {
        id: 'sepia',
        type: 'sepia',
        name: 'Sepia',
        category: 'vintage',
        params: { intensity: 0.6 },
        enabled: true
      },
      {
        id: 'grain',
        type: 'grain',
        name: 'Film Grain',
        category: 'vintage',
        params: { intensity: 0, seed: 0 },
        enabled: true
      },
      {
        id: 'vignette',
        type: 'vignette',
        name: 'Vignette',
        category: 'vintage',
        params: { intensity: 0.4 },
        enabled: true
      },
      {
        id: 'scratch',
        type: 'scratch',
        name: 'Film Scratch',
        category: 'vintage',
        params: { intensity: 0, seed: 0 },
        enabled: true
      },
      {
        id: 'oldPhotoBorder',
        type: 'oldPhotoBorder',
        name: 'Old Photo Border',
        category: 'vintage',
        params: { intensity: 0.4 },
        enabled: true
      }
    ]
  },
  {
    id: 'blackAndWhiteVintage',
    name: 'B&W Vintage',
    filters: [
      {
        id: 'basicAdjustment',
        type: 'basicAdjustment',
        name: 'Basic Adjustment',
        category: 'vintage',
        params: {
          intensity: 1.0,
          saturation: -30,
          contrast: -5,
          shadows: 10,
          highlights: -15,
          temperature: 5,
          tint: 0
        },
        enabled: true
      },
      {
        id: 'blackAndWhite',
        type: 'blackAndWhite',
        name: 'Black & White',
        category: 'vintage',
        params: { intensity: 1.0 },
        enabled: true
      },
      {
        id: 'grain',
        type: 'grain',
        name: 'Film Grain',
        category: 'vintage',
        params: { intensity: 0, seed: 0 },
        enabled: true
      },
      {
        id: 'vignette',
        type: 'vignette',
        name: 'Vignette',
        category: 'vintage',
        params: { intensity: 0.5 },
        enabled: true
      },
      {
        id: 'scratch',
        type: 'scratch',
        name: 'Film Scratch',
        category: 'vintage',
        params: { intensity: 0, seed: 0 },
        enabled: true
      },
      {
        id: 'oldPhotoBorder',
        type: 'oldPhotoBorder',
        name: 'Old Photo Border',
        category: 'vintage',
        params: { intensity: 0.5 },
        enabled: true
      }
    ]
  },
  {
    id: 'fadedColor',
    name: 'Faded Color',
    filters: [
      {
        id: 'basicAdjustment',
        type: 'basicAdjustment',
        name: 'Basic Adjustment',
        category: 'vintage',
        params: {
          intensity: 1.0,
          saturation: -20,
          contrast: -10,
          shadows: 20,
          highlights: -5,
          temperature: 10,
          tint: 5
        },
        enabled: true
      },
      {
        id: 'fade',
        type: 'fade',
        name: 'Fade Effect',
        category: 'vintage',
        params: { intensity: 0.6 },
        enabled: true
      },
      {
        id: 'grain',
        type: 'grain',
        name: 'Film Grain',
        category: 'vintage',
        params: { intensity: 0, seed: 0 },
        enabled: true
      },
      {
        id: 'vignette',
        type: 'vignette',
        name: 'Vignette',
        category: 'vintage',
        params: { intensity: 0.3 },
        enabled: true
      }
    ]
  },
  {
    id: 'antiquePhoto',
    name: 'Antique Photo',
    filters: [
      {
        id: 'basicAdjustment',
        type: 'basicAdjustment',
        name: 'Basic Adjustment',
        category: 'vintage',
        params: {
          intensity: 1.0,
          saturation: -35,
          contrast: -12,
          shadows: 20,
          highlights: -20,
          temperature: -5,
          tint: 0
        },
        enabled: true
      },
      {
        id: 'blackAndWhite',
        type: 'blackAndWhite',
        name: 'Black & White',
        category: 'vintage',
        params: { intensity: 0.9 },
        enabled: true
      },
      {
        id: 'grain',
        type: 'grain',
        name: 'Film Grain',
        category: 'vintage',
        params: { intensity: 0, seed: 0 },
        enabled: true
      },
      {
        id: 'vignette',
        type: 'vignette',
        name: 'Vignette',
        category: 'vintage',
        params: { intensity: 0.6 },
        enabled: true
      },
      {
        id: 'scratch',
        type: 'scratch',
        name: 'Film Scratch',
        category: 'vintage',
        params: { intensity: 0, seed: 0 },
        enabled: true
      },
      {
        id: 'oldPhotoBorder',
        type: 'oldPhotoBorder',
        name: 'Old Photo Border',
        category: 'vintage',
        params: { intensity: 0.6 },
        enabled: true
      }
    ]
  },
  {
    id: 'japaneseFresh',
    name: 'Japanese Fresh',
    filters: [
      {
        id: 'basicAdjustment',
        type: 'basicAdjustment',
        name: 'Basic Adjustment',
        category: 'vintage',
        params: {
          intensity: 1.0,
          saturation: 10,
          contrast: 5,
          shadows: -10,
          highlights: 15,
          temperature: -10,
          tint: 5
        },
        enabled: true
      },
      {
        id: 'fade',
        type: 'fade',
        name: 'Fade Effect',
        category: 'vintage',
        params: { intensity: 0.3 },
        enabled: true
      }
    ]
  },
  {
    id: 'cinematic',
    name: 'Cinematic',
    filters: [
      {
        id: 'basicAdjustment',
        type: 'basicAdjustment',
        name: 'Basic Adjustment',
        category: 'vintage',
        params: {
          intensity: 1.0,
          saturation: -15,
          contrast: 20,
          shadows: 25,
          highlights: -20,
          temperature: 5,
          tint: 0
        },
        enabled: true
      },
      {
        id: 'vignette',
        type: 'vignette',
        name: 'Vignette',
        category: 'vintage',
        params: { intensity: 0.7 },
        enabled: true
      }
    ]
  },
  {
    id: 'dreamy',
    name: 'Dreamy',
    filters: [
      {
        id: 'basicAdjustment',
        type: 'basicAdjustment',
        name: 'Basic Adjustment',
        category: 'vintage',
        params: {
          intensity: 1.0,
          saturation: 15,
          contrast: -5,
          shadows: 10,
          highlights: -5,
          temperature: 0,
          tint: 15
        },
        enabled: true
      },
      {
        id: 'fade',
        type: 'fade',
        name: 'Fade Effect',
        category: 'vintage',
        params: { intensity: 0.4 },
        enabled: true
      }
    ]
  },
  {
    id: 'vintageBlue',
    name: 'Vintage Blue',
    filters: [
      {
        id: 'basicAdjustment',
        type: 'basicAdjustment',
        name: 'Basic Adjustment',
        category: 'vintage',
        params: {
          intensity: 1.0,
          saturation: -20,
          contrast: -5,
          shadows: 15,
          highlights: -10,
          temperature: -20,
          tint: -5
        },
        enabled: true
      },
      {
        id: 'fade',
        type: 'fade',
        name: 'Fade Effect',
        category: 'vintage',
        params: { intensity: 0.5 },
        enabled: true
      },
      {
        id: 'vignette',
        type: 'vignette',
        name: 'Vignette',
        category: 'vintage',
        params: { intensity: 0.4 },
        enabled: true
      }
    ]
  },
  {
    id: 'modernClean',
    name: 'Modern',
    filters: [
      {
        id: 'basicAdjustment',
        type: 'basicAdjustment',
        name: 'Basic Adjustment',
        category: 'vintage',
        params: {
          intensity: 1.0,
          saturation: 0,
          contrast: 15,
          shadows: -5,
          highlights: -5,
          temperature: 0,
          tint: 0
        },
        enabled: true
      }
    ]
  },
  {
    id: 'fashionPop',
    name: 'Fashion Pop',
    filters: [
      {
        id: 'basicAdjustment',
        type: 'basicAdjustment',
        name: 'Basic Adjustment',
        category: 'vintage',
        params: {
          intensity: 1.0,
          saturation: 25,
          contrast: 10,
          shadows: -10,
          highlights: -5,
          temperature: 5,
          tint: 5
        },
        enabled: true
      }
    ]
  },
  {
    id: 'techCyber',
    name: 'Tech Cyber',
    filters: [
      {
        id: 'basicAdjustment',
        type: 'basicAdjustment',
        name: 'Basic Adjustment',
        category: 'vintage',
        params: {
          intensity: 1.0,
          saturation: 30,
          contrast: 25,
          shadows: 10,
          highlights: -15,
          temperature: -15,
          tint: 20
        },
        enabled: true
      }
    ]
  },
  {
    id: 'warmSunset',
    name: 'Warm Sunset',
    filters: [
      {
        id: 'basicAdjustment',
        type: 'basicAdjustment',
        name: 'Basic Adjustment',
        category: 'vintage',
        params: {
          intensity: 1.0,
          saturation: 20,
          contrast: 10,
          shadows: 15,
          highlights: -10,
          temperature: 25,
          tint: 10
        },
        enabled: true
      }
    ]
  },
  {
    id: 'moodyDark',
    name: 'Moody Dark',
    filters: [
      {
        id: 'basicAdjustment',
        type: 'basicAdjustment',
        name: 'Basic Adjustment',
        category: 'vintage',
        params: {
          intensity: 1.0,
          saturation: -30,
          contrast: 20,
          shadows: 30,
          highlights: -25,
          temperature: 5,
          tint: 0
        },
        enabled: true
      },
      {
        id: 'vignette',
        type: 'vignette',
        name: 'Vignette',
        category: 'vintage',
        params: { intensity: 0.8 },
        enabled: true
      }
    ]
  },
  {
    id: 'softPastel',
    name: 'Soft Pastel',
    filters: [
      {
        id: 'basicAdjustment',
        type: 'basicAdjustment',
        name: 'Basic Adjustment',
        category: 'vintage',
        params: {
          intensity: 1.0,
          saturation: 10,
          contrast: -10,
          shadows: 5,
          highlights: 5,
          temperature: 0,
          tint: 10
        },
        enabled: true
      },
      {
        id: 'fade',
        type: 'fade',
        name: 'Fade Effect',
        category: 'vintage',
        params: { intensity: 0.3 },
        enabled: true
      }
    ]
  }
]
