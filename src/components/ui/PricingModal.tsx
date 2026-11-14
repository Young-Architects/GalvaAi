'use client'

import { Check, Flame, X } from 'lucide-react'
import { useEffect } from 'react'

import { GradientButton } from '@/components/ui/GradientButton'
import type { BillingOption } from '@/lib/cms/types'
import { cn } from '@/lib/utils/cn'

/**
 * "Choose Your Plan" dialog: the monthly card in flat slate (deep purple in
 * dark mode) and the yearly card in the warm three-stop gradient, ringed in
 * orange with a red POPULAR tab and flame badge.
 */
export function PricingModal({
  heading,
  options,
  onClose,
}: {
  heading: string
  options: BillingOption[]
  onClose: () => void
}) {
  // Escape closes, and the page behind must not scroll while open.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={heading}
      className="fixed inset-0 z-[500] flex items-center justify-center"
    >
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 cursor-default border-0 bg-black opacity-60"
      />

      <div className="relative z-10 mx-4 max-h-[90vh] w-[70vw] max-w-5xl overflow-y-auto rounded-lg bg-modal_bg p-6 text-text shadow-modal mq950:min-w-[450px] mq450:w-[90vw] mq450:min-w-[300px]">
        <GradientButton
          size="icon"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4"
        >
          <X size={28} />
        </GradientButton>

        <div className="my-12 text-center">
          <h2 className="text-3xl font-bold md:text-4xl">{heading}</h2>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-10">
          {options.map((option) => (
            <div
              key={option.id}
              className={cn(
                'relative flex w-full max-w-sm flex-col items-center rounded-lg p-8 shadow-lg',
                option.popular
                  ? 'border-8 border-orange-200 bg-modal_yearly_card_bg'
                  : 'bg-modal_monthly_card_bg',
              )}
            >
              {option.popular ? (
                <>
                  <Flame
                    aria-hidden
                    className="absolute -top-11 -left-9 h-20 w-20 fill-red-400 text-red-400"
                  />
                  <p className="absolute -top-4 rounded bg-red-400 px-2 py-0.5 text-sm font-bold tracking-wider text-zinc-100">
                    {option.badgeLabel ?? 'POPULAR'}
                  </p>
                </>
              ) : null}

              <div>
                <h3 className="mb-2 text-center text-3xl font-extrabold">{option.title}</h3>
                <p className="text-center opacity-60">{option.audience}</p>
                <div className="my-8 flex flex-col items-center">
                  <p className="text-4xl font-extrabold">{option.price}</p>
                  <p className="text-sm opacity-60">{option.period}</p>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                {option.features.map((feature) => (
                  <p key={feature.id} className="flex items-center text-sm">
                    <Check aria-hidden className="mr-2 h-4 w-4" />
                    {feature.label}
                  </p>
                ))}

                <div className="mt-8 flex justify-center">
                  <GradientButton size="modal">{option.ctaLabel}</GradientButton>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
