/**
 * Cookie Policy.
 *
 * DRAFT — see `../../_data/company.ts` for the standing note on legal review.
 *
 * ── Keep this honest ──
 *
 * This policy states that non-essential third parties load only when you use
 * the feature that needs them. That is a claim about the code, and the code
 * currently honours it: the product tour video is a click-to-play facade
 * (`FeaturesVideo`), the booking calendar is a click-to-load facade
 * (`BookingEmbed`), and analytics is absent unless `NEXT_PUBLIC_GTM_ID` is
 * set. If any of those changes, this document has to change in the same
 * commit — a cookie policy that describes behaviour the site no longer has is
 * the one kind of error here that matters legally.
 */
import type { LegalDocument } from '../../_data/types';
import {
  LEGAL_LAST_UPDATED,
  LEGAL_ROUTES,
  REVIEW_NOTICE,
  legalContact,
} from '../../_data/company';

export const cookiePolicy: LegalDocument = {
  eyebrow: 'Legal',
  title: 'Cookie Policy',
  lastUpdated: LEGAL_LAST_UPDATED,

  intro: [
    REVIEW_NOTICE,
    {
      type: 'p',
      content: [
        'This policy explains the cookies and similar technologies used on the GALVA.AI website, and how to refuse the ones that are not necessary. It sits alongside our ',
        { text: 'Privacy Policy', href: LEGAL_ROUTES.privacy },
        ', which covers personal data more broadly.',
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'The short version',
      body: 'This site sets no advertising cookies and does no cross-site tracking. Third-party features that set their own cookies — the product tour video and the booking calendar — do not load until you press the button that loads them.',
    },
  ],

  sections: [
    {
      id: 'what-cookies-are',
      heading: '1. What cookies are',
      blocks: [
        {
          type: 'p',
          content: [
            'A cookie is a small text file a website stores on your device so it can recognise your browser on a later visit. Similar technologies — local storage, session storage and pixels — do comparable things, and this policy covers them too.',
          ],
        },
      ],
    },
    {
      id: 'categories',
      heading: '2. What this site uses',
      blocks: [
        {
          type: 'table',
          caption: 'Categories of cookie and similar technology used on this site',
          headers: ['Category', 'Purpose', 'Who sets it', 'Typical lifetime'],
          rows: [
            [
              'Strictly necessary',
              'Keeps you signed in, remembers your cookie choice, protects forms against abuse. The site cannot function without these.',
              'GALVA.AI',
              'Session to 12 months',
            ],
            [
              'Analytics (optional)',
              'Counts page views and referring pages in aggregate so we can see which pages are useful. Not enabled unless the site is configured with an analytics ID.',
              'Google (Tag Manager / Analytics)',
              'Up to 24 months',
            ],
            [
              'Video (on use)',
              'Set by the player when you press play on the product tour. The tour is self-hosted, so no third-party cookie is set by watching it.',
              'GALVA.AI',
              'Session',
            ],
            [
              'Scheduling (on use)',
              'Set by the booking provider when you choose to load the calendar on the demo page. Nothing is set before you press that button.',
              'Calendly',
              'Up to 24 months',
            ],
          ],
        },
        {
          type: 'p',
          content: [
            'We do not use advertising or retargeting cookies, and we do not sell or share cookie data for advertising purposes.',
          ],
        },
      ],
    },
    {
      id: 'consent',
      heading: '3. Your choices',
      blocks: [
        {
          type: 'p',
          content: [
            'Strictly necessary cookies do not require consent, because the site cannot work without them.',
          ],
        },
        {
          type: 'p',
          content: [
            'Everything else is opt-in by design rather than by banner: the third-party features that set cookies are behind a button, so declining is simply not pressing it. Where analytics is enabled on a deployment, it is governed by the consent mechanism shown at that time.',
          ],
        },
        { type: 'h3', text: 'Controlling cookies in your browser' },
        {
          type: 'p',
          content: [
            'Every major browser lets you see, delete and block cookies, usually under Settings → Privacy. You can also browse in a private window, which discards them on close. Blocking all cookies will sign you out of the assistant and may stop parts of the site working.',
          ],
        },
        {
          type: 'list',
          items: [
            [
              { text: 'Chrome' },
              ' — Settings → Privacy and security → Third-party cookies',
            ],
            [
              { text: 'Safari' },
              ' — Settings → Privacy → Manage Website Data',
            ],
            [
              { text: 'Firefox' },
              ' — Settings → Privacy & Security → Cookies and Site Data',
            ],
            [{ text: 'Edge' }, ' — Settings → Cookies and site permissions'],
          ],
        },
      ],
    },
    {
      id: 'third-parties',
      heading: '4. Third-party cookies',
      blocks: [
        {
          type: 'p',
          content: [
            'Where a third-party feature loads, that provider sets its own cookies under its own policy and we do not control them. The providers involved are named in the table above, and in the ',
            { text: 'Privacy Policy', href: LEGAL_ROUTES.privacy },
            '. This is the reason those features load on a click rather than on page load.',
          ],
        },
      ],
    },
    {
      id: 'do-not-track',
      heading: '5. Do Not Track and Global Privacy Control',
      blocks: [
        {
          type: 'p',
          content: [
            'There is still no consistent industry standard for responding to Do Not Track, so we do not claim to honour it. We keep non-essential loading behind an explicit action instead, which achieves the same result without depending on a signal nobody agrees on.',
          ],
        },
      ],
    },
    {
      id: 'changes',
      heading: '6. Changes to this policy',
      blocks: [
        {
          type: 'p',
          content: [
            'If we add a technology that sets cookies, this policy is updated in the same change. The “last updated” date at the top always reflects the current version.',
          ],
        },
      ],
    },
  ],

  contact: legalContact(
    'If you want to know exactly what is stored on your device by this site, write to us and we will tell you.',
  ),
};
