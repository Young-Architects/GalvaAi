/**
 * Copy and configuration for `/platform` — the page that explains GALVA.AI as
 * a platform rather than as a single chat box.
 *
 * ── Why this page exists ──
 *
 * Everything else on this site answers "does this thing know electroplating?".
 * That is the right first question and it is not the only one. A shop that is
 * about to standardise on an assistant also asks: which model is answering,
 * can I keep separate workspaces per line, can I teach it our procedures, can
 * it reach our systems, and am I locked in. This page answers those six, in
 * that order, and every band maps to one of them:
 *
 *   #multi-model   routing across models, chosen per task
 *   #projects      a workspace per line / customer / standard
 *   #skills        reusable procedures, built in and custom
 *   #plugins       plugins and plugin connectors
 *   #mcp           MCP in both directions, including GALVA's own server
 *   #roadmap       what is live, what is rolling out, what is next
 *
 * ── The one thing to keep honest ──
 *
 * `status` on each capability is the only claim on this page that can quietly
 * become false. It drives the chip on every band header AND the roadmap band,
 * from this one place, so a capability cannot say "Live now" in one section
 * and "Next up" in another.
 *
 * The defaults below are deliberately conservative. Raising one is a marketing
 * claim about shipped software — change it when the capability is actually in
 * customers' hands, not when it is close.
 *
 * ── On model names ──
 *
 * `routes` names capability archetypes ("Deep reasoning", "Vision"), never
 * third-party model names. Two reasons: which models GALVA licenses is a
 * commercial detail that changes without notice, and a named model dates the
 * page the week it is superseded. The archetypes stay true across every
 * refresh of the underlying fleet. If the business ever wants real model names
 * on the page, they belong in this array and nowhere else.
 */

/* ── Availability ───────────────────────────────────────────────────────────
 *
 * Three tiers, because two is not enough to be honest with. "Rolling out"
 * covers a capability that exists and is reaching accounts in stages, which is
 * a materially different promise from "Next up".
 */
export type Status = "live" | "rolling" | "next";

export const STATUS_LABEL: Record<Status, string> = {
  live: "Live now",
  rolling: "Rolling out",
  next: "Next up",
};

/** Chip styling per tier. Light surfaces only — every band here is light. */
export const STATUS_STYLE: Record<Status, string> = {
  live: "border-mint-600/40 bg-mint-300/20 text-mint-700",
  rolling: "border-galva-300/60 bg-galva-100/80 text-galva-700",
  next: "border-slate-300/70 bg-slate-100 text-slate-500",
};

