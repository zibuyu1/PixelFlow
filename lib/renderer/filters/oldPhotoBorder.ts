export function applyOldPhotoBorder(imageData: ImageData, params: { intensity: number }): ImageData {
  const { data, width, height } = imageData
  const intensity = params.intensity

  // 计算边框大小
  const borderSize = Math.floor(Math.min(width, height) * 0.1 * intensity)

  // 为图像添加边框效果
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4

      // 检查是否在边框区域
      const isBorder = x < borderSize || x >= width - borderSize || y < borderSize || y >= height - borderSize

      if (isBorder) {
        // 计算距离边框的距离，用于创建渐变效果
        const dx = Math.min(x, width - 1 - x)
        const dy = Math.min(y, height - 1 - y)
        const distance = Math.min(dx, dy)
        const borderIntensity = 1 - distance / borderSize

        // 为边框区域添加暗色调
        const darkenFactor = 1 - 0.7 * borderIntensity * intensity
        data[i] *= darkenFactor
        data[i + 1] *= darkenFactor
        data[i + 2] *= darkenFactor
      }
    }
  }

  return imageData
}
