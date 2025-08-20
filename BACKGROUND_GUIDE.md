# 页面背景图片使用指南

本指南将教你如何在 Web Orca 项目中为每个页面设置不同的背景图片。

## 🖼️ 背景图片要求

### 图片规格
- **尺寸**: 1920x1080px 或更高（推荐 4K: 3840x2160px）
- **格式**: JPG/JPEG（最佳性能）
- **文件大小**: 保持在 2MB 以下
- **颜色**: 深色调图片效果最佳（配合暗色遮罩）

### 需要的背景图片
将以下图片放在 `public/` 目录中：

1. **`hero-bg.jpg`** - 主页英雄区域
2. **`intro-bg.jpg`** - 介绍页面
3. **`download-bg.jpg`** - 下载页面
4. **`contact-bg.jpg`** - 联系页面
5. **`modules-bg.jpg`** - 模块页面
6. **`upload-bg.jpg`** - 上传页面

## 🚀 使用方法

### 方法1：使用 PageBackground 组件（推荐）

```tsx
import { PageBackground } from '@/components/common/PageBackground'

export default function MyPage() {
  return (
    <PageBackground>
      {/* 页面内容 */}
      <div className="container mx-auto px-4 py-16">
        <h1>我的页面</h1>
        <p>页面内容...</p>
      </div>
    </PageBackground>
  )
}
```

**特点**:
- 自动根据当前页面路径选择背景
- 自动应用适当的遮罩效果
- 无需手动配置

### 方法2：使用 BackgroundWrapper 组件

```tsx
import { BackgroundWrapper } from '@/components/common/PageBackground'

export default function MyPage() {
  return (
    <BackgroundWrapper 
      backgroundImage="/custom-bg.jpg"
      overlay="medium"
    >
      {/* 页面内容 */}
      <div className="container mx-auto px-4 py-16">
        <h1>我的页面</h1>
        <p>页面内容...</p>
      </div>
    </BackgroundWrapper>
  )
}
```

**特点**:
- 可以指定自定义背景图片
- 可以控制遮罩强度
- 适合需要特殊背景的页面

### 方法3：使用 CSS 类

```tsx
export default function MyPage() {
  return (
    <div className="min-h-screen bg-hero overlay-dark-strong">
      {/* 页面内容 */}
      <div className="container mx-auto px-4 py-16">
        <h1>我的页面</h1>
        <p>页面内容...</p>
      </div>
    </div>
  )
}
```

**可用的背景类**:
- `bg-hero` - 主页背景
- `bg-intro` - 介绍页面背景
- `bg-download` - 下载页面背景
- `bg-contact` - 联系页面背景
- `bg-modules` - 模块页面背景
- `bg-upload` - 上传页面背景

**可用的遮罩类**:
- `overlay-dark` - 轻度遮罩
- `overlay-dark-strong` - 重度遮罩

## ⚙️ 配置选项

### 遮罩强度
- **`none`** - 无遮罩
- **`light`** - 轻度遮罩 (rgba(0,0,0,0.6))
- **`medium`** - 中度遮罩 (rgba(0,0,0,0.6))
- **`strong`** - 重度遮罩 (rgba(0,0,0,0.75))

### 背景位置
- **`center`** - 居中（默认）
- **`top`** - 顶部
- **`bottom`** - 底部
- **`left`** - 左侧
- **`right`** - 右侧

### 背景附着
- **`fixed`** - 固定（视差效果，默认）
- **`scroll`** - 滚动

## 📝 实际示例

### 主页（已有背景）
```tsx
// src/app/[locale]/page.tsx
<section className="relative min-h-screen bg-hero overlay-dark-strong flex items-center justify-center">
  {/* 内容 */}
</section>
```

### 介绍页面（已更新）
```tsx
// src/app/[locale]/intro/page.tsx
export default function IntroPage() {
  return (
    <PageBackground>
      <div className="container mx-auto px-4 py-16">
        {/* 页面内容 */}
      </div>
    </PageBackground>
  )
}
```

### 自定义背景页面
```tsx
export default function CustomPage() {
  return (
    <BackgroundWrapper 
      backgroundImage="/my-special-bg.jpg"
      overlay="light"
      className="text-white"
    >
      <div className="container mx-auto px-4 py-16">
        <h1>自定义背景页面</h1>
        <p>这个页面使用了特殊的背景图片</p>
      </div>
    </BackgroundWrapper>
  )
}
```

## 🔧 添加新页面背景

### 1. 更新配置文件
编辑 `src/lib/background-config.ts`:

```tsx
export const pageBackgrounds: Record<string, BackgroundConfig> = {
  // ... 现有配置
  
  // 添加新页面
  '/new-page': {
    image: '/new-page-bg.jpg',
    overlay: 'medium',
    position: 'center',
    attachment: 'fixed'
  }
};
```

### 2. 添加 CSS 类
编辑 `src/app/globals.css`:

```css
@layer utilities {
  .bg-new-page {
    background-image: url('/new-page-bg.jpg');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    background-attachment: fixed;
  }
}
```

### 3. 在页面中使用
```tsx
export default function NewPage() {
  return (
    <PageBackground>
      {/* 页面内容 */}
    </PageBackground>
  )
}
```

## 🎨 设计建议

### 图片选择
- **科学主题**: 实验室、分子结构、化学图表
- **技术主题**: 代码、电路板、抽象技术图案
- **学术主题**: 大学校园、图书馆、研究设施

### 颜色搭配
- 深色调图片配合暗色遮罩效果最佳
- 避免过于鲜艳的图片（可能影响文字可读性）
- 考虑图片与品牌色的协调性

### 性能优化
- 压缩图片文件大小
- 使用 WebP 格式（如果支持）
- 考虑为不同设备提供不同分辨率的图片

## 🐛 常见问题

### Q: 背景图片不显示？
A: 检查图片路径是否正确，确保图片在 `public/` 目录中

### Q: 文字看不清？
A: 增加遮罩强度或选择更暗的背景图片

### Q: 背景图片太大？
A: 压缩图片文件，保持在 2MB 以下

### Q: 如何禁用背景？
A: 使用 `overlay="none"` 或移除背景相关类

## 📚 相关文件

- `src/lib/background-config.ts` - 背景配置
- `src/components/common/PageBackground.tsx` - 背景组件
- `src/app/globals.css` - 背景样式
- `public/` - 背景图片目录

---

现在你可以为每个页面设置独特的背景图片了！如果遇到问题，请检查图片路径和配置是否正确。
