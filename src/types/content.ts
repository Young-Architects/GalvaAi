/**
 * Block-level content model for every long-form body on the site — blog posts,
 * case studies and whitepapers.
 *
 * ── Why a block array and not a string of HTML ──
 *
 * This content is destined for Strapi (see `docs` in README). A rich-text field
 * handed to `dangerouslySetInnerHTML` means an editor can inject arbitrary
 * markup into the page, and it means the renderer has no say in typography,
 * link safety or responsive behaviour. Modelling the body as typed blocks keeps
 * every author-supplied value a plain, serialisable string, and keeps the
 * mapping from "what the editor wrote" to "what the DOM gets" entirely in
 * `components/resources/ResourceContent.tsx`.
 *
 * The shape intentionally mirrors Strapi's own Blocks field format closely
 * enough that the Strapi adapter is a field rename rather than a rewrite.
 */

/** Inline CSS captured from an editor, kebab-case keys. Passed through a
 *  denylist before it reaches the DOM — see ResourceContent. */
export type BlockStyling = Record<string, string>;

/** A contiguous span of text with the formatting that applies to it. */
export interface TextRun {
  text: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  strike?: boolean;
  code?: boolean;
  subscript?: boolean;
  superscript?: boolean;
  highlight?: boolean;
  link?: string;
  styling?: BlockStyling;
}

interface BaseBlock {
  styling?: BlockStyling;
}

export interface HeadingBlock extends BaseBlock {
  type: 'heading';
  level: 1 | 2 | 3 | 4 | 5 | 6;
  text: string;
  runs?: TextRun[];
}

export interface ParagraphBlock extends BaseBlock {
  type: 'paragraph';
  text: string;
  runs?: TextRun[];
  link?: string;
}

export interface QuoteBlock extends BaseBlock {
  type: 'quote';
  text: string;
  runs?: TextRun[];
  cite?: string;
}

export interface ListItem {
  text: string;
  runs?: TextRun[];
  styling?: BlockStyling;
}

export interface ListBlock extends BaseBlock {
  type: 'list';
  style: 'ordered' | 'unordered';
  items: ListItem[];
}

export interface ImageBlock extends BaseBlock {
  type: 'image';
  src: string;
  alt?: string;
  caption?: string;
}

export interface CodeBlock extends BaseBlock {
  type: 'code';
  text: string;
  language?: string;
}

export interface TableBlock extends BaseBlock {
  type: 'table';
  rows: string[][];
}

export interface EmbedBlock extends BaseBlock {
  type: 'embed';
  src: string;
}

export interface SeparatorBlock extends BaseBlock {
  type: 'separator';
}

/** Fallback for anything the parser didn't recognise — content is never dropped. */
export interface UnknownBlock extends BaseBlock {
  type: 'unknown';
  tag?: string;
  text?: string;
}

export type ContentBlock =
  | HeadingBlock
  | ParagraphBlock
  | QuoteBlock
  | ListBlock
  | ImageBlock
  | CodeBlock
  | TableBlock
  | EmbedBlock
  | SeparatorBlock
  | UnknownBlock;
