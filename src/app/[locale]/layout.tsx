import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { ReactNode } from 'react'
import { Inter } from 'next/font/google'
import '../globals.css'
import { Header } from '@/components/common/header'
import { Footer } from '@/components/common/footer'

const inter = Inter({ subsets: ['latin'] })

// 支持的语言列表
const locales = ['en', 'zh']

type Props = {
  children: ReactNode
  params: { locale: string }
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params: { locale }
}: {
  params: { locale: string }
}) {
  const isZh = locale === 'zh'
  
  return {
    title: isZh ? 'QC 模块中心' : 'QC Modules Hub',
    description: isZh 
      ? '专业的量化化学和材料建模自动化模块中央仓库'
      : 'Central repository for quantum chemistry and materials modeling automation modules',
    keywords: isZh 
      ? ['量化化学', '计算化学', '材料科学', 'ORCA', 'VASP']
      : ['quantum chemistry', 'computational chemistry', 'materials science', 'ORCA', 'VASP'],
  }
}

export default async function LocaleLayout({
  children,
  params: { locale }
}: Props) {
  // 验证语言参数
  if (!locales.includes(locale)) {
    notFound()
  }

  // 获取翻译消息
  const messages = await getMessages()

  return (
    <html lang={locale} className="dark">
      <body className={`${inter.className} bg-dark-100 text-white antialiased`}>
        <NextIntlClientProvider messages={messages}>
          <div className="min-h-screen flex flex-col bg-gradient-to-br from-dark-100 via-dark-50 to-dark-100">
            <Header />
            <main className="flex-1 relative">
              {children}
            </main>
            <Footer />
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
