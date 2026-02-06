export function applyGrain(imageData: ImageData, params: { intensity: number; seed?: number }): ImageData {
  const { data, width, height } = imageData
  const intensity = params.intensity
  const seed = params.seed || Math.random() * 1000

  const random = (x: number, y: number): number => {
    const n = Math.sin(x * 12.9898 + y * 78.233 + seed) * 43758.5453
    return n - Math.floor(n)
  }

  for (let i = 0; i < data.length; i += 4) {
    const x = (i / 4) % width
    const y = Math.floor((i / 4) / width)
    const noise = (random(x, y) - 0.5) * 2 * intensity * 255

    data[i] = Math.min(255, Math.max(0, data[i] + noise))
    data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise))
    data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise))
  }

  return imageData
}
