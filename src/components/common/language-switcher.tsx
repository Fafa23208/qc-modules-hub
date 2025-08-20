'use client'

import { useLocale } from 'next-intl'
import { useRouter, usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Globe } from 'lucide-react'
import { useState } from 'react'

export function LanguageSwitcher() {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const [isChanging, setIsChanging] = useState(false)

  const toggleLanguage = async () => {
    setIsChanging(true)
    
    try {
      // 确定目标语言
      const targetLocale = locale === 'zh' ? 'en' : 'zh'
      
      // 构建新的路径
      const segments = pathname.split('/').filter(Boolean)
      
      // 如果当前路径已经包含语言代码，替换它
      if (segments[0] === 'zh' || segments[0] === 'en') {
        segments[0] = targetLocale
      } else {
        // 如果没有语言代码，添加它
        segments.unshift(targetLocale)
      }
      
      const newPath = '/' + segments.join('/')
      
      // 导航到新路径
      router.push(newPath)
      
      // 刷新页面以确保语言切换生效
      setTimeout(() => {
        window.location.href = newPath
      }, 100)
      
    } catch (error) {
      console.error('Language switch failed:', error)
      setIsChanging(false)
    }
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleLanguage}
      disabled={isChanging}
      className="flex items-center space-x-2"
    >
      <Globe className="h-4 w-4" />
      <span className="text-sm">
        {isChanging ? '...' : locale === 'zh' ? 'EN' : '中文'}
      </span>
    </Button>
  )
}

// 简化版本的语言切换器 - 使用页面刷新
export function SimpleLanguageSwitcher() {
  const locale = useLocale()
  
  const switchLanguage = (newLocale: string) => {
    const url = new URL(window.location.href)
    
    // 现在始终有语言前缀，直接替换
    if (url.pathname.startsWith('/zh') || url.pathname.startsWith('/en')) {
      url.pathname = url.pathname.replace(/^\/(zh|en)/, `/${newLocale}`)
    } else {
      // 如果没有语言前缀（不应该发生），添加它
      url.pathname = `/${newLocale}${url.pathname}`
    }
    
    // 重定向到新URL
    window.location.href = url.toString()
  }

  return (
    <div className="flex items-center space-x-1">
      <Globe className="h-4 w-4 text-muted-foreground" />
      <button
        onClick={() => switchLanguage('zh')}
        className={`px-2 py-1 text-xs rounded ${
          locale === 'zh' 
            ? 'bg-primary text-primary-foreground' 
            : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        中文
      </button>
      <span className="text-muted-foreground">|</span>
      <button
        onClick={() => switchLanguage('en')}
        className={`px-2 py-1 text-xs rounded ${
          locale === 'en' 
            ? 'bg-primary text-primary-foreground' 
            : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        EN
      </button>
    </div>
  )
}
