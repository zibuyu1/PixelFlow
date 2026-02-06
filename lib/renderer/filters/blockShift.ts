export function applyBlockShift(imageData: ImageData, params: { intensity: number; seed?: number }): ImageData {
  const { data, width, height } = imageData
  const intensity = params.intensity
  const seed = params.seed || Math.random() * 1000

  // 创建新的数据副本
  const newData = new Uint8ClampedArray(data)

  // 修复随机数生成函数
  let randomSeed = seed
  const random = (): number => {
    randomSeed = (randomSeed * 9301 + 49297) % 233280
    return randomSeed / 233280
  }

  // 增强效果参数
  const blockSize = Math.floor(5 + intensity * 40) // 增加块大小
  const shiftAmount = Math.floor(intensity * 30) // 增加移动距离

  for (let y = 0; y < height; y += blockSize) {
    for (let x = 0; x < width; x += blockSize) {
      if (random() > 0.5) { // 增加被选中块的比例（从30%增加到50%）
        const shiftX = Math.floor((random() - 0.5) * shiftAmount)
        const shiftY = Math.floor((random() - 0.5) * shiftAmount)

        for (let by = 0; by < blockSize && y + by < height; by++) {
          for (let bx = 0; bx < blockSize && x + bx < width; bx++) {
            const srcX = x + bx
            const srcY = y + by
            const dstX = Math.min(width - 1, Math.max(0, srcX + shiftX))
            const dstY = Math.min(height - 1, Math.max(0, srcY + shiftY))

            const srcI = (srcY * width + srcX) * 4
            const dstI = (dstY * width + dstX) * 4

            // 从原始数据读取，写入新数据
            newData[dstI] = data[srcI]
            newData[dstI + 1] = data[srcI + 1]
            newData[dstI + 2] = data[srcI + 2]
            newData[dstI + 3] = data[srcI + 3]
          }
        }
      }
    }
  }

  return new ImageData(newData, width, height)
}
