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
 * ── These are the company's own texts ──
 *
 * The six documents were supplied by GALVA.AI as the official originals
 * ("GALVA_AI_Website_Originaltexte"), and the wording here matches them. They
 * previously shipped as drafts behind a "pending legal review" callout; that
 * notice described text written for this build, so it was removed when the
 * company's own version replaced it. Nothing here is legal advice, and a
 * change to any of these documents should come from the company, not from a
 * copy edit.
 *
 * ── On the canton ──
 *
 * This file used to say Appenzell INNERRHODEN, in the address and in the
 * forum clause. Gais is in Appenzell AUSSERRHODEN, and the supplied Terms
 * name "the competent courts of Appenzell Ausserrhoden" as the exclusive
 * place of jurisdiction. A wrong canton in a forum clause is not cosmetic, so
 * it is called out here: do not "correct" it back.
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
 * The registered office is the address for formal notice under these terms,
 * so it is the company's own published address, taken from the supplied
 * originals — not a guess, and not a trading address.
 */
export const LEGAL_ENTITY = {
  name: 'GALVA.AI GmbH',
  /** How the publisher is introduced at the head of each contact block. */
  attribution: 'GALVA.AI, a product of GALVA.AI GmbH',
  /** Registered office, one line per array entry for rendering. */
  addressLines: [
    'Obere Egg 428',
    '9056 Gais',
    'Appenzell Ausserrhoden',
    'Switzerland',
  ],
  /** The same address as a single sentence, for use inside running prose. */
  addressInline:
    'Obere Egg 428, 9056 Gais, Appenzell Ausserrhoden, Switzerland',
  email: 'patrick@galva.ai',
  phone: '+41 77 521 80 15',
  /** Marketing site, as named in the documents' definition of "Website". */
  websiteUrl: 'https://www.galva.ai',
  contactPath: '/contact-sales',
  /** Year of entry in the Swiss commercial register. */
  founded: '2024',
  /** Governing law and forum used by the Terms. */
  governingLaw: 'Swiss law',
  forum: 'the competent courts of Appenzell Ausserrhoden, Switzerland',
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
export const LEGAL_LAST_UPDATED = '2026-12-16';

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
