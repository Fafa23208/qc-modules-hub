import { getRequestConfig } from 'next-intl/server'
import { notFound } from 'next/navigation'

// 支持的语言列表
export const locales = ['en', 'zh'] as const
export type Locale = typeof locales[number]

export default getRequestConfig(async ({ locale }) => {
  // 验证传入的语言是否受支持
  if (!locales.includes(locale as Locale)) {
    console.warn(`Unsupported locale: ${locale}, falling back to 'zh'`)
    locale = 'zh'
  }

  try {
    return {
      messages: (await import(`./messages/${locale}.json`)).default,
      timeZone: 'Asia/Hong_Kong',
      now: new Date()
    }
  } catch (error) {
    console.error(`Failed to load messages for locale: ${locale}`, error)
    // 回退到默认语言
    return {
      messages: (await import(`./messages/zh.json`)).default,
      timeZone: 'Asia/Hong_Kong',
      now: new Date()
    }
  }
})
