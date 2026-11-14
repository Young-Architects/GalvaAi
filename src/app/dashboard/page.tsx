import type { Metadata } from 'next'
import Link from 'next/link'

import { ChoiceCard } from '@/components/ui/ChoiceCard'
import { getDashboardPage } from '@/lib/cms/queries'

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getDashboardPage()
  return { title: seo.title, description: seo.description }
}

export default async function DashboardPage() {
  const page = await getDashboardPage()

  return (
    <main className="relative flex min-h-screen w-full font-ubuntu">
      <div className="z-10 mt-[100px] mb-[2rem] flex h-full w-full flex-col items-center gap-[3rem]">
        <h1 className="mt-[2rem] text-center text-[3.2rem] uppercase mq1900:text-[2.8rem] mq1425:text-[2.2rem] mq950:text-[2rem] mq450:text-[1.5rem]">
          {page.heading}
        </h1>

        <div className="flex w-full flex-row flex-wrap justify-center gap-5 max-md:flex-col max-md:items-center">
          {page.modes.map((mode) =>
            mode.comingSoon ? (
              <ChoiceCard
                key={mode.id}
                title={mode.title}
                icon={mode.icon}
                comingSoon
                comingSoonLabel={mode.comingSoonLabel}
              />
            ) : (
              <Link key={mode.id} href="/chat" className="no-underline">
                <ChoiceCard title={mode.title} icon={mode.icon} />
              </Link>
            ),
          )}
        </div>
      </div>
    </main>
  )
}
