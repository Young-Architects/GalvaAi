/**
 * Shared TypeScript interfaces used across components and JSON data.
 *
 *  - `Testimonial`       — shape of each entry in testimonials.json (+ the
 *                          display-only `avatarGradient` injected at runtime).
 *  - `AssistantTurn`     — one exchange in the scripted hero assistant demo.
 *  - `WhyComparison` /
 *    `WhyGalvaData`      — shape of why-galva.json consumed by WhyGalva.
 *
 * Most other sections type their data inline; these are the types reused in
 * more than one place or worth pinning down explicitly.
 */

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  companyType: string;
  avatar: string;
  avatarImage?: string;
  avatarGradient: string;
  rating: number;
  metric?: {
    value: string;
    label: string;
  };
}

/**
 * One scripted exchange in the hero's assistant demo.
 *
 * This is a *demonstration* of the product, not a live model call: the answers
 * are written by the team and reviewed, so the hero can show what a real
 * electroplating question looks like without the marketing site needing an
 * inference budget, an API key, or a disclaimer about hallucinated chemistry.
 * The dock labels itself a demo for exactly that reason.
 */
export interface AssistantTurn {
  id: string;
  /** What the operator asks. */
  question: string;
  /** The assistant's reply, as short paragraphs. */
  answer: string[];
  /** Optional source chips shown under the reply, e.g. "Bath chemistry · §4.2". */
  citations?: string[];
}

export interface WhyComparison {
  id: string;
  aspect: string;
  before: string;
  after: string;
  icon: string;
  detail: string;
  metric: string;
  metricLabel: string;
}

export interface WhyGalvaData {
  badge: string;
  heading: { lead: string; highlight: string };
  subheading: string;
  columns: {
    aspect: string;
    before: { label: string; caption: string };
    after: { label: string; caption: string; tag: string };
  };
  comparisons: WhyComparison[];
  cta: {
    heading: string;
    subheading: string;
    body: string;
    highlights: string[];
    prompt: string;
    button: string;
    buttonHref: string;
    secondaryButton: { label: string; href: string };
    trustPoints: string[];
    note: string;
  };
}
