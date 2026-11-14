import type { Metadata } from 'next'

import { GradientButton } from '@/components/ui/GradientButton'

export const metadata: Metadata = {
  title: 'Profile',
  description: 'Your GALVA.AI account details and subscription.',
}

/**
 * Account screen. The field values are placeholders until an auth backend is
 * connected — the layout, type scale and controls match the live site so the
 * data can simply be dropped in.
 */
const fields = [
  { label: 'First name', value: 'Patrick' },
  { label: 'Last name', value: 'Boehm' },
  { label: 'Email', value: 'patrick@galva.ai' },
  { label: 'Subscription Plan', value: 'Galva.AI Free' },
  { label: 'Subscription Start Date', value: '—' },
  { label: 'Subscription End Date', value: 'Running free plan' },
]

export default function ProfilePage() {
  return (
    <main className="relative mx-auto flex w-full flex-col items-center p-8 font-ubuntu mq450:px-5 mq450:pb-25">
      <section className="z-10 mt-[90px] w-full max-w-[700px] rounded-xl bg-card_bg p-10 text-center text-text shadow-[0_0_12px_-4px] mq450:p-5">
        <h1 className="mb-10 text-[3.5rem] mq1900:text-[3rem] mq1425:text-[2.5rem] mq950:text-[2rem]">
          Profile
        </h1>

        <div className="space-y-6 text-left">
          {fields.map((field) => (
            <div key={field.label} className="flex flex-col items-start">
              <label className="text-[1.2rem] text-text opacity-60 mq950:text-[1rem]">
                {field.label}
              </label>
              <div className="text-[1.8rem] font-bold text-text mq1900:text-[1.6rem] mq950:text-[1.4rem] mq450:text-[1.2rem]">
                {field.value}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <GradientButton size="modal">Log Out</GradientButton>
        </div>
      </section>
    </main>
  )
}
