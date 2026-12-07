'use client';

import Link from 'next/link';
import Image from 'next/image';
import type React from 'react';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PRODUCTS } from '@/lib/products';
import { AvoxMenuPreview } from '@/components/products/avox/AvoxMenuPreview';
import { AvoxMetalLogo } from '@/components/products/avox/AvoxClient';
import { AvoxButton } from '@/components/products/avox/AvoxButton';

/** Drawn previews per product (sharp, no download); others show their image. */
const PREVIEWS: Record<string, React.ComponentType> = { avox: AvoxMenuPreview };
/** Logos with their own effect in the bottom bar (Avox: the liquid-metal mark). */
const BAND_LOGOS: Record<string, React.ComponentType> = { avox: () => <AvoxMetalLogo size={32} /> };

/*
 * Header "Products" dropdown: the list of AIDA's products on the left, a
 * picture on the right that changes to whichever product is hovered or
 * focused. Same look as the Services dropdown. Opens on hover, on click and
 * from the keyboard; Escape closes it.
 */
export default function ProductsMenu() {
  const [open, setOpen] = useState(false);
  const [activeSlug, setActiveSlug] = useState(PRODUCTS[0]?.slug ?? '');
  // Counts openings so the picture (and its looping chat) starts fresh each time.
  const [openCount, setOpenCount] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const active = PRODUCTS.find((p) => p.slug === activeSlug) ?? PRODUCTS[0];
  const Preview = active ? PREVIEWS[active.slug] : undefined;
  const BandLogo = active ? BAND_LOGOS[active.slug] : undefined;

  const openNow = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (!open) setOpenCount((c) => c + 1);
    setOpen(true);
  };
  // A short wait so moving the pointer from the button down to the panel never closes it.
  const closeSoon = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onPointer = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  useEffect(() => () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }, []);

  if (!active) return null;

  return (
    <div
      ref={wrapRef}
      className="relative"
      onMouseEnter={openNow}
      onMouseLeave={closeSoon}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        type="button"
        onClick={() => {
          if (!open) setOpenCount((c) => c + 1);
          setOpen((v) => !v);
        }}
        aria-expanded={open}
        aria-haspopup="true"
        className={`flex items-center gap-2 px-3 py-1.5 font-medium transition-colors rounded-full hover:bg-[#5919C1] hover:text-white ${
          open ? 'bg-[#5919C1] text-white' : 'text-[#000000]'
        }`}
      >
        Products
        <svg
          className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* pt-4 is an invisible bridge between the button and the panel */}
      <div
        className={`absolute top-full left-0 pt-4 transition-all duration-300 ${
          open ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-4 pointer-events-none'
        }`}
      >
        <div className="bg-white shadow-2xl md:rounded-md border border-[#DCDCDC] overflow-hidden">
          <div className="flex">
            {/* Left: products */}
            <div className="w-72 p-8 pr-4 flex flex-col justify-center">
              <p className="px-3 mb-3 text-xs font-semibold uppercase tracking-wider text-[#6E6E6E]">
                Built by AIDA
              </p>
              <ul className="space-y-2">
                {PRODUCTS.map((p) => {
                  const isActive = p.slug === active.slug;
                  return (
                    <li key={p.slug}>
                      <Link
                        href={p.href}
                        onMouseEnter={() => setActiveSlug(p.slug)}
                        onFocus={() => setActiveSlug(p.slug)}
                        onClick={() => setOpen(false)}
                        className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-colors group/link ${
                          isActive ? 'bg-[#F2F2F2]' : 'hover:bg-[#F2F2F2]'
                        }`}
                      >
                        <Image src={p.logo} alt="" width={36} height={36} loading="eager" unoptimized className="h-9 w-9 shrink-0 object-contain" />
                        <span className="min-w-0">
                          <span className="block font-semibold text-lg text-[#000000] leading-tight">
                            {p.name}
                            {p.isNew ? (
                            <span className="ml-2 inline-flex translate-y-[-1px] items-center rounded-full bg-[#5919C1] px-2 py-0.5 align-middle text-[10px] font-semibold uppercase tracking-wider text-white">
                              New
                            </span>
                          ) : null}
                          </span>
                          <span className="block text-sm text-[#6E6E6E] leading-snug">{p.tagline}</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Right: picture of the hovered product */}
            {/* pt-14 leaves room for a picture that rises out of the top of the card */}
            <div className="w-[23rem] px-6 pb-6 pt-10">
              <div className="group/preview relative h-[204px]">
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.div
                    key={`${active.slug}-${openCount}`}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 rounded-2xl"
                    style={{ backgroundColor: active.imageBackground }}
                  >
                    {Preview ? (
                      <Preview />
                    ) : (
                      <div className="absolute inset-0 overflow-hidden rounded-2xl">
                        <div className="absolute left-6 right-0 bottom-0 h-[52%] translate-x-6 translate-y-2 overflow-hidden rounded-tl-lg shadow-2xl ring-1 ring-white/10">
                          <Image src={active.image} alt={`${active.name} preview`} fill sizes="320px" loading="eager" unoptimized className="object-cover object-left-top" />
                        </div>
                        <p className="relative z-10 p-6 text-sm text-white/80 leading-relaxed max-w-[15rem]">{active.imageText}</p>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* logo, name and button on one row */}
                <div className="absolute inset-x-3 bottom-[26px] z-20 flex items-center gap-2.5 rounded-xl bg-white/85 p-2 pl-2.5 shadow-[0_10px_30px_-12px_rgba(16,24,40,0.35)] ring-1 ring-black/5 backdrop-blur-md">
                  {BandLogo ? (
                    <BandLogo />
                  ) : (
                    <Image src={active.logo} alt="" width={32} height={32} loading="eager" unoptimized className="h-8 w-8 shrink-0 object-contain" />
                  )}
                  <span className="min-w-0 flex-1 truncate text-lg font-semibold leading-none text-[#101828]">{active.name}</span>
                  <AvoxButton href={active.href} size="sm" onClick={() => setOpen(false)}>
                    Explore
                  </AvoxButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
