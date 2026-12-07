"use client";

// Copied from Avox (packages/ui/src/components/TextLoop.tsx) for the Avox
// product page's wavy ribbon. Re-copy if Avox changes it.
import {
  CSSProperties,
  ReactNode,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { gsap } from "gsap";

export type TextLoopShape = "wave" | "circle" | "infinity" | "arch" | "line";
export type TextLoopDirection = "forward" | "reverse";

/** One entry of an icon ribbon: a glyph (drawn before the label) and its label. */
export interface TextLoopItem {
  readonly label: string;
  readonly viewBox: string;
  readonly paths: readonly string[];
}

export interface TextLoopProps {
  text?: string;
  /**
   * aida addition (curved variant only): labels that each get a glyph drawn
   * before them, riding the curve with the text. Replaces `text` when given.
   */
  items?: readonly TextLoopItem[];
  /** How `items` glyphs are drawn: outlined (the default) or filled. */
  iconStyle?: "outline" | "solid";
  shape?: TextLoopShape;
  path?: string;
  speed?: number;
  direction?: TextLoopDirection;
  separator?: string;
  separatorContent?: ReactNode;
  separatorContentAfter?: ReactNode;
  scrollAware?: boolean;
  scrollMultiplier?: number;
  /** How much of a scroll's push is kept each frame (0-1): higher eases off more softly. */
  scrollFriction?: number;
  rotationFactor?: number;
  curviness?: number;
  fontSize?: number;
  fontWeight?: number | string;
  letterSpacing?: number;
  uppercase?: boolean;
  color?: string;
  ribbon?: boolean;
  ribbonColor?: string;
  ribbonWidth?: number;
  pauseOnHover?: boolean;
  className?: string;
  style?: CSSProperties;
}

interface Metrics {
  length: number;
  reps: number;
}

/** The room left in the text for each `items` glyph (an em space and an en space). */
const ICON_GAP = "\u2003\u2002";

/** Where each glyph's gap sits in one repeat of the text, in measured units. */
interface IconLayout {
  unitWidth: number;
  unitChars: number;
  centres: { x: number; char: number }[];
}

interface ScrollDriveOptions {
  /** The loop's own box: the motion stops while it is off screen. */
  readonly root: Element;
  readonly speed: number;
  readonly direction: TextLoopDirection;
  readonly scrollMultiplier?: number;
  readonly scrollFriction?: number;
  readonly rotationFactor: number;
  /** Moves the text by `px` screen pixels (negative is towards the left). */
  readonly move: (px: number) => void;
  /** Turns the separator icons by `deg` (the straight variant's icons). */
  readonly rotate?: (deg: number) => void;
  /** Hovering this pauses the motion. */
  readonly hoverTarget?: Element | null;
}

/**
 * The `scrollAware` motion, shared by the straight and the curved variant: a
 * slow constant drift, plus a push from every scroll (in the scroll's
 * direction, scaled by how far it went) that eases back down to the drift.
 * The drift then keeps going the way the last scroll went (down: the text
 * travels left, up: right), easing round smoothly over about a second
 * rather than snapping; before any scroll it follows `direction`.
 * Separator icons turn slowly on their own, and a scroll adds a capped boost
 * the same way. One requestAnimationFrame loop, stopped while `root` is off
 * screen (scrolling then pushes nothing, so it never comes back racing).
 * Returns the cleanup.
 */
function startScrollDrive({
  root,
  speed,
  direction,
  scrollMultiplier,
  scrollFriction = 0.75,
  rotationFactor,
  move,
  rotate,
  hoverTarget,
}: ScrollDriveOptions): () => void {
  const scrollSource: HTMLElement | Window =
    document.querySelector<HTMLElement>('[data-scroll-wrapper="true"]') ?? window;
  const getScrollY = () =>
    scrollSource instanceof Window ? scrollSource.scrollY : scrollSource.scrollTop;

  // Lower = less extra movement per pixel scrolled.
  const multiplier = scrollMultiplier ?? speed / 150;
  const friction = Math.min(0.98, Math.max(0, scrollFriction));
  const velocityFloor = 0.01;
  // The constant drift (px/ms), divided down from the raw `speed` prop.
  const baseDirection = direction === "reverse" ? 1 : -1;
  const basePxPerMs = (speed * 0.4) / 1000;
  let driftDirection = baseDirection; // the last scroll's way
  let drift = baseDirection * basePxPerMs; // current px/ms, eased towards driftDirection
  const driftTurnMs = 500; // time constant of a turn

  // Icons always turn slowly (idle); a scroll adds a boost in its direction
  // that decays back to the idle rate rather than stopping.
  let rotationDirection = baseDirection;
  let rotationBoost = 0; // extra deg/ms, decays to 0
  const idleRotationDegPerMs = 0.08;
  const rotationBoostFriction = 0.95;
  const rotationBoostFloor = 0.0005;
  const maxRotationBoostDegPerMs = 0.25;

  let lastScrollY = getScrollY();
  let velocity = 0; // extra px per frame from scrolling, decays to 0
  let hovered = false;
  let onScreen = true;
  let rafId: number | null = null;
  let lastTime = performance.now();

  const tick = (now: number) => {
    // Capped, so a frame after a long gap never jumps.
    const dt = Math.min(64, now - lastTime);
    lastTime = now;
    if (!hovered) {
      drift += (driftDirection * basePxPerMs - drift) * (1 - Math.exp(-dt / driftTurnMs));
      move(drift * dt + velocity);
      if (velocity !== 0) {
        velocity *= friction;
        if (Math.abs(velocity) < velocityFloor) velocity = 0;
      }
      if (rotate) {
        rotate((rotationDirection * idleRotationDegPerMs + rotationBoost) * dt);
        if (rotationBoost !== 0) {
          rotationBoost *= rotationBoostFriction;
          if (Math.abs(rotationBoost) < rotationBoostFloor) rotationBoost = 0;
        }
      }
    }
    rafId = requestAnimationFrame(tick);
  };
  const start = () => {
    if (rafId !== null) return;
    lastTime = performance.now();
    rafId = requestAnimationFrame(tick);
  };
  const stop = () => {
    if (rafId !== null) cancelAnimationFrame(rafId);
    rafId = null;
  };

  const handleScroll = () => {
    const currentScrollY = getScrollY();
    const delta = currentScrollY - lastScrollY;
    lastScrollY = currentScrollY;
    if (hovered || !onScreen || delta === 0) return;
    velocity += -delta * multiplier;
    driftDirection = delta > 0 ? -1 : 1;
    rotationDirection = Math.sign(delta) || rotationDirection;
    rotationBoost = Math.max(
      -maxRotationBoostDegPerMs,
      Math.min(maxRotationBoostDegPerMs, rotationBoost + delta * rotationFactor * 0.002),
    );
  };

  const pause = () => {
    hovered = true;
  };
  const resume = () => {
    hovered = false;
    lastTime = performance.now();
  };

  let observer: IntersectionObserver | null = null;
  if (typeof IntersectionObserver !== "undefined") {
    observer = new IntersectionObserver(([entry]) => {
      onScreen = Boolean(entry?.isIntersecting);
      if (onScreen) {
        start();
      } else {
        stop();
        velocity = 0;
        rotationBoost = 0;
      }
    });
    observer.observe(root);
  }
  start();
  scrollSource.addEventListener("scroll", handleScroll, { passive: true });
  hoverTarget?.addEventListener("pointerenter", pause);
  hoverTarget?.addEventListener("pointerleave", resume);

  return () => {
    stop();
    observer?.disconnect();
    scrollSource.removeEventListener("scroll", handleScroll);
    hoverTarget?.removeEventListener("pointerenter", pause);
    hoverTarget?.removeEventListener("pointerleave", resume);
  };
}

/** Moves the glyphs down from the path so their middle sits on it (the
 * ribbon's centre line). A `dy` shift instead of `dominant-baseline:
 * central`: Safari ignores that on `<textPath>`, which left the text sitting
 * on top of the curve on iPhones. 0.35em is where "central" lands for the
 * site's fonts, so Chrome and Firefox look the same as before. */
const CENTRE_ON_PATH = "0.35em";

const VIEW_W = 1200;
const VIEW_H = 520;
const CX = VIEW_W / 2;
const CY = VIEW_H / 2;
const EDGE_PAD = 6;

const buildPath = (
  shape: TextLoopShape,
  curviness: number,
  ribbonWidth: number,
): string => {
  const c = Math.max(0, curviness);
  const room = Math.max(20, CY - Math.max(0, ribbonWidth) / 2 - EDGE_PAD);

  switch (shape) {
    case "circle": {
      const r = Math.min(90 + c * 0.95, room);
      return `M ${CX - r} ${CY} A ${r} ${r} 0 1 1 ${CX + r} ${CY} A ${r} ${r} 0 1 1 ${CX - r} ${CY} Z`;
    }
    case "infinity": {
      const r = 150 + c * 1.4;
      const h = Math.min(60 + c * 0.95, room);
      return [
        `M ${CX} ${CY}`,
        `C ${CX + r * 0.55} ${CY - h} ${CX + r} ${CY - h} ${CX + r} ${CY}`,
        `C ${CX + r} ${CY + h} ${CX + r * 0.55} ${CY + h} ${CX} ${CY}`,
        `C ${CX - r * 0.55} ${CY - h} ${CX - r} ${CY - h} ${CX - r} ${CY}`,
        `C ${CX - r} ${CY + h} ${CX - r * 0.55} ${CY + h} ${CX} ${CY}`,
        "Z",
      ].join(" ");
    }
    case "arch": {
      const rise = Math.min(120 + c * 1.1, room * 2);
      return `M 120 ${CY + rise / 2} Q ${CX} ${CY - rise * 1.5} ${VIEW_W - 120} ${CY + rise / 2}`;
    }
    case "line":
      return `M -320 ${CY} L ${VIEW_W + 320} ${CY}`;
    case "wave":
    default: {
      const a = Math.min(c * 2.2, room * 2);
      return `M -320 ${CY} Q -160 ${CY - a} 0 ${CY} T 320 ${CY} T 640 ${CY} T 960 ${CY} T 1280 ${CY} T ${VIEW_W + 320} ${CY}`;
    }
  }
};

const CustomTextLoop = ({
  text = "React ✦ Bits",
  speed = 90,
  direction = "forward",
  separatorContent,
  separatorContentAfter,
  scrollAware = false,
  scrollMultiplier,
  scrollFriction,
  rotationFactor = 1.8,
  fontSize = 46,
  fontWeight = 800,
  letterSpacing = 2,
  uppercase = true,
  color = "#ffffff",
  pauseOnHover = true,
  className = "",
  style = {},
}: TextLoopProps) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const unitRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [unitWidth, setUnitWidth] = useState(0);
  const [repeatCount, setRepeatCount] = useState(2);

  const displayText = uppercase ? text.toUpperCase() : text;
  const textStyle = {
    fontSize: `${fontSize}px`,
    fontWeight,
    letterSpacing: `${letterSpacing}px`,
    color,
  };
  // Proportional to `fontSize` (rather than a fixed `mx-12`/3rem) so the
  // gap around each separator icon shrinks and grows along with the text
  // instead of looking oversized next to a small mobile fontSize or
  // cramped next to a large desktop one.
  const separatorGapStyle = { marginInline: fontSize * 1.05 };
  const unit = (
    <span
      className="inline-flex shrink-0 items-center whitespace-nowrap"
      style={textStyle}
    >
      <span>{displayText}</span>
      <span className="inline-flex items-center" style={separatorGapStyle} aria-hidden="true">
        {separatorContent}
      </span>
      {separatorContentAfter ? <span>{displayText}</span> : null}
      {separatorContentAfter ? (
        <span className="inline-flex items-center" style={separatorGapStyle} aria-hidden="true">
          {separatorContentAfter}
        </span>
      ) : null}
    </span>
  );

  useLayoutEffect(() => {
    const element = unitRef.current;
    const root = rootRef.current;
    if (!element || !root) return undefined;
    const marqueeRoot = root;
    const fillTrack = () => {
      const width = element.getBoundingClientRect().width;
      const viewportWidth = marqueeRoot.getBoundingClientRect().width;
      if (width > 0 && viewportWidth > 0) {
        // Movement can go either direction now, so buffer generously on
        // both sides: ~8x the viewport width worth of copies, so no
        // amount of back-and-forth scrolling can outrun the track and
        // expose empty space at either edge.
        setRepeatCount(Math.max(10, Math.ceil((viewportWidth * 8) / width) + 14));
      }
    };
    
    const measure = () => setUnitWidth(element.getBoundingClientRect().width);

    measure();
    fillTrack();
    const observer = new ResizeObserver(() => {
      measure();
      fillTrack();
    });
    observer.observe(element);
    observer.observe(marqueeRoot);
    return () => observer.disconnect();
  }, [
    displayText,
    fontSize,
    fontWeight,
    letterSpacing,
    separatorContent,
    separatorContentAfter,
  ]);

  useEffect(() => {
    const track = trackRef.current;
    const root = rootRef.current;
    if (!track || !unitWidth) return undefined;
    const marqueeRoot = root;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const initialOffset = direction === "reverse" ? -unitWidth : 0;
    const state = { offset: initialOffset };
    track.style.transform = `translate3d(${initialOffset}px, 0, 0)`;
    if (prefersReduced) return undefined;

    if (scrollAware && marqueeRoot) {
      // The track is centred in its (much wider) repeated row, and only the
      // offset's remainder within one repeated unit is ever rendered: every
      // unit is identical, so an offset that grows without bound in either
      // direction never runs out of buffer.
      const totalTrackWidth = repeatCount * unitWidth;
      const centerOffset = -(totalTrackWidth - marqueeRoot.getBoundingClientRect().width) / 2;
      const icons = Array.from(marqueeRoot.querySelectorAll<HTMLElement>(".text-loop-scroll-icon"));
      let offset = 0;
      let rotation = 0;
      const move = (px: number) => {
        offset += px;
        const wrapped = ((offset % unitWidth) + unitWidth) % unitWidth;
        track.style.transform = `translate3d(${centerOffset - wrapped}px, 0, 0)`;
      };
      // Centre straight away, over the un-centred transform set above.
      move(0);
      return startScrollDrive({
        root: marqueeRoot,
        speed,
        direction,
        scrollMultiplier,
        scrollFriction,
        rotationFactor,
        move,
        rotate: icons.length
          ? (deg) => {
              rotation += deg;
              for (const icon of icons) icon.style.transform = `rotate(${rotation}deg)`;
            }
          : undefined,
        hoverTarget: pauseOnHover ? marqueeRoot : null,
      });
    }

    if (speed <= 0) return undefined;

    const tween = gsap.to(state, {
      offset: direction === "reverse" ? 0 : -unitWidth,
      duration: unitWidth / speed,
      ease: "none",
      repeat: -1,
      onUpdate: () => {
        track.style.transform = `translate3d(${state.offset}px, 0, 0)`;
      },
    });
    const pause = () => tween.pause();
    const resume = () => tween.resume();
    if (pauseOnHover && root) {
      root.addEventListener("pointerenter", pause);
      root.addEventListener("pointerleave", resume);
    }
    return () => {
      tween.kill();
      if (pauseOnHover && root) {
        root.removeEventListener("pointerenter", pause);
        root.removeEventListener("pointerleave", resume);
      }
    };
  }, [
    direction,
    pauseOnHover,
    repeatCount,
    rotationFactor,
    scrollAware,
    scrollMultiplier,
    scrollFriction,
    speed,
    unitWidth,
  ]);

  if (!separatorContent && !separatorContentAfter) return null;

  return (
    <div
      ref={rootRef}
      className={`relative w-full overflow-hidden ${className}`.trim()}
      style={style}
    >
      <div
        ref={trackRef}
        className="flex w-max"
        role="img"
        aria-label={`${text} ${text}`}
      >
        {Array.from({ length: repeatCount }, (_, index) => (
          <div
            key={index}
            ref={index === 0 ? unitRef : undefined}
            className="flex shrink-0"
            style={textStyle}
          >
            {unit}
          </div>
        ))}
      </div>
    </div>
  );
};

