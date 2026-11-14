import Image from 'next/image'

import type { AppShowcaseSection } from '@/lib/cms/types'

/**
 * Phone mock-up beside a single large statement, inside one wide glass
 * panel. The image carries a white glow so it reads on both themes.
 */
export function AppShowcase({ content }: { content: AppShowcaseSection }) {
  return (
    <div className="w-full bg-transparent p-4">
      <div className="relative z-[1] mx-auto my-8 w-[90vw] rounded-lg bg-card_bg p-8 shadow-[0_5px_12px_-4px] mq950:w-full mq950:p-4">
        <div className="flex min-h-[500px] flex-row items-center justify-center mq950:min-h-[400px] mq950:flex-col">
          <div className="z-[1] mb-0 flex w-1/2 items-center justify-center mq950:mb-4 mq950:w-full">
            <Image
              src={content.image.url}
              alt={content.image.alternativeText || 'GALVA.AI APP'}
              width={content.image.width ?? 900}
              height={content.image.height ?? 1200}
              className="w-full max-w-sm rounded-xl mq950:w-3/4"
              style={{ filter: 'drop-shadow(0 4px 6px rgba(255, 255, 255, 0.5))' }}
            />
          </div>

          <div className="w-full text-left mq950:text-center">
            <p className="transform text-3xl font-semibold text-text transition-transform duration-300 hover:scale-110 mq950:text-2xl">
              {content.body}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
