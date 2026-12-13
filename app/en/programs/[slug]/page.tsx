import { notFound } from 'next/navigation'
import { SitePage } from '@/components/site-page'
import { pageMetadata } from '@/lib/site-seo'
import { programs, programPage } from '@/lib/programs'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export function generateStaticParams() { return Object.keys(programs).map((slug) => ({ slug })) }
export async function generateMetadata({ params }: Props) {
  const page = programPage((await params).slug)
  return page ? pageMetadata('en', page) : {}
}
export default async function Program({ params }: Props) {
  const page = programPage((await params).slug)
  if (!page) notFound()
  return <SitePage page={page} language="en" />
}
