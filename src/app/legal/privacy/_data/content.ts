/**
 * Privacy Policy.
 *
 * DRAFT — see `../../_data/company.ts` for the standing note on legal review.
 *
 * Written for a Swiss controller under the revised Federal Act on Data
 * Protection (revFADP), with the GDPR sections included because the Service is
 * offered to customers in the EU/EEA. The two regimes overlap substantially;
 * where they differ, the stricter position is stated.
 */
import type { LegalDocument } from '../../_data/types';
import {
  DATA_CONTACT,
  LEGAL_ENTITY,
  LEGAL_LAST_UPDATED,
  LEGAL_ROUTES,
  REVIEW_NOTICE,
  legalContact,
} from '../../_data/company';

export const privacyPolicy: LegalDocument = {
  eyebrow: 'Legal',
  title: 'Privacy Policy',
  lastUpdated: LEGAL_LAST_UPDATED,

  intro: [
    REVIEW_NOTICE,
    {
      type: 'p',
      content: [
        { text: LEGAL_ENTITY.name },
        ' is the controller of the personal data described here. This policy explains what we collect when you use the GALVA.AI website and assistant, why, how long we keep it, and what you can ask us to do about it.',
      ],
    },
    {
      type: 'p',
      content: [
        'We are a small company and we do not sell data. The short version: we collect what we need to answer your questions, run your subscription and keep the Service working, and nothing else.',
      ],
    },
  ],

  sections: [
    {
      id: 'what-we-collect',
      heading: '1. What we collect',
      blocks: [
        { type: 'h3', text: 'Information you give us' },
        {
          type: 'list',
          items: [
            [
              { text: 'Account details.' },
              ' Name, work email, company, role and, if you provide it, phone number.',
            ],
            [
              { text: 'Enquiries and bookings.' },
              ' What you write in a contact or demo form, including the processes you run and the questions you want answered.',
            ],
            [
              { text: 'Your conversations with the assistant.' },
              ' The questions, descriptions, images and documents you submit, and the answers returned.',
            ],
            [
              { text: 'Billing details.' },
              ' Handled by our payment provider. We receive confirmation of payment and the billing information needed for invoicing; we do not store full card numbers.',
            ],
          ],
        },

        { type: 'h3', text: 'Information collected automatically' },
        {
          type: 'list',
          items: [
            [
              { text: 'Technical data.' },
              ' IP address, browser and device type, pages viewed, timestamps and referring page — used to keep the Service secure and working, and to understand which pages are useful.',
            ],
            [
              { text: 'Cookies and similar technologies.' },
              ' See the ',
              { text: 'Cookie Policy', href: LEGAL_ROUTES.cookies },
              ' for the detail and for how to refuse non-essential ones.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'We do not knowingly collect data from children, and the Service is not directed at them.',
          ],
        },
      ],
    },
    {
      id: 'why-we-use-it',
      heading: '2. Why we use it, and on what basis',
      blocks: [
        {
          type: 'list',
          items: [
            [
              { text: 'To provide the Service.' },
              ' Answering your questions, maintaining your account and conversation history, providing support. Basis: performance of our contract with you.',
            ],
            [
              { text: 'To bill you.' },
              ' Taking payment, issuing invoices, keeping accounting records. Basis: contract and our legal obligations.',
            ],
            [
              { text: 'To keep the Service secure and reliable.' },
              ' Detecting abuse, diagnosing faults, preventing fraud. Basis: our legitimate interest in a Service that works and is not abused.',
            ],
            [
              { text: 'To improve the Service.' },
              ' Understanding which answers were useful, which questions the library handles poorly, and which pages people read. Basis: legitimate interest, using aggregated or pseudonymised data wherever that is sufficient.',
            ],
            [
              { text: 'To reply to your enquiry.' },
              ' Basis: your request, and our legitimate interest in answering it.',
            ],
            [
              { text: 'To comply with the law.' },
              ' Where we are required to retain or disclose information.',
            ],
          ],
        },
        {
          type: 'callout',
          tone: 'info',
          title: 'Model training',
          body: 'We do not use your conversations to train a public, general-purpose AI model, and we do not permit our model provider to use them to train theirs. Where we improve our own knowledge library from what we learn, we do so from reviewed, de-identified material — never by feeding your process details into a model other customers can query.',
        },
      ],
    },
    {
      id: 'who-we-share-with',
      heading: '3. Who we share it with',
      blocks: [
        {
          type: 'p',
          content: [
            'We do not sell personal data and we do not share it for advertising. We use a small number of processors, each bound by contract to process data only on our instructions:',
          ],
        },
        {
          type: 'list',
          items: [
            [
              { text: 'Large-language-model provider.' },
              ' Receives the text of a question (and the library context needed to answer it) in order to generate a response.',
            ],
            [
              { text: 'Hosting and infrastructure.' },
              ' Runs the Website and the Service.',
            ],
            [
              { text: 'Payment provider.' },
              ' Processes subscription payments.',
            ],
            [
              { text: 'Email and scheduling.' },
              ' Sends transactional email and runs the demo booking calendar.',
            ],
            [
              { text: 'Analytics.' },
              ' Measures aggregate website use, where enabled. See the Cookie Policy.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'We may also disclose data where required by law or to establish, exercise or defend legal claims. If the business were ever sold, data would transfer with it and you would be told beforehand.',
          ],
        },
      ],
    },
    {
      id: 'international-transfers',
      heading: '4. International transfers',
      blocks: [
        {
          type: 'p',
          content: [
            'Some providers are located outside Switzerland and the EEA, including in the United States. Where data is transferred, we rely on an adequacy decision where one applies, or on the European Commission’s Standard Contractual Clauses with the Swiss addendum, together with additional safeguards where needed. You can ask us which providers are involved and on what basis.',
          ],
        },
      ],
    },
    {
      id: 'retention',
      heading: '5. How long we keep it',
      blocks: [
        {
          type: 'list',
          items: [
            [
              { text: 'Account data.' },
              ' For as long as your account is open, then deleted or anonymised within 90 days of closure.',
            ],
            [
              { text: 'Conversations.' },
              ' Retained while your account is open so you can refer back to them. You can delete individual conversations at any time; deletion is honoured within 30 days across backups.',
            ],
            [
              { text: 'Enquiries.' },
              ' Up to 24 months after our last exchange, then deleted.',
            ],
            [
              { text: 'Invoices and accounting records.' },
              ' Ten years, as Swiss law requires.',
            ],
            [
              { text: 'Technical and security logs.' },
              ' Up to 12 months.',
            ],
          ],
        },
      ],
    },
    {
      id: 'security',
      heading: '6. Security',
      blocks: [
        {
          type: 'p',
          content: [
            'We use encryption in transit, access controls limited to those who need them, and providers with recognised security practices. No service can promise absolute security; if a breach ever affected your data in a way likely to put your rights at risk, we would notify you and the competent authority as the law requires.',
          ],
        },
      ],
    },
    {
      id: 'your-rights',
      heading: '7. Your rights',
      blocks: [
        {
          type: 'p',
          content: ['You can ask us at any time to:'],
        },
        {
          type: 'list',
          items: [
            [
              { text: 'Access' },
              ' — tell you what personal data we hold about you and provide a copy.',
            ],
            [
              { text: 'Correct' },
              ' — put right anything inaccurate or incomplete.',
            ],
            [
              { text: 'Delete' },
              ' — erase your data, where we have no overriding legal obligation to keep it.',
            ],
            [
              { text: 'Restrict or object' },
              ' — stop or limit a particular use, including any based on legitimate interest.',
            ],
            [
              { text: 'Port' },
              ' — provide your data in a structured, machine-readable format.',
            ],
            [
              { text: 'Withdraw consent' },
              ' — where we relied on it, without affecting what was done beforehand.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'Write to ',
            { text: LEGAL_ENTITY.email, href: `mailto:${LEGAL_ENTITY.email}` },
            ' and we will respond within 30 days. We may need to verify who you are first.',
          ],
        },
        {
          type: 'definitions',
          items: [
            {
              term: 'Our contact',
              description: [
                `${DATA_CONTACT.name}, ${DATA_CONTACT.role} — `,
                {
                  text: LEGAL_ENTITY.email,
                  href: `mailto:${LEGAL_ENTITY.email}?subject=${encodeURIComponent(
                    DATA_CONTACT.emailSubject,
                  )}`,
                },
              ],
            },
          ],
        },
        {
          type: 'p',
          content: [
            'If you are not satisfied with our response you can complain to the Swiss Federal Data Protection and Information Commissioner (FDPIC), or — if you are in the EU/EEA — to your local supervisory authority.',
          ],
        },
      ],
    },
    {
      id: 'automated-decisions',
      heading: '8. Automated decision-making',
      blocks: [
        {
          type: 'p',
          content: [
            'The assistant generates text automatically, but we do not use automated processing to make decisions that have a legal effect on you or similarly significantly affect you. Nothing the Service produces determines your access to a service, your pricing or your employment.',
          ],
        },
      ],
    },
    {
      id: 'changes',
      heading: '9. Changes to this policy',
      blocks: [
        {
          type: 'p',
          content: [
            'We may update this policy. For a material change we will tell account holders by email before it takes effect. The “last updated” date at the top always reflects the current version.',
          ],
        },
      ],
    },
  ],

  contact: legalContact(
    'For any question about this policy, or to exercise any of the rights above, write to us. A real person reads it.',
    undefined,
    'We will try to resolve any concern directly before you need to involve an authority — and we would rather hear about a problem than have you discover one.',
  ),
};
