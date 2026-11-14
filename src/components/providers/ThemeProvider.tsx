'use client'

import { useCallback, useSyncExternalStore } from 'react'

export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'galva-theme'

/**
 * The theme lives on <html> as a class, which `themeInitScript` sets before
 * first paint. Treating the DOM as the source of truth (via
 * `useSyncExternalStore`) means React never has to re-sync it in an effect,
 * and hydration starts from the server snapshot and corrects itself once.
 */
let cachedTheme: Theme | null = null
const listeners = new Set<() => void>()

function readThemeFromDom(): Theme {
  if (typeof document === 'undefined') return 'dark'
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

function getSnapshot(): Theme {
  cachedTheme ??= readThemeFromDom()
  return cachedTheme
}

/** Must match the fallback in `themeInitScript` so hydration lines up. */
function getServerSnapshot(): Theme {
  return 'dark'
}

function subscribe(onStoreChange: () => void) {
  listeners.add(onStoreChange)
  return () => listeners.delete(onStoreChange)
}

function applyTheme(theme: Theme) {
  cachedTheme = theme

  const root = document.documentElement
  root.classList.toggle('dark', theme === 'dark')
  root.style.colorScheme = theme

  try {
    window.localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // Private mode or blocked storage: the theme still applies for this visit.
  }

  listeners.forEach((listener) => listener())
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  const setTheme = useCallback((next: Theme) => applyTheme(next), [])
  const toggleTheme = useCallback(() => applyTheme(readThemeFromDom() === 'dark' ? 'light' : 'dark'), [])

  return { theme, setTheme, toggleTheme }
}

/**
 * Kept as a component so the app has one obvious place to wrap, and so
 * client-side theme concerns can grow here later.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return children
}

/**
 * Runs before first paint so the correct theme class is on <html> and the
 * page never flashes the wrong palette.
 */
export const themeInitScript = `
(function(){
  try {
    var stored = localStorage.getItem('${STORAGE_KEY}');
    var theme = stored || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    if (theme === 'dark') document.documentElement.classList.add('dark');
    document.documentElement.style.colorScheme = theme;
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`
