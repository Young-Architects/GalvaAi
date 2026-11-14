/**
 * Copy for /contact-us — the booking calendar, **step 3 of the demo funnel**.
 *
 * Demo CTAs across the site enter at /book-a-demo (the qualifying form);
 * visitors arrive here from the thank-you page that follows it, or directly if
 * they already hold the link.
 *
 * The title is "Schedule Your Demo" rather than "Book a Demo" on purpose:
 * /book-a-demo already owns that phrase, and two pages competing on one title
 * is a duplicate-title problem that makes the pair indistinguishable in a
 * result list.
 */

export const bookingHero = {
  eyebrow: 'Schedule',
  heading: {
    lead: 'Pick a time that suits',
    accent: 'your shift pattern',
  },
  subheading: 'Thirty minutes, online, with the founder.',
  description:
    'Bring the defects your shop argues about and the questions new starters always ask. We put them to the assistant unrehearsed — that is the only honest way to show you whether this fits.',
} as const;

/** Shown above the calendar, and in the fallback if the widget cannot load. */
export const bookingMeeting = {
  duration: '30 minutes',
  format: 'Online video call',
  host: 'With Patrick Boehm, founder',
  loadLabel: 'Load the booking calendar',
  loadingLabel: 'Loading the calendar…',
  fallbackLabel: 'Open the booking page',
  privacyNote:
    'The calendar is provided by a third party and sets its own cookies, so it loads only when you press this — not before. See our Cookie Policy.',
} as const;

export const bookingReassurance = [
  'No obligation',
  'No credit card',
  'No sales deck',
  'Reschedule any time',
] as const;

export const bookingAlternative = {
  label: 'Rather write than book a slot?',
  href: '/contact-sales',
} as const;

export const calendarCover = {
  heading: 'What the session covers',
  subheading: 'Thirty minutes, and most of it is your questions.',
  items: [
    'Your own hardest problems put to the assistant, live',
    'Where the verified library is strong for your processes',
    'Where it is still growing — said plainly',
    'How defect diagnosis works in practice',
    'Bath calculations with the working shown',
    'Which plan fits, or whether none does yet',
  ],
} as const;

export const calendarAttendees = {
  heading: 'Who should be on the call',
  intro:
    'Two or three people is the sweet spot. The session is far more useful with someone who actually runs the line present:',
  items: [
    'Whoever decides on tooling',
    'A senior plater or shift lead',
    'A process or quality engineer',
    'Your trainer, if training is the driver',
  ],
} as const;

export const calendarClosing = {
  heading: 'Before you book',
  lines: [
    'Write down three problems your shop has argued about in the last month. Specific ones — a defect on a named process, a bath correction nobody agrees on, the question every new starter asks.',
    'That list is the whole agenda. A demo driven by our examples tells you how good our examples are; a demo driven by yours tells you whether the tool is any use to you.',
    'If the answer turns out to be no, we would rather say so in thirty minutes than sell you a plan you do not need.',
  ],
  footerNote: 'GALVA.AI GmbH · Gais, Switzerland · patrick@galva.ai',
} as const;
