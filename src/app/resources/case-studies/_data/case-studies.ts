/**
 * The case-study library.
 *
 * ── READ THIS BEFORE EDITING ──
 *
 * These are **worked scenarios, not customer stories.** No named company, no
 * real figures, nobody's quote. Each one opens with a visible note saying so,
 * and the listing intro says so too.
 *
 * That is deliberate and it should stay that way until there are real stories
 * to publish. A case study implies a customer whose results were measured;
 * inventing one — even with the company name changed — is a fabricated
 * testimonial, and the first prospect who asks to be introduced to that shop
 * will find out. Scenarios are honest, genuinely useful to a reader working
 * out whether the product fits, and they let the page exist before the
 * evidence does.
 *
 * When you do have a real story: replace a scenario entirely (do not "upgrade"
 * one by adding a company name to invented numbers), get the customer's
 * written permission for the quote and the figures, and delete the
 * `scenarioNote` paragraph from that item.
 */

import type { ResourceItem } from '@/types/resource';

/** The visible disclaimer that opens every scenario. Kept in one place so it
 *  cannot drift between items or be quietly dropped from one of them. */
const SCENARIO_NOTE =
  'A worked scenario, not a customer story. It describes a situation GALVA.AI is built for and how the assistant would be used in it. No company, figures or quotes here are real.';

