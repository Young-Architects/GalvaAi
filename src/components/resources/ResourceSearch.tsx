'use client';

/**
 * ResourceSearch — the search field in a resource library's hero.
 *
 * Keeps the query in the URL (`?q=`) rather than in local state, so a search is
 * shareable, survives a refresh, and is filtered on the server by the same page
 * that renders the listing — exactly how `?category=` already works.
 *
 * Typing is debounced and routed with `replace`, so a search builds one history
 * entry instead of one per keystroke, and Back leaves the library rather than
 * replaying what was typed. The input is deliberately NOT re-synced from the
 * URL after mount: the server re-render it triggers would otherwise race the
 * next keystroke.
 */

import { useEffect, useRef, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Search, X } from 'lucide-react';

/** Long enough to swallow a burst of typing, short enough to feel live. */
const DEBOUNCE_MS = 350;

export interface ResourceSearchCopy {
  placeholder: string;
  /** Accessible name for the field (there is no visible <label>). */
  label: string;
  clearLabel: string;
}

interface Props extends ResourceSearchCopy {
  /** Library root, with no trailing slash. */
  basePath: string;
  /** `?q=` as the server saw it, so the field survives a reload. */
  initialQuery: string;
}

export default function ResourceSearch({
  basePath,
  initialQuery,
  placeholder,
  label,
  clearLabel,
}: Props) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState(initialQuery);
  const [isPending, startTransition] = useTransition();

  // What the URL already reflects — guards against re-pushing the same query.
  const routed = useRef(initialQuery.trim());

  /** Searching always returns to page 1 and drops any category filter, so the
   *  result set can never be a filtered slice of a filtered slice. */
  const navigate = (query: string): void => {
    routed.current = query;
    const href = query ? `${basePath}?q=${encodeURIComponent(query)}` : basePath;
    startTransition(() => router.replace(href, { scroll: false }));
  };

  useEffect(() => {
    const trimmed = value.trim();
    if (trimmed === routed.current) return;
    const timer = setTimeout(() => navigate(trimmed), DEBOUNCE_MS);
    return () => clearTimeout(timer);
    // `navigate` is stable for a given basePath; re-running on every render
    // would restart the debounce and the field would never settle.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, basePath]);

  const clear = (): void => {
    setValue('');
    navigate('');
    inputRef.current?.focus();
  };

  return (
    <form
      role="search"
      onSubmit={(e) => {
        // Enter should not wait out the debounce.
        e.preventDefault();
        setValue((current) => {
          const trimmed = current.trim();
          if (trimmed !== routed.current) navigate(trimmed);
          return current;
        });
        inputRef.current?.blur();
      }}
      className="group relative w-full text-left"
    >
      <span className="pointer-events-none absolute left-4 top-1/2 flex -translate-y-1/2 items-center text-slate-400 transition-colors duration-200 group-focus-within:text-galva-500">
        {isPending ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
        ) : (
          <Search className="h-4 w-4" aria-hidden />
        )}
      </span>

      <input
        ref={inputRef}
        type="search"
        name="q"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        aria-label={label}
        // [&::-webkit-search-cancel-button]:hidden — Safari/Chrome draw their
        // own clear glyph inside type="search", which would sit on top of the
        // styled button below.
        className="w-full rounded-full border border-slate-200/90 bg-white/90 py-3 pl-11 pr-11 text-sm text-slate-800 shadow-[0_2px_12px_rgba(29,16,56,0.05)] outline-none backdrop-blur transition-all duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-galva-300 focus:bg-white focus:shadow-[0_6px_22px_-6px_rgba(126,54,232,0.35)] focus:ring-4 focus:ring-galva-500/10 [&::-webkit-search-cancel-button]:hidden"
      />

      {value.length > 0 && (
        <button
          type="button"
          onClick={clear}
          aria-label={clearLabel}
          title={clearLabel}
          className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 transition-colors duration-200 hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-galva-400"
        >
          <X className="h-3.5 w-3.5" aria-hidden />
        </button>
      )}
    </form>
  );
}
