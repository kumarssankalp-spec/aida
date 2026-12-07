'use client';

import * as React from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { smoothScrollTo } from '@/components/SmoothScroll';

/*
 * Avox questions: a compact, minimal FAQ. The left side stays put while the
 * questions scroll past, and its category list follows along (click one to
 * jump there). Each answer opens in place; rows slide in as they scroll into
 * view. Hairlines and the grey hover come from AIDA's own FAQ page.
 */

export type FaqItem = { readonly question: string; readonly answer: React.ReactNode };
export type FaqGroup = { readonly category: string; readonly items: readonly FaqItem[] };

const HAND = { fontFamily: 'var(--font-borel)' } as const;

function Row({ item, id, index }: { readonly item: FaqItem; readonly id: string; readonly index: number }) {
  const [open, setOpen] = React.useState(false);
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="border-b border-black/[0.08]"
    >
      <h3>
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={() => setOpen((v) => !v)}
          className="group flex w-full items-center gap-4 rounded-lg py-4 text-left transition-colors sm:py-5"
        >
          <span
            className={`flex-1 text-[16px] leading-snug transition-[color,transform] duration-300 sm:text-[17px] ${
              open ? 'text-[#1c3b2a]' : 'text-[#101828] group-hover:translate-x-1 group-hover:text-[#2f7d56]'
            }`}
          >
            {item.question}
          </span>
          <span
            className={`relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
              open ? 'rotate-45 bg-[#1c3b2a] text-white' : 'bg-black/[0.04] text-[#101828] group-hover:bg-[#eef6f1] group-hover:text-[#2f7d56]'
            }`}
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={`${id}-a`}
            role="region"
            aria-labelledby={`${id}-q`}
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="max-w-2xl pb-5 pr-11 text-[15px] font-light leading-relaxed text-[#4a5565]">{item.answer}</div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}

export function AvoxFaq({ groups }: { readonly groups: readonly FaqGroup[] }) {
  const [active, setActive] = React.useState(0);
  const refs = React.useRef<(HTMLDivElement | null)[]>([]);

  // The category list follows whichever group sits in the middle band of the screen.
  React.useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [groups.length]);

  return (
    <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] md:gap-16">
      {/* left: stays put while the questions scroll */}
      <div className="md:sticky md:top-28 md:self-start">
        <p className="text-xl text-[#2f7d56]" style={HAND}>
          good questions
        </p>
        <h2 className="mt-2 text-3xl font-light tracking-tight sm:text-5xl">
          Asked <span className="font-medium">and answered.</span>
        </h2>
        <p className="mt-4 max-w-xs text-[15px] font-light leading-relaxed text-[#4a5565]">
          Short answers about Avox, WhatsApp Coexistence and what it costs.
        </p>

        <nav aria-label="Question topics" className="mt-8 hidden md:block">
          <ul className="relative space-y-1 border-l border-black/[0.08]">
            {groups.map((g, i) => (
              <li key={g.category} className="relative">
                {active === i ? (
                  <motion.span
                    layoutId="avox-faq-marker"
                    className="absolute -left-px top-1 bottom-1 w-[2px] rounded-full bg-[#2f7d56]"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                  />
                ) : null}
                <button
                  type="button"
                  onClick={() => {
                    const el = refs.current[i];
                    if (el) smoothScrollTo(el, { offset: -120 });
                  }}
                  className={`flex w-full items-center justify-between py-1.5 pl-4 text-left text-[15px] transition-colors ${
                    active === i ? 'text-[#101828]' : 'text-[#6a7282] hover:text-[#101828]'
                  }`}
                >
                  {g.category}
                  <span className="text-xs tabular-nums text-[#99a1af]">{String(g.items.length).padStart(2, '0')}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <p className="mt-8 hidden text-sm text-[#4a5565] md:block">
          Something else?{' '}
          <Link href="/contact" className="font-medium text-[#1c3b2a] underline decoration-[#2f7d56]/40 underline-offset-4 hover:decoration-[#2f7d56]">
            Ask the AIDA team
          </Link>
        </p>
      </div>

      {/* right: the questions */}
      <div className="space-y-10">
        {groups.map((g, gi) => (
          <div
            key={g.category}
            ref={(el) => {
              refs.current[gi] = el;
            }}
            data-index={gi}
          >
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#2f7d56]">{g.category}</p>
            <div className="border-t border-black/[0.08]">
              {g.items.map((item, i) => (
                <Row key={item.question} item={item} index={i} id={`avox-faq-${gi}-${i}`} />
              ))}
            </div>
          </div>
        ))}
        <p className="text-sm text-[#4a5565] md:hidden">
          Something else?{' '}
          <Link href="/contact" className="font-medium text-[#1c3b2a] underline decoration-[#2f7d56]/40 underline-offset-4">
            Ask the AIDA team
          </Link>
        </p>
      </div>
    </div>
  );
}
