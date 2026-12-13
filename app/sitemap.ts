import type { MetadataRoute } from 'next'
import { getSiteUrl, pagePaths } from '@/lib/site-seo'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = await getSiteUrl()
  if (!siteUrl) return []

  return Object.values(pagePaths).flatMap((path) => {
    const ar = new URL(path || '/', siteUrl).toString()
    const en = new URL(`/en${path}`, siteUrl).toString()
    return [ar, en].map((url) => ({ url, alternates: { languages: { ar, en, 'x-default': ar } } }))
  })
}
