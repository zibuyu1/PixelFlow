

export function applyRain(imageData: ImageData, params: { intensity: number }): ImageData {
  const { width, height, data } = imageData
  const newData = new Uint8ClampedArray(data)
  const { intensity } = params

  // 计算雨线数量
  const rainDensity = Math.max(1, Math.floor(intensity * 100))
  const rainLength = Math.max(5, Math.floor(intensity * 30))
  const rainSpeed = intensity * 2

  // 绘制雨线
  for (let i = 0; i < rainDensity; i++) {
    // 随机位置
    const x = Math.random() * width
    const y = Math.random() * height
    
    // 绘制雨线
    for (let l = 0; l < rainLength; l++) {
      const nx = x + l * 0.5 // 雨线倾斜
      const ny = y + l * rainSpeed
      
      if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
        const index = (Math.floor(ny) * width + Math.floor(nx)) * 4
        
        // 绘制雨线 - 稍微亮一点的线条
        newData[index] = Math.min(255, data[index] + 50)
        newData[index + 1] = Math.min(255, data[index + 1] + 50)
        newData[index + 2] = Math.min(255, data[index + 2] + 80)
      }
    }
  }

  // 添加轻微的模糊效果，模拟雨天的朦胧感
  const blurRadius = Math.max(1, Math.floor(intensity * 2))
  const blurredData = new Uint8ClampedArray(newData)

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const index = (y * width + x) * 4
      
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
            totalR += newData[nIndex]
            totalG += newData[nIndex + 1]
            totalB += newData[nIndex + 2]
            count++
          }
        }
      }

      blurredData[index] = totalR / count
      blurredData[index + 1] = totalG / count
      blurredData[index + 2] = totalB / count
      blurredData[index + 3] = data[index + 3] // 保持透明度
    }
  }

  return new ImageData(blurredData, width, height)
}
