/**
 * Single source of truth for the legal entity details and route map shared by
 * every /legal/* document.
 *
 * ── Why this file exists ──
 *
 * All six legal documents name the same company and the same contact channels.
 * They also cross-reference each other: the Terms incorporate the Privacy
 * Policy, Cookie Policy and Acceptable Use Policy by reference; the Acceptable
 * Use Policy points at the Copyright policy; the Cookie Policy points at the
 * Privacy Policy. Six copies of the same address is six chances for one to
 * drift, and a hardcoded cross-link is how a legal document ends up citing a
 * 404.
 *
 * Both problems are solved the same way — declare it once here.
 *
 * ── IMPORTANT: these documents are drafts ──
 *
 * They were written to be clear, honest and structurally complete for a Swiss
 * SaaS company serving business customers, and they are NOT legal advice. The
 * registered address below is a placeholder: the Swiss commercial register
 * lists GALVA.AI GmbH in Gais, but the street address is not published on the
 * product site, so it must be filled in before launch. Every document renders
 * a visible notice to that effect — see `REVIEW_NOTICE`. Have a Swiss lawyer
 * review all six, then delete that notice from each document's `intro`.
 */

/** Canonical paths for the legal documents, so cross-references cannot rot. */
export const LEGAL_ROUTES = {
  terms: '/legal/terms',
  privacy: '/legal/privacy',
  cookies: '/legal/cookies',
  acceptableUse: '/legal/acceptable-use',
  disclaimer: '/legal/disclaimer',
  copyright: '/legal/copyright',
} as const;

/**
 * The contracting party.
 *
 * `addressLines` is DELIBERATELY INCOMPLETE and flagged. Publishing a street
 * address that has not been verified against the commercial register is worse
 * than publishing none: in a binding agreement, the registered office is the
 * address for formal notice.
 */
export const LEGAL_ENTITY = {
  name: 'GALVA.AI GmbH',
  /** How the publisher is introduced at the head of each contact block. */
  attribution: 'GALVA.AI, a product of GALVA.AI GmbH',
  /** Registered office, one line per array entry for rendering. */
  addressLines: [
    '[Street address — to be confirmed]',
    '9056 Gais',
    'Appenzell Innerrhoden',
    'Switzerland',
  ],
  /** The same address as a single sentence, for use inside running prose. */
  addressInline:
    '[street address to be confirmed], 9056 Gais, Appenzell Innerrhoden, Switzerland',
  email: 'patrick@galva.ai',
  phone: '+41 77 521 80 15',
  /** Marketing site, as named in the documents' definition of "Website". */
  websiteUrl: 'https://www.galva.ai',
  contactPath: '/contact-sales',
  /** Year of entry in the Swiss commercial register. */
  founded: '2024',
  /** Governing law and forum used by the Terms. */
  governingLaw: 'Swiss law',
  forum: 'the competent courts of Appenzell Innerrhoden, Switzerland',
} as const;

/** Who to write to about personal data. A named role, not a bare inbox. */
export const DATA_CONTACT = {
  name: 'Patrick Boehm',
  role: 'Managing Director, GALVA.AI GmbH',
  emailSubject: 'Data protection request – GALVA.AI',
} as const;

/**
 * Revision date carried by all six documents.
 *
 * A legal document's "last updated" must track when its terms last changed,
 * not when the deployment happened — so change this only when the text does.
 */
export const LEGAL_LAST_UPDATED = '2026-11-14';

/**
 * The notice every document carries until a lawyer has reviewed it.
 *
 * Shipping unreviewed legal text with no indication that it is unreviewed is
 * the actual risk here — a reader is entitled to assume a published policy has
 * been checked. Delete this from each document's `intro` once it has been.
 */
export const REVIEW_NOTICE = {
  type: 'callout' as const,
  tone: 'warning' as const,
  title: 'Draft pending legal review',
  body: 'This document was prepared as a clear, structurally complete starting point and has not yet been reviewed by a qualified lawyer. The registered street address is still to be confirmed. Please have all six policies reviewed under Swiss law before relying on them, and remove this notice once that is done.',
};

/**
 * The closing contact block, identical across all six documents apart from the
 * introductory sentence, which names the document in question.
 */
export function legalContact(intro: string, heading?: string, outro?: string) {
  return {
    ...(heading ? { heading } : {}),
    ...(outro ? { outro } : {}),
    intro,
    attribution: LEGAL_ENTITY.attribution,
    pageHref: LEGAL_ENTITY.contactPath,
    pageLabel: 'Contact us',
    email: LEGAL_ENTITY.email,
    address: [...LEGAL_ENTITY.addressLines],
  };
}