/** Picks the variant up front, so each one always calls the same hooks. */
const TextLoop = (props: TextLoopProps) =>
  props.separatorContent || props.separatorContentAfter ? <CustomVariant {...props} /> : <PathTextLoop {...props} />;

const CustomVariant = ({
  text = "React ✦ Bits",
  speed = 90,
  direction = "forward",
  separatorContent,
  separatorContentAfter,
  scrollAware = false,
  scrollMultiplier,
  scrollFriction,
  rotationFactor = 1.8,
  fontSize = 46,
  fontWeight = 800,
  letterSpacing = 2,
  uppercase = true,
  color = "#ffffff",
  pauseOnHover = true,
  className = "",
  style = {},
}: TextLoopProps) => (
  <CustomTextLoop
    text={text}
    speed={speed}
    direction={direction}
    separatorContent={separatorContent}
    separatorContentAfter={separatorContentAfter}
    scrollAware={scrollAware}
    scrollMultiplier={scrollMultiplier}
    scrollFriction={scrollFriction}
    rotationFactor={rotationFactor}
    fontSize={fontSize}
    fontWeight={fontWeight}
    letterSpacing={letterSpacing}
    uppercase={uppercase}
    color={color}
    pauseOnHover={pauseOnHover}
    className={className}
    style={style}
  />
);

