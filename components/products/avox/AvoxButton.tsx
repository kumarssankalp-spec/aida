import Link from 'next/link';
import type { MouseEventHandler, ReactNode } from 'react';

/*
 * The one button of the Avox product page and the Products dropdown: AIDA's
 * own pill with a circled arrow in front (as on AIDA's home page), in Avox
 * green. Small motion only, all CSS: on hover the circle's colour spreads out
 * from behind the arrow until it fills the whole button, while the button
 * lifts a touch; on press it sinks in. The arrow itself stays still.
 *
 * solid   dark green, filling with a brighter green
 * outline quiet, filling with dark green
 * onDark  white (for dark cards), filling with brighter green
 */

type Variant = 'solid' | 'outline' | 'onDark';
type Size = 'sm' | 'md';

const VARIANTS: Record<Variant, { button: string; fill: string; arrow: string }> = {
  solid: {
    button: 'border-[#1c3b2a] bg-[#1c3b2a] text-white hover:border-[#2f7d56]',
    fill: 'bg-[#2f7d56]',
    arrow: 'text-white',
  },
  outline: {
    button: 'border-black/10 bg-white/80 text-[#101828] backdrop-blur hover:border-[#1c3b2a] hover:text-white',
    fill: 'bg-[#1c3b2a]',
    arrow: 'text-white',
  },
  onDark: {
    button: 'border-white bg-white text-[#1c3b2a] hover:text-white',
    fill: 'bg-[#2f7d56]',
    arrow: 'text-white',
  },
};

const SIZES: Record<Size, { button: string; circle: string; arrow: string }> = {
  sm: { button: 'gap-2 py-1 pl-1 pr-4 text-sm', circle: 'h-6 w-6', arrow: 'h-3 w-3' },
  md: { button: 'gap-3 py-1.5 pl-1.5 pr-6 text-base', circle: 'h-9 w-9', arrow: 'h-4 w-4' },
};

function Arrow({ className }: { readonly className: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-5-5l5 5-5 5" />
    </svg>
  );
}

export function AvoxButton({
  href,
  children,
  variant = 'solid',
  size = 'md',
  external = false,
  className = '',
  onClick,
  ariaLabel,
}: {
  readonly href: string;
  readonly children: ReactNode;
  readonly variant?: Variant;
  readonly size?: Size;
  /** Opens in a new tab (the Avox site, docs). */
  readonly external?: boolean;
  readonly className?: string;
  readonly onClick?: MouseEventHandler<HTMLAnchorElement>;
  readonly ariaLabel?: string;
}) {
  const v = VARIANTS[variant];
  const s = SIZES[size];
  const classes = `group/avbtn relative isolate inline-flex w-fit shrink-0 items-center overflow-hidden rounded-full border-2 font-medium transition-[border-color,color,transform,box-shadow] duration-500 ease-out hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-14px_rgba(28,59,42,0.55)] active:translate-y-0 active:scale-[0.96] active:duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2f7d56] focus-visible:ring-offset-2 ${v.button} ${s.button} ${className}`;
  const inner = (
    <>
      <span className={`relative flex shrink-0 items-center justify-center ${s.circle}`} aria-hidden="true">
        {/* the circle's colour, which spreads to fill the button on hover */}
        <span
          className={`absolute inset-0 rounded-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/avbtn:scale-[14] group-active/avbtn:scale-[13] motion-reduce:transition-none ${v.fill}`}
        />
        <Arrow className={`relative ${s.arrow} ${v.arrow}`} />
      </span>
      <span className="relative whitespace-nowrap">{children}</span>
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} onClick={onClick} aria-label={ariaLabel}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} onClick={onClick} aria-label={ariaLabel}>
      {inner}
    </Link>
  );
}
