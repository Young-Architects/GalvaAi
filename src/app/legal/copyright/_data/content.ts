/**
 * Copyright and Takedown Policy.
 *
 * DRAFT — see `../../_data/company.ts` for the standing note on legal review.
 *
 * Written for a Swiss company rather than as a US DMCA policy: there is no
 * registered agent and no counter-notice safe harbour to invoke here. The
 * substance — a clear address, the information a complaint needs, and a stated
 * response time — is what actually makes a takedown route work, and it is
 * jurisdiction-neutral. The page is titled "Copyright and Takedown" rather
 * than "DMCA" for that reason.
 */
import type { LegalDocument } from '../../_data/types';
import {
  LEGAL_ENTITY,
  LEGAL_LAST_UPDATED,
  LEGAL_ROUTES,
  REVIEW_NOTICE,
  legalContact,
} from '../../_data/company';

export const copyrightPolicy: LegalDocument = {
  eyebrow: 'Legal',
  title: 'Copyright & Takedown',
  lastUpdated: LEGAL_LAST_UPDATED,

  intro: [
    REVIEW_NOTICE,
    {
      type: 'p',
      content: [
        'We respect intellectual property and expect the same of our customers. This page explains what we own, what you may do with it, and how to tell us if you believe something on this website or in the GALVA.AI library infringes your rights.',
      ],
    },
  ],

  sections: [
    {
      id: 'what-we-own',
      heading: '1. What we own',
      blocks: [
        {
          type: 'p',
          content: [
            'Unless stated otherwise, the content of this website — text, layout, design, graphics, the GALVA.AI name and logo — and the curated knowledge library behind the assistant are owned by ',
            { text: LEGAL_ENTITY.name },
            ' or used under licence. They are protected by copyright and other intellectual-property law.',
          ],
        },
      ],
    },
    {
      id: 'what-you-may-do',
      heading: '2. What you may do with it',
      blocks: [
        {
          type: 'list',
          items: [
            [
              { text: 'Read, print and share pages' },
              ' of this website for your own information, and link to them freely.',
            ],
            [
              { text: 'Quote short extracts' },
              ' from our articles and whitepapers with attribution and a link to the original.',
            ],
            [
              { text: 'Use the assistant’s answers' },
              ' for your own internal business purposes, including in your own procedures and training material. See section 6 of the ',
              { text: 'Terms and Conditions', href: LEGAL_ROUTES.terms },
              '.',
            ],
          ],
        },
        {
          type: 'p',
          content: [{ text: 'You may not:' }],
        },
        {
          type: 'list',
          items: [
            [
              'Republish substantial parts of our content as your own, or present it without attribution.',
            ],
            [
              'Copy, scrape, reconstruct or redistribute the knowledge library, in whole or in substantial part.',
            ],
            [
              'Use our name or logo in a way that suggests endorsement, partnership or certification we have not given.',
            ],
            [
              'Use our content to build, train or evaluate a competing product or model.',
            ],
          ],
        },
      ],
    },
    {
      id: 'third-party-material',
      heading: '3. Third-party material',
      blocks: [
        {
          type: 'p',
          content: [
            'Our library draws on published electroplating literature, standards and supplier documentation. We aim to use such material lawfully — under licence, with permission, or within the limits of quotation and fair use — and to attribute it. If we have got that wrong in a particular case, we want to know, and section 4 tells you how.',
          ],
        },
        {
          type: 'p',
          content: [
            'Standards bodies and publishers hold rights in their documents. The assistant summarises and reasons about standard practice; it is not a substitute for holding a licensed copy of a standard you are required to work to.',
          ],
        },
      ],
    },
    {
      id: 'reporting',
      heading: '4. Reporting an infringement',
      blocks: [
        {
          type: 'p',
          content: [
            'If you own rights in material you believe has been used on this website or in the library without authorisation, write to ',
            { text: LEGAL_ENTITY.email, href: `mailto:${LEGAL_ENTITY.email}` },
            ' with the subject line “Copyright complaint”, and include:',
          ],
        },
        {
          type: 'list',
          items: [
            [
              { text: 'Your details.' },
              ' Name, organisation, email address and postal address.',
            ],
            [
              { text: 'The work.' },
              ' Identification of the copyrighted work you say has been used, with a copy or a link to it.',
            ],
            [
              { text: 'The location.' },
              ' The URL, or a precise description of where the material appears, including the question that produced it if it came from the assistant.',
            ],
            [
              { text: 'Your rights.' },
              ' A statement of the basis on which you hold or represent the rights.',
            ],
            [
              { text: 'A statement of good faith.' },
              ' That you believe in good faith the use is not authorised, and that the information in your notice is accurate.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'We acknowledge complaints within five working days and aim to resolve them within 14. Where a complaint is well founded we will remove or correct the material, and where it came from the library we will remove it from the corpus so the assistant stops drawing on it.',
          ],
        },
      ],
    },
    {
      id: 'counter-notice',
      heading: '5. If you believe a removal was wrong',
      blocks: [
        {
          type: 'p',
          content: [
            'If content you submitted has been removed and you believe that was a mistake, write to us with an explanation and any evidence of your right to use it. We will review it and, where appropriate, restore the content and tell the complainant why.',
          ],
        },
      ],
    },
    {
      id: 'repeat-infringement',
      heading: '6. Repeat infringement',
      blocks: [
        {
          type: 'p',
          content: [
            'We may suspend or terminate the account of a customer who repeatedly submits infringing material, in line with our ',
            { text: 'Acceptable Use Policy', href: LEGAL_ROUTES.acceptableUse },
            '.',
          ],
        },
      ],
    },
    {
      id: 'permissions',
      heading: '7. Asking permission',
      blocks: [
        {
          type: 'p',
          content: [
            'If you would like to reproduce more of our content than section 2 allows — for a course pack, an industry publication, or an internal training programme — just ask. We are usually happy to say yes, and we would rather give permission than discover a copy.',
          ],
        },
      ],
    },
  ],

  contact: legalContact(
    'Send copyright complaints and permission requests to the address below. A real person reads them, and you will get a reply.',
    'Reporting copyright infringement',
  ),
};
