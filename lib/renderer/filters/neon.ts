

export function applyNeon(imageData: ImageData, params: { intensity: number }): ImageData {
  const { width, height, data } = imageData
  const newData = new Uint8ClampedArray(data)
  const { intensity } = params

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const index = (y * width + x) * 4
      const r = data[index]
      const g = data[index + 1]
      const b = data[index + 2]

      // 增强对比度和饱和度
      const saturationBoost = 1 + intensity * 0.5
      const contrastBoost = 1 + intensity * 0.3

      // 计算灰度
      const gray = 0.299 * r + 0.587 * g + 0.114 * b

      // 应用霓虹效果 - 增强边缘
      let newR = r * saturationBoost
      let newG = g * saturationBoost
      let newB = b * saturationBoost

      // 边缘检测和增强
      if (x > 0 && x < width - 1 && y > 0 && y < height - 1) {
        const neighbors = [
          (y - 1) * width + (x - 1),
          (y - 1) * width + x,
          (y - 1) * width + (x + 1),
          y * width + (x - 1),
          y * width + (x + 1),
          (y + 1) * width + (x - 1),
          (y + 1) * width + x,
          (y + 1) * width + (x + 1)
        ]

        let edgeSum = 0
        for (const neighbor of neighbors) {
          const neighborIndex = neighbor * 4
          const neighborGray = 0.299 * data[neighborIndex] + 0.587 * data[neighborIndex + 1] + 0.114 * data[neighborIndex + 2]
          edgeSum += Math.abs(gray - neighborGray)
        }

        const edgeStrength = edgeSum / 8 / 255
        if (edgeStrength > 0.1) {
          // 为边缘添加霓虹色
          const neonStrength = edgeStrength * intensity
          newR = Math.max(r, 200 * neonStrength)
          newG = Math.max(g, 100 * neonStrength)
          newB = Math.max(b, 255 * neonStrength)
        }
      }

      // 应用对比度增强
      newR = ((newR / 255 - 0.5) * contrastBoost + 0.5) * 255
      newG = ((newG / 255 - 0.5) * contrastBoost + 0.5) * 255
      newB = ((newB / 255 - 0.5) * contrastBoost + 0.5) * 255

      // 限制值范围
      newData[index] = Math.max(0, Math.min(255, newR))
      newData[index + 1] = Math.max(0, Math.min(255, newG))
      newData[index + 2] = Math.max(0, Math.min(255, newB))
      newData[index + 3] = data[index + 3] // 保持透明度
    }
  }

  return new ImageData(newData, width, height)
}