const PathTextLoop = ({
  text = "React ✦ Bits",
  items,
  iconStyle = "outline",
  shape = "wave",
  path,
  speed = 90,
  direction = "forward",
  separator = "✦",
  scrollAware = false,
  scrollMultiplier,
  scrollFriction,
  rotationFactor = 1.8,
  curviness = 90,
  fontSize = 46,
  fontWeight = 800,
  letterSpacing = 2,
  uppercase = true,
  color = "#ffffff",
  ribbon = true,
  ribbonColor = "#5227FF",
  ribbonWidth = 86,
  pauseOnHover = true,
  className = "",
  style = {},
}: TextLoopProps) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const measureRef = useRef<SVGTextElement | null>(null);
  const headRef = useRef<SVGTextPathElement | null>(null);
  const tailRef = useRef<SVGTextPathElement | null>(null);

  const [metrics, setMetrics] = useState<Metrics>({ length: 0, reps: 1 });

  const rawId = useId();
  const pathId = `text-loop-${rawId.replaceAll(":", "")}`;

  const d = useMemo(
    () => path || buildPath(shape, curviness, ribbonWidth),
    [path, shape, curviness, ribbonWidth],
  );

  const { unit, iconStarts } = useMemo(() => {
    const gap = separator ? `\u00A0${separator}\u00A0` : "\u00A0\u00A0\u00A0";
    const cased = (t: string) => (uppercase ? t.toUpperCase() : t);
    if (!items?.length) return { unit: `${cased(String(text))}${gap}`, iconStarts: [] as number[] };
    let built = "";
    const starts: number[] = [];
    items.forEach((item) => {
      starts.push(built.length);
      built += `${ICON_GAP}\u00A0${cased(item.label)}${gap}`;
    });
    return { unit: built, iconStarts: starts };
  }, [text, items, separator, uppercase]);

  const iconLayout = useRef<IconLayout>({ unitWidth: 0, unitChars: 0, centres: [] });
  const iconRefs = useRef<(SVGGElement | null)[]>([]);

  const textStyle = useMemo<CSSProperties>(
    () => ({
      fontSize: `${fontSize}px`,
      fontWeight,
      letterSpacing: `${letterSpacing}px`,
    }),
    [fontSize, fontWeight, letterSpacing],
  );

  useLayoutEffect(() => {
    const pathEl = pathRef.current;
    const measureEl = measureRef.current;
    if (!pathEl || !measureEl) return undefined;

    let cancelled = false;

    const measure = () => {
      if (cancelled) return;
      let length = 0;
      let unitWidth = 0;
      try {
        length = pathEl.getTotalLength();
        unitWidth = measureEl.getComputedTextLength();
        iconLayout.current = {
          unitWidth,
          unitChars: unit.length,
          centres: iconStarts.map((start) => {
            const before = start > 0 ? measureEl.getSubStringLength(0, start) : 0;
            const gapWidth = measureEl.getSubStringLength(start, ICON_GAP.length);
            return { x: before + gapWidth / 2, char: start + 1 };
          }),
        };
      } catch {
        return;
      }
      if (!length) return;

      const reps =
        unitWidth > 0 ? Math.max(1, Math.round(length / unitWidth)) : 1;
      setMetrics((prev) =>
        prev.length === length && prev.reps === reps ? prev : { length, reps },
      );
    };

    measure();
    if (typeof document !== "undefined" && document.fonts) {
      document.fonts.ready.then(measure).catch(() => {});
    }

    return () => {
      cancelled = true;
    };
  }, [d, unit, iconStarts, fontSize, fontWeight, letterSpacing]);

  useEffect(() => {
    const { length } = metrics;
    const head = headRef.current;
    const tail = tailRef.current;
    if (!head || !tail || !length) return undefined;

    const pathEl = pathRef.current;
    // Puts each glyph on the curve where its gap in the text is, turned to the curve.
    const placeIcons = (starts: readonly number[]) => {
      const layout = iconLayout.current;
      const count = layout.centres.length;
      if (!pathEl || !count) return;
      const totalChars = layout.unitChars * metrics.reps;
      // textLength stretches the spacing so the text fills the path exactly; spread that the same way.
      const perChar = totalChars > 1 ? (length - layout.unitWidth * metrics.reps) / (totalChars - 1) : 0;
      starts.forEach((start, copy) => {
        for (let r = 0; r < metrics.reps; r++) {
          layout.centres.forEach((c, i) => {
            const el = iconRefs.current[(copy * metrics.reps + r) * count + i];
            if (!el) return;
            const pos = start + r * layout.unitWidth + c.x + (r * layout.unitChars + c.char) * perChar;
            if (pos < 0 || pos > length) {
              el.setAttribute("visibility", "hidden");
              return;
            }
            const p = pathEl.getPointAtLength(pos);
            const q = pathEl.getPointAtLength(Math.min(length, pos + 1));
            const back = pos + 1 > length ? pathEl.getPointAtLength(pos - 1) : p;
            const angle = (Math.atan2(q.y - back.y, q.x - back.x) * 180) / Math.PI;
            el.setAttribute("transform", `translate(${p.x} ${p.y}) rotate(${angle})`);
            el.setAttribute("visibility", "visible");
          });
        }
      });
    };

    const apply = (offset: number) => {
      const partner = offset >= 0 ? offset - length : offset + length;
      head.setAttribute("startOffset", String(offset));
      tail.setAttribute("startOffset", String(partner));
      placeIcons([offset, partner]);
    };

    apply(0);

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return undefined;

    const root = rootRef.current;
    if (scrollAware && root) {
      // The same scroll-linked motion as the straight variant, along the
      // curve: the drive speaks in screen pixels, the path in viewBox units,
      // so convert by the drawn width (kept current on resize).
      let unitsPerPx = 1;
      const measureScale = () => {
        const width = root.getBoundingClientRect().width;
        unitsPerPx = width > 0 ? VIEW_W / width : 1;
      };
      measureScale();
      const resizeObserver = new ResizeObserver(measureScale);
      resizeObserver.observe(root);
      let offset = 0;
      const stopDrive = startScrollDrive({
        root,
        speed,
        direction,
        scrollMultiplier,
        scrollFriction,
        rotationFactor,
        move: (px) => {
          offset += px * unitsPerPx;
          apply(((offset % length) + length) % length);
        },
        hoverTarget: pauseOnHover ? (ribbon ? pathRef.current : root) : null,
      });
      return () => {
        stopDrive();
        resizeObserver.disconnect();
      };
    }

    if (speed <= 0) return undefined;

    const state = { offset: 0 };
    const tween = gsap.to(state, {
      offset: direction === "reverse" ? -length : length,
      duration: length / speed,
      ease: "none",
      repeat: -1,
      onUpdate: () => apply(state.offset),
    });

    // Hovers the drawn ribbon stroke itself when there is one - the SVG's
    // whole box is forced tall by its fixed viewBox aspect ratio (see the
    // component doc comment), so most of that box is empty space around
    // the curve; hovering the *root* div would pause on any hover
    // anywhere in that mostly-empty rectangle, which reads as "pauses for
    // the whole section" rather than "pauses over the ribbon." `pointer-
    // events: stroke` on the `<path>` itself (set alongside `stroke` below)
    // makes the browser only fire pointer events where the stroke is
    // actually painted, so this listens on the path, not the root, when a
    // ribbon is actually drawn. Falls back to the root div when `ribbon`
    // is off, since then there's no painted stroke to hover at all.
    const hoverTarget = ribbon ? pathRef.current : rootRef.current;
    const pause = () => tween.pause();
    const resume = () => tween.resume();

    if (pauseOnHover && hoverTarget) {
      hoverTarget.addEventListener("pointerenter", pause);
      hoverTarget.addEventListener("pointerleave", resume);
    }

    return () => {
      tween.kill();
      if (pauseOnHover && hoverTarget) {
        hoverTarget.removeEventListener("pointerenter", pause);
        hoverTarget.removeEventListener("pointerleave", resume);
      }
    };
  }, [metrics, speed, direction, pauseOnHover, ribbon, scrollAware, scrollMultiplier, scrollFriction, rotationFactor]);

  const loopText = unit.repeat(metrics.reps);
  const fitLength = metrics.length || undefined;

  return (
    <div
      ref={rootRef}
      className={`relative w-full overflow-hidden ${className}`.trim()}
      style={style}
    >
      <svg
        className="block w-full h-auto"
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label={items?.length ? items.map((it) => it.label).join(", ") : text}
      >
        <path
          ref={pathRef}
          id={pathId}
          d={d}
          fill="none"
          stroke={ribbon ? ribbonColor : "none"}
          strokeWidth={ribbon ? ribbonWidth : 0}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ pointerEvents: ribbon ? "stroke" : "none" }}
        />

        <text
          ref={measureRef}
          className="invisible pointer-events-none"
          style={textStyle}
          aria-hidden="true"
        >
          {unit}
        </text>

        <text
          className="select-none"
          style={textStyle}
          fill={color}
          dy={CENTRE_ON_PATH}
          aria-hidden="true"
          textLength={fitLength}
          lengthAdjust="spacing"
        >
          <textPath ref={headRef} href={`#${pathId}`} startOffset={0}>
            {loopText}
          </textPath>
        </text>

        <text
          className="select-none"
          style={textStyle}
          fill={color}
          dy={CENTRE_ON_PATH}
          aria-hidden="true"
          textLength={fitLength}
          lengthAdjust="spacing"
        >
          <textPath ref={tailRef} href={`#${pathId}`} startOffset={0}>
            {loopText}
          </textPath>
        </text>

        {items?.length
          ? [0, 1].flatMap((copy) =>
              Array.from({ length: metrics.reps }, (_, r) =>
                items.map((item, i) => {
                  const box = item.viewBox.split(/\s+/).map(Number);
                  const vbW = box[2] || 24;
                  const vbH = box[3] || 24;
                  const size = fontSize * 1.15;
                  const k = size / Math.max(vbW, vbH);
                  const slot = (copy * metrics.reps + r) * items.length + i;
                  return (
                    <g
                      key={`${copy}-${r}-${item.label}`}
                      ref={(el) => {
                        iconRefs.current[slot] = el;
                      }}
                      visibility="hidden"
                      aria-hidden="true"
                    >
                      <g transform={`translate(${-(vbW * k) / 2} ${-(vbH * k) / 2}) scale(${k})`}>
                        {item.paths.map((dPath, j) => (
                          <path
                            key={j}
                            d={dPath}
                            fill={iconStyle === "solid" ? color : "none"}
                            stroke={iconStyle === "solid" ? "none" : color}
                            strokeWidth={iconStyle === "solid" ? 0 : 1.3}
                            strokeLinejoin="round"
                            vectorEffect="non-scaling-stroke"
                          />
                        ))}
                      </g>
                    </g>
                  );
                }),
              ),
            )
          : null}
      </svg>
    </div>
  );
};

export { TextLoop };
