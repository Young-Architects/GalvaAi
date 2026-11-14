import type { Metadata } from 'next'

import { PlanList } from '@/components/sections/PlanList'
import { getSubscriptionPage } from '@/lib/cms/queries'

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getSubscriptionPage()
  return { title: seo.title, description: seo.description }
}

export default async function SubscriptionPage() {
  const page = await getSubscriptionPage()

  return (
    <main className="relative flex min-h-screen w-full font-ubuntu">
      <div className="z-10 mt-[100px] mb-[2rem] flex h-full w-full flex-col items-center gap-[3rem]">
        <h1 className="mt-[2rem] text-center text-[3rem] uppercase mq1900:text-[2.8rem] mq1425:text-[2.3rem] mq950:text-[2rem] mq450:text-[1.5rem]">
          {page.heading}
        </h1>

        <PlanList plans={page.plans} modalHeading={page.modalHeading} />
      </div>
    </main>
  )
}
