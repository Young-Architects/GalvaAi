import Link from 'next/link'

import type { HeroSection } from '@/lib/cms/types'

/**
 * Full-bleed hero. A muted looping video sits behind a black-to-transparent
 * gradient at 35% brightness, with the headline stack left-aligned on
 * desktop and centred below 450px. Type scales down across all four
 * breakpoints exactly as on the original.
 */
export function Hero({ content }: { content: HeroSection }) {
  return (
    <div
      id="home"
      className="relative left-0 z-10 flex w-full flex-col items-start gap-[2rem] px-[5rem] py-20 mq1425:px-[4rem] mq950:px-[3rem] mq450:items-center mq450:gap-[1rem] mq450:px-5"
    >
      <div className="flex flex-col items-start brightness-125 drop-shadow-md mq450:items-center">
        <p className="mt-5 text-left text-[6rem] text-white text-shadow-lg mq1900:text-[5rem] mq1425:text-[4rem] mq950:text-[3rem] mq450:text-center mq450:text-[2.5rem]">
          {content.welcomeText} <span className="font-medium">{content.brandName}</span>
        </p>
        <p className="mt-2 text-left text-[5rem] text-white text-shadow-lg mq1900:text-[4rem] mq1425:text-[3rem] mq950:text-[2rem] mq450:text-center mq450:text-[1.5rem]">
          {content.subheadline}
        </p>
      </div>

      <p className="mt-[1.5rem] max-w-2xl text-left text-[4rem] text-white drop-shadow-md mq1900:text-[3rem] mq1425:text-[2rem] mq950:mt-[1rem] mq950:text-[1.5rem] mq450:text-center mq450:text-[1.2rem]">
        {content.description}
      </p>

      <Link
        href={content.ctaHref}
        className="flex min-w-[13rem] cursor-pointer items-center justify-center rounded-lg border border-solid border-white bg-button_bg px-5 py-2.5 text-center text-[1.5rem] font-medium text-white no-underline shadow-md transition-all duration-200 hover:bg-button_bg_hover focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 mq450:text-[1rem]"
      >
        {content.ctaLabel}
      </Link>

      {/* Video backdrop: sits behind the copy, bleeding slightly past the left edge. */}
      <div className="absolute top-0 right-0 left-[-1rem] z-[-1] h-full w-[105%] bg-gradient-to-br from-black to-transparent shadow-[0_5px_12px_-2px_black]">
        <video
          className="h-full w-full object-cover brightness-[0.35]"
          src={content.backgroundVideo.url}
          autoPlay
          loop
          muted
          playsInline
          aria-hidden
        />
      </div>
    </div>
  )
}
