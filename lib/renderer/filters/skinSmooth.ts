

export function applySkinSmooth(imageData: ImageData, params: { intensity: number }): ImageData {
  const { width, height, data } = imageData
  const newData = new Uint8ClampedArray(data)
  const { intensity } = params

  // 计算模糊半径
  const blurRadius = Math.max(1, Math.floor(intensity * 5))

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
        // 对皮肤区域应用模糊
        let totalR = 0
        let totalG = 0
        let totalB = 0
        let count = 0

        for (let dy = -blurRadius; dy <= blurRadius; dy++) {
          for (let dx = -blurRadius; dx <= blurRadius; dx++) {
            const nx = x + dx
            const ny = y + dy
            if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
              const nIndex = (ny * width + nx) * 4
              totalR += data[nIndex]
              totalG += data[nIndex + 1]
              totalB += data[nIndex + 2]
              count++
            }
          }
        }

        // 计算平均值
        const avgR = totalR / count
        const avgG = totalG / count
        const avgB = totalB / count

        // 混合原始颜色和模糊颜色
        const blendFactor = intensity
        newData[index] = r * (1 - blendFactor) + avgR * blendFactor
        newData[index + 1] = g * (1 - blendFactor) + avgG * blendFactor
        newData[index + 2] = b * (1 - blendFactor) + avgB * blendFactor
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
