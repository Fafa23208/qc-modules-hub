'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { PageBackground } from '@/components/common/PageBackground'
import { AlertCircle, Loader2, UserPlus, Eye, EyeOff, CheckCircle } from 'lucide-react'
import Link from 'next/link'

export default function RegisterPage({ params: { locale } }: { params: { locale: string } }) {
  const router = useRouter()
  const isZh = locale === 'zh'
  
  const [formData, setFormData] = useState({
    displayName: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    // 验证密码匹配
    if (formData.password !== formData.confirmPassword) {
      setError(isZh ? '密码不匹配' : 'Passwords do not match')
      setIsLoading(false)
      return
    }

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          displayName: formData.displayName,
          email: formData.email,
          password: formData.password
        }),
      })

      if (response.ok) {
        setSuccess(true)
        // 注册成功，3秒后跳转到登录页面
        setTimeout(() => {
          router.push(`/${locale}/auth/login`)
        }, 3000)
      } else {
        const errorData = await response.text()
        setError(errorData || (isZh ? '注册失败' : 'Registration failed'))
      }
    } catch (error) {
      setError(isZh ? '注册过程中出现错误' : 'Error during registration')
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

  if (success) {
    return (
      <PageBackground>
        <div className="min-h-screen flex items-center justify-center py-12 px-4">
          <Card className="w-full max-w-md">
            <CardContent className="pt-6">
              <div className="text-center space-y-4">
                <CheckCircle className="h-16 w-16 text-green-600 mx-auto" />
                <h2 className="text-2xl font-bold text-green-600">
                  {isZh ? '注册成功！' : 'Registration Successful!'}
                </h2>
                <p className="text-muted-foreground">
                  {isZh 
                    ? '您的账户已成功创建。3秒后将自动跳转到登录页面。'
                    : 'Your account has been created successfully. Redirecting to login page in 3 seconds.'
                  }
                </p>
                <Button asChild>
                  <Link href={`/${locale}/auth/login`}>
                    {isZh ? '立即登录' : 'Sign In Now'}
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </PageBackground>
    )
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
              {isZh ? '创建账户' : 'Create Account'}
            </CardTitle>
            <CardDescription className="text-center">
              {isZh 
                ? '注册新账户以开始使用 QC Modules Hub'
                : 'Sign up for a new account to start using QC Modules Hub'
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="displayName" className="text-sm font-medium">
                  {isZh ? '显示名称' : 'Display Name'}
                </label>
                <Input
                  id="displayName"
                  name="displayName"
                  type="text"
                  placeholder={isZh ? '输入您的显示名称' : 'Enter your display name'}
                  value={formData.displayName}
                  onChange={handleInputChange}
                  required
                  disabled={isLoading}
                />
              </div>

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
                    minLength={6}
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

              <div className="space-y-2">
                <label htmlFor="confirmPassword" className="text-sm font-medium">
                  {isZh ? '确认密码' : 'Confirm Password'}
                </label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder={isZh ? '再次输入密码' : 'Enter password again'}
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    required
                    disabled={isLoading}
                    minLength={6}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    disabled={isLoading}
                  >
                    {showConfirmPassword ? (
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
                    {isZh ? '注册中...' : 'Creating account...'}
                  </>
                ) : (
                  <>
                    <UserPlus className="mr-2 h-4 w-4" />
                    {isZh ? '创建账户' : 'Create Account'}
                  </>
                )}
              </Button>
            </form>

            <div className="mt-6 text-center space-y-2">
              <p className="text-sm text-muted-foreground">
                {isZh ? '已有账户？' : 'Already have an account?'}
              </p>
              <Link 
                href={`/${locale}/auth/login`}
                className="text-sm text-primary hover:underline"
              >
                {isZh ? '立即登录' : 'Sign in now'}
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageBackground>
  )
}