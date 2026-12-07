'use client';

import * as React from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { LaptopFrame, PhoneFrame } from './Devices';
import { InboxScreen, PhoneChatScreen } from './Screens';
import { PlayWhenVisible, ScaledScreen } from './AvoxClient';

/*
 * Scroll-linked pieces of the Avox page, in the same framer-motion
 * useScroll / useTransform style the rest of the AIDA site uses. Under
 * reduced motion everything sits still in its final place.
 */

const HAND = { fontFamily: 'var(--font-borel)' } as const;

/** Hero devices: the laptop tilts up flat and the phone rises past it as you scroll. */
export function HeroDevices() {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  const tilt = useTransform(p, [0, 0.45], [reduce ? 0 : 22, 0]);
  const scale = useTransform(p, [0, 0.45], [reduce ? 1 : 0.9, 1]);
  const phoneY = useTransform(p, [0.1, 0.6], [reduce ? 0 : 120, reduce ? 0 : -30]);
  const noteOpacity = useTransform(p, [0.3, 0.45], [reduce ? 1 : 0, 1]);

  return (
    <div ref={ref} className="relative mx-auto max-w-6xl [perspective:1600px]">
      <PlayWhenVisible>
        <motion.div style={{ rotateX: tilt, scale, transformOrigin: '50% 100%' }} className="relative">
          <LaptopFrame>
            <ScaledScreen width={600} height={375}>
              <InboxScreen />
            </ScaledScreen>
          </LaptopFrame>
        </motion.div>
        <motion.div style={{ y: phoneY }} className="absolute -bottom-6 left-0 z-10 sm:-bottom-10 sm:left-[2%] md:left-[-1%]">
          <PhoneFrame className="w-[34vw] max-w-[250px] min-w-[128px]">
            <ScaledScreen width={240} height={512}>
              <PhoneChatScreen />
            </ScaledScreen>
          </PhoneFrame>
        </motion.div>
      </PlayWhenVisible>

      {/* hand-written notes, AIDA's Borel script */}
      <motion.p style={{ opacity: noteOpacity, ...HAND }} className="pointer-events-none absolute -bottom-16 left-[8%] hidden text-lg text-[#2f7d56] md:block">
        your WhatsApp app
      </motion.p>
      <motion.p style={{ opacity: noteOpacity, ...HAND }} className="pointer-events-none absolute -top-10 right-[8%] hidden text-lg text-[#9c5140] md:block">
        the same chat in Avox
      </motion.p>
    </div>
  );
}

function Word({ children, progress, range }: { readonly children: string; readonly progress: MotionValue<number>; readonly range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">
      {children}
    </motion.span>
  );
}

/** A big statement whose words light up one by one as it scrolls through the screen. */
export function ScrollWords({ text, className = '' }: { readonly text: string; readonly className?: string }) {
  const ref = React.useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'start 0.3'] });
  const words = text.split(' ');
  if (reduce) return <p className={className}>{text}</p>;
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={`${w}-${i}`} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </Word>
      ))}
    </p>
  );
}

/** "How it works": a line that fills as you scroll, each step lighting up as the line reaches it. */
export function ScrollSteps({
  steps,
}: {
  readonly steps: readonly { readonly title: string; readonly body: string; readonly art: React.ReactNode }[];
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.55'] });
  const fill = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  const height = useTransform(fill, [0, 1], reduce ? ['100%', '100%'] : ['0%', '100%']);

  return (
    <div ref={ref} className="relative mx-auto max-w-3xl">
      <div className="absolute left-[27px] top-2 bottom-2 w-px bg-black/10 sm:left-[31px]" aria-hidden="true" />
      <motion.div style={{ height }} className="absolute left-[27px] top-2 w-px origin-top bg-[#2f7d56] sm:left-[31px]" aria-hidden="true" />
      <div className="space-y-14">
        {steps.map((s, i) => (
          <Step key={s.title} index={i} count={steps.length} progress={fill} reduce={Boolean(reduce)} {...s} />
        ))}
      </div>
    </div>
  );
}

function Step({
  index,
  count,
  progress,
  reduce,
  title,
  body,
  art,
}: {
  readonly index: number;
  readonly count: number;
  readonly progress: MotionValue<number>;
  readonly reduce: boolean;
  readonly title: string;
  readonly body: string;
  readonly art: React.ReactNode;
}) {
  const at = count > 1 ? index / (count - 1) : 0;
  const lit = useTransform(progress, [Math.max(0, at - 0.12), at], reduce ? [1, 1] : [0.35, 1]);
  return (
    <motion.div style={{ opacity: lit }} className="relative flex gap-6 sm:gap-8">
      <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white ring-1 ring-black/10 sm:h-16 sm:w-16">
        <PlayWhenVisible className="h-9 w-9 sm:h-10 sm:w-10">{art}</PlayWhenVisible>
      </div>
      <div className="pt-1">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2f7d56]">Step {index + 1}</p>
        <h3 className="mt-2 text-2xl font-normal tracking-tight sm:text-3xl">{title}</h3>
        <p className="mt-2 max-w-xl text-base leading-relaxed text-[#4a5565]">{body}</p>
      </div>
    </motion.div>
  );
}
