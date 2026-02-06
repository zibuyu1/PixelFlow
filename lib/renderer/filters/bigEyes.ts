export function applyBigEyes(imageData: ImageData, params: { intensity: number }): ImageData {
  const { data, width, height } = imageData
  const intensity = Math.max(0, Math.min(1, params.intensity))

  // 复制图像数据
  const newData = new ImageData(new Uint8ClampedArray(data), width, height)
  const newDataArray = newData.data

  // 简化的大眼效果实现
  // 注意：实际应用中，需要人脸检测来精确定位眼睛位置
  // 这里使用简化的方法，假设眼睛在图像的中心区域

  const centerX = width / 2
  const centerY = height / 2
  const eyeRadius = Math.min(width, height) * 0.1 * (1 + intensity * 0.5)

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const dx = x - centerX
      const dy = y - centerY
      const distance = Math.sqrt(dx * dx + dy * dy)

      // 如果在眼睛区域内，应用放大效果
      if (distance < eyeRadius) {
        const scale = 1 + (1 - distance / eyeRadius) * intensity * 0.2
        const srcX = Math.round(centerX + dx / scale)
        const srcY = Math.round(centerY + dy / scale)

        if (srcX >= 0 && srcX < width && srcY >= 0 && srcY < height) {
          const srcIdx = (srcY * width + srcX) * 4
          const dstIdx = (y * width + x) * 4
          newDataArray[dstIdx] = data[srcIdx]
          newDataArray[dstIdx + 1] = data[srcIdx + 1]
          newDataArray[dstIdx + 2] = data[srcIdx + 2]
          newDataArray[dstIdx + 3] = data[srcIdx + 3]
        }
      }
    }
  }

  return newData
}