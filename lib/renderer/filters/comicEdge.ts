export function applyComicEdge(imageData: ImageData, params: { intensity: number }): ImageData {
  const { data, width, height } = imageData
  const intensity = params.intensity

  const copy = new Uint8ClampedArray(data)

  const sobelX = [-1, 0, 1, -2, 0, 2, -1, 0, 1]
  const sobelY = [-1, -2, -1, 0, 0, 0, 1, 2, 1]

  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const i = (y * width + x) * 4

      let gx = 0
      let gy = 0

      for (let ky = -1; ky <= 1; ky++) {
        for (let kx = -1; kx <= 1; kx++) {
          const ki = ((y + ky) * width + (x + kx)) * 4
          const gray = (copy[ki] + copy[ki + 1] + copy[ki + 2]) / 3
          const idx = (ky + 1) * 3 + (kx + 1)

          gx += gray * sobelX[idx]
          gy += gray * sobelY[idx]
        }
      }

      const magnitude = Math.sqrt(gx * gx + gy * gy)
      const edge = magnitude > 30 * intensity ? 0 : 255

      data[i] = edge
      data[i + 1] = edge
      data[i + 2] = edge
    }
  }

  return imageData
}
