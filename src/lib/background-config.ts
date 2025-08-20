// 背景图片配置文件
export interface BackgroundConfig {
  image: string;
  overlay?: 'none' | 'light' | 'medium' | 'strong';
  position?: 'center' | 'top' | 'bottom' | 'left' | 'right';
  attachment?: 'fixed' | 'scroll';
}

// 页面背景配置
export const pageBackgrounds: Record<string, BackgroundConfig> = {
  // 主页
  '/': {
    image: '/hero-bg.jpg',
    overlay: 'strong',
    position: 'center',
    attachment: 'fixed'
  },
  
  // 介绍页面
  '/intro': {
    image: '/intro-bg.jpg',
    overlay: 'strong',
    position: 'center',
    attachment: 'fixed'
  },
  
  // 下载页面
  '/download': {
    image: '/download-bg.jpg',
    overlay: 'strong',
    position: 'center',
    attachment: 'fixed'
  },
  
  // 联系页面
  '/contact': {
    image: '/contact-bg.jpg',
    overlay: 'strong',
    position: 'center',
    attachment: 'fixed'
  },
  
  // 模块页面
  '/modules': {
    image: '/modules-bg.jpg',
    overlay: 'strong',
    position: 'center',
    attachment: 'fixed'
  },
  
  // 后端模块
  '/modules/backends': {
    image: '/modules-bg.jpg',
    overlay: 'strong',
    position: 'center',
    attachment: 'fixed'
  },
  
  // 分析器模块
  '/modules/analysers': {
    image: '/modules-bg.jpg',
    overlay: 'strong',
    position: 'center',
    attachment: 'fixed'
  },
  
  // 上传模块
  '/modules/upload': {
    image: '/upload-bg.jpg',
    overlay: 'strong',
    position: 'center',
    attachment: 'fixed'
  }
};

// 获取页面背景配置
export function getPageBackground(pathname: string): BackgroundConfig | null {
  // 移除语言前缀，例如 /en/intro -> /intro, /zh/contact -> /contact
  const cleanPath = pathname.replace(/^\/[a-z]{2}(\/|$)/, '/').replace(/\/$/, '') || '/';
  
  // 精确匹配
  if (pageBackgrounds[cleanPath]) {
    return pageBackgrounds[cleanPath];
  }
  
  // 前缀匹配（用于动态路由）
  for (const [path, config] of Object.entries(pageBackgrounds)) {
    if (cleanPath.startsWith(path) && path !== '/') {
      return config;
    }
  }
  
  // 如果是根路径的变体，返回主页配置
  if (cleanPath === '/' || cleanPath === '') {
    return pageBackgrounds['/'];
  }
  
  return null;
}

// 生成背景样式
export function generateBackgroundStyle(config: BackgroundConfig): React.CSSProperties {
  const style: React.CSSProperties = {
    backgroundImage: `url(${config.image})`,
    backgroundSize: 'cover',
    backgroundPosition: config.position || 'center',
    backgroundRepeat: 'no-repeat',
    backgroundAttachment: config.attachment || 'fixed'
  };
  
  return style;
}

// 获取遮罩类名
export function getOverlayClass(overlay?: string): string {
  switch (overlay) {
    case 'light':
      return 'overlay-dark';
    case 'medium':
      return 'overlay-dark-strong';  // 提升中等遮罩强度
    case 'strong':
      return 'overlay-dark-strong';
    default:
      return 'overlay-dark';  // 默认添加基础遮罩
  }
}
