'use client';

import * as React from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { AvoxButton } from './AvoxButton';

/*
 * "Up and running in three steps", built like the "Aida Corporation Means"
 * section on AIDA's home page: the title stays pinned while each step rises
 * in, and each step's circle slides up beside the first so they stack into
 * one overlapping row. In Avox green. On small screens the steps simply
 * appear as they scroll into view.
 */

export type AvoxStep = { readonly title: string; readonly body: string };

const GREEN = '#2f7d56';
const CIRCLE_OPACITY = [0.9, 0.62, 0.38];
const STACK_SHIFT = 40; // px each circle sits to the right of the one before

function StartButton({ href }: { readonly href: string }) {
  return (
    <AvoxButton href={href} external>
      Get started
    </AvoxButton>
  );
}

function DesktopRow({
  step,
  index,
  progress,
  rise,
  last,
  href,
}: {
  readonly step: AvoxStep;
  readonly index: number;
  readonly progress: MotionValue<number>;
  /** How far up this row's circle travels to sit level with the first. */
  readonly rise: number;
  readonly last: boolean;
  readonly href: string;
}) {
  const start = index * 0.22;
  const end = start + 0.15;
  const opacity = useTransform(progress, [start, end], [0, 1]);
  const y = useTransform(progress, [start, end], [50, 0]);
  const circleY = useTransform(progress, [start, end], [0, -rise]);
  const circleX = useTransform(progress, [start, end], [0, index * STACK_SHIFT]);
  const circleOpacity = useTransform(progress, [start, end], [0, CIRCLE_OPACITY[index] ?? 0.3]);

  return (
    <motion.div style={{ opacity, y }} className="flex items-start gap-[clamp(10rem,30vw,32rem)] pr-8 lg:pr-24">
      <motion.div
        style={{ x: circleX, y: circleY, opacity: circleOpacity, backgroundColor: GREEN }}
        className="relative z-10 h-14 w-14 shrink-0 rounded-full lg:h-16 lg:w-16"
      />
      <div className="flex flex-1 items-start justify-between gap-10">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2f7d56]">Step {index + 1}</p>
          <h3 className="mt-1.5 text-2xl font-normal text-black lg:text-3xl">{step.title}</h3>
          <p className="mt-2 max-w-xl text-[15px] font-light leading-relaxed text-[#4a5565]">{step.body}</p>
          {last ? null : <div className="mt-5 h-px w-full bg-black/15" />}
        </div>
        {last ? <StartButton href={href} /> : null}
      </div>
    </motion.div>
  );
}

export function AvoxSteps({ steps, href }: { readonly steps: readonly AvoxStep[]; readonly href: string }) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const rowRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const [rises, setRises] = React.useState<number[]>(() => steps.map(() => 0));
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end start'] });

  // Each circle rises by its row's distance from the first row, measured so text length never breaks the stack.
  React.useLayoutEffect(() => {
    const measure = () => {
      const first = rowRefs.current[0]?.offsetTop ?? 0;
      const next = rowRefs.current.map((el) => (el ? el.offsetTop - first : 0));
      // Only a real change re-renders, so measuring can never feed itself.
      setRises((prev) => (prev.length === next.length && prev.every((v, i) => v === next[i]) ? prev : next));
    };
    measure();
    const ro = new ResizeObserver(measure);
    rowRefs.current.forEach((el) => el && ro.observe(el));
    return () => ro.disconnect();
  }, [steps.length]);

  const title = (
    <h2 className="text-4xl font-normal tracking-tight text-black sm:text-5xl lg:text-7xl">
      Up and running <span className="text-[#2f7d56]">in three steps.</span>
    </h2>
  );

  return (
    <div ref={containerRef} className="relative bg-[#f2f4f3] md:h-[260vh]">
      {/* Small screens: steps appear as they scroll in */}
      <section className="px-6 py-14 md:hidden">
        <motion.div initial={reduce ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          {title}
        </motion.div>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="my-8 h-px w-full origin-left bg-black/20"
        />
        <div className="relative">
          <div className="absolute left-0 top-0 h-10" aria-hidden="true">
            {steps.map((s, i) => (
              <motion.span
                key={s.title}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: CIRCLE_OPACITY[i] ?? 0.3 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', duration: 0.6, delay: 0.3 + i * 0.1 }}
                className="absolute h-10 w-10 rounded-full"
                style={{ left: i * 24, backgroundColor: GREEN, zIndex: 40 - i * 10 }}
              />
            ))}
          </div>
          <div className="space-y-6 pl-28">
            {steps.map((s, i) => (
              <motion.div
                key={s.title}
                initial={reduce ? false : { opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.2 }}
              >
                <h3 className="text-xl font-normal text-black">{s.title}</h3>
                <p className="mt-1 text-sm font-light leading-relaxed text-[#4a5565]">{s.body}</p>
                {i < steps.length - 1 ? <div className="mt-4 h-px w-full bg-black/20" /> : null}
              </motion.div>
            ))}
            <StartButton href={href} />
          </div>
        </div>
      </section>

      {/* Larger screens: pinned while the steps build up */}
      <section className="sticky top-0 hidden px-6 pb-32 pt-20 md:block lg:pb-44">
        <div className="container mx-auto max-w-[1400px]">
          <div className="md:pl-8">{title}</div>
          <div className="my-12 h-px w-full bg-black/20 lg:my-16" />
          <div className="relative space-y-6">
            {steps.map((s, i) => (
              <div
                key={s.title}
                ref={(el) => {
                  rowRefs.current[i] = el;
                }}
              >
                <DesktopRow
                  step={s}
                  index={i}
                  progress={scrollYProgress}
                  rise={rises[i] ?? 0}
                  last={i === steps.length - 1}
                  href={href}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
