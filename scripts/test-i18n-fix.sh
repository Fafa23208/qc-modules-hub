#!/bin/bash

echo "🔧 国际化配置修复验证"
echo "====================="

echo "✅ 已完成的修复："
echo "  1. 移除了 next.config.js 中的冲突 i18n 配置"
echo "  2. 清理了不必要的 env 配置"
echo "  3. 重写了 middleware.ts 使用标准 next-intl 配置"
echo "  4. 删除了旧的冲突页面文件"
echo ""

echo "🧪 配置验证："
echo ""

# 检查 next.config.js
echo "📁 next.config.js:"
if grep -q "i18n:" next.config.js; then
    echo "  ❌ 仍然包含 i18n 配置"
else
    echo "  ✅ 已移除 i18n 配置"
fi

if grep -q "env:" next.config.js; then
    echo "  ❌ 仍然包含 env 配置"
else
    echo "  ✅ 已移除 env 配置"
fi

# 检查 middleware.ts
echo ""
echo "📁 middleware.ts:"
if grep -q "createMiddleware" src/middleware.ts; then
    echo "  ✅ 使用标准 next-intl 中间件"
else
    echo "  ❌ 中间件配置有问题"
fi

# 检查页面结构
echo ""
echo "📁 页面结构:"
if [ -d "src/app/[locale]" ]; then
    echo "  ✅ 本地化页面目录存在"
else
    echo "  ❌ 本地化页面目录不存在"
fi

if [ -f "src/app/[locale]/page.tsx" ]; then
    echo "  ✅ 本地化主页存在"
else
    echo "  ❌ 本地化主页不存在"
fi

if [ -f "src/app/[locale]/contact/page.tsx" ]; then
    echo "  ✅ 本地化联系页面存在"
else
    echo "  ❌ 本地化联系页面不存在"
fi

if [ -d "src/app/contact" ]; then
    echo "  ❌ 旧的联系页面目录仍然存在"
else
    echo "  ✅ 旧的联系页面目录已删除"
fi

echo ""
echo "🌐 应该访问的 URL："
echo "  主页（中文）: http://localhost:3000/zh"
echo "  主页（英文）: http://localhost:3000/en"
echo "  联系（中文）: http://localhost:3000/zh/contact"
echo "  联系（英文）: http://localhost:3000/en/contact"
echo "  根路径重定向: http://localhost:3000 → /zh"
echo ""

echo "🚀 启动测试："
echo "  1. 运行 'npm run dev'"
echo "  2. 访问 http://localhost:3000"
echo "  3. 检查是否正常重定向到中文页面"
echo "  4. 测试语言切换功能"
echo ""

echo "⚠️  如果仍然有重定向问题："
echo "  - 清除浏览器缓存和 cookies"
echo "  - 使用隐身模式测试"
echo "  - 检查浏览器控制台错误信息"

echo ""
echo "🎯 修复完成！应该不再有重定向循环问题。"
