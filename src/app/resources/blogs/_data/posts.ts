/**
 * The blog library.
 *
 * Shipped with the build today, in the same `ResourceItem` shape as the other
 * two libraries. This is the library most likely to move to Strapi first,
 * because it is the one that grows weekly — when it does, only this file is
 * replaced by a fetch; the page, the listing and the article renderer stay
 * exactly as they are. See the README section on the content layer.
 *
 * `featured_image` is `null` throughout; the components fall back to a brand
 * gradient with the title's initial. Add real images, or Strapi media, when
 * there are real images.
 */

import type { ResourceItem } from '@/types/resource';

export const posts: ResourceItem[] = [
  {
    id: 1,
    slug: 'why-a-general-chatbot-gives-bad-plating-advice',
    title: 'Why a General Chatbot Gives Confident, Wrong Plating Advice',
    excerpt:
      'A general-purpose assistant will answer any plating question fluently. The problem is not that it refuses — it is that it answers, and you cannot tell from the answer whether it knows.',
    date: '2026-11-08T09:00:00Z',
    modified: '2026-11-08T09:00:00Z',
    author: { name: 'GALVA.AI' },
    categories: ['AI in Finishing'],
    tags: ['ai', 'knowledge-base', 'accuracy'],
    featured_image: null,
    content: [
      {
        type: 'paragraph',
        text: 'Ask a general assistant why your bright nickel is hazing and you will get an answer. It will be well-structured, plausible, and often broadly right. That is precisely the problem: a fluent answer and a correct answer look identical from the outside, and on a plating line the cost of the difference is a bath you have just dosed on a guess.',
      },
      { type: 'heading', level: 2, text: 'Fluency is not knowledge' },
      {
        type: 'paragraph',
        text: 'A general model has read a great deal about electroplating — forum posts, supplier marketing, textbook extracts, and a quantity of confidently wrong internet advice. It has no way to tell you which of those a particular sentence came from, because by the time it answers, the provenance is gone.',
      },
      {
        type: 'paragraph',
        text: 'For most questions that does not matter much. For a question whose answer is an instruction to add something to a 1,200-litre tank, it matters enormously.',
      },
      { type: 'heading', level: 2, text: 'The two failure modes that cost money' },
      {
        type: 'list',
        style: 'unordered',
        items: [
          {
            text: 'Right answer, wrong order. The cause it names may well be on the list — but if it leads with contamination when agitation was the cheap check, following the advice costs you a carbon treatment you did not need.',
          },
          {
            text: 'Plausible-but-stale. Practice changes. Chemistries are reformulated and some older advice is now actively wrong. A model with no source attached has no way to flag that, and neither do you.',
          },
        ],
      },
      { type: 'heading', level: 2, text: 'What restriction buys you' },
      {
        type: 'paragraph',
        text: 'A narrow assistant is more useful than a broad one here, which is counterintuitive until you think about who is asking. Restricting the library to verified electroplating content does two things: it removes the forum-post layer, and it makes a citation possible. An answer that says where it came from can be checked, and an answer that can be checked can be acted on.',
      },
      {
        type: 'quote',
        text: 'The question is never "is the AI clever enough". It is "can I see what this answer is based on".',
      },
      { type: 'heading', level: 2, text: 'What this does not fix' },
      {
        type: 'paragraph',
        text: 'A grounded, cited answer is still not a process authority. It does not know your water, your rectifier capacity, your supplier’s particular additive package or your customer’s reading of the specification. Treat it the way you would a knowledgeable colleague who has never seen your plant: an informed starting point you verify before changing anything qualified.',
      },
      {
        type: 'paragraph',
        text: 'That is a smaller claim than the one usually made for AI in industry. It is also the one that survives contact with a tank line.',
      },
    ],
  },

  {
    id: 2,
    slug: 'the-hull-cell-is-still-the-cheapest-tool-you-own',
    title: 'The Hull Cell Is Still the Cheapest Tool You Own',
    excerpt:
      'A 267 ml panel settles arguments that cost hundreds of francs to settle any other way. A short case for running one before you dose.',
    date: '2026-10-25T09:00:00Z',
    modified: '2026-10-25T09:00:00Z',
    author: { name: 'GALVA.AI' },
    categories: ['Defects & Troubleshooting'],
    tags: ['hull-cell', 'nickel', 'diagnosis', 'brightener'],
    featured_image: null,
    content: [
      {
        type: 'paragraph',
        text: 'The Hull cell has been in use since the 1930s and it remains the fastest way to turn a vague complaint about a bath into a specific statement about it. In a lot of shops it sits on a shelf, used for commissioning and then forgotten, while diagnosis happens by argument.',
      },
      { type: 'heading', level: 2, text: 'What the panel actually tells you' },
      {
        type: 'paragraph',
        text: 'A Hull cell panel gives you the deposit across a continuous range of current densities in one go. That is the whole trick: most bath problems express themselves differently at different densities, so a single panel separates hypotheses that a production part cannot.',
      },
      {
        type: 'list',
        style: 'unordered',
        items: [
          {
            text: 'Haze that worsens as density climbs, with the low-density end sound: points at brightener depletion.',
          },
          {
            text: 'Haze or dullness across the whole panel: points at contamination or a pretreatment failure, not depletion.',
          },
          {
            text: 'Burning at the high-density edge only, within normal limits elsewhere: a distribution problem, not a chemistry one.',
          },
          {
            text: 'Poor coverage at the low-density end: throwing power — conductivity, metal concentration, or an additive balance.',
          },
        ],
      },
      { type: 'heading', level: 2, text: 'Why it beats arguing' },
      {
        type: 'paragraph',
        text: 'Two experienced platers can disagree about a bath indefinitely, because both are reasoning from the same production part and the part only shows one current density. The panel is not more authoritative than either of them; it is simply more informative than the evidence they were both working from.',
      },
      {
        type: 'quote',
        text: 'Twenty minutes and a 267 ml sample, against a carbon treatment and two days of suspect work. It is not a close call.',
      },
      { type: 'heading', level: 2, text: 'Making it routine' },
      {
        type: 'list',
        style: 'ordered',
        items: [
          {
            text: 'Keep panels from commissioning, when the bath was known good. A comparison is worth more than an absolute reading.',
          },
          {
            text: 'Photograph every panel against a fixed background with fixed lighting. "Worse than last time" is only meaningful if last time was recorded the same way.',
          },
          {
            text: 'Run one before any addition that is not scheduled. If the panel and the hypothesis disagree, the hypothesis is wrong.',
          },
          {
            text: 'Record what the panel showed alongside the correction. Three panels with the same pattern mean the cause is upstream.',
          },
        ],
      },
      {
        type: 'paragraph',
        text: 'None of this is new. It is a reminder that the diagnostic ordering most experienced platers carry in their heads puts measurement before chemistry — and that the tool for measuring is already on the shelf.',
      },
    ],
  },

  {
    id: 3,
    slug: 'adhesion-failures-are-pretreatment-failures',
    title: 'Adhesion Failures Are Pretreatment Failures',
    excerpt:
      'When a deposit lifts, the instinct is to look at the plating bath. Almost always, the fault is three tanks upstream.',
    date: '2026-10-06T09:00:00Z',
    modified: '2026-10-06T09:00:00Z',
    author: { name: 'GALVA.AI' },
    categories: ['Defects & Troubleshooting'],
    tags: ['adhesion', 'pretreatment', 'cleaning', 'activation'],
    featured_image: null,
    content: [
      {
        type: 'paragraph',
        text: 'A deposit that blisters, peels or lifts under tape is one of the few plating defects with a reliable rule of thumb: it is a pretreatment failure until proven otherwise. The plating bath is rarely at fault. The surface it was asked to bond to is.',
      },
      { type: 'heading', level: 2, text: 'Why the bath gets blamed' },
      {
        type: 'paragraph',
        text: 'The defect appears after plating, so attention goes to the last thing that happened. It is also the tank with the most adjustable parameters, which makes it feel like the place where something could have gone wrong. Both instincts are wrong here, and following them costs a day.',
      },
      { type: 'heading', level: 2, text: 'Work backwards through the sequence' },
      {
        type: 'list',
        style: 'ordered',
        items: [
          {
            text: 'Rinse quality. Carry-over from an earlier tank is the single most common cause, and the cheapest to check. Conductivity on the final rinse takes a minute.',
          },
          {
            text: 'Activation. An acid dip that has drifted or exhausted leaves an oxide the deposit cannot key into. Check free acid and the dwell actually being used, not the dwell on the sheet.',
          },
          {
            text: 'Cleaning. A water-break test costs nothing: film the part and watch whether water sheets or beads. Beading means the surface is not clean, whatever the clean tank says.',
          },
          {
            text: 'Degreasing and incoming condition. Drawing compounds, heat-treat scale and a change of supplier all land here. A new batch of parts behaving differently is a strong signal.',
          },
        ],
      },
      { type: 'heading', level: 2, text: 'The discriminators worth knowing' },
      {
        type: 'paragraph',
        text: 'Where the failure sits on the part is informative. Adhesion loss confined to one area usually means a local surface condition — a machined face, a weld, a masked edge. Loss across the whole part points at a tank condition. Loss on one rack row and not others points at rack contact or solution movement rather than chemistry at all.',
      },
      {
        type: 'quote',
        text: 'If the deposit will not stick, stop looking at the deposit.',
      },
      { type: 'heading', level: 2, text: 'And when it genuinely is the bath' },
      {
        type: 'paragraph',
        text: 'It happens. Internal stress in a deposit can cause lifting on thicker builds, and a bath with the wrong additive balance can produce a deposit that adheres poorly to itself between layers. But those are the remaining explanations after the sequence has been cleared — not the first place to look, and not worth a dosing decision until the pretreatment line has been ruled out.',
      },
      { type: 'separator' },
      {
        type: 'paragraph',
        text: 'This describes standard practice and is not a substitute for your own qualified procedures. Verify any correction against your process specification before applying it to production work.',
      },
    ],
  },

  {
    id: 4,
    slug: 'what-voice-chat-changes-at-a-wet-tank-line',
    title: 'What Voice Chat Actually Changes at a Wet Tank Line',
    excerpt:
      'Hands-free input sounds like a convenience feature. On a plating line it is the difference between a tool being used and a tool being ignored.',
    date: '2026-09-22T09:00:00Z',
    modified: '2026-09-22T09:00:00Z',
    author: { name: 'GALVA.AI' },
    categories: ['AI in Finishing'],
    tags: ['voice', 'shop-floor', 'adoption', 'ppe'],
    featured_image: null,
    content: [
      {
        type: 'paragraph',
        text: 'Most software written for industrial settings is designed by people sitting down, for people who are standing up. Voice input is the clearest example of a feature that looks cosmetic on a specification sheet and turns out to decide whether the tool gets used at all.',
      },
      { type: 'heading', level: 2, text: 'The actual constraint' },
      {
        type: 'paragraph',
        text: 'At a plating line, the person with the question is wearing gauntlets, often has wet hands, and is standing somewhere they cannot put a phone down. Typing a paragraph describing a defect is not inconvenient in that state; it is not happening. The question gets deferred to a break, and a question deferred past the moment it arose is usually a question abandoned.',
      },
      {
        type: 'paragraph',
        text: 'That is why adoption of shop-floor software so often looks fine in a trial and collapses in production. The trial happened at a desk.',
      },
      { type: 'heading', level: 2, text: 'What speaking a problem gets right' },
      {
        type: 'list',
        style: 'unordered',
        items: [
          {
            text: 'It happens at the tank, while the evidence is in front of the person. Descriptions written later are reconstructions, and worse ones.',
          },
          {
            text: 'It is longer and more specific. People say more than they type — "haze on the top two rows, worse on the second load, fine at the bottom" rather than "haze".',
          },
          {
            text: 'It keeps the record. Because the exchange happened, the description and the reasoning exist afterwards, which is the artefact a documentation effort was trying to produce.',
          },
        ],
      },
      { type: 'heading', level: 2, text: 'The honest caveats' },
      {
        type: 'paragraph',
        text: 'A plating hall is loud, and recognition quality in that environment is not the same as in an office. Technical vocabulary and multilingual shop floors both add error. Anyone claiming otherwise has not stood next to a blower.',
      },
      {
        type: 'paragraph',
        text: 'The practical answer is that voice is the input and text is the record: speak the question, read the answer, and correct the transcription if it mangled a figure. That is a workable loop in PPE, which is a higher bar than it sounds.',
      },
      {
        type: 'paragraph',
        text: 'Voice chat is available on the GALVA.AI Personal Pro plan. It exists for this reason rather than as a differentiator looking for a justification.',
      },
    ],
  },
];
