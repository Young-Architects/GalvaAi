import type { Metadata } from 'next'

import { AuthForm } from '@/components/sections/AuthForm'
import { getAuthPage } from '@/lib/cms/queries'

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getAuthPage()
  return { title: seo.title, description: seo.description }
}

// `searchParams` is a Promise in Next 16 and must be awaited.
export default async function AuthRoute({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string }>
}) {
  const [content, params] = await Promise.all([getAuthPage(), searchParams])
  const mode = params.mode === 'signup' ? 'signup' : 'signin'

  return <AuthForm content={content} initialMode={mode} />
}
