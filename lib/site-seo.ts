import type { Metadata } from 'next'
import { headers } from 'next/headers'

export type Language = 'ar' | 'en'
export type SitePageName = 'home' | 'cyber' | 'ai'

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '')

export async function getSiteUrl() {
  if (configuredSiteUrl) return configuredSiteUrl

  const requestHeaders = await headers()
  const host = requestHeaders.get('host')?.toLowerCase()
  if (!host) return undefined

  const hostname = host.replace(/:\d+$/, '')
  if (!hostname.endsWith('.workers.dev')) return undefined

  return `https://${hostname}`
}

export const pagePaths: Record<SitePageName, string> = {
  home: '',
  cyber: '/programs/cybersecurity',
  ai: '/programs/artificial-intelligence',
}

const seo: Record<Language, Record<SitePageName, { title: string; description: string }>> = {
  ar: {
    home: { title: 'CodingWay Academy | من التعلم إلى العمل', description: 'CodingWay Academy أكاديمية مصرية للتعليم التقني العملي في مجالات متنوعة. ابدأ بالذكاء الاصطناعي والأمن السيبراني، واستكشف مسارات مستقبلية في البرمجة والبيانات وتطوير الويب.' },
    cyber: { title: 'برنامج الأمن السيبراني | CodingWay Academy', description: 'اكتشف أساسيات الأمن السيبراني والشبكات والأنظمة وأمن الويب مع برنامج CodingWay العملي للمبتدئين.' },
    ai: { title: 'برنامج الذكاء الاصطناعي | CodingWay Academy', description: 'ابدأ تعلم Python وتحليل البيانات وأساسيات تعلم الآلة مع برنامج CodingWay العملي للمبتدئين.' },
  },
  en: {
    home: { title: 'CodingWay Academy | Learn, Build, Grow', description: 'CodingWay Academy is an Egyptian technology education academy offering practical, project-based learning across fields including cybersecurity, artificial intelligence, software development, data, and web technologies.' },
    cyber: { title: 'Cybersecurity Program | CodingWay Academy', description: 'Build your foundation in cybersecurity, networks, systems and web security with CodingWay’s practical beginner program.' },
    ai: { title: 'Artificial Intelligence Program | CodingWay Academy', description: 'Learn Python, data analysis and machine learning fundamentals with CodingWay’s practical beginner program.' },
  },
}

export async function pageMetadata(language: Language, page: SitePageName): Promise<Metadata> {
  const { title, description } = seo[language][page]
  const path = pagePaths[page]
  const siteUrl = await getSiteUrl()
  const absolute = siteUrl ? new URL(`${language === 'en' ? '/en' : ''}${path || '/'}`, siteUrl).toString() : undefined
  const languages = siteUrl ? {
    ar: new URL(path || '/', siteUrl).toString(),
    en: new URL(`/en${path}`, siteUrl).toString(),
    'x-default': new URL(path || '/', siteUrl).toString(),
  } : undefined
  const image = siteUrl ? new URL('/codingway-social-preview.png', siteUrl).toString() : undefined
  return {
    title, description,
    robots: { index: true, follow: true },
    ...(absolute ? { alternates: { canonical: absolute, languages } } : {}),
    openGraph: { title, description, type: 'website', locale: language === 'ar' ? 'ar_EG' : 'en_US', ...(absolute && image ? { url: absolute, images: [{ url: image, width: 2663, height: 1685, alt: 'CodingWay Academy — Learn, Build, Grow' }] } : {}) },
    twitter: { card: 'summary_large_image', title, description, ...(image ? { images: [image] } : {}) },
    icons: { icon: [{ url: '/codingway-logo-on-light.png', media: '(prefers-color-scheme: light)' }, { url: '/codingway-logo-on-dark.png', media: '(prefers-color-scheme: dark)' }], apple: '/codingway-logo-on-light.png' },
  }
}
