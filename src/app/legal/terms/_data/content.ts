/**
 * Terms and Conditions.
 *
 * Supplied by GALVA.AI as an official original — see `../../_data/company.ts`.
 * Entity details and cross-document links come from that file; never hardcode
 * the registered address or another policy's path here.
 */
import type { LegalDocument } from '../../_data/types';
import {
  LEGAL_ENTITY,
  LEGAL_LAST_UPDATED,
  LEGAL_ROUTES,
  legalContact,
} from '../../_data/company';

export const termsAndConditions: LegalDocument = {
  eyebrow: 'Legal',
  title: 'Terms and Conditions',
  lastUpdated: LEGAL_LAST_UPDATED,

  intro: [
    {
      type: 'p',
      content: [
        'These terms govern your use of the GALVA.AI website at ',
        { text: LEGAL_ENTITY.websiteUrl, href: LEGAL_ENTITY.websiteUrl, external: true },
        ' (the ',
        { text: 'Website' },
        ') and of the GALVA.AI electroplating assistant (the ',
        { text: 'Service' },
        '), both provided by ',
        { text: LEGAL_ENTITY.name },
        ' (',
        { text: 'we' },
        ', ',
        { text: 'us' },
        '). By creating an account or using the Service you agree to them.',
      ],
    },
    {
      type: 'p',
      content: [
        'They incorporate our ',
        { text: 'Privacy Policy', href: LEGAL_ROUTES.privacy },
        ', ',
        { text: 'Cookie Policy', href: LEGAL_ROUTES.cookies },
        ', ',
        { text: 'Acceptable Use Policy', href: LEGAL_ROUTES.acceptableUse },
        ' and ',
        { text: 'Disclaimer', href: LEGAL_ROUTES.disclaimer },
        ' by reference. Please read the Disclaimer in particular: it sets out the limits of what the Service tells you.',
      ],
    },
  ],

  sections: [
    {
      id: 'the-service',
      heading: '1. What the Service is',
      blocks: [
        {
          type: 'p',
          content: [
            'GALVA.AI is a specialised artificial-intelligence assistant for electroplating and surface finishing. It answers questions drawn from our own curated library of plating knowledge, and it indicates the sources an answer is based on.',
          ],
        },
        {
          type: 'p',
          content: [
            { text: 'It is an information tool, not a process authority.' },
            ' Output is generated automatically and may be incomplete, outdated or wrong. You remain solely responsible for every decision you take about your own processes, equipment, chemistry and safety, and for verifying any output before you act on it. See the ',
            { text: 'Disclaimer', href: LEGAL_ROUTES.disclaimer },
            '.',
          ],
        },
        {
          type: 'p',
          content: [
            'We may change, add to or withdraw features. Where a change materially reduces what a paid plan provides, we will tell you in advance by email.',
          ],
        },
      ],
    },
    {
      id: 'eligibility',
      heading: '2. Who may use it',
      blocks: [
        {
          type: 'p',
          content: [
            'The Service is offered to businesses and to professionals acting in a business capacity. You must be at least 18 years old and able to enter a binding contract. If you register on behalf of an organisation, you confirm you are authorised to bind it to these terms.',
          ],
        },
      ],
    },
    {
      id: 'accounts',
      heading: '3. Accounts and security',
      blocks: [
        {
          type: 'p',
          content: [
            'You are responsible for the accuracy of your registration details, for keeping your credentials confidential, and for everything done through your account. Tell us promptly if you believe it has been accessed without your authorisation.',
          ],
        },
        {
          type: 'p',
          content: [
            'Accounts are for one named individual on the Personal and Personal Pro plans. Sharing a single seat across a team is not permitted; the Corporate plan exists for that.',
          ],
        },
      ],
    },
    {
      id: 'plans-and-billing',
      heading: '4. Plans, fees and renewal',
      blocks: [
        {
          type: 'p',
          content: [
            'Current plans and prices are published on our ',
            { text: 'pricing page', href: '/pricing' },
            '. Prices are in Swiss francs and exclude any applicable VAT unless stated otherwise.',
          ],
        },
        {
          type: 'list',
          items: [
            [
              { text: 'Billing period.' },
              ' Personal and Personal Pro are billed monthly or yearly in advance, as selected. Corporate terms are agreed in writing.',
            ],
            [
              { text: 'Renewal.' },
              ' Subscriptions renew automatically for the same period unless cancelled before the current period ends.',
            ],
            [
              { text: 'Cancellation.' },
              ' You may cancel at any time with effect from the end of the paid period. Access continues until then.',
            ],
            [
              { text: 'Price changes.' },
              ' We may change prices for future periods with at least 30 days’ notice by email. A change never affects a period already paid for.',
            ],
            [
              { text: 'Late or failed payment.' },
              ' We may suspend access where a payment fails and is not resolved after notice.',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'Fees for a period already begun are not refundable except where required by law or where we have materially failed to provide the Service.',
          ],
        },
      ],
    },
    {
      id: 'acceptable-use',
      heading: '5. Acceptable use',
      blocks: [
        {
          type: 'p',
          content: [
            'Your use of the Service must comply with our ',
            { text: 'Acceptable Use Policy', href: LEGAL_ROUTES.acceptableUse },
            '. In short: do not resell or redistribute the Service, do not attempt to extract or replicate our knowledge library in bulk, do not use it to generate unsafe instructions, and do not use it in breach of any law or third-party right.',
          ],
        },
      ],
    },
    {
      id: 'your-content',
      heading: '6. Your inputs and our outputs',
      blocks: [
        {
          type: 'p',
          content: [
            { text: 'Your inputs.' },
            ' You keep all rights in the questions, descriptions, images and documents you submit (',
            { text: 'Inputs' },
            '). You grant us a limited licence to process them in order to provide the Service to you, and to retain them for the period described in the ',
            { text: 'Privacy Policy', href: LEGAL_ROUTES.privacy },
            '.',
          ],
        },
        {
          type: 'p',
          content: [
            'Only submit Inputs you are entitled to submit. Do not submit a third party’s confidential process information, or personal data about other people beyond what is necessary.',
          ],
        },
        {
          type: 'p',
          content: [
            { text: 'Our outputs.' },
            ' You may use the Service’s answers (',
            { text: 'Outputs' },
            ') freely for your own internal business purposes, including in your own procedures and training material. You may not present Outputs as independent expert certification, and you may not use them to build or train a competing product.',
          ],
        },
        {
          type: 'p',
          content: [
            'Outputs are generated automatically and similar questions may produce similar answers for other customers, so we make no claim that an Output is unique to you.',
          ],
        },
      ],
    },
    {
      id: 'intellectual-property',
      heading: '7. Intellectual property',
      blocks: [
        {
          type: 'p',
          content: [
            'The Website, the Service, the GALVA.AI name and logo, and the knowledge library remain our property or that of our licensors. Nothing in these terms transfers any of it to you. You receive a limited, non-exclusive, non-transferable right to use the Service during your subscription, for your own business purposes.',
          ],
        },
        {
          type: 'p',
          content: [
            'See also our ',
            { text: 'Copyright and Takedown Policy', href: LEGAL_ROUTES.copyright },
            '.',
          ],
        },
      ],
    },
    {
      id: 'availability',
      heading: '8. Availability and support',
      blocks: [
        {
          type: 'p',
          content: [
            'We aim to keep the Service available and to resolve faults promptly, but we do not guarantee uninterrupted availability. Maintenance, third-party failures and events outside our control can all interrupt it. Where we plan maintenance likely to cause a noticeable interruption, we will give notice where reasonably possible.',
          ],
        },
        {
          type: 'p',
          content: [
            'Support is provided by email, at the level stated for your plan.',
          ],
        },
      ],
    },
    {
      id: 'third-parties',
      heading: '9. Third-party services',
      blocks: [
        {
          type: 'p',
          content: [
            'The Service uses third-party providers, including a large-language-model provider, to function. We select providers with care but are not responsible for their acts or omissions. The ',
            { text: 'Privacy Policy', href: LEGAL_ROUTES.privacy },
            ' lists the categories of provider involved and what they receive.',
          ],
        },
      ],
    },
    {
      id: 'liability',
      heading: '10. Liability',
      blocks: [
        {
          type: 'p',
          content: [
            'We are liable for damage caused intentionally or by gross negligence, and for any liability that cannot lawfully be excluded, including liability for death or personal injury caused by our negligence.',
          ],
        },
        {
          type: 'p',
          content: [
            'Otherwise, and to the extent permitted by law, we are not liable for indirect or consequential loss, loss of profit, loss of production, scrap or rework costs, or loss of data.',
          ],
        },
        {
          /*
           * The cap, exactly as supplied. It replaced "the fees you paid in
           * the 12 months before the event", which is a materially higher
           * figure — this is the operative limit of liability for the whole
           * Service and is cross-referenced from section 6 of the Disclaimer.
           * Do not paraphrase it.
           */
          type: 'p',
          content: [
            'To the extent permitted by law, our total liability for an event or a series of related events is capped at one net monthly subscription fee for the affected plan. For an annual subscription, the cap is one twelfth of the net annual subscription fee. For any other billing period longer than one month, the cap is the net subscription fee for that period divided by the number of months it covers. The cap is zero for free access.',
          ],
        },
        {
          type: 'p',
          content: [
            'This allocation reflects what the Service is: an informational assistant whose output you are required to verify before acting on it. It is a material part of the basis on which the Service is priced.',
          ],
        },
      ],
    },
    {
      id: 'termination',
      heading: '11. Suspension and termination',
      blocks: [
        {
          type: 'p',
          content: [
            'You may stop using the Service at any time and cancel as described above. We may suspend or terminate access where you materially breach these terms or the Acceptable Use Policy, where payment fails and is not resolved after notice, or where we are required to by law. Where circumstances allow, we will give notice and an opportunity to put the breach right first.',
          ],
        },
        {
          type: 'p',
          content: [
            'On termination your right to use the Service ends. Data is retained and deleted as described in the ',
            { text: 'Privacy Policy', href: LEGAL_ROUTES.privacy },
            '.',
          ],
        },
      ],
    },
    {
      id: 'changes',
      heading: '12. Changes to these terms',
      blocks: [
        {
          type: 'p',
          content: [
            'We may update these terms. For material changes affecting a paid subscription we will give at least 30 days’ notice by email, and you may cancel before the change takes effect. The “last updated” date at the top of this page always reflects the current version.',
          ],
        },
      ],
    },
    {
      id: 'governing-law',
      heading: '13. Governing law and jurisdiction',
      blocks: [
        {
          type: 'p',
          content: [
            'These terms are governed by ',
            { text: LEGAL_ENTITY.governingLaw },
            ', excluding its conflict-of-laws rules and the UN Convention on Contracts for the International Sale of Goods. The exclusive place of jurisdiction is ',
            { text: LEGAL_ENTITY.forum },
            '. Where you are a consumer, any mandatory protections of your place of residence are unaffected.',
          ],
        },
        {
          type: 'p',
          content: [
            'If any provision is held unenforceable, the remainder continues in effect.',
          ],
        },
      ],
    },
  ],

  contact: legalContact(
    'If anything in these terms is unclear, or you need them in another form for your procurement process, write to us and we will help.',
  ),
};
