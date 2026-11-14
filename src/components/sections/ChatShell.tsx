'use client'

import { House, Menu, Mic, PanelLeftClose, SendHorizontal, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

import { ThemeToggle } from '@/components/layout/ThemeToggle'
import { GradientButton } from '@/components/ui/GradientButton'
import { cn } from '@/lib/utils/cn'

const conversationStarters = [
  'Tell the inventor of electroplating',
  'Can you tell me what is electroplating?',
  'Tell me 2 chemical equations with Copper.',
]

const pastChats = ['Zinc bath pH drift', 'Copper equations', 'Nickel matte finish defect']

/**
 * The assistant workspace: a collapsible past-chats rail, its own compact
 * top bar (the global navbar hides on /chat), the conversation area with
 * starter chips, and the composer with a voice button.
 *
 * This is the interface only — no model is wired up yet, so the composer
 * does not send.
 */
export function ChatShell() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const [draft, setDraft] = useState('')

  return (
    <main className="relative flex min-h-screen w-full font-ubuntu">
      <div className="z-10 flex h-screen w-full flex-row gap-4 p-4 mq950:gap-2">
        {/* Past chats rail */}
        <aside
          className={cn(
            'prev-history flex h-full flex-col gap-3 overflow-hidden rounded-2xl bg-card_bg p-4 shadow-[0_0_12px_-4px] backdrop-blur-[25px] transition-all duration-300',
            sidebarOpen ? 'w-[260px]' : 'w-0 p-0 opacity-0',
            'mq950:absolute mq950:top-4 mq950:left-4 mq950:z-30 mq950:h-[calc(100%-2rem)]',
            !sidebarOpen && 'mq950:hidden',
          )}
        >
          <div className="flex items-center justify-between">
            <h2 className="text-[1.2rem] font-semibold text-text">Past chats</h2>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="Hide past chats"
              className="cursor-pointer border-0 bg-transparent p-0 text-text"
            >
              <PanelLeftClose size={22} />
            </button>
          </div>

          <ul className="flex flex-col gap-2">
            {pastChats.map((chat) => (
              <li key={chat}>
                <button
                  type="button"
                  className="w-full cursor-pointer truncate rounded-lg border-0 bg-navitem_bg px-3 py-2 text-left text-[1rem] text-white transition-colors hover:bg-navitem_bg_hover"
                >
                  {chat}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {/* Conversation column */}
        <div className="flex h-full flex-1 flex-col gap-4 mq950:gap-2">
          <nav className="flex items-center justify-between gap-4 rounded-2xl bg-navbar_bg px-4 py-2 shadow-[0px_4px_16px_rgba(17,17,26,0.1)] backdrop-blur-[40px]">
            <div className="flex items-center gap-3">
              {!sidebarOpen ? (
                <GradientButton
                  size="icon"
                  onClick={() => setSidebarOpen(true)}
                  aria-label="Show past chats"
                >
                  <Menu size={22} />
                </GradientButton>
              ) : null}

              <Image
                src="/Logo/GALVA.AI-logo-white.png"
                alt="GALVA.AI"
                width={520}
                height={150}
                className="h-8 w-auto object-contain mq450:hidden"
                priority
              />
            </div>

            <div className="flex items-center gap-4 mq450:gap-2">
              <GradientButton size="nav" className="mq450:hidden">
                Tour
              </GradientButton>

              <Link href="/" aria-label="Home" className="no-underline mq450:hidden">
                <GradientButton size="icon" aria-label="Home">
                  <House size={22} />
                </GradientButton>
              </Link>

              <div className="mq450:hidden">
                <ThemeToggle />
              </div>

              <GradientButton size="nav" className="new-chat whitespace-nowrap">
                New Chat
              </GradientButton>

              <button
                type="button"
                onClick={() => setMenuOpen((value) => !value)}
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                className="z-20 hidden rounded-full border-0 bg-button_bg p-[1px] text-white mq450:flex"
              >
                {menuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </nav>

          {menuOpen ? (
            <div className="hidden items-center justify-end gap-3 rounded-2xl bg-navbar_bg p-4 backdrop-blur-[40px] mq450:flex">
              <GradientButton size="nav">Tour</GradientButton>
              <Link href="/" aria-label="Home" className="no-underline">
                <GradientButton size="icon" aria-label="Home">
                  <House size={22} />
                </GradientButton>
              </Link>
              <ThemeToggle />
            </div>
          ) : null}

          <section className="z-5 flex flex-1 flex-col justify-end gap-4 overflow-hidden rounded-2xl border-t-2 border-r-0 border-b-0 border-l-0 border-solid border-text pt-4 mq950:gap-2">
            <div className="flex flex-1 flex-col items-center justify-center gap-6 px-4 text-center">
              <Image
                src="/UI-logo/AI-assistant.png"
                alt=""
                width={200}
                height={200}
                aria-hidden
                className="w-[90px] object-contain"
                style={{ filter: 'drop-shadow(0 4px 6px rgba(255, 255, 255, 0.5))' }}
              />
              <div>
                <p className="text-[1.6rem] font-medium text-text mq950:text-[1.2rem]">Galva.AI</p>
                <p className="text-[1rem] text-text opacity-60">Electroplating Assistant</p>
              </div>

              <div className="flex flex-wrap justify-center gap-3">
                {conversationStarters.map((starter) => (
                  <button
                    key={starter}
                    type="button"
                    onClick={() => setDraft(starter)}
                    className="cursor-pointer rounded-xl border border-solid border-white/40 bg-card_bg px-4 py-3 text-left text-[1rem] text-text backdrop-blur-[10px] transition-transform duration-200 hover:scale-105"
                  >
                    {starter}
                  </button>
                ))}
              </div>
            </div>

            <div className="nlux-comp-composer flex items-end gap-2 rounded-2xl bg-card_bg p-3 shadow-[0_0_12px_-4px] backdrop-blur-[25px]">
              <textarea
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                rows={1}
                placeholder="Start your question here..."
                aria-label="Start your question here"
                className="max-h-40 min-h-[2.5rem] flex-1 resize-none border-none bg-transparent px-2 py-2 text-[1.1rem] text-text placeholder:text-text/50 focus:outline-none"
              />

              <div className="voice-button-container">
                <button
                  type="button"
                  aria-label="Use voice input"
                  className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border-2 border-solid border-[#4a5568] bg-[linear-gradient(135deg,#667eea_0%,#764ba2_100%)] text-white shadow-[0_2px_8px_rgba(0,0,0,0.15)] transition-all duration-300 hover:scale-105"
                >
                  <Mic size={18} />
                </button>
              </div>

              <GradientButton size="icon" aria-label="Send message">
                <SendHorizontal size={20} />
              </GradientButton>
            </div>

            <p className="mb-2 text-center text-[0.8rem] text-text">
              GALVA.AI can make mistakes. Check important informations!
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
