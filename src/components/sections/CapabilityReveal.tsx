'use client'

import { useEffect, useRef, useState } from 'react'

import { SectionHeading } from '@/components/ui/SectionHeading'
import type { RevealListSection } from '@/lib/cms/types'

/**
 * "What can GALVA.AI do?" — three tall glass panels that show a short label
 * until the panel is fully in view, then cross-fade to the full explanation.
 *
 * The observer uses threshold 1 (the whole card must be visible), matching
 * the original's behaviour of revealing only when a card is centred.
 */
export function CapabilityReveal({ content }: { content: RevealListSection }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const attr = entry.target.getAttribute('data-index')
          if (attr === null) return
          const index = Number.parseInt(attr, 10)

          if (entry.isIntersecting) {
            setActiveIndex(index)
          } else {
            setActiveIndex((current) => (current === index ? null : current))
          }
        })
      },
      { threshold: 1 },
    )

    const nodes = cardRefs.current.filter((node): node is HTMLDivElement => Boolean(node))
    nodes.forEach((node) => observer.observe(node))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="relative flex w-full flex-col items-center px-5 pb-20">
      <SectionHeading heading={content.heading} subheading={content.subheading} />

      <section className="mx-auto flex w-[80vw] max-w-[1000px] flex-col items-center justify-center">
        {content.cards.map((card, index) => (
          <div
            key={card.id}
            data-index={index}
            ref={(node) => {
              cardRefs.current[index] = node
            }}
            className="relative mb-10 flex h-auto min-h-80 w-full items-center justify-center rounded-lg border border-gray-300 bg-card_bg p-5 shadow-[0_0_12px_-4px] transition-all duration-100 ease-in mq950:min-h-[21rem]"
          >
            <div
              className={`absolute p-[1rem] text-center text-3xl font-medium text-text transition-opacity duration-500 ease-in-out mq950:text-xl mq450:text-[1rem] mq450:leading-[1.5rem] ${
                activeIndex === index ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {card.revealText}
            </div>
            <div
              className={`p-[1rem] text-center text-3xl text-text transition-opacity duration-500 ease-in-out mq950:text-xl mq450:text-[1rem] mq450:leading-[1.75rem] ${
                activeIndex === index ? 'opacity-0' : 'opacity-100'
              }`}
            >
              {card.text}
            </div>
          </div>
        ))}
      </section>
    </div>
  )
}
