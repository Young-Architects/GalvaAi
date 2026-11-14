/**
 * Copy for /book-a-demo/thank-you — step 2 of the demo funnel.
 *
 * Reached after the enquiry form on /book-a-demo. Two exits, deliberately
 * ranked: the guide is primary because it is the promise just made and it is
 * useful immediately; picking a calendar slot is the secondary path for
 * someone who does not want to wait for a reply.
 *
 * Two buttons of identical weight is how a page ends up with neither being
 * pressed, so they are separated by an "or" rather than presented as twins.
 */

export const thankYouHero = {
  eyebrow: 'Request received',
  heading: 'Thanks — that is with us.',
  lines: [
    'We will come back to you within one business day, from a person rather than a sequence.',
    'In the meantime, here is the guide. It is the piece most shops say changed how they thought about the problem.',
  ],
} as const;

export const resource = {
  eyebrow: 'Free guide',
  title: 'The Hidden Cost of Electroplating Knowledge Loss',
  description:
    'Where undocumented process knowledge actually lives, what it costs you the day it leaves, and the practical steps shops take to capture the reasoning rather than just the settings.',
  insideLabel: "What's inside",
  bullets: [
    'The 7 defects most often misdiagnosed on the line',
    'Where undocumented process knowledge really lives',
    'How to capture a plater’s reasoning, not just their settings',
    'What to standardise first across more than one line',
  ],
  meta: ['11 pages', 'PDF', 'Written by an EFZ plater'],
  ctaLabel: 'Download the guide',
} as const;

export const secondaryExit = {
  prompt: 'Or, if you would rather not wait for a reply:',
  label: 'Pick a time now',
  href: '/contact-us',
  note: 'Thirty minutes, online, with the founder.',
} as const;

export const nextReading = {
  heading: 'While you wait',
  items: [
    {
      label: 'Diagnosing coating defects in order of cost',
      href: '/resources/whitepapers/diagnosing-coating-defects-in-order-of-cost',
      kind: 'Whitepaper',
    },
    {
      label: 'Scenario: the week the senior plater is on holiday',
      href: '/resources/case-studies/the-plater-on-holiday',
      kind: 'Scenario',
    },
    {
      label: 'Why a general chatbot gives confident, wrong plating advice',
      href: '/resources/blogs/why-a-general-chatbot-gives-bad-plating-advice',
      kind: 'Article',
    },
  ],
} as const;
