'use client'

import { usePathname } from 'next/navigation'
import { getPageBackground, getOverlayClass } from '@/lib/background-config'

interface PageBackgroundProps {
  children: React.ReactNode;
  className?: string;
  customBackground?: string;
  customOverlay?: 'none' | 'light' | 'medium' | 'strong';
}

export function PageBackground({ 
  children, 
  className = '', 
  customBackground,
  customOverlay 
}: PageBackgroundProps) {
  const pathname = usePathname()
  
  // 获取页面背景配置
  const backgroundConfig = getPageBackground(pathname)
  
  // 使用自定义背景或默认配置
  const backgroundImage = customBackground || backgroundConfig?.image
  const overlay = customOverlay || backgroundConfig?.overlay
  
  // 生成背景样式
  const backgroundStyle: React.CSSProperties = {
    backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    backgroundAttachment: 'fixed'
  }
  
  // 获取遮罩类名
  const overlayClass = getOverlayClass(overlay)
  
  return (
    <div 
      className={`min-h-screen ${overlayClass} ${className}`}
      style={backgroundImage ? backgroundStyle : undefined}
    >
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}

// 简化的背景包装器组件
export function BackgroundWrapper({ 
  children, 
  backgroundImage,
  overlay = 'medium',
  className = ''
}: {
  children: React.ReactNode;
  backgroundImage: string;
  overlay?: 'none' | 'light' | 'medium' | 'strong';
  className?: string;
}) {
  const backgroundStyle: React.CSSProperties = {
    backgroundImage: `url(${backgroundImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    backgroundAttachment: 'fixed'
  }
  
  const overlayClass = getOverlayClass(overlay)
  
  return (
    <div 
      className={`min-h-screen ${overlayClass} ${className}`}
      style={backgroundStyle}
    >
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}
