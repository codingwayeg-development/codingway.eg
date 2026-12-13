import type { MetadataRoute } from 'next'
import { getSiteUrl } from '@/lib/site-seo'

export const dynamic = 'force-dynamic'

export default async function robots(): Promise<MetadataRoute.Robots> {
  const siteUrl = await getSiteUrl()
  return { rules: { userAgent: '*', allow: '/' }, ...(siteUrl ? { sitemap: `${siteUrl}/sitemap.xml` } : {}) }
}
