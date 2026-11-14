/**
 * Copy for /contact-sales — the general contact page, reached from the
 * "Contact" item in the navbar and the footer.
 *
 * Demo bookings go to /book-a-demo (the qualifying form) and then /contact-us
 * (the calendar). This page is for everything else: a question, a corporate
 * enquiry, a press request, or someone who simply wants to write rather than
 * book a slot.
 */

export type SalesAlternativeIconKey = 'calendar' | 'mail' | 'phone';

export const salesIntro = {
  eyebrow: 'Contact',
  heading: {
    lead: 'Talk to the electroplater who ',
    accent: 'built it',
  },
  description:
    'GALVA.AI is a small Swiss company, not a sales floor. The person who answers is the one who spent a decade on a plating line and then wrote the assistant — so bring the technical question, not a polite version of it.',
  expectations: {
    heading: 'What to expect',
    items: [
      'A reply within one business day, from a person.',
      'A straight answer about whether the library covers your processes — including when it does not yet.',
      'No sequence of follow-up emails. One reply, then the conversation you asked for.',
      'Your details used to answer you and nothing else.',
    ],
  },
  formSubject: 'GALVA.AI enquiry from the contact page',
  formSubmitLabel: 'Send enquiry',
} as const;

export const salesAlternatives: readonly {
  iconKey: SalesAlternativeIconKey;
  label: string;
  href: string;
}[] = [
  {
    iconKey: 'calendar',
    label: 'Rather book a demo slot?',
    href: '/book-a-demo',
  },
  {
    iconKey: 'mail',
    label: 'patrick@galva.ai',
    href: 'mailto:patrick@galva.ai',
  },
  {
    iconKey: 'phone',
    label: '+41 77 521 80 15',
    href: 'tel:+41775218015',
  },
];
