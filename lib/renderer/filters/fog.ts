

export function applyFog(imageData: ImageData, params: { intensity: number }): ImageData {
  const { width, height, data } = imageData
  const newData = new Uint8ClampedArray(data)
  const { intensity } = params

  // 计算雾的浓度
  const fogIntensity = intensity
  const fogColor = { r: 200, g: 210, b: 220 } // 淡蓝色雾

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const index = (y * width + x) * 4
      const r = data[index]
      const g = data[index + 1]
      const b = data[index + 2]

      // 基于距离的雾效 - 越远的地方雾越浓
      const distance = Math.sqrt((x - width/2) ** 2 + (y - height/2) ** 2) / Math.sqrt((width/2) ** 2 + (height/2) ** 2)
      const fogAmount = fogIntensity * (0.5 + 0.5 * distance)

      // 混合原始颜色和雾颜色
      const newR = r * (1 - fogAmount) + fogColor.r * fogAmount
      const newG = g * (1 - fogAmount) + fogColor.g * fogAmount
      const newB = b * (1 - fogAmount) + fogColor.b * fogAmount

      // 限制值范围
      newData[index] = Math.max(0, Math.min(255, newR))
      newData[index + 1] = Math.max(0, Math.min(255, newG))
      newData[index + 2] = Math.max(0, Math.min(255, newB))
      newData[index + 3] = data[index + 3] // 保持透明度
    }
  }

  return new ImageData(newData, width, height)
}
