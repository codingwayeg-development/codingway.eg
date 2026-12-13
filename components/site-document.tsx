import type { ReactNode } from 'react'

const initialTheme = `document.documentElement.dataset.theme='light';try{document.documentElement.dataset.theme=localStorage.getItem('devspace-theme-v2')||'light'}catch(e){}`

export function SiteDocument({ children, language }: { children: ReactNode; language: 'ar' | 'en' }) {
  return (
    <html lang={language} dir={language === 'ar' ? 'rtl' : 'ltr'} data-theme="light" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: initialTheme }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
