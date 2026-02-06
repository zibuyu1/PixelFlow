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

      // 使用intensity控制反转效果强度
      newData[index] = r + (invertedR - r) * intensity
      newData[index + 1] = g + (invertedG - g) * intensity
      newData[index + 2] = b + (invertedB - b) * intensity
      newData[index + 3] = data[index + 3] // 保持透明度
    }
  }

  return new ImageData(newData, width, height)
}