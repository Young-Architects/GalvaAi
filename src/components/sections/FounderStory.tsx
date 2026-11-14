'use client'

import Image from 'next/image'
import Link from 'next/link'

import { useTheme } from '@/components/providers/ThemeProvider'
import type { FounderStorySection } from '@/lib/cms/types'

/**
 * The "About Us" band: portrait on the left, the founder's three paragraphs
 * and signature on the right, both in opaque modal-coloured panels. The
 * signature is inverted in dark mode so the black ink stays legible.
 *
 * Carries id="about-us", which the navbar and the footer scroll to.
 */
export function FounderStory({ content }: { content: FounderStorySection }) {
  const { theme } = useTheme()

  return (
    <div>
      <div className="relative z-[1] flex flex-col items-center justify-center p-6">
        <div className="flex w-[90vw] flex-row items-stretch gap-6 mq950:flex-col">
          <div className="flex w-1/2 items-center justify-center overflow-hidden rounded-lg bg-modal_bg shadow-lg mq950:w-full">
            <Image
              src={content.portrait.url}
              alt={content.portrait.alternativeText || 'Profile'}
              width={content.portrait.width ?? 1000}
              height={content.portrait.height ?? 1200}
              className="h-full w-full object-cover"
              style={{ filter: 'drop-shadow(0 4px 6px rgba(255, 255, 255, 0.5))' }}
            />
          </div>

          <div
            id="about-us"
            className="flex w-1/2 flex-col rounded-lg bg-modal_bg p-6 shadow-lg mq950:w-full md:p-10"
          >
            <h2 className="mb-4 text-3xl font-semibold text-text mq950:text-2xl">{content.heading}</h2>

            {content.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={`text-base text-text mq950:text-sm ${index === 0 ? 'mb-4' : 'mb-6'}`}
              >
                {paragraph}
              </p>
            ))}

            <div className="flex flex-col items-start">
              <Image
                src={content.signature.url}
                alt={content.signature.alternativeText || content.authorName}
                width={content.signature.width ?? 300}
                height={content.signature.height ?? 120}
                className={`mb-2 w-32 ${theme === 'dark' ? 'brightness-[100]' : ''}`}
              />
              <p className="text-base text-text mq950:text-sm">
                {content.authorName} <br />
                {content.authorRole}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex w-full justify-center mq950:mt-6">
          <Link
            href={content.ctaHref}
            className="flex min-w-[13rem] cursor-pointer items-center justify-center rounded-lg border border-solid border-white bg-button_bg px-5 py-2.5 text-center text-[1.5rem] font-medium text-white no-underline shadow-md transition-all duration-200 hover:bg-button_bg_hover focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 mq450:text-[1rem]"
          >
            {content.ctaLabel}
          </Link>
        </div>
      </div>
    </div>
  )
}
