export function applyScratch(imageData: ImageData, params: { intensity: number; seed?: number }): ImageData {
  const { data, width, height } = imageData
  const intensity = Math.max(0, Math.min(1, params.intensity))
  const seed = params.seed || Math.random() * 1000

  // 改进的随机数生成器
  let currentSeed = seed
  const random = (): number => {
    currentSeed = (currentSeed * 9301 + 49297) % 233280
    return currentSeed / 233280
  }

  // 噪声函数，用于创建自然的变化
  const noise = (x: number, y: number): number => {
    const ix = Math.floor(x)
    const iy = Math.floor(y)
    const fx = x - ix
    const fy = y - iy
    
    const a = random()
    const b = random()
    const c = random()
    const d = random()
    
    const ux = fx * fx * (3 - 2 * fx)
    const uy = fy * fy * (3 - 2 * fy)
    
    return a * (1 - ux) * (1 - uy) + b * ux * (1 - uy) + c * (1 - ux) * uy + d * ux * uy
  }

  // 1. 主要划痕 - 长而连贯的划痕
  const scratchCount = Math.floor(80 + intensity * 160) // 增加密度
  
  for (let i = 0; i < scratchCount; i++) {
    // 从屏幕边缘开始，增加方向性
    const startX = random() < 0.5 ? 0 : width - 1
    const startY = Math.floor(random() * height)
    
    // 更长的长度
    const length = Math.floor(100 + random() * 300 * intensity)
    // 主要是水平方向的划痕，更符合胶片划痕特征
    const angle = (random() * 0.3 - 0.15) * Math.PI // -27度到27度之间
    
    // 绘制连贯的划痕
    for (let t = 0; t <= 1; t += 0.005 + random() * 0.01) {
      // 减少中断，增加连贯性
      if (random() > 0.1) { // 90%的概率继续绘制
        // 添加噪声使路径更自然，但保持方向性
        const noiseScale = 0.05
        const noiseX = noise(startX * noiseScale, startY * noiseScale + t * 100) * 20
        const noiseY = noise(startX * noiseScale + 100, startY * noiseScale + t * 100) * 8
        
        const tx = Math.floor(startX + Math.cos(angle) * length * t + noiseX)
        const ty = Math.floor(startY + Math.sin(angle) * length * t + noiseY)
        
        if (tx >= 0 && tx < width && ty >= 0 && ty < height) {
          // 更真实的厚度
          const thickness = 0.3 + random() * 0.6
          
          // 大幅增加亮度
          const brightness = 60 + random() * 100 * intensity
          
          for (let dx = -Math.floor(thickness); dx <= Math.floor(thickness); dx++) {
            for (let dy = -Math.floor(thickness); dy <= Math.floor(thickness); dy++) {
              const distance = Math.sqrt(dx * dx + dy * dy)
              if (distance <= thickness * (0.7 + random() * 0.3)) {
                const nx = tx + dx
                const ny = ty + dy
                if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
                  const idx = (ny * width + nx) * 4
                  const fadeFactor = Math.exp(-distance / thickness * 1.2) // 减少衰减速度
                  
                  // 应用亮度变化，轻微偏灰
                  data[idx] = Math.min(255, data[idx] + brightness * fadeFactor)
                  data[idx + 1] = Math.min(255, data[idx + 1] + brightness * fadeFactor * 0.85)
                  data[idx + 2] = Math.min(255, data[idx + 2] + brightness * fadeFactor * 0.7)
                }
              }
            }
          }
        }
      }
    }
  }

  // 2. 中等长度的划痕 - 增加数量
  const mediumScratchCount = Math.floor(100 + intensity * 200) // 大幅增加数量
  for (let i = 0; i < mediumScratchCount; i++) {
    const startX = Math.floor(random() * width)
    const startY = Math.floor(random() * height)
    const length = Math.floor(50 + random() * 150 * intensity)
    // 主要是水平方向
    const angle = (random() * 0.4 - 0.2) * Math.PI
    const thickness = 0.2 + random() * 0.5
    
    for (let t = 0; t <= 1; t += 0.01 + random() * 0.02) {
      if (random() > 0.15) { // 85%的概率继续绘制
        // 添加噪声使路径更自然
        const noiseX = noise(startX * 0.08, startY * 0.08) * 15
        const noiseY = noise(startX * 0.08 + 200, startY * 0.08 + 200) * 10
        
        const x = Math.floor(startX + Math.cos(angle) * length * t + noiseX)
        const y = Math.floor(startY + Math.sin(angle) * length * t + noiseY)
        
        if (x >= 0 && x < width && y >= 0 && y < height) {
          // 大幅增加亮度
          const brightness = 50 + random() * 80 * intensity
          
          for (let dx = -Math.floor(thickness); dx <= Math.floor(thickness); dx++) {
            for (let dy = -Math.floor(thickness); dy <= Math.floor(thickness); dy++) {
              const distance = Math.sqrt(dx * dx + dy * dy)
              if (distance <= thickness * (0.8 + random() * 0.2)) {
                const nx = x + dx
                const ny = y + dy
                if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
                  const idx = (ny * width + nx) * 4
                  const fadeFactor = Math.exp(-distance / thickness * 1.0) // 减少衰减速度
                  
                  data[idx] = Math.min(255, data[idx] + brightness * fadeFactor)
                  data[idx + 1] = Math.min(255, data[idx + 1] + brightness * fadeFactor * 0.85)
                  data[idx + 2] = Math.min(255, data[idx + 2] + brightness * fadeFactor * 0.7)
                }
              }
            }
          }
        }
      }
    }
  }

  // 3. 添加短划痕，增加密度
  const shortScratchCount = Math.floor(150 + intensity * 300) // 大量短划痕
  for (let i = 0; i < shortScratchCount; i++) {
    const startX = Math.floor(random() * width)
    const startY = Math.floor(random() * height)
    const length = Math.floor(20 + random() * 60 * intensity)
    const angle = (random() * 0.5 - 0.25) * Math.PI
    const thickness = 0.2 + random() * 0.4
    
    for (let t = 0; t <= 1; t += 0.01 + random() * 0.02) {
      if (random() > 0.2) { // 80%的概率继续绘制
        const noiseX = noise(startX * 0.1, startY * 0.1) * 10
        const noiseY = noise(startX * 0.1 + 100, startY * 0.1) * 5
        
        const x = Math.floor(startX + Math.cos(angle) * length * t + noiseX)
        const y = Math.floor(startY + Math.sin(angle) * length * t + noiseY)
        
        if (x >= 0 && x < width && y >= 0 && y < height) {
          const brightness = 40 + random() * 60 * intensity
          
          for (let dx = -Math.floor(thickness); dx <= Math.floor(thickness); dx++) {
            for (let dy = -Math.floor(thickness); dy <= Math.floor(thickness); dy++) {
              const distance = Math.sqrt(dx * dx + dy * dy)
              if (distance <= thickness * (0.7 + random() * 0.3)) {
                const nx = x + dx
                const ny = y + dy
                if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
                  const idx = (ny * width + nx) * 4
                  const fadeFactor = Math.exp(-distance / thickness * 1.0)
                  
                  data[idx] = Math.min(255, data[idx] + brightness * fadeFactor)
                  data[idx + 1] = Math.min(255, data[idx + 1] + brightness * fadeFactor * 0.85)
                  data[idx + 2] = Math.min(255, data[idx + 2] + brightness * fadeFactor * 0.7)
                }
              }
            }
          }
        }
      }
    }
  }

  // 4. 减少斑点和杂质，使其更像划痕而不是噪点
  const spotCount = Math.floor(50 + intensity * 100) // 适当增加数量
  for (let i = 0; i < spotCount; i++) {
    const x = Math.floor(random() * width)
    const y = Math.floor(random() * height)
    const size = 0.4 + random() * 1.2
    const brightness = 30 + random() * 50 * intensity
    
    for (let dx = -Math.floor(size); dx <= Math.floor(size); dx++) {
      for (let dy = -Math.floor(size); dy <= Math.floor(size); dy++) {
        const distance = Math.sqrt(dx * dx + dy * dy)
        if (distance <= size * (0.8 + random() * 0.2)) {
          const nx = x + dx
          const ny = y + dy
          if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
            const idx = (ny * width + nx) * 4
            const fadeFactor = Math.exp(-distance / size * 1.5)
            
            data[idx] = Math.min(255, data[idx] + brightness * fadeFactor)
            data[idx + 1] = Math.min(255, data[idx + 1] + brightness * fadeFactor * 0.85)
            data[idx + 2] = Math.min(255, data[idx + 2] + brightness * fadeFactor * 0.7)
          }
        }
      }
    }
  }

  return imageData
}
