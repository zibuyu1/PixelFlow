# FreeVintage 案例图片目录

本目录用于存放 FreeVintage 编辑器中各滤镜的示例图片，帮助用户直观了解不同滤镜的效果。

## 目录结构

```
public/examples/
├── cases.json       # 案例图片配置文件
├── README.md        # 本说明文件
├── sepia_example.jpg      # 复古褐色调示例
├── grain_example.jpg      # 胶片颗粒示例
├── vignette_example.jpg   # 暗角效果示例
├── vintageTone_example.jpg # 复古色调示例
├── rgbSplit_example.jpg   # RGB分离示例
├── scanlines_example.jpg  # 扫描线示例
├── blockShift_example.jpg # 区块偏移示例
├── glitchWarp_example.jpg # 扭曲故障示例
├── comicEdge_example.jpg  # 漫画边缘示例
├── sketch_example.jpg     # 素描效果示例
├── watercolor_example.jpg # 水彩效果示例
├── oilPaint_example.jpg   # 油画效果示例
└── crease_example.jpg     # 折痕效果示例
```

## 如何添加案例图片

1. **生成或获取图片**：根据 `cases.json` 中每个示例的 `prompt` 生成或寻找合适的图片

2. **命名规范**：图片命名格式为 `[filterName]_example.jpg`
   - 例如：`sepia_example.jpg`、`watercolor_example.jpg`

3. **图片要求**：
   - 尺寸：建议 800x600 或 1024x768 像素
   - 格式：JPEG 或 PNG
   - 质量：适中，确保加载速度

4. **更新配置**：如果添加新的示例，请同时更新 `cases.json` 文件

## 图片生成提示词

### 复古风格
- Sepia: `old vintage photo of a classic car, sepia tone, warm lighting`
- Grain: `film photography with grain texture, nostalgic portrait`
- Vignette: `portrait photo with dark vignette border`
- Vintage Tone: `vintage photo with warm tones and soft lighting`

### 故障艺术
- RGB Split: `digital glitch art with RGB color separation`
- Scanlines: `retro computer screen with scanlines`
- Block Shift: `digital block shift glitch effect`
- Glitch Warp: `glitch art with warped digital distortion`

### 风格化
- Comic Edge: `comic book style image with black outlines`
- Sketch: `pencil sketch drawing style`
- Watercolor: `watercolor painting style artwork`
- Oil Paint: `oil painting style artwork with brush strokes`

### 特殊效果
- Crease: `paper with natural crease lines and texture`

## 注意事项

- 请确保所有示例图片都有适当的版权许可
- 避免使用过大的图片文件，影响页面加载速度
- 保持示例图片的风格一致性，以便用户更好地比较不同滤镜效果
- 定期检查并更新示例图片，确保它们与滤镜的实际效果匹配