export const platformPage = {
  meta: {
    /** The root layout appends " — GALVA.AI", so no brand name here. */
    title: "AI Platform for Plating Teams",
    description:
      "Multi-model routing, projects, custom skills, plugins and MCP connectors — the platform under the GALVA.AI electroplating assistant, and how it connects to the tools your shop already runs.",
    socialDescription:
      "GALVA.AI is not one model in a chat box. It routes every question to the model that suits it, keeps a project per line or customer, learns your shop's procedures as reusable skills, and connects to your systems over MCP — in both directions, so you can also reach GALVA.AI from the assistants your team already uses.",
  },

  hero: {
    eyebrow: "The GALVA.AI Platform",
    heading: {
      lead: "One assistant. ",
      accent: "Every model, every tool your shop runs on.",
    },
    description:
      "Under the plating knowledge sits a platform. GALVA.AI picks the right model for each question on its own, keeps a separate workspace for every line and customer, learns your procedures once and reuses them, and plugs into the systems where the work actually lives.",
    cta: { label: "Book a Free Demo", href: "/book-a-demo" },
    secondaryCta: { label: "See pricing", href: "/pricing" },
    trustPoints: [
      "No model picking",
      "Your procedures, reusable",
      "Open standard connectors",
    ],
  },

  jumpLinks: [
    { label: "Multi-model routing", href: "#multi-model" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Plugins", href: "#plugins" },
    { label: "MCP connectors", href: "#mcp" },
    { label: "What ships when", href: "#roadmap" },
  ],

  /* ───────────────────────────────────────────────────────────────────────
   * 1. Multi-model routing
   * ─────────────────────────────────────────────────────────────────────── */
  multiModel: {
    status: "live" as Status,
    eyebrow: "Multi-model AI",
    heading: { lead: "Stop picking a model. ", accent: "Describe the job." },
    lede:
      "Every other assistant opens with a drop-down and a decision you are not paid to make. Does this question need the slow, careful model or the quick one? Is it worth the expensive tokens? Get it wrong in one direction and you wait ninety seconds for a one-line answer. Get it wrong in the other and a bath calculation comes back confident and incorrect.",
    body:
      "GALVA.AI reads the task before it answers it. A multi-step defect diagnosis is routed to a model that can hold a chemistry chain in mind. A make-up calculation goes somewhere the arithmetic is checked rather than improvised. A photograph of a hull cell panel goes to a model that can actually see. A shift note goes to the fast one, because it is a shift note. You type the question. The routing is our problem.",
    /** Label above the animated router visual. */
    visualLabel: "Auto-detect",
    /**
     * The cycling examples. `prompt` is what a plater types, `model` is the
     * capability archetype it routes to, `why` is the one line that makes the
     * routing legible rather than magic.
     */
    routes: [
      {
        prompt:
          "Why is this zinc barrel load pitting only in the low-current areas?",
        model: "Deep reasoning",
        why: "Multi-step diagnosis with the chemistry held in mind",
        accent: "galva",
      },
      {
        prompt: "Make up 400 L of Watts nickel at 300 g/L nickel sulphate.",
        model: "Precision maths",
        why: "Stoichiometry worked and units checked, not estimated",
        accent: "peri",
      },
      {
        prompt: "Read this hull cell panel and tell me what you see.",
        model: "Vision",
        why: "Panels, photographs and scanned datasheets",
        accent: "bolt",
      },
      {
        prompt:
          "Summarise this 40-page customer spec and list every thickness callout.",
        model: "Long context",
        why: "A whole document in a single pass, nothing dropped",
        accent: "galva",
      },
      {
        prompt: "Draft the non-conformance note for batch 4471.",
        model: "Fast draft",
        why: "Routine writing, answered in the time it takes to read it",
        accent: "mint",
      },
    ],
    points: [
      {
        iconKey: "radar",
        title: "Auto-detect, not auto-guess",
        desc: "The router reads what the question needs — reasoning depth, arithmetic, an image, a long document — and matches it. It is a decision about the task, not a coin toss.",
      },
      {
        iconKey: "sliders",
        title: "Override it any time",
        desc: "Pin a model to a project when you want one specific behaviour every time, or switch mid-conversation. Automatic is the default, never the ceiling.",
      },
      {
        iconKey: "wallet",
        title: "Pay for what the task needed",
        desc: "A shift note does not cost what a defect investigation costs. Routing the easy questions to the quick models is what keeps a whole shop on the assistant instead of two licences.",
      },
      {
        iconKey: "shuffle",
        title: "The fleet changes. Your workflow does not.",
        desc: "When a better model lands, it joins the routing table. Nobody on your floor has to learn a new name or change how they ask.",
      },
    ],
  },

  /* ───────────────────────────────────────────────────────────────────────
   * 2. Projects
   * ─────────────────────────────────────────────────────────────────────── */
  projects: {
    status: "live" as Status,
    eyebrow: "Projects",
    heading: {
      lead: "A workspace per line, ",
      accent: "per customer, per standard.",
    },
    lede:
      "One long chat thread is where shop knowledge goes to die. The zinc line question from March is in there somewhere, underneath a quote, a training session and a spec review.",
    body:
      "A project is a room with its own memory. Drop in the customer's spec, the bath datasheets and your own procedure, and everything asked inside that project is answered against those documents. Standing instructions sit at the top — the alloy, the standard you work to, the house format for a non-conformance note — and apply to every conversation without being retyped. Invite the rest of the shift and they walk into the same room, already briefed.",
    /** Mock workspace rendered beside the copy. */
    mock: {
      sidebarLabel: "Projects",
      items: [
        { name: "Zinc Line 2", meta: "6 files · 3 members", active: true },
        { name: "Hard Chrome Cell", meta: "11 files · 2 members", active: false },
        { name: "ASTM B633 Audit", meta: "4 files · 5 members", active: false },
        { name: "Apprentice Training", meta: "18 files · 9 members", active: false },
        { name: "Nickel Bath Log", meta: "2 files · 3 members", active: false },
      ],
      panel: {
        title: "Zinc Line 2",
        subtitle:
          "Alkaline zinc, barrel and rack. Trivalent passivate. Everything answered here follows the customer spec in Context.",
        blocks: [
          {
            iconKey: "file-text",
            label: "Instructions",
            value: "Answer to ASTM B633 Type III. Always state the caveat.",
          },
          {
            iconKey: "folder",
            label: "Context",
            value: "6 files — spec, 3 datasheets, SOP, bath log",
          },
          {
            iconKey: "brain",
            label: "Memory",
            value: "Remembers the bath, the rectifier and last month's fix",
          },
          {
            iconKey: "users",
            label: "Shared with",
            value: "Day shift, night shift, quality",
          },
        ],
      },
    },
    points: [
      {
        iconKey: "folder",
        title: "Your documents are the ground truth",
        desc: "Specs, datasheets, SOPs and bath logs live in the project. Answers inside it are written against those files first and the verified plating library second.",
      },
      {
        iconKey: "file-text",
        title: "Say it once, not every morning",
        desc: "Standing instructions ride on every conversation in the project — the standard, the alloy, the tone, the format your quality team signs off.",
      },
      {
        iconKey: "users",
        title: "The shift that follows you walks in briefed",
        desc: "Share a project and the next crew inherits the context instead of starting from the beginning at ten past six.",
      },
    ],
  },

  /* ───────────────────────────────────────────────────────────────────────
   * 3. Skills
   * ─────────────────────────────────────────────────────────────────────── */
  skills: {
    status: "rolling" as Status,
    eyebrow: "Skills & custom skills",
    heading: { lead: "Teach it the way your shop does it. ", accent: "Once." },
    lede:
      "A prompt is something you retype. A skill is something you keep. It is a named procedure the assistant loads when the work calls for it — your steps, your thresholds, your format, your sign-off.",
    body:
      "GALVA.AI ships with the procedures a finishing shop runs on, written by a qualified electroplater. Then you add yours: the triage sequence your foreman actually follows, the way your lab reports a Hull cell, the three checks before a rack goes back in. Build a skill in plain language, give it a name, and anyone on the floor can invoke it without knowing how it was written. Connect a skill to a system and it stops explaining the step and starts completing it.",
    /** The skill list rendered as a stack. `custom: true` renders the CTA tile. */
    items: [
      {
        iconKey: "search-check",
        name: "Defect triage",
        desc: "Walks the symptom to the probable cause and the correction, in the order a working foreman checks them.",
        tag: "Built in",
        custom: false,
      },
      {
        iconKey: "flask",
        name: "Bath make-up & dosing",
        desc: "Volume, concentration, additions and corrections — worked through with the units shown, never rounded away.",
        tag: "Built in",
        custom: false,
      },
      {
        iconKey: "scroll",
        name: "Spec reader",
        desc: "Reads ASTM, ISO and DIN callouts and turns them into the thickness, finish and test the line has to hit.",
        tag: "Built in",
        custom: false,
      },
      {
        iconKey: "clipboard",
        name: "Shift handover",
        desc: "Turns a shift's conversations into the handover note the next crew needs, in your format.",
        tag: "Built in",
        custom: false,
      },
      {
        iconKey: "graduation-cap",
        name: "Apprentice coach",
        desc: "Teaches the fundamentals at the level of the person asking, then checks they followed it.",
        tag: "Built in",
        custom: false,
      },
      {
        iconKey: "plus",
        name: "Your own skill",
        desc: "Write your procedure in plain language, name it, share it with the shop. No developer, no template to fight.",
        tag: "Custom",
        custom: true,
      },
    ],
    points: [
      {
        iconKey: "repeat",
        title: "Written once, used by everyone",
        desc: "The person who knows the procedure writes it down. Everyone else just asks, and gets it done the same way every time.",
      },
      {
        iconKey: "plug",
        title: "Skill connectors do the step",
        desc: "Point a skill at a connected system and it reads the log, files the note or updates the record as part of running — not as homework afterwards.",
      },
      {
        iconKey: "shield-check",
        title: "Your procedure stays yours",
        desc: "A custom skill is your shop's intellectual property. It is scoped to your workspace and never becomes training data for anybody else.",
      },
    ],
  },

  /* ───────────────────────────────────────────────────────────────────────
   * 4. Plugins & plugin connectors
   * ─────────────────────────────────────────────────────────────────────── */
  plugins: {
    status: "rolling" as Status,
    eyebrow: "Plugins & connectors",
    heading: {
      lead: "Plug it into the places ",
      accent: "the work already lives.",
    },
    lede:
      "An assistant that can only talk is a very well-read colleague with no hands. The answer is right, and you still have to go and type it into four other systems.",
    body:
      "Plugins give GALVA.AI reach. Connect the mailbox the customer complaint arrived in, the drive the specs sit on, the sheet the bath log is kept in, the board the process diagram is drawn on, the system the job is tracked in. Then the work finishes where it started: pull the spec, read it, write the deviation, file it against the job and tell the customer — in one conversation, with you reading every step before it goes anywhere.",
    /**
     * Categories, not vendors. Naming specific third-party products here would
     * promise integrations on a schedule GALVA does not control, and would date
     * the page every time one of them renames itself. The categories are what
     * the buyer is actually checking for.
     */
    categories: [
      { iconKey: "mail", name: "Email", desc: "Read the complaint, draft the reply" },
      { iconKey: "calendar", name: "Calendar", desc: "Bath checks, audits, sampling" },
      { iconKey: "hard-drive", name: "Cloud drive", desc: "Specs, datasheets and SOPs" },
      { iconKey: "table", name: "Spreadsheets", desc: "Bath logs and dosing records" },
      { iconKey: "briefcase", name: "CRM", desc: "Jobs, accounts and quotes" },
      { iconKey: "workflow", name: "Diagrams & boards", desc: "Process maps and line layouts" },
      { iconKey: "database", name: "Company & lead data", desc: "Enrichment for the sales side" },
      { iconKey: "life-buoy", name: "Helpdesk & tickets", desc: "Non-conformances end to end" },
      { iconKey: "factory", name: "ERP & MES", desc: "Job, batch and traceability records" },
    ],
    points: [
      {
        iconKey: "puzzle",
        title: "Plugins add abilities",
        desc: "Each one teaches the assistant a thing it can do — read a sheet, draw a diagram, look a company up.",
      },
      {
        iconKey: "link",
        title: "Connectors add your account",
        desc: "A plugin connector is that ability pointed at your own system, with your permissions, under your sign-in.",
      },
      {
        iconKey: "eye",
        title: "Nothing moves without you seeing it",
        desc: "Anything that writes, sends or changes a record is shown to you first. Read-only stays read-only until you say otherwise.",
      },
    ],
  },

  /* ───────────────────────────────────────────────────────────────────────
   * 5. MCP — both directions
   * ─────────────────────────────────────────────────────────────────────── */
  mcp: {
    status: "next" as Status,
    eyebrow: "MCP connectors",
    heading: { lead: "It connects ", accent: "both ways." },
    lede:
      "The Model Context Protocol is the open standard for letting an assistant reach a system. One server, written once, works with every assistant that speaks it. GALVA.AI sits on both ends of it.",
    /** The two halves of the band. Order matters: inbound, then outbound. */
    inbound: {
      label: "Inbound",
      title: "Bring your tools into GALVA.AI",
      desc:
        "Anything with an MCP server can be connected: the enrichment tool your sales side already pays for, the diagramming board your engineers draw on, the ticketing system quality lives in. Point GALVA.AI at it, approve the scopes, and those tools become things the assistant can use mid-answer instead of somewhere you go afterwards.",
      items: [
        "Connect any MCP server your vendors already publish",
        "Build a custom MCP connector for the system nobody else has",
        "Scope every connection, and revoke it from one place",
      ],
    },
    outbound: {
      label: "Outbound",
      title: "Take GALVA.AI into your tools",
      desc:
        "GALVA.AI also publishes its own MCP server. The plating expertise is not trapped behind our interface: connect it to the assistants your team already has open, and a plating question asked there is answered by the same verified library and the same specialist models.",
      items: [
        "One GALVA.AI server, connected wherever your team works",
        "Works with any client that speaks MCP",
        "The same verified plating corpus, the same citations",
      ],
    },
    /** The closing argument of the whole page. */
    kicker: {
      title: "Which is the opposite of a lock-in",
      desc:
        "Most vendors sell you a box and hope you never leave it. An open protocol on both ends means your systems reach into GALVA.AI, GALVA.AI reaches out to wherever your people already work, and the expertise you are paying for travels with them. You are adopting a specialist, not a silo.",
    },
    points: [
      {
        iconKey: "arrow-left-right",
        title: "An open standard, not our API",
        desc: "MCP is published and vendor-neutral. Anything built against it keeps working if the fleet, the client or the vendor changes.",
      },
      {
        iconKey: "key",
        title: "You hold the keys",
        desc: "Every connection is scoped, listed and revocable. A connector only ever sees what you granted it.",
      },
      {
        iconKey: "building",
        title: "Built for the system nobody integrates with",
        desc: "Plating shops run software written for plating shops. A custom MCP connector is how the twenty-year-old line system joins in anyway.",
      },
    ],
  },

  /* ───────────────────────────────────────────────────────────────────────
   * 6. Roadmap
   * ─────────────────────────────────────────────────────────────────────── */
  roadmap: {
    eyebrow: "Release status",
    heading: { lead: "What is live, ", accent: "and what is next." },
    lede:
      "Published because you are choosing a platform, not a demo, and a straight answer about what has shipped is worth more than six identical ticks. Each capability below carries the same status it carries in its own section — both are read from one place, so they cannot disagree.",
    /**
     * `key` must match the capability's anchor. `status` is deliberately NOT
     * repeated here — it is read from the capability object above, which is
     * the whole point of the single source.
     */
    items: [
      {
        key: "multi-model",
        name: "Multi-model routing",
        href: "#multi-model",
        desc: "Automatic model selection per task, with manual override.",
      },
      {
        key: "projects",
        name: "Projects",
        href: "#projects",
        desc: "Per-line workspaces with their own files, instructions and memory.",
      },
      {
        key: "skills",
        name: "Skills & custom skills",
        href: "#skills",
        desc: "Built-in plating procedures, plus the ones you write yourself.",
      },
      {
        key: "plugins",
        name: "Plugins & connectors",
        href: "#plugins",
        desc: "Mail, drive, sheets, CRM, boards and ticketing, under your sign-in.",
      },
      {
        key: "mcp",
        name: "MCP, inbound & outbound",
        href: "#mcp",
        desc: "Connect any MCP server, and reach GALVA.AI from any MCP client.",
      },
    ],
    cta: {
      title: "See the platform against your own line",
      desc: "Thirty minutes, your bath, your spec, your defect photographs. We will show you the routing, set up a project for one of your lines and connect one of your systems, so you are judging it on your work rather than on a demo script.",
      primary: { label: "Book a Free Demo", href: "/book-a-demo" },
      secondary: { label: "Talk to sales", href: "/contact-sales" },
      footnote: "Nothing to install. Built by an electroplater EFZ.",
    },
  },
} as const;
