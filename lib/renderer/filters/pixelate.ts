

export function applyPixelate(imageData: ImageData, params: { intensity: number }): ImageData {
  const { width, height, data } = imageData
  const newData = new Uint8ClampedArray(data)
  const { intensity } = params

  // 计算像素块大小
  const blockSize = Math.max(1, Math.floor(intensity * 20))

  for (let y = 0; y < height; y += blockSize) {
    for (let x = 0; x < width; x += blockSize) {
      // 计算块内平均颜色
      let totalR = 0
      let totalG = 0
      let totalB = 0
      let count = 0

      for (let by = 0; by < blockSize && y + by < height; by++) {
        for (let bx = 0; bx < blockSize && x + bx < width; bx++) {
          const index = ((y + by) * width + (x + bx)) * 4
          totalR += data[index]
          totalG += data[index + 1]
          totalB += data[index + 2]
          count++
        }
      }

      // 计算平均颜色
      const avgR = totalR / count
      const avgG = totalG / count
      const avgB = totalB / count

      // 填充块内所有像素为平均颜色
      for (let by = 0; by < blockSize && y + by < height; by++) {
        for (let bx = 0; bx < blockSize && x + bx < width; bx++) {
          const index = ((y + by) * width + (x + bx)) * 4
          newData[index] = avgR
          newData[index + 1] = avgG
          newData[index + 2] = avgB
          newData[index + 3] = data[index + 3] // 保持透明度
        }
      }
    }
  }

  return new ImageData(newData, width, height)
}
