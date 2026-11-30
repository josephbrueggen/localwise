"use client";

import { useEffect, useRef, useState } from "react";

/*
 * Weekly report cards (Figma card component 40:286). Three sample insights
 * for a made-up shop, shown one at a time in the same place: each card stays
 * for --motion-shuffle-delay, then cross-fades to the next over
 * --motion-shuffle-duration with --ease-standard, and loops. No movement.
 * (Changed from the stack shuffle on Nov 29 at the person's request.)
 *
 * The space is sized to the tallest card, so the page never jumps.
 * With prefers-reduced-motion the fade is very short. No pause control (the
 * person's choice, Nov 29); it stops while the tab is hidden. Screen readers
 * get the current card only, with no live announcements.
 *
 * All sample data is fictional (Juniper Street Bakery, Corner Cup,
 * Rye & Rise, Hillside Breads).
 */

type Tone = "accent" | "amber" | "success";

export type ReportInsight = {
  topic: string;
  text: string;
  source: string;
  tone: Tone;
  /** "An idea to consider" box (Figma 40:286). */
  idea?: string;
};

export const SAMPLE_SHOP = "Juniper Street Bakery";

export const SAMPLE_INSIGHTS: ReportInsight[] = [
  {
    topic: "New nearby",
    text: "A new café opened two blocks away. Its reviews mention coffee but not pastries, so your baked goods still stand out.",
    source: "Source: Corner Cup's Google Maps listing and 38 reviews",
    tone: "accent",
    idea: "Say hello to Corner Cup and ask if they'd like to carry a few of your pastries.",
  },
  {
    topic: "After-work gap",
    text: "Two nearby bakeries close at 3pm. Shoppers searching after work have fewer choices.",
    source: "Source: posted hours for Rye & Rise and Hillside Breads",
    tone: "amber",
    idea: "Try a late-afternoon pastry special on weekdays, when the other bakeries are closed.",
  },
  {
    topic: "Busiest morning",
    text: "The Saturday farmers market is the busiest morning on your street.",
    source: "Source: the farmers market's website",
    tone: "success",
    idea: "Open a little earlier on market Saturdays, or set a small pastry table out front for shoppers walking by.",
  },
];

export type ReportStackProps = {
  /** Time each card stays visible, in ms. Defaults to --motion-shuffle-delay. */
  delayMs?: number;
  /** Length of the cross-fade, in ms. Defaults to --motion-shuffle-duration. */
  durationMs?: number;
  /** CSS easing for the fade. Defaults to --ease-standard. */
  easing?: string;
  /** Force the reduced-motion behaviour (very short fade), e.g. in Storybook. */
  reducedMotion?: boolean;
  shop?: string;
  insights?: ReportInsight[];
};

function msFromCss(value: string, fallback: number) {
  const v = value.trim();
  if (!v) return fallback;
  const n = parseFloat(v);
  if (Number.isNaN(n)) return fallback;
  return v.endsWith("ms") ? n : v.endsWith("s") ? n * 1000 : n;
}

export default function ReportStack({
  delayMs,
  durationMs,
  easing,
  reducedMotion,
  shop = SAMPLE_SHOP,
  insights = SAMPLE_INSIGHTS,
}: ReportStackProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const reduced = reducedMotion ?? prefersReduced;
  const count = insights.length;
  const previous = (active - 1 + count) % count;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!rootRef.current || count < 2) return;
    const delay =
      delayMs ?? msFromCss(getComputedStyle(rootRef.current).getPropertyValue("--motion-shuffle-delay"), 6000);
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setActive((a) => (a + 1) % count);
    }, Math.max(delay, 500));
    return () => window.clearInterval(id);
  }, [delayMs, count]);

  const style: React.CSSProperties & Record<string, string> = {};
  if (delayMs !== undefined) style["--motion-shuffle-delay"] = `${delayMs}ms`;
  if (durationMs !== undefined) style["--motion-shuffle-duration"] = `${durationMs}ms`;
  if (easing) style["--ease-standard"] = easing;

  return (
    <div
      ref={rootRef}
      className="rs"
      data-motion={reduced ? "reduced" : "full"}
      style={style}
      role="group"
      aria-roledescription="sample report"
      aria-label={`Sample weekly report for ${shop}, a made-up bakery`}
      aria-live="off"
    >
      {insights.map((item, i) => (
        <article
          key={item.topic}
          className={`rs-card rs-tone-${item.tone}`}
          data-state={i === active ? "active" : i === previous ? "previous" : "hidden"}
          aria-hidden={i !== active}
        >
          <header className="rs-head">
            <div className="rs-head-row">
              <span className="rs-badge">Weekly report</span>
              <span className="rs-count">
                {i + 1} of {count}
              </span>
            </div>
            <p className="rs-shop">{shop}</p>
          </header>
          <hr className="rs-divider" />
          <div className="rs-insight">
            <span className="rs-kicker">{item.topic}</span>
            <p className="rs-text">{item.text}</p>
            <p className="rs-source">{item.source}</p>
          </div>
          {item.idea && (
            <div className="rs-idea">
              <p className="rs-idea-label">An idea to consider</p>
              <p className="rs-idea-text">{item.idea}</p>
            </div>
          )}
        </article>
      ))}
    </div>
  );
}
