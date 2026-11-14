/**
 * Copy for /book-a-demo — step 1 of the demo funnel.
 *
 * ── The funnel ──
 *
 *   /book-a-demo              this page: qualifying copy + the enquiry form
 *        ↓ (form submitted)
 *   /book-a-demo/thank-you    confirmation + the free guide + two exits
 *        ↓ ("Pick a time")
 *   /contact-us               the booking calendar
 *
 * Every "Book a Demo" CTA on the site enters at step 1. Sending a stranger
 * straight to a calendar asks them to commit a slot before anything has been
 * established; the form qualifies first, and the calendar becomes the step
 * someone takes once they have decided.
 */

export const demoHero = {
  heading: 'Book a Demo',
  subheading:
    'Bring your three hardest recurring problems. We put them to the assistant, live.',
} as const;

export const demoLearn = {
  heading: "What the session actually covers",
  items: [
    'Your own questions put to the assistant, unrehearsed',
    'Where the verified library is strong for your processes',
    'Where it is still growing — said plainly, not glossed',
    'How defect diagnosis and bath calculations work in practice',
    'What voice chat is like in a plating hall',
    'Which plan fits, or whether none does yet',
  ],
} as const;

export const demoAudience = {
  heading: 'Is this demo right for you?',
  intro: 'The session is most useful for:',
  items: [
    'Owners and managing directors',
    'Plant and operations managers',
    'Process and quality engineers',
    'Shift leads and senior platers',
    'Trainers and apprenticeship instructors',
    'Anyone whose shop depends on two or three people',
  ],
} as const;

export const demoSteps = {
  heading: 'What happens next?',
  steps: [
    { label: 'Step 1', text: 'Complete the short form on this page.' },
    {
      label: 'Step 2',
      text: 'We reply within one business day — from a person, not a sequence.',
    },
    {
      label: 'Step 3',
      text: 'Pick a time that suits your shift pattern. Thirty minutes, online.',
    },
    {
      label: 'Step 4',
      text: 'We work through your questions and tell you straight whether this fits.',
    },
  ],
} as const;

export const demoLoved = {
  heading: 'What platers tell us matters',
  /** Rendered as a two-column grid from sm. */
  items: [
    'Answers that cite their source',
    'Chemistry with the working shown',
    'Diagnosis in cost order',
    'Explanations at the learner’s level',
    'Hands-free voice at the tank line',
    'Built by an electroplater EFZ',
  ],
} as const;

export const demoFormPanel = {
  heading: 'Request your demo',
  description:
    'Five fields and the questions you want answered. The last one is the field that makes the session worth having.',
  reassurance:
    '30-minute session · No obligation · No credit card · No newsletter',
  subject: 'GALVA.AI demo request',
  submitLabel: 'Request my demo',
} as const;
