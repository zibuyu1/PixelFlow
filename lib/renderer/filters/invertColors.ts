export function applyInvertColors(imageData: ImageData, params: { intensity: number }): ImageData {
  const { width, height, data } = imageData
  const newData = new Uint8ClampedArray(data)
  const { intensity } = params

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const index = (y * width + x) * 4
      const r = data[index]
      const g = data[index + 1]
      const b = data[index + 2]

      // 计算反转颜色
      const invertedR = 255 - r
      const invertedG = 255 - g
      const invertedB = 255 - b

      // 直接应用反转颜色
      newData[index] = invertedR
      newData[index + 1] = invertedG
      newData[index + 2] = invertedB
      newData[index + 3] = data[index + 3] // 保持透明度
    }
  }

  return new ImageData(newData, width, height)
}