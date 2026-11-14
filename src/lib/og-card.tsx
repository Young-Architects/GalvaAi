/**
 * Shared Open Graph card layout.
 *
 * ── What this card is for ──
 *
 * When someone pastes a link into WhatsApp, Slack or LinkedIn, the card is the
 * pitch — often the only thing seen before the decision to tap. A logo answers
 * "who" while the reader is asking "what is this and why would I care", so this
 * leads with the proposition and shows a suggestion of the product itself. The
 * brand is still there, sized as a signature rather than as the subject.
 *
 * ── Working inside satori ──
 *
 * `next/og` renders through satori, which is not a browser. The constraints
 * that actually bite:
 *
 *  - Flexbox only. No grid, no float, no position other than absolute.
 *  - Every element with more than one child needs an explicit `display`.
 *  - No external fetches — images must be inlined as data URIs by the caller.
 *  - `background` gradients work; `box-shadow` and `filter` are unreliable, so
 *    depth here comes from borders and layered translucent fills instead.
 *  - Satori sizes a flex item to its content first, so both columns are given
 *    fixed widths summing to 1200 and pinned with flexShrink/flexGrow 0. A
 *    `flexGrow: 1` panel grows past the canvas and clips its own content.
 *
 * Text is not auto-fitted, so `headline` should stay within about 48
 * characters or it will wrap past the panel. The call sites keep to that.
 */

export interface OgCardInput {
  /** Small uppercase label above the headline. */
  eyebrow: string;
  /** The main line. Keep to ~48 characters; satori will not shrink it. */
  headline: string;
  /** One sentence of value copy beneath the headline. */
  sub: string;
  /** Four short capability labels. More than four crowds the column. */
  chips: readonly string[];
  /** The white wordmark, already inlined as a data URI by the route. */
  logoSrc: string;
}

/**
 * Rows drawn in the product panel — a bath check sheet, which is the artefact
 * the assistant actually reasons over. Values are typical textbook figures for
 * a bright nickel bath, not a reading from anyone's line.
 */
const PANEL_ROWS = [
  { label: "Nickel metal", amount: "74 g/L", tone: "ok" },
  { label: "pH", amount: "4.2", tone: "ok" },
  { label: "Brightener", amount: "2.1 mL/L", tone: "warn" },
] as const;

const TONES = {
  ok: {
    dot: "#00d9a5",
    text: "#5affd8",
    label: "In spec",
  },
  warn: {
    dot: "#fbbf24",
    text: "#fcd34d",
    label: "Dose",
  },
} as const;

export function ogCard({
  eyebrow,
  headline,
  sub,
  chips,
  logoSrc,
}: OgCardInput) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: "#0a0318",
        position: "relative",
      }}
    >
      {/* Brand glow, offset left so it sits behind the copy rather than
          washing out the middle of the card. */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(760px 520px at 18% 30%, rgba(126,54,232,0.45), rgba(10,3,24,0) 66%)",
        }}
      />
      {/* A second, cooler glow behind the panel so the right half is not flat. */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(520px 420px at 88% 78%, rgba(119,170,255,0.26), rgba(10,3,24,0) 70%)",
        }}
      />

      {/* ── Left column: the pitch ── */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          width: 648,
          flexShrink: 0,
          flexGrow: 0,
          padding: "0 0 0 72px",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={214} height={62} alt="GALVA.AI" />

        <div
          style={{
            display: "flex",
            marginTop: 26,
            fontSize: 19,
            letterSpacing: 3.4,
            textTransform: "uppercase",
            color: "rgba(195,159,255,0.95)",
            fontWeight: 600,
          }}
        >
          {eyebrow}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 14,
            fontSize: 54,
            fontWeight: 800,
            lineHeight: 1.1,
            color: "#ffffff",
            maxWidth: 600,
          }}
        >
          {headline}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 20,
            fontSize: 24,
            lineHeight: 1.45,
            color: "rgba(226,224,247,0.9)",
            maxWidth: 590,
          }}
        >
          {sub}
        </div>

        {/* Capability chips — the "what you get" line. */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            marginTop: 30,
            maxWidth: 556,
          }}
        >
          {chips.map((chip) => (
            <div
              key={chip}
              style={{
                display: "flex",
                alignItems: "center",
                marginRight: 10,
                marginBottom: 10,
                padding: "9px 16px",
                borderRadius: 999,
                border: "1px solid rgba(195,159,255,0.26)",
                background: "rgba(195,159,255,0.09)",
                color: "rgba(237,233,250,0.95)",
                fontSize: 19,
                fontWeight: 500,
              }}
            >
              {chip}
            </div>
          ))}
        </div>
      </div>

      {/* ── Right column: a suggestion of the product ──
          Not a screenshot — satori cannot take one, and a stale screenshot
          rots. This is a schematic of the thing the copy describes: a bath
          check sheet with each parameter in or out of spec. It reads as
          "process software for a plating line" in the half-second a card
          gets. */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          width: 552,
          flexShrink: 0,
          flexGrow: 0,
          paddingRight: 60,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
            borderRadius: 20,
            border: "1px solid rgba(195,159,255,0.22)",
            background: "rgba(24,5,38,0.72)",
            padding: 24,
          }}
        >
          {/* Panel header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingBottom: 16,
              borderBottom: "1px solid rgba(195,159,255,0.18)",
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: 18,
                fontWeight: 700,
                color: "#ede9fa",
              }}
            >
              Bright nickel · Line 2
            </div>
            <div
              style={{
                display: "flex",
                padding: "5px 12px",
                borderRadius: 999,
                background: "rgba(148,89,236,0.22)",
                color: "#c39fff",
                fontSize: 15,
                fontWeight: 600,
              }}
            >
              Checked
            </div>
          </div>

          {/* Parameter rows */}
          {PANEL_ROWS.map((row) => {
            const tone = TONES[row.tone];
            return (
              <div
                key={row.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginTop: 16,
                }}
              >
                <div style={{ display: "flex", alignItems: "center" }}>
                  <div
                    style={{
                      display: "flex",
                      width: 9,
                      height: 9,
                      borderRadius: 999,
                      background: tone.dot,
                      marginRight: 11,
                    }}
                  />
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <div
                      style={{ display: "flex", fontSize: 16, color: "#ede9fa" }}
                    >
                      {row.label}
                    </div>
                    <div
                      style={{
                        display: "flex",
                        marginTop: 3,
                        fontSize: 13,
                        color: tone.text,
                      }}
                    >
                      {tone.label}
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    fontSize: 16,
                    fontWeight: 700,
                    color: "#f6f3ff",
                  }}
                >
                  {row.amount}
                </div>
              </div>
            );
          })}

          {/* Footer line */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: 20,
              paddingTop: 16,
              borderTop: "1px solid rgba(195,159,255,0.18)",
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: 15,
                color: "rgba(195,159,255,0.95)",
              }}
            >
              Answer traced to
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 17,
                fontWeight: 800,
                color: "#ffffff",
              }}
            >
              Nickel chemistry · §4.2
            </div>
          </div>
        </div>
      </div>

      {/* Brand accent along the bottom edge — the product's own gradient. */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 7,
          background:
            "linear-gradient(90deg, #C39FFF 0%, #A19FFF 50%, #77AAFF 100%)",
        }}
      />
    </div>
  );
}
