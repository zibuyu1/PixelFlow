export function applyBasicAdjustment(imageData: ImageData, params: {
  intensity: number;
  saturation?: number;
  contrast?: number;
  shadows?: number;
  highlights?: number;
  temperature?: number;
  tint?: number;
}): ImageData {
  const { data } = imageData
  const intensity = params.intensity
  
  // 获取参数，使用默认值如果未提供
  const saturation = (params.saturation || 0) / 100 * intensity
  const contrast = (params.contrast || 0) / 100 * intensity
  const shadows = (params.shadows || 0) / 100 * intensity
  const highlights = (params.highlights || 0) / 100 * intensity
  const temperature = (params.temperature || 0) / 100 * intensity
  const tint = (params.tint || 0) / 100 * intensity

  for (let i = 0; i < data.length; i += 4) {
    let r = data[i] / 255
    let g = data[i + 1] / 255
    let b = data[i + 2] / 255

    // 1. 饱和度调整
    if (saturation !== 0) {
      const gray = 0.299 * r + 0.587 * g + 0.114 * b
      r = r + (gray - r) * (-saturation)
      g = g + (gray - g) * (-saturation)
      b = b + (gray - b) * (-saturation)
    }

    // 2. 对比度调整
    if (contrast !== 0) {
      const factor = (259 * (contrast * 255 + 255)) / (255 * (259 - contrast * 255))
      r = factor * (r - 0.5) + 0.5
      g = factor * (g - 0.5) + 0.5
      b = factor * (b - 0.5) + 0.5
    }

    // 3. 阴影和高光调整
    if (shadows !== 0 || highlights !== 0) {
      // 计算亮度值
      const lightness = (Math.max(r, g, b) + Math.min(r, g, b)) / 2
      
      // 阴影调整（亮度较低的区域）
      if (shadows !== 0 && lightness < 0.5) {
        const shadowFactor = 1 + shadows * (0.5 - lightness) * 2
        r *= shadowFactor
        g *= shadowFactor
        b *= shadowFactor
      }
      
      // 高光调整（亮度较高的区域）
      if (highlights !== 0 && lightness > 0.5) {
        const highlightFactor = 1 + highlights * (lightness - 0.5) * 2
        r *= highlightFactor
        g *= highlightFactor
        b *= highlightFactor
      }
    }

    // 4. 色温调整
    if (temperature !== 0) {
      // 增加红色和绿色，减少蓝色，模拟黄色调
      r += temperature * 0.1
      g += temperature * 0.05
      b -= temperature * 0.05
    }

    // 5. 色调调整
    if (tint !== 0) {
      // 轻微调整色调，模拟绿色或洋红色调
      if (tint > 0) {
        // 偏绿色调
        g += tint * 0.05
        r -= tint * 0.025
        b -= tint * 0.025
      } else {
        // 偏洋红色调
        r += Math.abs(tint) * 0.05
        g -= Math.abs(tint) * 0.025
        b += Math.abs(tint) * 0.025
      }
    }

    // 确保颜色值在有效范围内
    r = Math.max(0, Math.min(1, r))
    g = Math.max(0, Math.min(1, g))
    b = Math.max(0, Math.min(1, b))

    // 将颜色值转换回 0-255 范围
    data[i] = r * 255
    data[i + 1] = g * 255
    data[i + 2] = b * 255
  }

  return imageData
}
