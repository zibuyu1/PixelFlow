export function applyOilPaint(imageData: ImageData, params: { intensity: number; seed?: number }): ImageData {
  const { data, width, height } = imageData
  const intensity = Math.max(0, Math.min(1, params.intensity))

  // 复制图像数据
  const newData = new ImageData(new Uint8ClampedArray(data), width, height)
  const newDataArray = newData.data

  // 应用油画效果 - 增强版实现
  const brushSize = Math.floor(2 + intensity * 3)
  const step = Math.max(1, Math.floor(brushSize / 2))

  for (let y = brushSize; y < height - brushSize; y += step) {
    for (let x = brushSize; x < width - brushSize; x += step) {
      // 颜色采样
      let r = 0, g = 0, b = 0, count = 0

      // 采样周围像素
      for (let dy = -brushSize; dy <= brushSize; dy += step) {
        for (let dx = -brushSize; dx <= brushSize; dx += step) {
          const distance = Math.sqrt(dx * dx + dy * dy)
          if (distance <= brushSize) {
            const idx = ((y + dy) * width + (x + dx)) * 4
            r += data[idx]
            g += data[idx + 1]
            b += data[idx + 2]
            count++
          }
        }
      }

      // 计算平均颜色
      if (count > 0) {
        r = r / count
        g = g / count
        b = b / count

        // 增强油画效果
        // 1. 增加饱和度
        const saturationBoost = 1 + intensity * 0.5
        const gray = 0.299 * r + 0.587 * g + 0.114 * b
        r = gray + (r - gray) * saturationBoost
        g = gray + (g - gray) * saturationBoost
        b = gray + (b - gray) * saturationBoost

        // 2. 增加对比度
        const contrastBoost = 1 + intensity * 0.3
        r = ((r / 255 - 0.5) * contrastBoost + 0.5) * 255
        g = ((g / 255 - 0.5) * contrastBoost + 0.5) * 255
        b = ((b / 255 - 0.5) * contrastBoost + 0.5) * 255

        // 3. 模拟笔触效果 - 添加一些随机变化
        const brushVariation = intensity * 15
        r += (Math.random() - 0.5) * brushVariation
        g += (Math.random() - 0.5) * brushVariation
        b += (Math.random() - 0.5) * brushVariation

        // 限制值范围
        r = Math.max(0, Math.min(255, r))
        g = Math.max(0, Math.min(255, g))
        b = Math.max(0, Math.min(255, b))

        // 填充一个区域
        for (let fy = Math.max(0, y - step); fy < Math.min(height, y + step); fy++) {
          for (let fx = Math.max(0, x - step); fx < Math.min(width, x + step); fx++) {
            // 为每个填充点添加轻微的变化，增强笔触感
            const localR = r + (Math.random() - 0.5) * brushVariation * 0.5
            const localG = g + (Math.random() - 0.5) * brushVariation * 0.5
            const localB = b + (Math.random() - 0.5) * brushVariation * 0.5

            const idx = (fy * width + fx) * 4
            newDataArray[idx] = Math.max(0, Math.min(255, localR))
            newDataArray[idx + 1] = Math.max(0, Math.min(255, localG))
            newDataArray[idx + 2] = Math.max(0, Math.min(255, localB))
            newDataArray[idx + 3] = data[idx + 3]
          }
        }
      }
    }
  }

  return newData
}
