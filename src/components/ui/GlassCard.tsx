import type { ReactNode } from 'react'

import { cn } from '@/lib/utils/cn'

/**
 * The translucent card used by every grid on the site: semi-opaque fill over
 * the blurred backdrop, soft offset shadow, and a slight lift on hover.
 */
export function GlassCard({
  children,
  className,
  hover = true,
}: {
  children: ReactNode
  className?: string
  hover?: boolean
}) {
  return (
    <div
      className={cn(
        'flex h-full flex-grow flex-col items-center rounded-lg bg-card_bg p-6 text-center',
        'shadow-[0_5px_12px_-4px] transition-transform duration-300',
        hover && 'transform hover:scale-105',
        className,
      )}
    >
      {children}
    </div>
  )
}
