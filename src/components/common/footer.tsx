'use client'

import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { usePathname } from 'next/navigation'

export function Footer() {
  const t = useTranslations('footer')
  const pathname = usePathname()
  const locale = pathname.split('/')[1] || 'zh'
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="h-6 w-6 bg-primary rounded-md flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xs">QC</span>
              </div>
              <span className="font-semibold">Modules Hub</span>
            </div>
            <p className="text-sm text-muted-foreground">
              {t('description')}
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">{t('gettingStarted')}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href={`/${locale}/intro`} className="text-muted-foreground hover:text-foreground">
                  {t('userGuide')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/download`} className="text-muted-foreground hover:text-foreground">
                  {t('downloadQc')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/modules/backends`} className="text-muted-foreground hover:text-foreground">
                  {t('browseBackends')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/modules/analysers`} className="text-muted-foreground hover:text-foreground">
                  {t('browseAnalysers')}
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">{t('community')}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href={`/${locale}/modules/upload`} className="text-muted-foreground hover:text-foreground">
                  {t('uploadModule')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/contact`} className="text-muted-foreground hover:text-foreground">
                  {t('contactUs')}
                </Link>
              </li>
              <li>
                <a href="https://github.com" className="text-muted-foreground hover:text-foreground">
                  GitHub
                </a>
              </li>
              <li>
                <Link href={`/${locale}/intro`} className="text-muted-foreground hover:text-foreground">
                  {t('documentation')}
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">{t('support')}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href={`/${locale}/contact`} className="text-muted-foreground hover:text-foreground">
                  {t('helpCenter')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/intro`} className="text-muted-foreground hover:text-foreground">
                  {t('apiReference')}
                </Link>
              </li>
              <li>
                <a href="https://www.hku.hk" className="text-muted-foreground hover:text-foreground">
                  {t('universityHk')}
                </a>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-foreground">
                  {t('termsOfService')}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-muted-foreground">
              {t('copyright')}
            </p>
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              <span className="text-sm text-muted-foreground">
                {t('builtWith')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
