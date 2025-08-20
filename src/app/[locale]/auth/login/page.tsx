'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { PageBackground } from '@/components/common/PageBackground'
import { AlertCircle, Loader2, LogIn, Eye, EyeOff } from 'lucide-react'
import Link from 'next/link'

export default function LoginPage({ params: { locale } }: { params: { locale: string } }) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirectPath = searchParams.get('redirect') || `/${locale}`
  const isZh = locale === 'zh'
  
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  // 检查是否已经登录
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch('/api/auth/me')
        if (response.ok) {
          // 用户已登录，直接重定向
          router.push(redirectPath)
        }
      } catch (error) {
        // 忽略错误，继续显示登录页面
      }
    }
    checkAuth()
  }, [router, redirectPath])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        const result = await response.json()
        // 登录成功，重定向到目标页面
        router.push(redirectPath)
      } else {
        const errorData = await response.text()
        setError(errorData || (isZh ? '登录失败' : 'Login failed'))
      }
    } catch (error) {
      setError(isZh ? '登录过程中出现错误' : 'Error during login')
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    // 清除错误信息
    if (error) setError('')
  }

  return (
    <PageBackground>
      <div className="min-h-screen flex items-center justify-center py-12 px-4">
        <Card className="w-full max-w-md">
          <CardHeader className="space-y-1">
            <div className="flex items-center justify-center mb-4">
              <div className="h-8 w-8 bg-primary rounded-md flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">QC</span>
              </div>
            </div>
            <CardTitle className="text-2xl text-center">
              {isZh ? '登录账户' : 'Sign In'}
            </CardTitle>
            <CardDescription className="text-center">
              {isZh 
                ? '输入您的邮箱和密码以访问您的账户'
                : 'Enter your email and password to access your account'
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">
                  {isZh ? '邮箱地址' : 'Email Address'}
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder={isZh ? '输入您的邮箱' : 'Enter your email'}
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  disabled={isLoading}
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="password" className="text-sm font-medium">
                  {isZh ? '密码' : 'Password'}
                </label>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder={isZh ? '输入您的密码' : 'Enter your password'}
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                    disabled={isLoading}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={isLoading}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>

              {error && (
                <div className="flex items-center space-x-2 p-3 bg-red-50 border border-red-200 rounded-md">
                  <AlertCircle className="h-4 w-4 text-red-600" />
                  <span className="text-sm text-red-800">{error}</span>
                </div>
              )}

              <Button
                type="submit"
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {isZh ? '登录中...' : 'Signing in...'}
                  </>
                ) : (
                  <>
                    <LogIn className="mr-2 h-4 w-4" />
                    {isZh ? '登录' : 'Sign In'}
                  </>
                )}
              </Button>
            </form>

            <div className="mt-6 text-center space-y-2">
              <p className="text-sm text-muted-foreground">
                {isZh ? '还没有账户？' : "Don't have an account?"}
              </p>
              <Link 
                href={`/${locale}/auth/register`}
                className="text-sm text-primary hover:underline"
              >
                {isZh ? '创建新账户' : 'Create new account'}
              </Link>
            </div>

            {/* 开发环境快速登录提示 */}
            {process.env.NODE_ENV === 'development' && (
              <div className="mt-6 p-3 bg-blue-50 border border-blue-200 rounded-md">
                <p className="text-xs text-blue-800 text-center">
                  {isZh 
                    ? '开发环境：如需测试账户，请联系管理员'
                    : 'Development: Contact admin for test accounts'
                  }
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </PageBackground>
  )
}