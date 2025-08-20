#!/bin/bash

# 下载背景图片脚本
# 这个脚本会从 Unsplash 下载一些科学主题的图片作为背景

echo "🚀 开始下载背景图片..."

# 创建背景图片目录
mkdir -p public

# 下载图片函数
download_image() {
    local filename=$1
    local query=$2
    local url="https://source.unsplash.com/1920x1080/?${query}"
    
    echo "📥 下载 $filename..."
    curl -L -o "public/$filename" "$url"
    
    if [ $? -eq 0 ]; then
        echo "✅ $filename 下载成功"
    else
        echo "❌ $filename 下载失败"
    fi
}

# 下载各种背景图片
download_image "hero-bg.jpg" "quantum+chemistry+laboratory"
download_image "intro-bg.jpg" "molecular+structure+science"
download_image "download-bg.jpg" "computer+code+technology"
download_image "contact-bg.jpg" "university+campus+building"
download_image "modules-bg.jpg" "circuit+board+electronics"
download_image "upload-bg.jpg" "data+center+server"

echo ""
echo "🎉 背景图片下载完成！"
echo ""
echo "📁 图片已保存到 public/ 目录："
ls -la public/*.jpg
echo ""
echo "💡 提示："
echo "   - 这些是随机图片，每次运行可能不同"
echo "   - 你可以替换为自定义图片"
echo "   - 建议图片尺寸为 1920x1080 或更高"
echo "   - 保持文件大小在 2MB 以下以获得最佳性能"
echo ""
echo "🔧 现在你可以运行项目来查看背景效果了！"
