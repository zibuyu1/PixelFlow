export function applyVignette(imageData: ImageData, params: { intensity: number }): ImageData {
  const { data, width, height } = imageData
  const intensity = params.intensity

  const centerX = width / 2
  const centerY = height / 2
  const maxDist = Math.sqrt(centerX * centerX + centerY * centerY)

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4

      const dx = x - centerX
      const dy = y - centerY
      const dist = Math.sqrt(dx * dx + dy * dy)
      const factor = 1 - (dist / maxDist) * intensity

      data[i] = data[i] * factor
      data[i + 1] = data[i + 1] * factor
      data[i + 2] = data[i + 2] * factor
    }
  }

  return imageData
}
