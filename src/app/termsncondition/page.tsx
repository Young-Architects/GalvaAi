import type { Metadata } from 'next'

import { LegalDocument } from '@/components/sections/LegalDocument'
import { getLegalPage } from '@/lib/cms/queries'

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getLegalPage('terms-and-conditions')
  return { title: seo.title, description: seo.description }
}

export default async function TermsAndConditionsPage() {
  const page = await getLegalPage('terms-and-conditions')
  return <LegalDocument page={page} />
}
