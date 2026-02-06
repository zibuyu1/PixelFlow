export function applyWatercolor(imageData: ImageData, params: { intensity: number; seed?: number }): ImageData {
  const { data, width, height } = imageData
  const intensity = Math.max(0, Math.min(1, params.intensity))

  // 复制图像数据
  const newData = new ImageData(new Uint8ClampedArray(data), width, height)
  const newDataArray = newData.data

  // 应用水彩效果 - 增强版实现
  const blurRadius = Math.floor(2 + intensity * 2)
  const step = Math.max(1, Math.floor(blurRadius / 2))
  const colorVariation = intensity * 10 // 减少颜色变化，使效果更柔和

  for (let y = blurRadius; y < height - blurRadius; y += step) {
    for (let x = blurRadius; x < width - blurRadius; x += step) {
      let r = 0, g = 0, b = 0, count = 0

      // 简单的模糊效果
      for (let dy = -blurRadius; dy <= blurRadius; dy += step) {
        for (let dx = -blurRadius; dx <= blurRadius; dx += step) {
          const idx = ((y + dy) * width + (x + dx)) * 4
          r += data[idx]
          g += data[idx + 1]
          b += data[idx + 2]
          count++
        }
      }

      // 计算平均颜色
      if (count > 0) {
        r = r / count
        g = g / count
        b = b / count

        // 增强水彩效果
        // 1. 降低饱和度，使颜色更柔和
        const saturationReduction = 1 - intensity * 0.3
        const gray = 0.299 * r + 0.587 * g + 0.114 * b
        r = gray + (r - gray) * saturationReduction
        g = gray + (g - gray) * saturationReduction
        b = gray + (b - gray) * saturationReduction

        // 2. 增加亮度，使效果更透明
        const brightnessBoost = 1 + intensity * 0.2
        r *= brightnessBoost
        g *= brightnessBoost
        b *= brightnessBoost

        // 3. 添加轻微的颜色变化，模拟水彩的扩散效果
        r += (Math.random() - 0.5) * colorVariation
        g += (Math.random() - 0.5) * colorVariation
        b += (Math.random() - 0.5) * colorVariation

        // 限制值范围
        r = Math.max(0, Math.min(255, r))
        g = Math.max(0, Math.min(255, g))
        b = Math.max(0, Math.min(255, b))

        // 填充一个区域
        for (let fy = Math.max(0, y - step); fy < Math.min(height, y + step); fy++) {
          for (let fx = Math.max(0, x - step); fx < Math.min(width, x + step); fx++) {
            // 为每个填充点添加轻微的变化，增强水彩的透明感
            const localR = r + (Math.random() - 0.5) * colorVariation * 0.5
            const localG = g + (Math.random() - 0.5) * colorVariation * 0.5
            const localB = b + (Math.random() - 0.5) * colorVariation * 0.5

            const idx = (fy * width + fx) * 4
            newDataArray[idx] = Math.max(0, Math.min(255, localR))
            newDataArray[idx + 1] = Math.max(0, Math.min(255, localG))
            newDataArray[idx + 2] = Math.max(0, Math.min(255, localB))
            // 轻微降低透明度，增强水彩的通透感
            newDataArray[idx + 3] = Math.max(0, Math.min(255, data[idx + 3] * (1 - intensity * 0.1)))
          }
        }
      }
    }
  }

  return newData
}
