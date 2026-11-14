/**
 * opengraph-image — the card shown wherever the site link is pasted
 * (WhatsApp, Slack, iMessage, LinkedIn, Facebook, Discord, X). Next wires this
 * file into `og:image` + `og:image:width/height/alt` automatically for the
 * root route, and `twitter-image.tsx` re-exports it so both cards match.
 *
 * The layout lives in `@/lib/og-card` and is shared with any per-route cards,
 * so there is one design to maintain rather than one per page.
 */
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ogCard } from "@/lib/og-card";

/** Becomes `og:image:alt` / `twitter:image:alt`. Describes the card, which is
 *  what a screen-reader user on a social client actually encounters. */
export const alt =
  "GALVA.AI — the electroplating assistant: coating defect diagnosis, bath chemistry and workforce training, grounded in a verified plating library";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  // Inlined as a data URI: satori has no network access, so a remote src
  // silently renders nothing.
  const logo = await readFile(
    join(process.cwd(), "public", "Logo", "GALVA.AI-logo-white.png"),
  );
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    ogCard({
      eyebrow: "The electroplating assistant",
      // Kept under ~48 characters — satori does not shrink text to fit.
      headline: "Plating expertise, on every shift.",
      sub: "Diagnose defects, solve bath chemistry and train your people — grounded in a verified library.",
      chips: [
        "Defect diagnosis",
        "Bath chemistry",
        "Verified library",
        "Operator training",
      ],
      logoSrc,
    }),
    { ...size },
  );
}
