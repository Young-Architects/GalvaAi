import type { Metadata } from 'next'

import { LegalDocument } from '@/components/sections/LegalDocument'
import { getLegalPage } from '@/lib/cms/queries'

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getLegalPage('privacy-policy')
  return { title: seo.title, description: seo.description }
}

export default async function PrivacyPolicyPage() {
  const page = await getLegalPage('privacy-policy')
  return <LegalDocument page={page} />
}
