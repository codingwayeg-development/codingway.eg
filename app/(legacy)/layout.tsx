import type { ReactNode } from 'react'
import { SiteDocument } from '@/components/site-document'
import '../../css/style.css'

export default function LegacyLayout({ children }: { children: ReactNode }) {
  return <SiteDocument language="ar">{children}</SiteDocument>
}
