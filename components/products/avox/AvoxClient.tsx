'use client';

import * as React from 'react';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { motion, useReducedMotion } from 'framer-motion';

/*
 * The client-side pieces of the Avox product page: the Avox gradient wash
 * (Grainient) and liquid-metal logo (MetallicPaint), both copied from Avox
 * into components/effects, plus a pause-when-hidden wrapper for the CSS
 * illustrations and a simple reveal on scroll.
 */

// WebGL effects are their own chunks, loaded only in the browser once the page is quiet.
const Grainient = dynamic(() => import('@/components/effects/Grainient').then((m) => m.Grainient), {
  ssr: false,
});
const MetallicPaint = dynamic(
  () => import('@/components/effects/MetallicPaint').then((m) => m.MetallicPaint),
  { ssr: false }
);

/** Runs `fn` once the browser is idle (or after a short wait where idle callbacks don't exist). */
function useWhenIdle(delay = 200): boolean {
  const [ready, setReady] = React.useState(false);
  React.useEffect(() => {
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setReady(true), { timeout: 1500 });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = setTimeout(() => setReady(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  return ready;
}

/** True while the element is on screen and the tab is visible. */
function useActive(ref: React.RefObject<HTMLElement | null>): boolean {
  const [onScreen, setOnScreen] = React.useState(false);
  const [tabVisible, setTabVisible] = React.useState(true);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setOnScreen(true);
      return;
    }
    const io = new IntersectionObserver(([entry]) => setOnScreen(Boolean(entry?.isIntersecting)), {
      rootMargin: '120px',
    });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  React.useEffect(() => {
    const sync = () => setTabVisible(document.visibilityState !== 'hidden');
    sync();
    document.addEventListener('visibilitychange', sync);
    return () => document.removeEventListener('visibilitychange', sync);
  }, []);
  return onScreen && tabVisible;
}

/**
 * Brings a WebGL effect back after the browser takes its context away (too
 * many on the page, a GPU reset): `gen` is the effect's key, bumped a moment
 * later so it starts again on a fresh canvas. Gives up after a few tries,
 * leaving the still version showing.
 */
function useContextRecovery(onLost?: () => void) {
  const [gen, setGen] = React.useState(0);
  const tries = React.useRef(0);
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const onLostRef = React.useRef(onLost);
  React.useEffect(() => {
    onLostRef.current = onLost;
  }, [onLost]);
  React.useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    []
  );
  const handleLost = React.useCallback(() => {
    onLostRef.current?.();
    if (tries.current >= 3 || timer.current) return;
    tries.current += 1;
    timer.current = setTimeout(() => {
      timer.current = null;
      setGen((g) => g + 1);
    }, 400 * tries.current);
  }, []);
  return { gen, handleLost };
}

/**
 * Lays its content out at a fixed design size and scales it to fill the
 * box, so a device screen reads like a real screen at any width.
 */
export function ScaledScreen({
  width,
  height,
  children,
}: {
  readonly width: number;
  readonly height: number;
  readonly children: React.ReactNode;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [scale, setScale] = React.useState(1);
  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setScale(el.clientWidth / width || 1);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);
  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <div style={{ width, height, transform: `scale(${scale})`, transformOrigin: '0 0' }}>{children}</div>
    </div>
  );
}

