import styles from "./CoexistenceIcons.module.css";

/*
 * Small animated line icons for the three points under "Keep the WhatsApp
 * Business app you know" (your number, your app, your chat history).
 * Server-rendered SVG, drawn in currentColor; the motion is CSS only
 * (CoexistenceIcons.module.css) and pauses off screen inside
 * `PlayWhenVisible`. Decorative: the point's own heading says what it is.
 */

const SVG = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

type IconProps = { readonly className?: string };

/** A handset that rings, with signal arcs. */
export function NumberIcon({ className = "" }: IconProps) {
  return (
    <svg {...SVG} className={`${styles.icon} ${className}`}>
      <path
        className={styles.ring}
        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
      />
      <path className={styles.arc} d="M15.05 5A5 5 0 0 1 19 8.95" />
      <path className={`${styles.arc} ${styles.arcFar}`} d="M15.05 1A9 9 0 0 1 23 8.94" />
    </svg>
  );
}

/** A phone with a message bubble popping up, typing dots inside. */
export function AppIcon({ className = "" }: IconProps) {
  return (
    <svg {...SVG} className={`${styles.icon} ${className}`}>
      <rect x="5" y="2" width="14" height="20" rx="2.5" />
      <path d="M10.5 18.5h3" />
      <g className={styles.bubble}>
        <path d="M8 6.5h8a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-5.5l-2 1.75V12.5H8a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z" />
        <circle className={styles.dot} cx="9.75" cy="9.5" r="0.65" fill="currentColor" stroke="none" />
        <circle className={`${styles.dot} ${styles.dot2}`} cx="12" cy="9.5" r="0.65" fill="currentColor" stroke="none" />
        <circle className={`${styles.dot} ${styles.dot3}`} cx="14.25" cy="9.5" r="0.65" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}

/** A history clock: the arrow draws back round while the hand turns. */
export function HistoryIcon({ className = "" }: IconProps) {
  return (
    <svg {...SVG} className={`${styles.icon} ${className}`}>
      <path className={styles.history} pathLength={100} d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
      <path className={styles.hand} d="M12 12V7.5" />
      <path d="M12 12l3.25 1.9" />
    </svg>
  );
}
