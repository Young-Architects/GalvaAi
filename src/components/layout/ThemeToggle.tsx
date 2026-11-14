'use client'

import { Moon, Sun } from 'lucide-react'

import { useTheme } from '@/components/providers/ThemeProvider'

/**
 * Sun/moon switch that lives in the navbar. The two icons cross-fade and
 * rotate rather than swapping, which is how the original behaves.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`relative z-20 grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-solid border-white/70 bg-navitem_bg text-white transition-colors duration-200 hover:bg-navitem_bg_hover ${className ?? ''}`}
    >
      <Sun
        size={20}
        className="absolute rotate-90 scale-0 transition-all duration-300 dark:rotate-0 dark:scale-100"
      />
      <Moon
        size={20}
        className="absolute rotate-0 scale-100 transition-all duration-300 dark:-rotate-90 dark:scale-0"
      />
    </button>
  )
}
