import type { ReactNode } from 'react'
import { SiteDocument } from '@/components/site-document'
import '../../css/style.css'

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <SiteDocument language="en">{children}</SiteDocument>
}
