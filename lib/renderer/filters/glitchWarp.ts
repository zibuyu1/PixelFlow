export function applyGlitchWarp(imageData: ImageData, params: { intensity: number; seed?: number }): ImageData {
  const { data, width, height } = imageData
  const intensity = Math.max(0, Math.min(1, params.intensity))
  const seed = params.seed || Math.random() * 1000

  // 复制图像数据
  const newData = new ImageData(new Uint8ClampedArray(data), width, height)
  const newDataArray = newData.data

  // 改进的随机数生成器
  let currentSeed = seed
  const random = (): number => {
    currentSeed = (currentSeed * 9301 + 49297) % 233280
    return currentSeed / 233280
  }

  // 增强 glitch warp 效果
  const warpAmount = intensity * 25 // 增加扭曲强度
  const blockSize = Math.floor(5 + intensity * 25) // 调整块大小

  for (let y = 0; y < height; y += blockSize) {
    for (let x = 0; x < width; x += blockSize) {
      // 增加扭曲效果的随机性
      const warpX = Math.floor((random() - 0.5) * warpAmount)
      const warpY = Math.floor((random() - 0.5) * warpAmount)

      // 添加水平扫描线效果
      if (random() > 0.7) {
        const scanLineOffset = Math.floor((random() - 0.5) * intensity * 20)
        for (let by = 0; by < blockSize && y + by < height; by++) {
          for (let bx = 0; bx < width; bx++) {
            const srcX = Math.min(width - 1, bx + scanLineOffset)
            const srcY = y + by
            const dstX = bx
            const dstY = y + by

            const srcIndex = (srcY * width + srcX) * 4
            const dstIndex = (dstY * width + dstX) * 4

            newDataArray[dstIndex] = data[srcIndex]
            newDataArray[dstIndex + 1] = data[srcIndex + 1]
            newDataArray[dstIndex + 2] = data[srcIndex + 2]
          }
        }
      } else {
        // 常规块扭曲
        for (let by = 0; by < blockSize && y + by < height; by++) {
          for (let bx = 0; bx < blockSize && x + bx < width; bx++) {
            const srcX = Math.min(width - 1, Math.max(0, x + bx + warpX))
            const srcY = Math.min(height - 1, Math.max(0, y + by + warpY))
            const dstX = x + bx
            const dstY = y + by

            const srcIndex = (srcY * width + srcX) * 4
            const dstIndex = (dstY * width + dstX) * 4

            newDataArray[dstIndex] = data[srcIndex]
            newDataArray[dstIndex + 1] = data[srcIndex + 1]
            newDataArray[dstIndex + 2] = data[srcIndex + 2]
          }
        }
      }
    }
  }

  // 添加色彩偏移效果
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const index = (y * width + x) * 4
      const offset = Math.sin(x * 0.01 + y * 0.01) * 5 * intensity
      
      // 红色通道偏移
      const rOffset = Math.floor(offset)
      const rX = Math.min(width - 1, Math.max(0, x + rOffset))
      const rIndex = (y * width + rX) * 4
      
      // 蓝色通道偏移
      const bOffset = Math.floor(-offset)
      const bX = Math.min(width - 1, Math.max(0, x + bOffset))
      const bIndex = (y * width + bX) * 4
      
      newDataArray[index] = data[rIndex]
      newDataArray[index + 2] = data[bIndex]
    }
  }

  return newData
}
