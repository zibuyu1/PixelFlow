export function applySepia(imageData: ImageData, params: { intensity: number }): ImageData {
  const { data } = imageData
  const intensity = params.intensity

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i]
    const g = data[i + 1]
    const b = data[i + 2]

    const newR = Math.min(255, r * 0.393 + g * 0.769 + b * 0.189)
    const newG = Math.min(255, r * 0.349 + g * 0.686 + b * 0.168)
    const newB = Math.min(255, r * 0.272 + g * 0.534 + b * 0.131)

    data[i] = r + (newR - r) * intensity
    data[i + 1] = g + (newG - g) * intensity
    data[i + 2] = b + (newB - b) * intensity
  }

  return imageData
}
