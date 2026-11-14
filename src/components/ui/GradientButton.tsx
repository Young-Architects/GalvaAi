import Link from 'next/link'
import type { ComponentProps, ReactNode } from 'react'

import { cn } from '@/lib/utils/cn'

/**
 * The site's one button: a lavender-to-blue gradient pill with a white
 * hairline border and a soft drop shadow. `size` matches the three places it
 * appears — hero/section CTAs, navbar actions, and compact modal buttons.
 */
const base =
  'inline-flex items-center justify-center text-center font-medium text-white ' +
  'bg-button_bg hover:bg-button_bg_hover border border-solid border-white ' +
  'shadow-md cursor-pointer transition-all duration-200 ' +
  'focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70'

const sizes = {
  hero: 'rounded-lg px-5 py-2.5 text-[1.5rem] mq450:text-[1rem] min-w-[13rem]',
  wide: 'rounded-lg px-5 py-2.5 text-[1.5rem] mq450:text-[1rem] min-w-[50vw] mq450:min-w-[80vw]',
  nav: 'rounded-lg px-4 py-1.5 text-[1.2rem] mq950:text-[1rem]',
  modal: 'rounded-lg px-5 py-2.5 text-[1.2rem] mq950:text-[1rem]',
  pill: 'rounded-full px-5 py-2.5 text-[1.5rem] mq950:text-[1.2rem] mq450:text-[1rem]',
  icon: 'rounded-lg p-2',
} as const

export type GradientButtonSize = keyof typeof sizes

type SharedProps = {
  size?: GradientButtonSize
  className?: string
  children: ReactNode
}

export function GradientButton({
  size = 'hero',
  className,
  children,
  ...props
}: SharedProps & ComponentProps<'button'>) {
  return (
    <button className={cn(base, sizes[size], className)} {...props}>
      {children}
    </button>
  )
}

export function GradientLink({
  size = 'hero',
  className,
  children,
  href,
  ...props
}: SharedProps & ComponentProps<typeof Link>) {
  return (
    <Link href={href} className={cn(base, sizes[size], '[text-decoration:none]', className)} {...props}>
      {children}
    </Link>
  )
}
