// config/nav.ts - QC Modules 科研平台导航配置
export const NAV = {
  brand: { 
    label: 'QC Modules', 
    href: '/',
    description: '化学计算模块化平台'
  },
  main: [
    { label: 'Home', href: '/' },
    { label: 'Intro', href: '/intro' },
    { label: 'Download', href: '/download' },
    { label: 'Backends', href: '/modules/backends' },
    { label: 'Analysers', href: '/modules/analysers' },
    { label: 'Upload', href: '/modules/upload' },
    { label: 'Contact', href: '/contact' }
  ],
  right: [
    { 
      label: 'Search', 
      type: 'search',
      placeholder: 'Search modules…'
    },
    { 
      label: 'EN / 中文', 
      type: 'language',
      options: [
        { label: 'EN', value: 'en' },
        { label: '中文', value: 'zh' }
      ]
    },
    { 
      label: 'Login', 
      href: '/auth/login',
      type: 'auth'
    }
  ]
} as const;

export type NavItem = typeof NAV.main[number];
export type NavRightItem = typeof NAV.right[number];
