export function applyVintageTone(imageData: ImageData, params: { intensity: number }): ImageData {
  const { data } = imageData
  const intensity = params.intensity

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i]
    const g = data[i + 1]
    const b = data[i + 2]

    // 创建复古色调效果：增加红色和黄色，减少蓝色
    const newR = Math.min(255, r + 20 * intensity)
    const newG = Math.min(255, g + 10 * intensity)
    const newB = Math.max(0, b - 20 * intensity)

    data[i] = r + (newR - r) * intensity
    data[i + 1] = g + (newG - g) * intensity
    data[i + 2] = b + (newB - b) * intensity
  }

  return imageData
}
