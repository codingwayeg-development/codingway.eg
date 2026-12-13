import { SitePage } from '@/components/site-page'
import { pageMetadata } from '@/lib/site-seo'

export async function generateMetadata() {
  return pageMetadata('ar', 'home')
}
export default function HomePage() {
  return <SitePage page="home" language="ar" />
}
