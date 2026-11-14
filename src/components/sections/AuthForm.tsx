'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

import { GradientButton } from '@/components/ui/GradientButton'
import { GoogleIcon } from '@/components/ui/GoogleIcon'
import type { AuthPage } from '@/lib/cms/types'

const inputClass =
  'w-full rounded-md border-none bg-input_bg px-3 py-2 text-[1.2rem] text-white placeholder:text-white/60 focus:ring-0 focus:outline-none'

/**
 * Sign-in / sign-up card. The two modes share one card and swap copy, with
 * the mode mirrored into the URL (`/auth?mode=signup`) so links keep working.
 *
 * Presentation only: there is no auth backend wired up yet, so submitting
 * does nothing but validate locally.
 */
export function AuthForm({ content, initialMode }: { content: AuthPage; initialMode: 'signin' | 'signup' }) {
  const router = useRouter()
  const [mode, setMode] = useState<'signin' | 'signup'>(initialMode)
  const [acceptedTerms, setAcceptedTerms] = useState(false)

  const isSignUp = mode === 'signup'
  const copy = isSignUp ? content.signUp : content.signIn

  const switchMode = () => {
    const next = isSignUp ? 'signin' : 'signup'
    setMode(next)
    router.replace(`/auth?mode=${next}`)
  }

  return (
    <main className="relative flex min-h-screen w-full items-center justify-center p-8 font-ubuntu mq450:px-5">
      <section className="z-10 w-full max-w-[520px] rounded-xl bg-card_bg p-10 text-center text-text shadow-[0_0_12px_-4px] mq450:p-5">
        <h1 className="mb-8 text-[2.5rem] mq950:text-[2rem] mq450:text-[1.75rem]">{copy.heading}</h1>

        <form
          className="space-y-5 text-left"
          onSubmit={(event) => {
            event.preventDefault()
          }}
        >
          <div className="flex flex-col gap-1">
            <label htmlFor="email" className="text-[1rem] text-text opacity-60">
              {content.fields.email}
            </label>
            <input id="email" name="email" type="email" autoComplete="email" required className={inputClass} />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="password" className="text-[1rem] text-text opacity-60">
              {content.fields.password}
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete={isSignUp ? 'new-password' : 'current-password'}
              required
              className={inputClass}
            />
          </div>

          {isSignUp ? (
            <div className="flex flex-col gap-1">
              <label htmlFor="confirmPassword" className="text-[1rem] text-text opacity-60">
                {content.fields.confirmPassword}
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                required
                className={inputClass}
              />
            </div>
          ) : null}

          {isSignUp ? (
            <label className="flex items-start gap-2 text-[0.95rem] text-text">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(event) => setAcceptedTerms(event.target.checked)}
                className="mt-1 accent-violet-500"
              />
              <span>
                {content.termsLabel.replace(' Terms & Conditions', ' ')}
                <Link href="/termsncondition" target="_blank" className="text-coming_soon underline">
                  Terms &amp; Conditions
                </Link>
              </span>
            </label>
          ) : (
            <div className="text-right">
              <Link href="/auth?mode=signin" className="text-[0.95rem] text-coming_soon underline">
                {content.forgotPasswordLabel}
              </Link>
            </div>
          )}

          <GradientButton type="submit" size="modal" className="w-full">
            {copy.submitLabel}
          </GradientButton>
        </form>

        <div className="my-6 flex items-center gap-3">
          <span className="h-px flex-1 bg-text/20" />
          <span className="text-[0.9rem] text-text opacity-60">or</span>
          <span className="h-px flex-1 bg-text/20" />
        </div>

        <button
          type="button"
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md border-none bg-white px-4 py-2 text-center text-xl font-semibold shadow-md transition hover:bg-gray-100 hover:shadow-lg"
        >
          <GoogleIcon />
          <span className="text-[1rem] font-medium text-black">{content.googleLabel}</span>
        </button>

        <p className="mt-6 text-[1rem] text-text">
          {copy.switchPrompt}{' '}
          <button
            type="button"
            onClick={switchMode}
            className="cursor-pointer border-0 bg-transparent p-0 text-[1rem] text-coming_soon underline"
          >
            {copy.switchLabel}
          </button>
        </p>

        <p className="mt-4">
          <Link href="/" className="text-[0.95rem] text-text underline opacity-70">
            {content.backHomeLabel}
          </Link>
        </p>
      </section>
    </main>
  )
}
