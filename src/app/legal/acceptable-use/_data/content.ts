/**
 * Acceptable Use Policy.
 *
 * DRAFT — see `../../_data/company.ts` for the standing note on legal review.
 *
 * Shorter and blunter than the Terms on purpose. An AUP is read by someone
 * checking whether a specific thing is allowed, so it is written as a list of
 * answers rather than as prose.
 */
import type { LegalDocument } from '../../_data/types';
import {
  LEGAL_ENTITY,
  LEGAL_LAST_UPDATED,
  LEGAL_ROUTES,
  REVIEW_NOTICE,
  legalContact,
} from '../../_data/company';

export const acceptableUsePolicy: LegalDocument = {
  eyebrow: 'Legal',
  title: 'Acceptable Use Policy',
  lastUpdated: LEGAL_LAST_UPDATED,

  intro: [
    REVIEW_NOTICE,
    {
      type: 'p',
      content: [
        'This policy sets out what you may and may not do with the GALVA.AI assistant. It forms part of our ',
        { text: 'Terms and Conditions', href: LEGAL_ROUTES.terms },
        ', and breaching it can lead to suspension.',
      ],
    },
    {
      type: 'p',
      content: [
        'Most of it is what you would expect. The parts worth reading twice are the sections on safety-critical use and on extracting the knowledge library.',
      ],
    },
  ],

  sections: [
    {
      id: 'intended-use',
      heading: '1. What the Service is for',
      blocks: [
        {
          type: 'p',
          content: [
            'GALVA.AI is for professionals working in electroplating and surface finishing, to help them diagnose problems, work through process chemistry, and learn and teach the trade. Using it for those purposes, in your own business, is exactly what your subscription buys.',
          ],
        },
      ],
    },
    {
      id: 'safety',
      heading: '2. Safety-critical use',
      blocks: [
        {
          type: 'callout',
          tone: 'warning',
          title: 'Do not treat output as a safety instruction',
          body: 'Plating involves strong acids and alkalis, cyanides in some processes, hydrogen evolution and high currents. The assistant generates text; it does not know your plant, your ventilation, your local regulations or what is actually in your tanks. Never use an answer as a substitute for a safety data sheet, a risk assessment, a qualified procedure or a competent person.',
        },
        {
          type: 'p',
          content: [
            'You must not use the Service to generate or justify instructions where an error could cause injury, environmental harm or regulatory breach, without independent verification by a competent person. See the ',
            { text: 'Disclaimer', href: LEGAL_ROUTES.disclaimer },
            '.',
          ],
        },
      ],
    },
    {
      id: 'prohibited',
      heading: '3. What you must not do',
      blocks: [
        { type: 'h3', text: 'Misuse of the Service' },
        {
          type: 'list',
          items: [
            [
              'Resell, sublicense, rent out or otherwise make the Service available to anyone outside your organisation.',
            ],
            [
              'Share a single-seat account across a team. The Corporate plan exists for team access.',
            ],
            [
              'Use automated means to extract answers in bulk, or otherwise attempt to copy, reconstruct or replicate our knowledge library.',
            ],
            [
              'Use outputs to build, train, fine-tune or evaluate a competing product or model.',
            ],
            [
              'Attempt to bypass usage limits, access controls, or the restrictions that keep the assistant within its subject matter.',
            ],
            [
              'Probe, scan or test the security of the Service, or interfere with its operation or availability.',
            ],
            [
              'Misrepresent an answer as independent expert certification, as a laboratory result, or as the opinion of a named person.',
            ],
          ],
        },

        { type: 'h3', text: 'Content you must not submit' },
        {
          type: 'list',
          items: [
            [
              'A third party’s confidential or trade-secret process information that you are not entitled to disclose.',
            ],
            [
              'Personal data about other people beyond what is necessary, and never special-category data.',
            ],
            [
              'Material that infringes someone else’s intellectual property. See our ',
              { text: 'Copyright and Takedown Policy', href: LEGAL_ROUTES.copyright },
              '.',
            ],
            [
              'Unlawful, abusive, harassing or deliberately deceptive content.',
            ],
            [
              'Malware, or anything intended to disrupt the Service or another user.',
            ],
          ],
        },

        { type: 'h3', text: 'Unlawful purposes' },
        {
          type: 'p',
          content: [
            'You must not use the Service in breach of any applicable law, including export-control, sanctions, environmental and workplace-safety law. You must not use it to assist in producing anything whose production is itself unlawful.',
          ],
        },
      ],
    },
    {
      id: 'fair-use',
      heading: '4. Fair use of capacity',
      blocks: [
        {
          type: 'p',
          content: [
            'Plans are priced for normal professional use by one person (Personal and Personal Pro) or by an agreed team (Corporate). Automated querying, load testing, or volumes far outside normal human use may be rate-limited. Where usage looks unusual rather than abusive, we will contact you before taking any action.',
          ],
        },
      ],
    },
    {
      id: 'enforcement',
      heading: '5. How we enforce this',
      blocks: [
        {
          type: 'p',
          content: [
            'Where we believe this policy has been breached we may limit, suspend or terminate access. Our normal practice is to contact you first and give you a chance to put it right; we will act without notice only where the breach is serious, unlawful, or presents a risk to the Service or to other users.',
          ],
        },
        {
          type: 'p',
          content: [
            'We may remove or refuse content that breaches this policy, and may report unlawful activity to the competent authorities.',
          ],
        },
      ],
    },
    {
      id: 'reporting',
      heading: '6. Reporting misuse',
      blocks: [
        {
          type: 'p',
          content: [
            'If you believe someone is misusing the Service, or you encounter an answer that is unsafe or clearly wrong, tell us at ',
            { text: LEGAL_ENTITY.email, href: `mailto:${LEGAL_ENTITY.email}` },
            '. Reports about answer quality are genuinely useful: the library improves because people point at its gaps.',
          ],
        },
      ],
    },
  ],

  contact: legalContact(
    'If you are not sure whether something you want to do is permitted, ask before you do it. We would rather answer the question than enforce the policy.',
  ),
};
