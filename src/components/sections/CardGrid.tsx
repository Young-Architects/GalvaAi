import { GlassCard } from '@/components/ui/GlassCard'
import { SectionHeading } from '@/components/ui/SectionHeading'
import type { CardGridSection } from '@/lib/cms/types'
import { cn } from '@/lib/utils/cn'

/**
 * Shared grid band. "We know the problem!" runs three up (2 at 950px, 1 at
 * 450px); "Benefits for the Customer" runs two up and stacks at 950px.
 */
export function CardGrid({
  content,
  columns = 3,
  className,
}: {
  content: CardGridSection
  columns?: 2 | 3
  className?: string
}) {
  return (
    <div className={cn('px-5 pb-20', className)}>
      <SectionHeading heading={content.heading} subheading={content.subheading} />

      <div className="flex items-center justify-center">
        <div
          className={cn(
            'grid w-full max-w-[90vw] gap-6',
            columns === 3
              ? 'grid-cols-3 mq950:grid-cols-2 mq450:grid-cols-1'
              : 'grid-cols-2 mq950:grid-cols-1',
          )}
        >
          {content.cards.map((card) => (
            <GlassCard key={card.id}>
              <h3 className="mb-4 text-3xl font-bold text-text mq950:text-2xl">{card.title}</h3>
              <p className="text-xl text-text mq950:text-lg">{card.description}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  )
}
