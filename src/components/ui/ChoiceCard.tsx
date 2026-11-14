import Image from 'next/image'
import type { ReactNode } from 'react'

import type { MediaSource } from '@/lib/cms/types'
import { cn } from '@/lib/utils/cn'

/**
 * The big 500x300 selectable tile used on both the dashboard and the
 * subscription page: a glowing icon, a large title, and an optional
 * sub-line. Translucent fill, white 2px border, 25px backdrop blur.
 */
export function ChoiceCard({
  title,
  subtitle,
  icon,
  comingSoon = false,
  comingSoonLabel = 'Coming soon',
  footer,
  onClick,
  as = 'div',
}: {
  title: string
  subtitle?: string
  icon: MediaSource
  comingSoon?: boolean
  comingSoonLabel?: string
  footer?: ReactNode
  onClick?: () => void
  as?: 'div' | 'button'
}) {
  const Wrapper = as
  const interactive = as === 'button'

  return (
    <div className="relative mq450:mx-auto mq450:w-[85vw]">
      <Wrapper
        {...(interactive ? { type: 'button' as const, onClick } : {})}
        className={cn(
          'flex h-[300px] w-[500px] flex-shrink-0 flex-col items-center justify-center p-8 text-center',
          'rounded-3xl border-2 border-solid border-white bg-card_bg text-text shadow-lg backdrop-blur-[25px]',
          'transition-all duration-100 ease-in-out',
          'mq950:h-[250px] mq950:w-[400px] mq450:h-full mq450:w-full max-md:p-5',
          comingSoon ? 'cursor-not-allowed' : 'cursor-pointer',
        )}
        aria-disabled={comingSoon || undefined}
      >
        {icon.url ? (
          <Image
            src={icon.url}
            alt={icon.alternativeText || `${title} icon`}
            width={icon.width ?? 200}
            height={icon.height ?? 200}
            loading="lazy"
            className="aspect-square w-[100px] max-w-full object-contain"
            style={{ filter: 'drop-shadow(0 4px 6px rgba(255, 255, 255, 0.5))' }}
          />
        ) : null}

        <div className="mt-5 text-[2.5rem] mq950:mt-10 mq950:text-[1.5rem] mq450:text-[1.2rem]">
          {title}
          <br />
          {comingSoon ? (
            <span className="text-[1.5rem] text-coming_soon mq950:mt-10 mq450:text-[1.2rem]">
              {comingSoonLabel}
            </span>
          ) : null}
        </div>

        {subtitle ? <div className="text-violet-600">{subtitle}</div> : null}
        {footer ? <div className="mt-[1rem]">{footer}</div> : null}
      </Wrapper>
    </div>
  )
}
