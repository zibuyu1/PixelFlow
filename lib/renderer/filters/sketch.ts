export function applySketch(imageData: ImageData, params: { intensity: number }): ImageData {
  const { data, width, height } = imageData
  const intensity = params.intensity

  const copy = new Uint8ClampedArray(data)

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4

      const gray = (copy[i] + copy[i + 1] + copy[i + 2]) / 3

      const neighborX = Math.min(width - 1, x + 1)
      const neighborY = Math.min(height - 1, y + 1)
      const ni = (neighborY * width + neighborX) * 4
      const neighborGray = (copy[ni] + copy[ni + 1] + copy[ni + 2]) / 3

      const diff = Math.abs(gray - neighborGray)
      const inverted = 255 - diff * intensity * 2

      data[i] = inverted
      data[i + 1] = inverted
      data[i + 2] = inverted
    }
  }

  return imageData
}
