

export function applySunlight(imageData: ImageData, params: { intensity: number }): ImageData {
  const { width, height, data } = imageData
  const newData = new Uint8ClampedArray(data)
  const { intensity } = params

  // 阳光效果参数
  const sunlightIntensity = intensity
  const sunlightColor = { r: 255, g: 240, b: 200 } // 暖黄色阳光
  const sunlightCenter = { x: width * 0.2, y: height * 0.2 } // 左上角光源

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const index = (y * width + x) * 4
      const r = data[index]
      const g = data[index + 1]
      const b = data[index + 2]

      // 计算与光源的距离
      const dx = x - sunlightCenter.x
      const dy = y - sunlightCenter.y
      const distance = Math.sqrt(dx * dx + dy * dy)
      
      // 计算阳光强度 - 越靠近光源越强
      const maxDistance = Math.sqrt((width - sunlightCenter.x) ** 2 + (height - sunlightCenter.y) ** 2)
      const sunlightAmount = sunlightIntensity * (1 - distance / maxDistance)

      // 混合原始颜色和阳光颜色
      const newR = r + sunlightColor.r * sunlightAmount * 0.5
      const newG = g + sunlightColor.g * sunlightAmount * 0.5
      const newB = b + sunlightColor.b * sunlightAmount * 0.3

      // 限制值范围
      newData[index] = Math.max(0, Math.min(255, newR))
      newData[index + 1] = Math.max(0, Math.min(255, newG))
      newData[index + 2] = Math.max(0, Math.min(255, newB))
      newData[index + 3] = data[index + 3] // 保持透明度
    }
  }

  return new ImageData(newData, width, height)
}
