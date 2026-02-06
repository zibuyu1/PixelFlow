export function applyCrease(imageData: ImageData, params: { intensity: number; seed?: number }): ImageData {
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

  // 绘制单条折痕线条
  const drawCreaseLine = (x1: number, y1: number, angle: number, length: number, baseWidth: number, baseBrightness: number) => {
    let currentX = x1
    let currentY = y1
    let currentAngle = angle
    let remainingLength = length
    
    while (remainingLength > 0) {
      // 随机线段长度
      const segmentLength = Math.min(3 + random() * 15, remainingLength)
      // 随机角度变化 - 增加自然弯曲
      const angleChange = (random() - 0.5) * 0.6 * intensity
      currentAngle += angleChange
      
      // 随机宽度变化
      const widthRange = baseWidth * (0.5 + random() * 1.5)
      // 随机亮度变化 - 从中心向外逐渐减弱
      const distanceFromCenter = Math.sqrt((currentX - width/2) ** 2 + (currentY - height/2) ** 2)
      const distanceFactor = Math.max(0, 1 - distanceFromCenter / Math.max(width, height))
      const brightnessChange = baseBrightness * (0.6 + random() * 0.5) * distanceFactor
      
      // 绘制线段
      for (let t = 0; t <= 1; t += 0.005) {
        // 添加随机偏移，使线条更加自然
        const noiseOffset = noise(t * 3 + currentX, t * 3 + currentY) * 4 * intensity
        const x = Math.floor(currentX + Math.cos(currentAngle) * segmentLength * t + Math.sin(currentAngle) * noiseOffset)
        const y = Math.floor(currentY + Math.sin(currentAngle) * segmentLength * t - Math.cos(currentAngle) * noiseOffset)
        
        if (x >= 0 && x < width && y >= 0 && y < height) {
          // 确保至少绘制一个像素宽度
          const minWidth = 1
          const actualWidth = Math.max(minWidth, Math.floor(widthRange))
          
          // 折痕的模糊效果
          for (let w = -actualWidth; w <= actualWidth; w++) {
            // 计算垂直于线条方向的偏移
            const offsetX = Math.floor(Math.sin(currentAngle) * w)
            const offsetY = Math.floor(-Math.cos(currentAngle) * w)
            
            const nx = x + offsetX
            const ny = y + offsetY
            
            if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
              const distance = Math.abs(w) / Math.max(widthRange, 1)
              const fadeFactor = Math.exp(-distance * 2) * intensity
              
              const idx = (ny * width + nx) * 4
              
              // 应用亮度变化，模拟真实折痕
              data[idx] = Math.max(0, Math.min(255, data[idx] + brightnessChange * fadeFactor))
              data[idx + 1] = Math.max(0, Math.min(255, data[idx + 1] + brightnessChange * fadeFactor))
              data[idx + 2] = Math.max(0, Math.min(255, data[idx + 2] + brightnessChange * fadeFactor))
            }
          }
        }
      }
      
      // 更新位置和剩余长度
      currentX += Math.cos(currentAngle) * segmentLength
      currentY += Math.sin(currentAngle) * segmentLength
      remainingLength -= segmentLength
      
      // 随机终止线段 - 降低主要折痕的断裂频率，确保能够延伸更远
      // 对于长线条，减少断裂概率
      if (remainingLength > length * 0.5) {
        // 线条较长时，降低断裂概率
        if (random() < 0.15 * intensity) {
          break
        }
      } else {
        // 线条接近结束时，增加断裂概率
        if (random() < 0.3 * intensity) {
          break
        }
      }
      
      // 随机产生分支 - 增加分叉频率
      if (random() < 0.4 * intensity) {
        const branchAngle = currentAngle + (random() - 0.5) * Math.PI * 0.8
        const branchLength = length * (0.2 + random() * 0.5)
        drawCreaseLine(currentX, currentY, branchAngle, branchLength, baseWidth * 0.6, baseBrightness * 0.6)
        
        // 可能产生二级分支
        if (random() < 0.2 * intensity) {
          const secondaryBranchAngle = branchAngle + (random() - 0.5) * Math.PI * 0.5
          const secondaryBranchLength = branchLength * (0.3 + random() * 0.4)
          drawCreaseLine(currentX, currentY, secondaryBranchAngle, secondaryBranchLength, baseWidth * 0.4, baseBrightness * 0.4)
        }
      }
    }
  }

  // 创建蜘蛛网式的微发散结构
  const createSpiderWebStructure = () => {
    // 生成多个中心点
    const centerPoints = [
      { x: width * 0.3, y: height * 0.3 },
      { x: width * 0.7, y: height * 0.3 },
      { x: width * 0.5, y: height * 0.5 },
      { x: width * 0.3, y: height * 0.7 },
      { x: width * 0.7, y: height * 0.7 }
    ]
    
    // 计算最大可能长度，确保折痕能够延伸到图像边缘
    const maxPossibleLength = Math.sqrt(width * width + height * height)
    
    // 为每个中心点创建辐射状折痕
    centerPoints.forEach(center => {
      // 主要辐射线 - 更长更均匀
      const mainRadiantCount = Math.floor(6 + intensity * 10)
      for (let i = 0; i < mainRadiantCount; i++) {
        const angle = (i / mainRadiantCount) * Math.PI * 2
        // 固定长度，确保延伸到边缘
        const length = maxPossibleLength * intensity
        // 更均匀的宽度
        const baseWidth = 0.8 + random() * 0.6 * intensity
        const baseBrightness = 20 + random() * 35 * intensity
        
        drawCreaseLine(center.x, center.y, angle, length, baseWidth, baseBrightness)
      }
      
      // 次要辐射线 - 中等长度
      const secondaryRadiantCount = Math.floor(10 + intensity * 15)
      for (let i = 0; i < secondaryRadiantCount; i++) {
        const angle = (i / secondaryRadiantCount) * Math.PI * 2
        const length = maxPossibleLength * 0.8 * intensity
        const baseWidth = 0.4 + random() * 0.4 * intensity
        const baseBrightness = 12 + random() * 20 * intensity
        
        drawCreaseLine(center.x, center.y, angle, length, baseWidth, baseBrightness)
      }
      
      // 细微辐射线 - 较短但均匀
      const tinyRadiantCount = Math.floor(14 + intensity * 20)
      for (let i = 0; i < tinyRadiantCount; i++) {
        const angle = (i / tinyRadiantCount) * Math.PI * 2
        const length = maxPossibleLength * 0.5 * intensity
        const baseWidth = 0.2 + random() * 0.2 * intensity
        const baseBrightness = 6 + random() * 12 * intensity
        
        drawCreaseLine(center.x, center.y, angle, length, baseWidth, baseBrightness)
      }
    })
    
    // 添加一些连接不同中心点的线条
    const connectionCount = Math.floor(4 + intensity * 8)
    for (let i = 0; i < connectionCount; i++) {
      const startIdx = Math.floor(random() * centerPoints.length)
      const endIdx = (startIdx + Math.floor(1 + random() * (centerPoints.length - 1))) % centerPoints.length
      const start = centerPoints[startIdx]
      const end = centerPoints[endIdx]
      
      const angle = Math.atan2(end.y - start.y, end.x - start.x)
      // 延长连接线条，使其能够延伸更远
      const length = Math.sqrt((end.x - start.x) ** 2 + (end.y - start.y) ** 2) * 1.5 * intensity
      // 使用更统一的宽度
      const baseWidth = 0.6 + random() * 0.4 * intensity
      const baseBrightness = 18 + random() * 25 * intensity
      
      drawCreaseLine(start.x, start.y, angle, length, baseWidth, baseBrightness)
    }
  }

  // 生成蜘蛛网结构
  createSpiderWebStructure()

  return imageData
}
