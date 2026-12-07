'use client';

import Lenis from 'lenis';
import { createContext, useContext, useEffect, useState } from 'react';

/**
 * Site-wide Lenis smooth scrolling on the window.
 *
 * - One instance for the whole site (`useLenis()` / `getLenis()` read it), so
 *   nothing else should create a second one on the window.
 * - Off for people who ask the system for reduced motion: the page then scrolls
 *   natively and every helper below falls back to the browser's own scrolling.
 * - `anchors`: in-page `#links` glide to their target. `allowNestedScroll`:
 *   scrollable boxes inside the page (menus, dialogs, code blocks) keep their
 *   own native scroll. Add `data-lenis-prevent` to any element that must never
 *   be smoothed.
 */

const LenisContext = createContext<Lenis | null>(null);

let current: Lenis | null = null;

/** The running instance, for code outside React (null when reduced motion is on). */
export function getLenis(): Lenis | null {
  return current;
}

export function useLenis(): Lenis | null {
  return useContext(LenisContext);
}

/** Scroll the window to a number or an element, smoothly with Lenis, else natively. */
export function smoothScrollTo(
  target: number | HTMLElement,
  options: { offset?: number; immediate?: boolean; block?: 'start' | 'center' } = {}
): void {
  const { immediate = false, block = 'start' } = options;
  let offset = options.offset ?? 0;
  if (typeof target !== 'number' && block === 'center') {
    offset += -(window.innerHeight / 2 - target.getBoundingClientRect().height / 2);
  }
  const lenis = current;
  if (lenis) {
    lenis.scrollTo(target, { offset, immediate, force: true });
    return;
  }
  const top = typeof target === 'number' ? target : target.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top, behavior: immediate ? 'instant' : 'smooth' });
}

export default function SmoothScroll({ children }: { readonly children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let instance: Lenis | null = null;

    const start = () => {
      if (instance || reduce.matches) return;
      instance = new Lenis({
        autoRaf: true,
        lerp: 0.1,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.5,
        anchors: true,
        allowNestedScroll: true,
      });
      current = instance;
      setLenis(instance);
    };
    const stop = () => {
      instance?.destroy();
      instance = null;
      current = null;
      setLenis(null);
    };

    start();
    // Someone turns reduced motion on or off while the page is open.
    const onChange = () => (reduce.matches ? stop() : start());
    reduce.addEventListener('change', onChange);
    return () => {
      reduce.removeEventListener('change', onChange);
      stop();
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
