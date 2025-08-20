import createMiddleware from 'next-intl/middleware'
import { NextRequest, NextResponse } from 'next/server'

// 创建简化的 next-intl 中间件
const intlMiddleware = createMiddleware({
  locales: ['en', 'zh'],
  defaultLocale: 'zh'
})

// 需要认证的路径（不包含语言前缀）
const protectedPaths = [
  '/modules/upload',
  '/admin'
]

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // 处理根路径重定向到默认语言
  if (pathname === '/') {
    return NextResponse.redirect(new URL('/zh', request.url))
  }
  
  // 排除特定路径，不进行国际化处理
  const excludedPaths = ['/api', '/_next', '/favicon.ico']
  const isExcluded = excludedPaths.some(path => pathname.startsWith(path))
  
  if (isExcluded) {
    return NextResponse.next()
  }

  // 提取不带语言前缀的路径进行认证检查
  const pathWithoutLocale = pathname.replace(/^\/(en|zh)/, '') || '/'
  
  // 检查是否是受保护的路径
  const isProtectedPath = protectedPaths.some(path => pathWithoutLocale.startsWith(path))
  
  if (isProtectedPath) {
    // 检查认证状态
    const token = request.cookies.get('auth-token')?.value
    
    if (!token) {
      // 构建登录页面URL
      const locale = pathname.split('/')[1]
      const validLocale = ['en', 'zh'].includes(locale) ? locale : 'zh'
      const loginUrl = new URL(`/${validLocale}/auth/login`, request.url)
      loginUrl.searchParams.set('redirect', pathname)
      return NextResponse.redirect(loginUrl)
    }
  }

  // 让 next-intl 处理国际化路由
  return intlMiddleware(request)
}

export const config = {
  // 简化匹配规则，避免过度匹配
  matcher: [
    // 匹配除了API、静态文件等路径之外的所有路径
    '/((?!api|_next|_vercel|.*\\..*).*)' 
  ]
}