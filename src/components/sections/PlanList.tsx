'use client'

import { useState } from 'react'

import { ChoiceCard } from '@/components/ui/ChoiceCard'
import { GradientButton } from '@/components/ui/GradientButton'
import { PricingModal } from '@/components/ui/PricingModal'
import type { Plan } from '@/lib/cms/types'

/**
 * The three subscription tiles. Personal and Personal Pro open the pricing
 * dialog; Corporate sends the visitor to the booking link instead, which is
 * how the live site handles enterprise enquiries.
 */
export function PlanList({ plans, modalHeading }: { plans: Plan[]; modalHeading: string }) {
  const [activePlanId, setActivePlanId] = useState<string | null>(null)
  const activePlan = plans.find((plan) => plan.id === activePlanId) ?? null

  const handleSelect = (plan: Plan) => {
    if (plan.comingSoon) return

    if (plan.externalUrl) {
      window.open(plan.externalUrl, '_blank', 'noopener,noreferrer')
      return
    }

    setActivePlanId(plan.id)
  }

  return (
    <>
      <div className="flex w-full flex-row flex-wrap justify-center gap-5 max-md:flex-col max-md:items-center">
        {plans.map((plan) => (
          <ChoiceCard
            key={plan.id}
            title={plan.title}
            subtitle={plan.subtitle}
            icon={plan.icon}
            comingSoon={plan.comingSoon}
            onClick={() => handleSelect(plan)}
            as="button"
            footer={
              plan.externalUrl ? (
                <GradientButton size="pill" className="pointer-events-none">
                  Book a call
                </GradientButton>
              ) : (
                <GradientButton size="pill" className="pointer-events-none">
                  Subscribe
                </GradientButton>
              )
            }
          />
        ))}
      </div>

      {activePlan && activePlan.billingOptions.length > 0 ? (
        <PricingModal
          heading={modalHeading}
          options={activePlan.billingOptions}
          onClose={() => setActivePlanId(null)}
        />
      ) : null}
    </>
  )
}
