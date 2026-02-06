export function applyScanlines(imageData: ImageData, params: { intensity: number }): ImageData {
  const { data, width, height } = imageData
  const intensity = params.intensity

  for (let y = 0; y < height; y++) {
    if (y % 2 === 0) {
      for (let x = 0; x < width; x++) {
        const i = (y * width + x) * 4
        const factor = 1 - intensity * 0.5
        data[i] = data[i] * factor
        data[i + 1] = data[i + 1] * factor
        data[i + 2] = data[i + 2] * factor
      }
    }
  }

  return imageData
}
