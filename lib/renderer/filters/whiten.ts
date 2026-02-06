

export function applyWhiten(imageData: ImageData, params: { intensity: number }): ImageData {
  const { width, height, data } = imageData
  const newData = new Uint8ClampedArray(data)
  const { intensity } = params

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const index = (y * width + x) * 4
      const r = data[index]
      const g = data[index + 1]
      const b = data[index + 2]

      // 简单的皮肤检测 - 基于颜色范围
      const isSkin = r > 95 && g > 40 && b > 20 && 
                    r > g && r > b && 
                    Math.abs(r - g) > 15

      if (isSkin) {
        // 对皮肤区域应用美白效果
        const whitenFactor = intensity
        const lightenAmount = 50 * whitenFactor

        const newR = r + lightenAmount
        const newG = g + lightenAmount * 0.8
        const newB = b + lightenAmount * 0.6

        // 限制值范围
        newData[index] = Math.max(0, Math.min(255, newR))
        newData[index + 1] = Math.max(0, Math.min(255, newG))
        newData[index + 2] = Math.max(0, Math.min(255, newB))
      } else {
        // 非皮肤区域保持原样
        newData[index] = r
        newData[index + 1] = g
        newData[index + 2] = b
      }

      newData[index + 3] = data[index + 3] // 保持透明度
    }
  }

  return new ImageData(newData, width, height)
}
