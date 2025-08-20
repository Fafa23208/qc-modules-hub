'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useState, useEffect } from 'react'

import { useTranslations } from 'next-intl'

interface User {
  id: string
  email: string
  displayName: string | null
  role: string
}

export function Header() {
  const pathname = usePathname()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const t = useTranslations('navigation')

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      const response = await fetch('/api/auth/me')
      if (response.ok) {
        const data = await response.json()
        setUser(data.user)
      }
    } catch (error) {
      console.error('Auth check failed:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' })
      setUser(null)
      window.location.href = '/'
    } catch (error) {
      console.error('Logout failed:', error)
    }
  }

  const navigation = [
    { name: t('home'), href: '/' },
    { name: t('intro'), href: '/intro' },
    { name: t('download'), href: '/download' },
    { name: t('backends'), href: '/modules/backends' },
    { name: t('analysers'), href: '/modules/analysers' },
    { name: t('contact'), href: '/contact' },
  ]

  return (
    <header className="sticky top-0 z-50 glass border-b border-white/10 backdrop-blur-lg bg-black/30 supports-[backdrop-filter]:bg-black/20">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-8">
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="h-8 w-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg group-hover:shadow-blue-500/25 transition-all duration-300 glow-blue">
              <span className="text-white font-bold text-sm">QC</span>
            </div>
            <span className="font-bold text-xl text-white group-hover:text-blue-300 transition-colors duration-200">
              Modules Hub
            </span>
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "text-sm font-medium transition-all duration-200 hover:text-blue-300 relative px-3 py-2 rounded-lg",
                  pathname === item.href 
                    ? "text-blue-400 bg-white/10" 
                    : "text-white/80 hover:bg-white/5"
                )}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center space-x-4">
          {/* 语言切换器 */}
          <div className="hidden sm:block">
            <button 
              className="flex items-center space-x-1 px-3 py-2 text-sm text-secondary hover:text-primary rounded-lg hover:bg-card transition-colors"
              onClick={() => {
                const currentPath = window.location.pathname;
                const newPath = currentPath.startsWith('/zh') 
                  ? currentPath.replace('/zh', '/en')
                  : currentPath.startsWith('/en')
                  ? currentPath.replace('/en', '/zh')
                  : '/zh' + currentPath;
                window.location.href = newPath;
              }}
            >
              <span>EN / 中文</span>
            </button>
          </div>
          
          {!loading && (
            <>
              {user ? (
                <div className="flex items-center space-x-4">
                  {(user.role === 'CONTRIBUTOR' || user.role === 'MAINTAINER' || user.role === 'ADMIN') && (
                    <Link href="/modules/upload">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="btn-hover border-white/20 bg-white/5 hover:bg-white/10 text-white hover:text-blue-300"
                      >
                        {t('uploadModule') || 'Upload Module'}
                      </Button>
                    </Link>
                  )}
                  {user.role === 'ADMIN' && (
                    <Link href="/admin">
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="btn-hover border-purple-500/30 bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 hover:text-purple-200"
                      >
                        {t('admin')}
                      </Button>
                    </Link>
                  )}
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-white/70 hidden sm:block">
                      {user.displayName || user.email}
                    </span>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={handleLogout}
                      className="btn-hover text-white/80 hover:text-white hover:bg-white/10"
                    >
                      {t('logout')}
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <Link href="/auth/login">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="btn-hover text-white/80 hover:text-white hover:bg-white/10"
                    >
                      {t('login')}
                    </Button>
                  </Link>
                  <Link href="/auth/register">
                    <Button 
                      size="sm"
                      className="btn-hover bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-400 hover:to-purple-500 text-white border-0 glow-blue"
                    >
                      {t('register')}
                    </Button>
                  </Link>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </header>
  )
}
