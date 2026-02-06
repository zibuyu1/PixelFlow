export function applyRgbSplit(imageData: ImageData, params: { intensity: number }): ImageData {
  const { data, width, height } = imageData
  const intensity = params.intensity
  const offset = Math.floor(intensity * 20)

  const copy = new Uint8ClampedArray(data)

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4

      const redX = Math.min(width - 1, x + offset)
      const redI = (y * width + redX) * 4

      const blueX = Math.max(0, x - offset)
      const blueI = (y * width + blueX) * 4

      data[i] = copy[redI]
      data[i + 2] = copy[blueI + 2]
    }
  }

  return imageData
}
