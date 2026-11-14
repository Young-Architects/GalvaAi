/**
 * The whitepaper library.
 *
 * Hand-authored and shipped with the build, in the same `ResourceItem` shape
 * the blog and case-study libraries use — so all three render through the
 * shared components in `src/components/resources/` and cannot drift apart.
 *
 * ── On the content ──
 *
 * These are technical notes on standard, textbook electroplating practice.
 * They state process reasoning rather than product claims, and they contain no
 * customer figures. Have a qualified plater review any chemistry before
 * publishing, and keep it that way: a whitepaper is the one place on a
 * marketing site a reader expects to be able to trust unreservedly.
 *
 * `featured_image` is deliberately `null` on every item. The card and article
 * components fall back to a brand gradient with the title's initial, which
 * reads cleanly and is honest — better than a stock photo of an unrelated
 * factory. Add real images (or Strapi media) when there are real images.
 */

import type { ResourceItem } from '@/types/resource';

export const whitepapers: ResourceItem[] = [
  {
    id: 1,
    slug: 'capturing-undocumented-process-knowledge',
    title: 'Capturing Undocumented Process Knowledge in a Plating Shop',
    excerpt:
      'Most of what keeps a finishing line in specification was never written down. This note sets out where that knowledge actually lives, why procedures fail to capture it, and a practical method for recording the reasoning rather than just the settings.',
    date: '2026-10-28T09:00:00Z',
    modified: '2026-10-28T09:00:00Z',
    author: { name: 'GALVA.AI' },
    categories: ['Knowledge & Training'],
    tags: ['process-knowledge', 'documentation', 'succession'],
    featured_image: null,
    content: [
      {
        type: 'paragraph',
        text: 'Ask a plating shop for its process documentation and you will usually receive a set of control limits: metal concentration, pH, temperature, current density, time. All of it correct, none of it the thing that actually keeps the line in specification. The useful knowledge is one level up — the reasoning that decides which limit to move when a panel comes out wrong, and in what order.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'What a control sheet cannot hold',
      },
      {
        type: 'paragraph',
        text: 'A control sheet records the state a bath should be in. It does not record the decision procedure for getting it back there, and that procedure is where experience lives. Consider a simple case: haze appearing in the high-current-density areas of a bright nickel deposit. The control sheet says the brightener should be between 2 and 4 mL/L. It does not say that an experienced plater will check agitation and filtration before touching the brightener, because over-addition is both common and expensive to correct.',
      },
      {
        type: 'paragraph',
        text: 'That ordering — cheapest and most reversible check first — is the single most transferable thing a senior plater knows, and it is almost never written down.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Three places the knowledge is actually stored',
      },
      {
        type: 'list',
        style: 'unordered',
        items: [
          {
            text: 'In a person. One or two individuals hold the diagnostic ordering for most of your processes. This is the obvious risk and the one shops already worry about.',
          },
          {
            text: 'In a habit. A line develops practices nobody can source — a dwell time, a rack position, a particular sequence — which work, and which nobody can explain. These survive the person who introduced them but cannot be reasoned about or safely changed.',
          },
          {
            text: 'In the equipment. Jig design, filter sizing and anode placement encode decisions made years ago. Replace the kit and the decision is lost with it.',
          },
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'Why writing procedures does not fix it',
      },
      {
        type: 'paragraph',
        text: 'The usual response is a documentation project: capture the procedures, store them centrally, train against them. It reliably underdelivers, for two reasons. First, the person best placed to write the procedure is the person whose time you can least spare, so the task is perpetually deferred. Second, a written procedure captures the conclusion rather than the reasoning — and a conclusion without its reasoning cannot be applied to the case the author did not anticipate.',
      },
      {
        type: 'quote',
        text: 'A procedure tells the next person what to do. The reasoning tells them what to do when the situation is not quite the one in the procedure — which is most situations.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'A method that works: record the diagnosis, not the fix',
      },
      {
        type: 'paragraph',
        text: 'The practical alternative is to change what gets recorded. Instead of documenting corrections, document diagnoses — and do it at the moment of diagnosis rather than in a later writing-up session that will not happen.',
      },
      {
        type: 'list',
        style: 'ordered',
        items: [
          {
            text: 'Record the observation in the plater’s own words. "Haze in the high-current areas on the top two rows, worse on the second load" carries far more than "non-conforming finish".',
          },
          {
            text: 'Record the checks considered and rejected, with the reason. This is the part that teaches, and the part always lost.',
          },
          {
            text: 'Record the correction made and the result. Including the corrections that did not work.',
          },
          {
            text: 'Review the set periodically for patterns. Four records of the same cause mean the problem is upstream of the bath.',
          },
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'Where an assistant fits',
      },
      {
        type: 'paragraph',
        text: 'A conversational assistant changes the economics of this because the record is a by-product of getting help rather than an additional task. The operator describes the symptom to get an answer; the description, the reasoning offered and the outcome are captured because they were part of the exchange. Nobody has to be persuaded to write anything up.',
      },
      {
        type: 'paragraph',
        text: 'That is a narrower claim than "AI solves your knowledge problem". The assistant does not know your shop. What it does is supply the standard diagnostic reasoning for a described symptom, in order of cost, and leave a trace of the conversation behind — which is exactly the artefact a documentation project was trying to produce.',
      },
      { type: 'separator' },
      {
        type: 'paragraph',
        text: 'GALVA.AI is an AI assistant for electroplating and surface finishing, grounded in a verified library of plating knowledge. It is an informed starting point, not a substitute for your own process authority.',
      },
    ],
  },

  {
    id: 2,
    slug: 'diagnosing-coating-defects-in-order-of-cost',
    title: 'Diagnosing Coating Defects in Order of Cost',
    excerpt:
      'Pitting, burning, haze and poor adhesion each have a short list of likely causes — and a sensible order to check them in. A reference for working from the cheapest, most reversible test upward instead of starting with the chemistry.',
    date: '2026-10-12T09:00:00Z',
    modified: '2026-11-02T09:00:00Z',
    author: { name: 'GALVA.AI' },
    categories: ['Defects & Troubleshooting'],
    tags: ['defects', 'troubleshooting', 'nickel', 'adhesion'],
    featured_image: null,
    content: [
      {
        type: 'paragraph',
        text: 'The expensive mistake in defect diagnosis is not getting the cause wrong. It is getting it right in the wrong order — dosing a bath on a hypothesis that a two-minute check would have eliminated. This note sets out a cost-ordered approach and applies it to four common defects.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'The ordering principle',
      },
      {
        type: 'paragraph',
        text: 'Rank every candidate check by two things: what it costs to perform, and what it costs to be wrong about. Mechanical and physical checks are nearly always cheap and fully reversible. Additions to a bath are neither — an over-addition can take days of dilution or carbon treatment to recover, and in the meantime the bath is producing suspect work.',
      },
      {
        type: 'list',
        style: 'ordered',
        items: [
          { text: 'Observation. What exactly is wrong, and where on the part?' },
          {
            text: 'Mechanical and physical. Agitation, filtration, rack contact, anode condition, part orientation, temperature.',
          },
          {
            text: 'Measurement. Analyse before adjusting. A Hull cell panel is cheaper than a wrong addition.',
          },
          {
            text: 'Chemistry. Additions, carbon treatment, dummying — last, and only on evidence.',
          },
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'Pitting',
      },
      {
        type: 'paragraph',
        text: 'Pitting is almost always something sitting on the surface during deposition — a gas bubble or a particle. Start with agitation: inadequate movement at the cathode face lets hydrogen cling. Then filtration, because suspended solids produce the same result. Only then consider organic contamination, which is the expensive hypothesis and the one most often jumped to first.',
      },
      {
        type: 'paragraph',
        text: 'A useful discriminator: pitting concentrated on upward-facing surfaces points at particles settling; pitting on vertical faces with a small tail points at gas.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Burning',
      },
      {
        type: 'paragraph',
        text: 'Burning is a current-density problem by definition — the local density has exceeded what the bath can support. The three cheap checks are rack position relative to the anodes, total loading on the rectifier, and metal concentration at the low end of its range. Burning on edges and corners with a sound deposit elsewhere is a distribution problem, not a chemistry one; a current thief will tell you which in one load.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Haze and dullness',
      },
      {
        type: 'paragraph',
        text: 'Haze that varies with current density is informative, which is why the Hull cell is the right second step rather than the fifth. A panel showing haze climbing with density suggests brightener depletion; haze across the whole panel suggests contamination or a pretreatment failure. The distinction decides whether the correct action is an addition or a carbon treatment — opposite responses, and expensive to confuse.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Poor adhesion',
      },
      {
        type: 'paragraph',
        text: 'Adhesion failures are pretreatment failures until proven otherwise. The deposit is rarely the problem; the surface it was asked to bond to is. Work backwards through the sequence — rinse quality, activation, cleaning, degreasing — and look for the step where carry-over or exhaustion has crept in. A water-break test costs nothing and settles most of these.',
      },
      {
        type: 'quote',
        text: 'If a deposit will not stick, the fault is usually three tanks upstream of the one you are standing in front of.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Recording the elimination',
      },
      {
        type: 'paragraph',
        text: 'Whatever the outcome, record the checks you eliminated and why. The next person meeting the same symptom inherits a shorter list, and a pattern across several records will often point at a cause upstream of the bath entirely.',
      },
      { type: 'separator' },
      {
        type: 'paragraph',
        text: 'This note describes standard practice and is not a substitute for your own qualified procedures. Always verify a correction against your process specification before applying it to production work.',
      },
    ],
  },

  {
    id: 3,
    slug: 'shortening-the-ramp-up-for-a-new-plater',
    title: 'Shortening the Ramp-Up for a New Plater',
    excerpt:
      'A new operator typically takes months to become genuinely useful, and most of that time is spent waiting for someone to be free. A look at what actually slows the ramp, and what can be compressed without lowering the bar.',
    date: '2026-09-18T09:00:00Z',
    modified: '2026-09-18T09:00:00Z',
    author: { name: 'GALVA.AI' },
    categories: ['Knowledge & Training'],
    tags: ['training', 'apprenticeship', 'onboarding', 'skills-shortage'],
    featured_image: null,
    content: [
      {
        type: 'paragraph',
        text: 'The skills shortage in surface finishing is usually discussed as a hiring problem. In most shops it is a ramp-up problem: people can be found, but the time between hiring and usefulness is long enough that the shop never gets ahead of attrition. This note looks at where that time actually goes.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'The ramp is mostly waiting',
      },
      {
        type: 'paragraph',
        text: 'Observe a new operator for a week and the pattern is consistent. The limiting factor is not their capacity to learn, nor the difficulty of the material. It is the availability of the person who can explain the next thing. Questions queue behind production, and a question deferred past the moment it arose is usually a question abandoned.',
      },
      {
        type: 'paragraph',
        text: 'This produces a specific failure mode: the new operator learns the actions and not the reasons, because actions can be copied without anyone being free and reasons cannot.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Three things that compress well',
      },
      {
        type: 'list',
        style: 'unordered',
        items: [
          {
            text: 'Fundamentals on demand. Current distribution, throwing power, why a bath has the composition it has. This material is stable, standard, and does not need your most expensive person to deliver it — only to deliver it at the right level, at the moment the question arises.',
          },
          {
            text: 'Worked calculations. A course pack contains a finite number of dosing problems. Practice is limited by the supply of fresh examples with correct working, and generating those is itself specialist work.',
          },
          {
            text: 'Defect interpretation. Looking at a panel and reasoning about what produced it is the skill that separates an operator from a plater. It is practised almost entirely by chance, when a defect happens to occur while someone senior is standing nearby.',
          },
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'Three things that do not',
      },
      {
        type: 'paragraph',
        text: 'It is as important to be clear about what cannot be compressed. Physical technique — racking, handling, judging a surface by eye — needs hands and time. Responsibility for a qualified process needs a track record. And judgement about when not to trust a procedure is, as far as anyone can tell, built only from having been wrong a few times under supervision.',
      },
      {
        type: 'quote',
        text: 'You can shorten the time to competence. You cannot shorten the time to judgement — and a shop that confuses the two will promote someone too early.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'A practical target',
      },
      {
        type: 'paragraph',
        text: 'A reasonable aim is that nothing in the compressible category ever blocks a learner. If a new operator can get a correct, well-pitched explanation of a fundamental at eleven at night without anyone being on hand, the ramp is governed by the things that genuinely need time rather than by rota availability.',
      },
      {
        type: 'paragraph',
        text: 'That is the specific gap a specialised assistant fills. It is not a trainer and it does not certify anybody. It removes the queue in front of the questions that have standard answers, so your experienced people spend their teaching time on the parts that need a person.',
      },
      { type: 'separator' },
      {
        type: 'paragraph',
        text: 'GALVA.AI teaches electroplating fundamentals at the level the learner needs, drawn from a verified library. It supports your training programme; it does not replace supervised practice or formal qualification.',
      },
    ],
  },
];
