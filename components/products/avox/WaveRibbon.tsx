"use client";

import * as React from "react";
import { TextLoop, type TextLoopItem } from "@/components/effects/TextLoop";

const DESKTOP_FONT_SIZE = 32;

/** Copied from Avox (apps/home/src/components/ui/WaveRibbon.tsx).
 *
 * Full-width curved ribbon - the SVG `TextLoop` on a wave path
 * with the ribbon stroke on. Its viewBox is a fixed 1200 units wide and
 * scales to the screen, so a size that reads fine on desktop shrinks to
 * ~10px on a phone; below 640px the text (and the stroke, so it still wraps
 * the text) gets bumped up. Applied only after mount so SSR and first paint
 * agree. In Avox it is used on the /avox-ai, /api, /compare and /apps pages.
 *
 * By default it moves with the page scroll like the Contact page ribbon: a
 * slow drift along the curve that scrolling pushes forward or back
 * (TextLoop's shared scroll drive, paused off screen), only gentler here: a
 * smaller push per pixel scrolled that eases off more slowly. Like that one
 * it keeps moving under the pointer. `scrollAware={false}` gives the plain
 * steady loop. Under reduced motion it stands still either way. */

/** Extra px of movement per px scrolled (Contact's straight ribbon uses speed / 150, 0.2 at its speed). */
const SCROLL_PUSH = 0.05;
/** Share of the push kept each frame: higher eases off more softly (Contact's is 0.75). */
const SCROLL_EASE = 0.9;
export function WaveRibbon({
  text,
  items,
  ribbonColor = "#56a077",
  separator = "✦",
  compact = false,
  scrollAware = true,
  speed = 60,
}: {
  readonly text: string;
  /** aida addition: labels with a glyph before each (replaces `text` on the curve). */
  readonly items?: readonly TextLoopItem[];
  readonly ribbonColor?: string;
  readonly separator?: string;
  /** Crops the empty space above and below the wave (the SVG is a fixed
   * 1200×520 box, but the curve only fills its middle ~270 units), so the
   * ribbon takes up about half the height. */
  readonly compact?: boolean;
  /** Moves with the page scroll (the default; off: a steady loop). */
  readonly scrollAware?: boolean;
  readonly speed?: number;
}) {
  const [isMobile, setIsMobile] = React.useState(false);
  React.useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <div className="w-full overflow-hidden" style={compact ? { aspectRatio: "1200 / 340" } : undefined}>
      <div style={compact ? { marginTop: `${-(95 / 1200) * 100}%` } : undefined}>
      <TextLoop
        text={text}
        items={items}
        shape="wave"
        separator={separator}
        speed={speed}
        scrollAware={scrollAware}
        scrollMultiplier={SCROLL_PUSH}
        scrollFriction={SCROLL_EASE}
        pauseOnHover={!scrollAware}
        fontSize={isMobile ? 76 : DESKTOP_FONT_SIZE}
        ribbonWidth={isMobile ? 120 : 86}
        fontWeight={isMobile ? 500 : 400}
        letterSpacing={1}
        uppercase
        color="#ffffff"
        ribbonColor={ribbonColor}
      />
      </div>
    </div>
  );
}
