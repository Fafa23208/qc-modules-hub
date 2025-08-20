# 背景图片占位符说明

由于无法直接提供图片文件，您需要准备以下背景图片：

## 首页背景图 (hero-bg.jpg)
- **路径**: `/public/hero-bg.jpg`
- **建议分辨率**: 1920x1080 或更高
- **内容建议**: 
  - 量化化学相关的科学可视化图像
  - 分子结构、轨道图、或原子模型
  - 实验室设备或计算机集群
  - 深色调为主，避免过于明亮的区域

## 联系页面背景图 (contact-bg.jpg)
- **路径**: `/public/contact-bg.jpg`
- **建议分辨率**: 1920x1080 或更高
- **内容建议**:
  - 香港大学校园风景
  - 实验室环境或研究设施
  - 现代化的科研建筑
  - 温和的色调，便于文字阅读

## 图片获取建议

### 免费资源:
1. **Unsplash** (unsplash.com) - 搜索关键词：
   - "laboratory", "chemistry", "molecular"
   - "university", "research", "science"

2. **Pexels** (pexels.com) - 搜索关键词：
   - "scientific research", "chemistry lab"
   - "modern architecture", "university campus"

3. **科学图像**:
   - NASA imagery (免费使用)
   - 分子可视化软件截图

### 临时占位符
如果暂时没有合适的图片，可以使用以下CSS创建渐变背景：

```css
/* 临时背景（已在CSS中定义） */
.bg-hero-fallback {
  background: linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%);
}

.bg-contact-fallback {
  background: linear-gradient(135deg, #1a1a2e 0%, #0f3460 50%, #0a0a0a 100%);
}
```

## 优化建议
- 压缩图片以提高加载速度
- 使用WebP格式（现代浏览器支持）
- 考虑提供多种分辨率（响应式图片）
