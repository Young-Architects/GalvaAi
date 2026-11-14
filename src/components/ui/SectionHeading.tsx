import { cn } from '@/lib/utils/cn'

/**
 * Centred section header: bold title, optional wide lead paragraph.
 * Matches the type scale used across every band on the landing page.
 */
export function SectionHeading({
  heading,
  subheading,
  className,
}: {
  heading: string
  subheading?: string
  className?: string
}) {
  return (
    <div className={cn('relative z-10 mb-10 w-full px-20 text-center text-text mq950:px-5', className)}>
      <h2 className="mb-4 text-3xl font-bold text-text mq950:text-2xl">{heading}</h2>
      {subheading ? (
        <p className="text-center text-2xl mq950:text-lg mq450:text-[1rem] mq450:leading-[1.5rem]">
          {subheading}
        </p>
      ) : null}
    </div>
  )
}