export const caseStudies: ResourceItem[] = [
  {
    id: 1,
    slug: 'the-plater-on-holiday',
    title: 'Scenario: The Week the Senior Plater Is on Holiday',
    excerpt:
      'A mid-sized job shop takes a nickel job it would normally route past one person. What the week looks like with the diagnostic reasoning available to whoever is on shift.',
    date: '2026-11-04T09:00:00Z',
    modified: '2026-11-04T09:00:00Z',
    author: { name: 'GALVA.AI' },
    categories: ['Job Shops'],
    tags: ['scenario', 'nickel', 'cover', 'defects'],
    featured_image: null,
    content: [
      { type: 'paragraph', text: SCENARIO_NOTE },
      { type: 'separator' },
      { type: 'heading', level: 2, text: 'The situation' },
      {
        type: 'paragraph',
        text: 'A job shop of around forty people runs mixed work: zinc and passivate as the bread and butter, bright nickel and some decorative chrome alongside. One plater of twenty years holds the diagnostic reasoning for the nickel line. When he is away, the shop has an informal rule nobody has written down: do not take difficult nickel.',
      },
      {
        type: 'paragraph',
        text: 'That rule is a real cost. It is also invisible — it shows up as work not quoted rather than as a line on a scrap report.',
      },
      { type: 'heading', level: 2, text: 'Day two: haze on the top rows' },
      {
        type: 'paragraph',
        text: 'A load comes out with haze on the upper rack positions. The operator on shift can see the problem and does not know the ordering: brightener, agitation, filtration or contamination, and in which order.',
      },
      {
        type: 'paragraph',
        text: 'Described to the assistant, the answer starts where cost does. Check agitation at the cathode face first, because it is free and reversible. Then filtration. Then run a Hull cell panel before touching the brightener, because a panel distinguishes depletion (haze climbing with current density) from contamination (haze across the whole panel) — and those two call for opposite corrections.',
      },
      {
        type: 'quote',
        text: 'The value is not that it knew the cause. It is that it stopped someone dosing a bath on the second-most-likely hypothesis.',
      },
      { type: 'heading', level: 2, text: 'Day three: the addition' },
      {
        type: 'paragraph',
        text: 'The panel points at depletion. The operator needs to know how much to add to 1,200 litres, and the supplier sheet gives a concentration rather than a quantity. The assistant works the arithmetic through step by step rather than returning a number, which matters for two reasons: the figure is checkable, and the apprentice watching over the operator’s shoulder sees how it was reached.',
      },
      { type: 'heading', level: 2, text: 'What changed, and what did not' },
      {
        type: 'list',
        style: 'unordered',
        items: [
          {
            text: 'Changed: the week ran without the informal rule. The nickel work was quoted and taken.',
          },
          {
            text: 'Changed: three diagnostic conversations now exist in writing, including the checks that were eliminated. That is the artefact a documentation project would have been trying to produce.',
          },
          {
            text: 'Did not change: the senior plater is still the process authority. He reviewed both corrections on his return, which is the right division of labour.',
          },
          {
            text: 'Did not change: nobody became a plater in a week. The assistant shortened the queue in front of standard reasoning; it did not substitute for twenty years of judgement.',
          },
        ],
      },
      { type: 'heading', level: 2, text: 'Where this fits' },
      {
        type: 'paragraph',
        text: 'This is the most common shape of the problem GALVA.AI is built for: not a shop that lacks expertise, but a shop whose expertise is unavailable on a predictable schedule. If your shop has an unwritten rule about what work it will not take while someone is away, that rule is the thing worth costing.',
      },
    ],
  },

  {
    id: 2,
    slug: 'two-plants-one-specification',
    title: 'Scenario: Two Plants, One Specification, Two Processes',
    excerpt:
      'A manufacturer with captive finishing lines at two sites finds the same specification being run two different ways. How the drift happened, and what a single source of reasoning changes.',
    date: '2026-10-20T09:00:00Z',
    modified: '2026-10-20T09:00:00Z',
    author: { name: 'GALVA.AI' },
    categories: ['Multi-Site'],
    tags: ['scenario', 'standardisation', 'multi-site', 'drift'],
    featured_image: null,
    content: [
      { type: 'paragraph', text: SCENARIO_NOTE },
      { type: 'separator' },
      { type: 'heading', level: 2, text: 'The situation' },
      {
        type: 'paragraph',
        text: 'A manufacturer runs zinc-nickel on captive lines at two plants to the same customer specification. On paper the processes are identical. In practice the sites have diverged: different dwell times, different correction habits, a different view on when to carbon-treat. Nobody decided this. It accumulated, one reasonable local decision at a time, over about six years.',
      },
      {
        type: 'paragraph',
        text: 'It surfaced the way drift usually does — as a difference in quality data that neither site could explain, because each site’s practice was obviously correct from inside that site.',
      },
      { type: 'heading', level: 2, text: 'Why the audit did not catch it' },
      {
        type: 'paragraph',
        text: 'Both plants passed audit. Audits check conformance to the documented process, and both were conforming — to documents that recorded control limits rather than decision procedures. The divergence lived entirely in the undocumented layer: what each site does when a reading moves, and in what order.',
      },
      {
        type: 'quote',
        text: 'You cannot audit your way to a shared practice if the thing that differs was never written down.',
      },
      { type: 'heading', level: 2, text: 'What a single source of reasoning does' },
      {
        type: 'paragraph',
        text: 'Giving both sites the same assistant does not force them to agree. What it does is make disagreement visible and discussable: when two plants ask the same question and get the same reasoning, the difference between that reasoning and local practice is a conversation someone can have.',
      },
      {
        type: 'list',
        style: 'ordered',
        items: [
          {
            text: 'Each site brings its three most common corrections and asks the assistant to reason through them.',
          },
          {
            text: 'Where local practice and standard reasoning agree, the practice is documented with its reasoning attached — which is what makes it survivable.',
          },
          {
            text: 'Where they disagree, the site has to be able to say why. Sometimes there is a good local reason (water quality, rectifier capacity, part geometry). Sometimes it is a habit with no remaining justification.',
          },
          {
            text: 'The output is one written practice per process, with the reasoning and the genuine local exceptions both recorded.',
          },
        ],
      },
      { type: 'heading', level: 2, text: 'The honest limits' },
      {
        type: 'paragraph',
        text: 'The assistant does not know your water, your rectifiers or your customer’s particular interpretation of a specification. It supplies standard reasoning, and standard reasoning is the baseline a local exception should be measured against — not a replacement for knowing your own plant.',
      },
      {
        type: 'paragraph',
        text: 'Nor does it enforce anything. Standardisation is a management act; this makes it a cheaper one by removing the hardest part, which is reconstructing what each site actually does and why.',
      },
    ],
  },

  {
    id: 3,
    slug: 'the-apprentice-at-eleven-at-night',
    title: 'Scenario: The Apprentice at Eleven at Night',
    excerpt:
      'A training provider has one instructor and a cohort of twelve. What changes when the fundamentals stop being rate-limited by staff availability.',
    date: '2026-09-30T09:00:00Z',
    modified: '2026-09-30T09:00:00Z',
    author: { name: 'GALVA.AI' },
    categories: ['Training'],
    tags: ['scenario', 'apprenticeship', 'training', 'fundamentals'],
    featured_image: null,
    content: [
      { type: 'paragraph', text: SCENARIO_NOTE },
      { type: 'separator' },
      { type: 'heading', level: 2, text: 'The situation' },
      {
        type: 'paragraph',
        text: 'A vocational provider runs a surface-finishing cohort of twelve with one instructor who also has a day job in industry. The material is standard and the instructor is good. The constraint is arithmetic: twelve learners, one person, and questions that arrive when the learner meets them rather than when the instructor is free.',
      },
      {
        type: 'paragraph',
        text: 'The predictable result is that the cohort splits. The confident learners ask and get answers; the rest quietly stop asking and learn to copy procedures instead of understanding them. That gap is invisible until the first practical assessment.',
      },
      { type: 'heading', level: 2, text: 'What gets unblocked' },
      {
        type: 'list',
        style: 'unordered',
        items: [
          {
            text: 'Fundamentals, at the right level. A learner can ask for current distribution explained simply, then again with the maths, then again in the context of the part in front of them. The explanation adapts instead of the learner having to.',
          },
          {
            text: 'Practice problems that do not run out. A course pack has a finite number of dosing calculations. Fresh ones with correct working shown are unlimited — and the working is the teaching.',
          },
          {
            text: 'Defect reasoning, on demand. Describing a panel and working through what produced it is the skill that separates an operator from a plater, and it is normally practised only by chance.',
          },
        ],
      },
      { type: 'heading', level: 2, text: 'What stays with the instructor' },
      {
        type: 'paragraph',
        text: 'Everything that needs hands, a track record, or a person who knows this learner. Racking technique. Judging a surface by eye. Assessment. Deciding when someone is ready to be trusted with a qualified process. None of that is compressible, and a provider that treats the assistant as a substitute for it will produce people who can answer questions and not plate parts.',
      },
      {
        type: 'quote',
        text: 'The aim is that nothing with a standard answer ever blocks a learner — so the instructor’s time goes to the parts that need an instructor.',
      },
      { type: 'heading', level: 2, text: 'A note on assessment' },
      {
        type: 'paragraph',
        text: 'If learners have round-the-clock access to an assistant, written assessment has to change — the same way it did when calculators arrived. Assess the reasoning out loud, in front of a panel, with a part in hand. That is a better assessment of a plater anyway.',
      },
    ],
  },
];
