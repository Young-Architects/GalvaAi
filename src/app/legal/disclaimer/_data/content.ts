/**
 * Disclaimer.
 *
 * Supplied by GALVA.AI as an official original — see `../../_data/company.ts`.
 *
 * ── Why this document matters more than usual here ──
 *
 * Most marketing sites carry a disclaimer as boilerplate. This one is doing
 * real work: GALVA.AI answers questions about chemical processes involving
 * strong acids, cyanides in some baths, hydrogen evolution and high currents.
 * The honest position — that the assistant is an informed starting point you
 * verify, not a process authority — is stated on the home page, in the FAQ, on
 * /about and in the Terms. This page is where it is stated in full.
 *
 * Do not soften it. A clear limit is what makes the rest of the site's claims
 * credible, and it is the correct thing to publish for a tool used near a
 * tank line.
 */
import type { LegalDocument } from '../../_data/types';
import {
  LEGAL_LAST_UPDATED,
  LEGAL_ROUTES,
  legalContact,
} from '../../_data/company';

export const disclaimer: LegalDocument = {
  eyebrow: 'Legal',
  title: 'Disclaimer',
  lastUpdated: LEGAL_LAST_UPDATED,

  intro: [
    {
      type: 'p',
      content: [
        'This page sets out the limits of what GALVA.AI tells you. Please read it before relying on anything the assistant produces.',
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'GALVA.AI is an information tool, not a process authority',
      body: 'Its answers are generated automatically from a curated library. They may be incomplete, out of date, or wrong for your specific plant, chemistry or parts. You are responsible for verifying any output before acting on it, and for every decision you take about your own processes and safety.',
    },
  ],

  sections: [
    {
      id: 'general-information',
      heading: '1. General information only',
      blocks: [
        {
          type: 'p',
          content: [
            'Everything on this website and everything the assistant produces is provided for general information. None of it constitutes professional, engineering, chemical, safety, regulatory or legal advice, and none of it creates a professional relationship between us and you.',
          ],
        },
        {
          type: 'p',
          content: [
            'The assistant does not know your plant. It has not seen your bath analysis, your water, your rectifier capacity, your ventilation, your part geometry, your customer’s specification or your local regulations. Its answers describe standard practice for the situation you describe — which is useful, and which is not the same thing as advice about your situation.',
          ],
        },
      ],
    },
    {
      id: 'safety',
      heading: '2. Safety',
      blocks: [
        {
          type: 'p',
          content: [
            'Electroplating and surface finishing involve hazards including strong acids and alkalis, cyanide chemistry in some processes, hydrogen evolution, hot solutions and high electrical currents.',
          ],
        },
        {
          type: 'p',
          content: [
            { text: 'Never use an answer from the assistant in place of:' },
          ],
        },
        {
          type: 'list',
          items: [
            ['a safety data sheet or a supplier’s technical instructions'],
            ['a risk assessment, method statement or permit-to-work'],
            ['your own qualified procedures and process specifications'],
            [
              'the judgement of a competent person with responsibility for the process',
            ],
            ['applicable workplace-safety and environmental regulation'],
          ],
        },
        {
          type: 'p',
          content: [
            'Where those conflict with anything the assistant says, they prevail — always.',
          ],
        },
      ],
    },
    {
      id: 'accuracy',
      heading: '3. Accuracy and limitations of automated output',
      blocks: [
        {
          type: 'p',
          content: [
            'The assistant is built on a large language model working against our knowledge library. That architecture has known limitations, and we would rather state them than let you discover them:',
          ],
        },
        {
          type: 'list',
          items: [
            [
              { text: 'It can be confidently wrong.' },
              ' Fluent phrasing is not evidence of correctness. Check the cited source.',
            ],
            [
              { text: 'It can be incomplete.' },
              ' An answer may omit a cause, a caveat or a safety step that matters in your case.',
            ],
            [
              { text: 'It can be out of date.' },
              ' Chemistries are reformulated and practice changes. We update the library, but not instantly.',
            ],
            [
              { text: 'It may not cover your niche.' },
              ' Coverage is broad across standard processes and thinner at the edges. We will tell you where, if you ask.',
            ],
            [
              { text: 'Arithmetic needs checking.' },
              ' Calculations are shown with their working precisely so you can check them. Please do.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'Citations indicate the library material an answer draws on. They are an aid to verification, not a guarantee that the answer correctly represents that material.',
          ],
        },
      ],
    },
    {
      id: 'no-warranty',
      heading: '4. No warranty',
      blocks: [
        {
          type: 'p',
          content: [
            'To the extent permitted by law, the website and the Service are provided “as is” and “as available”, without warranty of any kind, whether express or implied, including any implied warranty of merchantability, fitness for a particular purpose, accuracy or non-infringement. We do not warrant that the Service will be uninterrupted, error-free, or that any particular result will be achieved.',
          ],
        },
      ],
    },
    {
      id: 'your-responsibility',
      heading: '5. Your responsibility',
      blocks: [
        {
          type: 'p',
          content: [
            'You are solely responsible for how you use the Service and for the consequences. In particular, you remain responsible for your process specifications and qualifications, for the competence and supervision of your people, for compliance with your customers’ requirements, and for all safety and environmental compliance at your site.',
          ],
        },
        {
          type: 'p',
          content: [
            'Nothing the assistant produces transfers any part of that responsibility to us.',
          ],
        },
      ],
    },
    {
      id: 'liability',
      heading: '6. Limitation of liability',
      blocks: [
        {
          type: 'p',
          content: [
            'Our liability is limited as set out in section 10 of our ',
            { text: 'Terms and Conditions', href: LEGAL_ROUTES.terms },
            '. In particular, and to the extent permitted by law, we are not liable for scrap, rework, lost production, lost profit or consequential loss arising from reliance on the Service. Where permitted by law, the cap is one net monthly subscription fee for the affected plan, calculated as set out in that section.',
          ],
        },
        {
          type: 'p',
          content: [
            'Nothing in this disclaimer excludes liability that cannot lawfully be excluded, including liability for death or personal injury caused by our negligence, or for anything caused intentionally or by gross negligence.',
          ],
        },
      ],
    },
    {
      id: 'external-links',
      heading: '7. External links and third-party content',
      blocks: [
        {
          type: 'p',
          content: [
            'This website links to third-party sites and uses third-party services. We do not control them and are not responsible for their content, accuracy or practices. A link is not an endorsement.',
          ],
        },
      ],
    },
    {
      id: 'forward-looking',
      heading: '8. Forward-looking statements',
      blocks: [
        {
          type: 'p',
          content: [
            'Where this website describes features as planned or coming — the mobile apps, for example — those are statements of current intention, not commitments or dates. Plans change.',
          ],
        },
      ],
    },
  ],

  contact: legalContact(
    'If the assistant has given you an answer you believe is wrong or unsafe, please tell us. Those reports are the most useful messages we receive, and they are how the library gets better.',
  ),
};
