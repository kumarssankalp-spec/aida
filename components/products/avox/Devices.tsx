import type { ReactNode } from 'react';

/*
 * Crisp device frames drawn in CSS (no images), so they stay sharp at any
 * size: a modern phone and a laptop. The screen inside is whatever you pass.
 */

/**
 * A modern iPhone: titanium band, thin black bezel, Dynamic Island and home
 * bar. Every measure is a share of the phone's own width (container units),
 * so it keeps true proportions from a 110 px menu picture to a 260 px hero.
 */
export function PhoneFrame({
  children,
  className = '',
  width,
  homeBar = true,
}: {
  readonly children: ReactNode;
  readonly className?: string;
  /** Fixed width in px; leave out to size it with className. */
  readonly width?: number;
  readonly homeBar?: boolean;
}) {
  const button = 'absolute w-[1.3cqw] bg-gradient-to-b from-[#8e8f93] via-[#5d5e62] to-[#8e8f93]';
  return (
    <div className={`relative shrink-0 [container-type:inline-size] ${className}`} style={width ? { width } : undefined}>
      {/* side buttons: action, volume up, volume down, power */}
      <span className={`${button} -left-[0.9cqw] top-[17%] h-[6%] rounded-l-[1cqw]`} aria-hidden="true" />
      <span className={`${button} -left-[0.9cqw] top-[26%] h-[10.5%] rounded-l-[1cqw]`} aria-hidden="true" />
      <span className={`${button} -left-[0.9cqw] top-[38.5%] h-[10.5%] rounded-l-[1cqw]`} aria-hidden="true" />
      <span className={`${button} -right-[0.9cqw] top-[30%] h-[16%] rounded-r-[1cqw]`} aria-hidden="true" />
      {/* titanium band */}
      <div className="relative rounded-[17cqw] bg-[linear-gradient(145deg,#c9cacd_0%,#76787c_22%,#3a3b3f_50%,#7b7d81_78%,#d2d3d6_100%)] p-[1.1cqw] shadow-[0_50px_90px_-35px_rgba(16,24,40,0.55),0_18px_30px_-18px_rgba(16,24,40,0.35)]">
        {/* black bezel */}
        <div className="rounded-[16cqw] bg-[#050506] p-[3.1cqw] shadow-[inset_0_0_0_0.5cqw_#1b1b1d]">
          <div className="relative aspect-[9/19.2] overflow-hidden rounded-[13cqw] bg-white">
            {/* Dynamic Island with its camera lens */}
            <span
              className="absolute left-1/2 top-[3cqw] z-30 flex h-[9.4cqw] w-[31%] -translate-x-1/2 items-center justify-end rounded-full bg-black pr-[2.6cqw]"
              aria-hidden="true"
            >
              <span className="h-[3.2cqw] w-[3.2cqw] rounded-full bg-[radial-gradient(circle_at_35%_35%,#3b4a6b,#0d1220_70%)]" />
            </span>
            {children}
            {homeBar ? (
              <span className="absolute bottom-[2.2cqw] left-1/2 z-30 h-[1.4cqw] w-[36%] -translate-x-1/2 rounded-full bg-black/80" aria-hidden="true" />
            ) : null}
            {/* glass sheen */}
            <span
              className="pointer-events-none absolute inset-0 z-30 bg-[linear-gradient(115deg,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0)_32%)]"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function LaptopFrame({ children, className = '' }: { readonly children: ReactNode; readonly className?: string }) {
  return (
    <div className={`relative w-full ${className}`}>
      <div className="relative mx-auto w-[88%] rounded-t-[1.25rem] bg-[#0b0b0c] p-[1.2%] pb-[1.6%] shadow-[0_40px_90px_-40px_rgba(16,24,40,0.5),0_0_0_1px_rgba(255,255,255,0.06)_inset]">
        {/* camera */}
        <span className="absolute left-1/2 top-[0.55%] z-20 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#1f2a24]" aria-hidden="true" />
        <div className="relative aspect-[16/10] overflow-hidden rounded-[0.35rem] bg-white">{children}</div>
      </div>
      {/* base */}
      <div className="relative mx-auto h-[14px] w-full rounded-b-[1.1rem] rounded-t-[3px] bg-gradient-to-b from-[#e7e8ea] via-[#d4d6d9] to-[#a9adb2] shadow-[0_18px_30px_-18px_rgba(16,24,40,0.55)]">
        <span className="absolute left-1/2 top-0 h-[5px] w-[14%] -translate-x-1/2 rounded-b-lg bg-[#b9bdc2]" aria-hidden="true" />
      </div>
    </div>
  );
}

/** A dark code window, like a terminal or editor. */
export function CodeWindow({
  children,
  title,
  className = '',
}: {
  readonly children: ReactNode;
  readonly title: string;
  readonly className?: string;
}) {
  return (
    <div className={`overflow-hidden rounded-2xl bg-[#0d1210] shadow-[0_30px_70px_-30px_rgba(0,0,0,0.6)] ring-1 ring-white/10 ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-xs text-white/40">{title}</span>
      </div>
      <div className="p-5 font-mono text-[12px] leading-relaxed sm:text-[13px]">{children}</div>
    </div>
  );
}
