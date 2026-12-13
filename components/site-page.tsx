'use client'

import { useEffect } from 'react'
import { initializeSite, renderSite } from '@/js/main.js'

export function SitePage({ page, language = 'ar' }: { page: 'home' | 'cyber' | 'ai'; language?: 'ar' | 'en' }) {
  useEffect(() => initializeSite(page, language), [page, language])

  return (
    <>
      <a className="skip" href="#main">{language === 'ar' ? 'تخطي إلى المحتوى' : 'Skip to content'}</a>
      <div id="app" dangerouslySetInnerHTML={{ __html: renderSite(page, language) }} />
    </>
  )
}