/** Pauses the CSS animations inside while they are off screen or the tab is hidden. */
export function PlayWhenVisible({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const active = useActive(ref);
  return (
    <div ref={ref} data-paused={active ? 'false' : 'true'} className={className}>
      {children}
    </div>
  );
}

/** Fades content up the first time it scrolls into view. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Avox's gradient wash (coral + green on white, the light-mode recipe of
 * Avox's HeroGrainient) as a band behind a section that fades into the page.
 * A still gradient shows first and stays under reduced motion.
 */
export function AvoxGradient({
  className = 'h-[70vh]',
  fadeTo = 'bottom',
}: {
  className?: string;
  fadeTo?: 'bottom' | 'top';
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const idle = useWhenIdle();
  const active = useActive(ref);
  const [seen, setSeen] = React.useState(false);
  React.useEffect(() => {
    if (active) setSeen(true);
  }, [active]);

  const live = idle && seen && !reduce;
  const { gen, handleLost } = useContextRecovery();

  return (
    <div ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-x-0 -z-10 ${fadeTo === 'bottom' ? 'top-0' : 'bottom-0'} ${className}`}>
      <div className="absolute inset-0 bg-[radial-gradient(60%_80%_at_30%_0%,rgba(47,125,86,0.30),transparent_70%),radial-gradient(50%_70%_at_75%_0%,rgba(212,124,98,0.26),transparent_70%)]" />
      {live ? (
        <div className={`absolute inset-0 transition-opacity duration-700 ${active ? 'opacity-100' : 'opacity-0'}`}>
          <Grainient
            key={gen}
            onContextLost={handleLost}
            color1="#d47c62"
            color2="#2f7d56"
            color3="#ffffff"
            warpAmplitude={16}
            warpStrength={0.75}
            warpFrequency={9.1}
            warpSpeed={1.1}
            timeSpeed={1.25}
            blendAngle={29}
            blendSoftness={0.26}
            rotationAmount={820}
            noiseScale={2}
            grainAmount={0.1}
            grainScale={2}
            contrast={1.5}
            saturation={0.75}
            zoom={0.9}
            lightMode
          />
        </div>
      ) : null}
      <div
        className={`absolute inset-x-0 h-2/3 ${
          fadeTo === 'bottom' ? 'bottom-0 bg-gradient-to-b' : 'top-0 bg-gradient-to-t'
        } from-transparent to-white`}
      />
      {/* A band that sits above other content (the footer) fades out on its lower edge too. */}
      {fadeTo === 'top' ? (
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent to-white" />
      ) : null}
    </div>
  );
}

/**
 * The liquid-metal Avox mark (Avox's header recipe). The plain logo shows
 * first and stays under reduced motion or without WebGL; the metal version
 * fades in over it once its first frame is drawn, and pauses off screen.
 */
export function AvoxMetalLogo({ size = 64 }: { size?: number }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const idle = useWhenIdle();
  const active = useActive(ref);
  const [seen, setSeen] = React.useState(false);
  const [painted, setPainted] = React.useState(false);
  React.useEffect(() => {
    if (active) setSeen(true);
  }, [active]);
  const onFirstFrame = React.useCallback(() => setPainted(true), []);
  // While a lost effect restarts, the plain logo shows again.
  const onLost = React.useCallback(() => setPainted(false), []);
  const { gen, handleLost } = useContextRecovery(onLost);
  const showMetal = !reduce && idle && seen;

  return (
    <span ref={ref} aria-hidden="true" className="relative block shrink-0 select-none" style={{ width: size, height: size }}>
      <Image
        src="/products/avox/logo.png"
        alt=""
        width={size}
        height={size}
        draggable={false}
        priority
        unoptimized
        className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-300 ${
          showMetal && painted ? 'opacity-0' : 'opacity-100'
        }`}
      />
      {showMetal ? (
        <span className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${painted ? 'opacity-100' : 'opacity-0'}`}>
          <MetallicPaint
            key={gen}
            onContextLost={handleLost}
            imageSrc="/products/avox/logo.png"
            seed={4}
            scale={2}
            patternSharpness={1}
            noiseScale={0.5}
            speed={0.3}
            liquid={0.75}
            mouseAnimation={false}
            brightness={2}
            contrast={0.5}
            refraction={0.01}
            blur={0.015}
            chromaticSpread={1.2}
            fresnel={1}
            angle={0}
            resolution={Math.max(96, size * 4)}
            paused={!active}
            onFirstFrame={onFirstFrame}
          />
        </span>
      ) : null}
    </span>
  );
}
