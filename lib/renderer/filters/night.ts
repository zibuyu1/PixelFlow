export function applyNight(imageData: ImageData, params: { intensity: number }): ImageData {
  const { data, width, height } = imageData
  const intensity = Math.max(0, Math.min(1, params.intensity))

  // 复制图像数据
  const newData = new ImageData(new Uint8ClampedArray(data), width, height)
  const newDataArray = newData.data

  // 应用夜景效果
  for (let i = 0; i < data.length; i += 4) {
    let r = data[i]
    let g = data[i + 1]
    let b = data[i + 2]

    // 1. 降低整体亮度
    const brightnessReduction = 0.3 + intensity * 0.4
    r *= (1 - brightnessReduction)
    g *= (1 - brightnessReduction)
    b *= (1 - brightnessReduction)

    // 2. 调整颜色平衡，增加蓝色调
    const blueBoost = 0.2 + intensity * 0.3
    b *= (1 + blueBoost)

    // 3. 增加对比度
    const contrastBoost = 1 + intensity * 0.4
    r = ((r / 255 - 0.5) * contrastBoost + 0.5) * 255
    g = ((g / 255 - 0.5) * contrastBoost + 0.5) * 255
    b = ((b / 255 - 0.5) * contrastBoost + 0.5) * 255

    // 限制值范围
    newDataArray[i] = Math.max(0, Math.min(255, r))
    newDataArray[i + 1] = Math.max(0, Math.min(255, g))
    newDataArray[i + 2] = Math.max(0, Math.min(255, b))
    newDataArray[i + 3] = data[i + 3] // 保持透明度不变
  }

  return newData
}