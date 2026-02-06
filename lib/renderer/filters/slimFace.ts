

export function applySlimFace(imageData: ImageData, params: { intensity: number }): ImageData {
  const { width, height, data } = imageData
  const newData = new Uint8ClampedArray(data)
  const { intensity } = params

  // 这里实现一个简单的瘦脸效果
  // 注意：实际的瘦脸效果需要更复杂的面部检测和变形算法
  // 这里只是一个基于图像中心的简单变形

  const centerX = width / 2
  const centerY = height / 2
  const faceRadius = Math.min(width, height) / 4
  const slimFactor = intensity * 0.2

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const index = (y * width + x) * 4

      // 计算与中心的距离
      const dx = x - centerX
      const dy = y - centerY
      const distance = Math.sqrt(dx * dx + dy * dy)

      // 如果在面部区域内，应用变形
      if (distance < faceRadius) {
        // 计算变形量
        const deformation = (1 - distance / faceRadius) * slimFactor
        
        // 水平方向变形（瘦脸）
        const newX = x - dx * deformation
        
        // 确保新位置在图像范围内
        if (newX >= 0 && newX < width) {
          const newIndex = (y * width + Math.floor(newX)) * 4
          newData[index] = data[newIndex]
          newData[index + 1] = data[newIndex + 1]
          newData[index + 2] = data[newIndex + 2]
        } else {
          newData[index] = data[index]
          newData[index + 1] = data[index + 1]
          newData[index + 2] = data[index + 2]
        }
      } else {
        newData[index] = data[index]
        newData[index + 1] = data[index + 1]
        newData[index + 2] = data[index + 2]
      }

      newData[index + 3] = data[index + 3] // 保持透明度
    }
  }

  return new ImageData(newData, width, height)
}
