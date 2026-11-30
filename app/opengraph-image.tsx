import { ImageResponse } from "next/og";

/*
 * Link-preview image (1200×630) shown when someone shares the site link.
 * Generated once at build time. Matches the redesigned landing page: light
 * page background, Young Serif headline with the accent word "shop", Karla
 * text, and the lowercase "localwise" wordmark (logo option 4) with the pin
 * mark. Colors are the design tokens' values (ImageResponse can't read CSS
 * variables).
 */

export const dynamic = "force-static";
export const alt = "Localwise: Effective, actionable insights for your local shop.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PAGE = "#F7F9FC"; // --color-page
const SURFACE = "#FFFFFF"; // --color-surface
const NAVY = "#14213D"; // --color-navy (ink)
const MUTED = "#4B5A75"; // --color-muted
const ACCENT = "#1F5BD8"; // --color-accent
const TINT = "#EAF1FF"; // --color-tint
const SKY = "#7FA6F5"; // --color-sky
const AMBER = "#F59E0B"; // --color-amber
const IDEA_BG = "#FEF6E4"; // --color-idea-bg
const IDEA_TEXT = "#7A4A00"; // --color-idea-text
const MAP_BLUE = "#D6E4FF"; // map disc tint (landing illustration)

// Load one Google font weight at build time. If that fails, the image still
// renders with the default font.
async function loadFont(family: string): Promise<ArrayBuffer | null> {
  try {
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=${family}&display=swap`, {
        headers: { "User-Agent": "Mozilla/5.0 (compatible; next-og)" },
      })
    ).text();
    const url = css.match(/src:\s*url\(([^)]+)\)/)?.[1];
    if (!url) return null;
    const res = await fetch(url);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export default async function OpenGraphImage() {
  const [serif, karla400, karla600, karla800] = await Promise.all([
    loadFont("Young+Serif"),
    loadFont("Karla:wght@400"),
    loadFont("Karla:wght@600"),
    loadFont("Karla:wght@800"),
  ]);
  const heading = serif ? "Young Serif" : "serif";
  const body = karla400 || karla600 || karla800 ? "Karla" : "sans-serif";

  const fonts = [
    ...(serif ? [{ name: "Young Serif", data: serif, weight: 400 as const, style: "normal" as const }] : []),
    ...(karla400 ? [{ name: "Karla", data: karla400, weight: 400 as const, style: "normal" as const }] : []),
    ...(karla600 ? [{ name: "Karla", data: karla600, weight: 600 as const, style: "normal" as const }] : []),
    ...(karla800 ? [{ name: "Karla", data: karla800, weight: 800 as const, style: "normal" as const }] : []),
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          background: PAGE,
          fontFamily: body,
        }}
      >
        {/* Map disc, echoing the landing illustration */}
        <div
          style={{
            position: "absolute",
            right: -170,
            top: 110,
            width: 620,
            height: 620,
            borderRadius: 310,
            background: `linear-gradient(180deg, ${MAP_BLUE} 0%, ${TINT} 30%, ${PAGE} 62%)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 140,
            top: 196,
            width: 150,
            height: 150,
            borderRadius: 75,
            border: `2px dashed ${SKY}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 92,
              height: 92,
              borderRadius: 46,
              background: SURFACE,
              boxShadow: "0 10px 24px rgba(20, 33, 61, 0.12)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="56" height="56" viewBox="0 0 40 40">
              <path d="M20 34s-10-8.6-10-16.5a10 10 0 0 1 20 0C30 25.4 20 34 20 34z" fill={ACCENT} />
              <circle cx="20" cy="17.5" r="3.8" fill={SURFACE} />
            </svg>
          </div>
        </div>

        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 28,
            padding: "0 80px",
            width: 860,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <svg width="48" height="48" viewBox="0 0 40 40">
              <circle cx="20" cy="20" r="18" fill="none" stroke={SKY} strokeWidth="2" strokeDasharray="3 4" />
              <path d="M20 30s-7-6-7-11.5a7 7 0 0 1 14 0C27 24 20 30 20 30z" fill={ACCENT} />
              <circle cx="20" cy="18.5" r="2.6" fill={SURFACE} />
            </svg>
            <div style={{ display: "flex", color: NAVY, fontSize: 32, fontWeight: 800, letterSpacing: "-0.03em" }}>
              localwise
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              color: NAVY,
              fontFamily: heading,
              fontSize: 66,
              fontWeight: 400,
              lineHeight: 1.1,
              letterSpacing: "-0.01em",
            }}
          >
            <span>Effective, actionable insights for your local&nbsp;</span>
            <span style={{ color: ACCENT }}>shop.</span>
          </div>

          <div style={{ display: "flex", color: MUTED, fontSize: 28, lineHeight: 1.4, maxWidth: 700 }}>
            You focus on running your business. Localwise brings you the benefits of AI without all the hassle.
          </div>

          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              alignItems: "center",
              gap: 12,
              padding: "10px 22px 10px 16px",
              borderRadius: 999,
              background: IDEA_BG,
              color: IDEA_TEXT,
              fontSize: 20,
              fontWeight: 600,
            }}
          >
            <div style={{ width: 10, height: 10, borderRadius: 5, background: AMBER }} />
            Join the waitlist before Feb 10, 2027 and you get Localwise free for life
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: fonts.length ? fonts : undefined,
    },
  );
}
