export function applyBlackAndWhite(imageData: ImageData, params: { intensity: number }): ImageData {
  const { data } = imageData
  const intensity = params.intensity

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i]
    const g = data[i + 1]
    const b = data[i + 2]

    // 计算灰度值（使用标准的亮度公式）
    const gray = 0.299 * r + 0.587 * g + 0.114 * b

    // 混合原始颜色和灰度值，创建黑白效果
    data[i] = r + (gray - r) * intensity
    data[i + 1] = g + (gray - g) * intensity
    data[i + 2] = b + (gray - b) * intensity
  }

  return imageData
}
