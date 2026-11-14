import Link from 'next/link'

import type { IntroCtaSection } from '@/lib/cms/types'

/** Wide positioning paragraph followed by a 50vw-wide CTA. */
export function IntroCta({ content }: { content: IntroCtaSection }) {
  return (
    <div className="relative flex w-full flex-col items-center gap-5 px-20 py-20 mq950:px-5">
      <p className="text-center text-3xl mq950:text-lg">{content.body}</p>
      <Link
        href={content.ctaHref}
        className="mx-auto flex min-w-[50vw] cursor-pointer items-center justify-center rounded-lg border border-solid border-white bg-button_bg px-5 py-2.5 text-center text-[1.5rem] font-medium text-white no-underline shadow-md transition-all duration-200 hover:bg-button_bg_hover focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 mq450:min-w-[80vw] mq450:text-[1rem]"
      >
        {content.ctaLabel}
      </Link>
    </div>
  )
}
