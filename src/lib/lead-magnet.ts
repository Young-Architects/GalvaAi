/**
 * Single source of truth for the lead-magnet PDF (the electroplating knowledge
 * guide) and the shared "open in a new tab" behavior used by every guide CTA
 * across the site.
 *
 * The PDF lives in `public/downloads/`, so it is served from the site origin at
 * {@link LEAD_MAGNET_HREF}. Keeping the path/filename here means a future asset
 * swap — or a move to Strapi media — is a one-line change.
 */

/** Public URL of the lead-magnet PDF (served from `public/downloads/`). */
export const LEAD_MAGNET_HREF =
  '/downloads/galva-ai-electroplating-knowledge-guide.pdf';

/**
 * The window event that opens the gate.
 *
 * `LeadMagnetGate` is mounted once in the root layout, and the CTAs that open
 * it are scattered — the navbar, a band halfway down the home page. Threading
 * open/close state from the layout down to both of those means a context
 * provider and two sets of props for one boolean. A window event costs one
 * listener and leaves every call site a plain function call.
 */
export const LEAD_MAGNET_GATE_EVENT = 'galva:open-lead-magnet';

/**
 * Opens the gated popup — the capture form in front of the guide.
 *
 * This is what every PUBLIC guide CTA should call. The ungated
 * {@link openLeadMagnet} below stays for the places where the visitor has
 * already given their details and gating them again would be rude, which
 * today means the book-a-demo thank-you page and the gate's own download
 * button.
 *
 * Pass the click event to suppress the host element's default navigation, so
 * an `<a href="...pdf">` does not also open the raw file behind the dialog.
 */
export function openLeadMagnetGate(event?: {
  preventDefault?: () => void;
}): void {
  event?.preventDefault?.();
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(LEAD_MAGNET_GATE_EVENT));
}

/**
 * Opens the guide in a new browser tab (inline preview) — the behavior every
 * guide CTA shares. The file is NOT force-downloaded; the reader views it in
 * the new tab and can save it themselves.
 *
 * Pass the click event to suppress the host element's default navigation (so a
 * Next.js `<Link>`/`<a>` doesn't also route away). Must be called from within a
 * user gesture (a click handler) or the browser will block the popup.
 */
export function openLeadMagnet(event?: { preventDefault?: () => void }): void {
  event?.preventDefault?.();

  if (typeof window === 'undefined') return;

  window.open(LEAD_MAGNET_HREF, '_blank', 'noopener,noreferrer');
}
