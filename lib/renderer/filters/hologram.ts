

export function applyHologram(imageData: ImageData, params: { intensity: number }): ImageData {
  const { width, height, data } = imageData
  const newData = new Uint8ClampedArray(data)
  const { intensity } = params

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const index = (y * width + x) * 4
      const r = data[index]
      const g = data[index + 1]
      const b = data[index + 2]

      // 计算全息效果
      const hologramStrength = intensity

      // 添加彩虹色偏移 - 重新设计
      const offset1 = Math.sin(x * 0.01 + y * 0.01) * 20 * hologramStrength
      const offset2 = Math.cos(x * 0.015 + y * 0.015) * 15 * hologramStrength
      const rainbowShift = Math.sin(x * 0.02 + y * 0.02 + offset1 + offset2) * 100 * hologramStrength

      // 调整颜色 - 重新设计
      let newR = r + rainbowShift
      let newG = g + Math.sin(x * 0.02 + y * 0.02 + offset1) * 80 * hologramStrength
      let newB = b + Math.cos(x * 0.02 + y * 0.02 + offset2) * 80 * hologramStrength

      // 添加光效
      const lightEffect = Math.sin(x * 0.03 + y * 0.03) * 50 * hologramStrength
      newR += lightEffect
      newG += lightEffect * 0.8
      newB += lightEffect * 1.2

      // 添加半透明效果
      const alpha = 255 * (1 - hologramStrength * 0.3)

      // 添加网格线效果 - 减少密度
      const gridSize = 30
      if ((x % gridSize < 1 || y % gridSize < 1) && hologramStrength > 0.4) {
        const gridBrightness = 150 * hologramStrength
        newR = Math.max(newR, gridBrightness)
        newG = Math.max(newG, gridBrightness)
        newB = Math.max(newB, gridBrightness + 50)
      }

      // 增强对比度
      const contrastBoost = 1 + hologramStrength * 0.6
      newR = ((newR / 255 - 0.5) * contrastBoost + 0.5) * 255
      newG = ((newG / 255 - 0.5) * contrastBoost + 0.5) * 255
      newB = ((newB / 255 - 0.5) * contrastBoost + 0.5) * 255

      // 限制值范围
      newData[index] = Math.max(0, Math.min(255, newR))
      newData[index + 1] = Math.max(0, Math.min(255, newG))
      newData[index + 2] = Math.max(0, Math.min(255, newB))
      newData[index + 3] = Math.max(0, Math.min(255, alpha))
    }
  }

  return new ImageData(newData, width, height)
}
