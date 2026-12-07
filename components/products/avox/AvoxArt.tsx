import type { CSSProperties } from 'react';
import styles from './AvoxArt.module.css';

/*
 * Vector illustrations for the Avox product page. Plain server-rendered SVG
 * in Avox's colours; all motion is CSS (AvoxArt.module.css) and pauses off
 * screen inside PlayWhenVisible. Decorative: each card's own heading says
 * what it shows.
 */

const G = '#2f7d56';
const GD = '#1c3b2a';
const GL = '#d7e9dd';
const C = '#d47c62';
const LINE = '#e5e7eb';
const SOFT = '#f3f4f6';
const MUTED = '#99a1af';

/** Inline CSS custom properties for a delay / duration / travel path. */
function v(vars: { d?: number; dur?: number; travel?: number; path?: string }): CSSProperties {
  const style: Record<string, string> = {};
  if (vars.d !== undefined) style['--d'] = `${vars.d}s`;
  if (vars.dur !== undefined) style['--dur'] = `${vars.dur}s`;
  if (vars.travel !== undefined) style['--travel'] = `${vars.travel}px`;
  if (vars.path) style.offsetPath = `path('${vars.path}')`;
  return style as CSSProperties;
}

const svgProps = {
  xmlns: 'http://www.w3.org/2000/svg',
  'aria-hidden': true,
  focusable: false,
  className: styles.art,
} as const;

/* ------------------------------------------------------------------ */
/* Hero: the phone app and the Avox inbox showing the same chat.       */
/* ------------------------------------------------------------------ */

const SYNC_PATH = 'M236 214 C 262 214 272 176 302 176';

export function HeroSync() {
  const loop = 7;
  return (
    <svg {...svgProps} viewBox="0 0 720 400">
      <defs>
        <filter id="avx-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#101828" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* Phone: the WhatsApp Business app */}
      <g className={styles.float} style={v({ d: 0 })}>
        <rect x="40" y="36" width="192" height="336" rx="32" fill="#fff" stroke={LINE} filter="url(#avx-shadow)" />
        <rect x="40" y="36" width="192" height="64" rx="32" fill={GD} />
        <rect x="40" y="76" width="192" height="24" fill={GD} />
        <rect x="114" y="46" width="44" height="6" rx="3" fill="#ffffff" opacity="0.25" />
        <circle cx="70" cy="80" r="11" fill={GL} />
        <rect x="88" y="73" width="70" height="6" rx="3" fill="#fff" opacity="0.9" />
        <rect x="88" y="84" width="44" height="5" rx="2.5" fill="#fff" opacity="0.5" />

        <g className={styles.pop} style={v({ d: 0.2, dur: loop })}>
          <rect x="56" y="116" width="124" height="28" rx="12" fill={SOFT} />
          <rect x="68" y="127" width="92" height="6" rx="3" fill={MUTED} opacity="0.7" />
        </g>
        <g className={styles.pop} style={{ ...v({ d: 1.4, dur: loop }), transformOrigin: '100% 100%' }}>
          <rect x="96" y="154" width="120" height="28" rx="12" fill={GL} />
          <rect x="108" y="165" width="84" height="6" rx="3" fill={G} opacity="0.55" />
        </g>
        <g className={styles.pop} style={v({ d: 2.6, dur: loop })}>
          <rect x="56" y="192" width="100" height="28" rx="12" fill={SOFT} />
          <rect x="68" y="203" width="68" height="6" rx="3" fill={MUTED} opacity="0.7" />
        </g>
        <g className={styles.pop} style={{ ...v({ d: 3.8, dur: loop }), transformOrigin: '100% 100%' }}>
          <rect x="84" y="230" width="132" height="44" rx="12" fill={GL} />
          <rect x="96" y="242" width="100" height="6" rx="3" fill={G} opacity="0.55" />
          <rect x="96" y="254" width="64" height="6" rx="3" fill={G} opacity="0.4" />
        </g>

        <rect x="54" y="330" width="164" height="28" rx="14" fill={SOFT} />
        <circle cx="202" cy="344" r="9" fill={G} />
      </g>

      {/* Sync line between them */}
      <path d={SYNC_PATH} fill="none" stroke={G} strokeWidth="2" strokeLinecap="round" className={styles.flow} />
      <circle r="4.5" fill={C} className={styles.travel} style={v({ dur: 2.4, path: SYNC_PATH })} />
      <g className={styles.pulse}>
        <circle cx="269" cy="195" r="15" fill="#fff" stroke={G} strokeWidth="2" />
        <path d="M262 195 l5 5 l9 -10" fill="none" stroke={G} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Avox inbox */}
      <g className={styles.float} style={v({ d: 1.2 })}>
        <rect x="302" y="56" width="380" height="300" rx="18" fill="#fff" stroke={LINE} filter="url(#avx-shadow)" />
        <path d="M302 74 a18 18 0 0 1 18 -18 h344 a18 18 0 0 1 18 18 v12 h-380 z" fill="#f9fafb" />
        <circle cx="322" cy="72" r="4" fill="#ff6568" opacity="0.8" />
        <circle cx="336" cy="72" r="4" fill="#fbbf24" opacity="0.8" />
        <circle cx="350" cy="72" r="4" fill={G} opacity="0.8" />
        <line x1="302" y1="86" x2="682" y2="86" stroke={LINE} />

        {/* Sidebar */}
        <rect x="302" y="86" width="48" height="270" fill="#f9fafb" />
        <path d="M302 338 v-252 h48 v270 h-30 a18 18 0 0 1 -18 -18 z" fill="#f9fafb" />
        {[104, 130, 156, 182, 208].map((y, i) => (
          <rect key={y} x="316" y={y} width="20" height="16" rx="5" fill={i === 0 ? G : LINE} />
        ))}

        {/* Chat list */}
        <line x1="462" y1="86" x2="462" y2="356" stroke={LINE} />
        <rect x="358" y="96" width="96" height="16" rx="8" fill={SOFT} />
        <rect x="356" y="122" width="100" height="40" rx="10" fill={GL} />
        {[128, 172, 216, 260].map((y, i) => (
          <g key={y}>
            <circle cx="372" cy={y + 14} r="9" fill={i === 0 ? '#fff' : SOFT} />
            <rect x="388" y={y + 6} width={i === 0 ? 54 : 48} height="5" rx="2.5" fill={i === 0 ? G : MUTED} opacity={i === 0 ? 0.8 : 0.6} />
            <rect x="388" y={y + 16} width="36" height="4" rx="2" fill={MUTED} opacity="0.4" />
          </g>
        ))}
        <circle cx="446" cy="186" r="5" fill={C} className={styles.pulse} />

        {/* Chat pane, same chat a moment later */}
        <rect x="474" y="98" width="90" height="7" rx="3.5" fill="#364153" opacity="0.8" />
        <rect x="474" y="110" width="54" height="5" rx="2.5" fill={G} opacity="0.6" />
        <line x1="462" y1="124" x2="682" y2="124" stroke={LINE} />

        <g className={styles.pop} style={v({ d: 0.7, dur: loop })}>
          <rect x="476" y="136" width="116" height="24" rx="10" fill={SOFT} />
          <rect x="486" y="146" width="84" height="5" rx="2.5" fill={MUTED} opacity="0.7" />
        </g>
        <g className={styles.pop} style={{ ...v({ d: 1.9, dur: loop }), transformOrigin: '100% 100%' }}>
          <rect x="556" y="168" width="112" height="24" rx="10" fill={GL} />
          <rect x="566" y="178" width="80" height="5" rx="2.5" fill={G} opacity="0.55" />
        </g>
        <g className={styles.pop} style={v({ d: 3.1, dur: loop })}>
          <rect x="476" y="200" width="94" height="24" rx="10" fill={SOFT} />
          <rect x="486" y="210" width="62" height="5" rx="2.5" fill={MUTED} opacity="0.7" />
        </g>
        <g className={styles.pop} style={{ ...v({ d: 4.3, dur: loop }), transformOrigin: '100% 100%' }}>
          <rect x="540" y="232" width="128" height="38" rx="10" fill={GL} />
          <rect x="550" y="243" width="96" height="5" rx="2.5" fill={G} opacity="0.55" />
          <rect x="550" y="254" width="60" height="5" rx="2.5" fill={G} opacity="0.4" />
        </g>
        <g className={styles.pop} style={v({ d: 5.0, dur: loop })}>
          <rect x="476" y="282" width="132" height="22" rx="11" fill={C} fillOpacity="0.14" />
          <circle cx="490" cy="293" r="4" fill={C} />
          <rect x="500" y="290" width="92" height="5" rx="2.5" fill={C} opacity="0.8" />
        </g>

        <rect x="474" y="320" width="196" height="24" rx="12" fill={SOFT} />
        <circle cx="656" cy="332" r="8" fill={G} />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Feature cards (viewBox 240 x 150).                                  */
/* ------------------------------------------------------------------ */

export function InboxArt() {
  return (
    <svg {...svgProps} viewBox="0 0 240 150">
      <rect x="8" y="12" width="224" height="30" rx="9" fill={GL} className={styles.slide} />
      {[16, 46, 76, 106].map((y, i) => (
        <g key={y}>
          <circle cx="28" cy={y + 11} r="10" fill={i === 0 ? '#fff' : SOFT} stroke={LINE} />
          <rect x="46" y={y + 4} width={[96, 80, 104, 72][i]} height="6" rx="3" fill="#364153" opacity="0.7" />
          <rect x="46" y={y + 14} width={[64, 92, 56, 84][i]} height="5" rx="2.5" fill={MUTED} opacity="0.55" />
          <rect x="190" y={y + 4} width="22" height="5" rx="2.5" fill={MUTED} opacity="0.45" />
        </g>
      ))}
      <g className={styles.pulse} style={v({ d: 0.4 })}>
        <circle cx="206" cy="63" r="7" fill={C} />
        <text x="206" y="66" textAnchor="middle" fontSize="8" fontWeight="700" fill="#fff">2</text>
      </g>
      {/* who's replying */}
      <g className={styles.pop} style={v({ d: 0.8, dur: 6 })}>
        <rect x="150" y="96" width="62" height="18" rx="9" fill={G} />
        <circle cx="161" cy="105" r="4.5" fill={GL} />
        <rect x="170" y="103" width="34" height="4" rx="2" fill="#fff" opacity="0.9" />
      </g>
    </svg>
  );
}

const AUTO_PATH = 'M70 64 L170 64';

export function AutomationArt() {
  return (
    <svg {...svgProps} viewBox="0 0 240 150">
      <path d={AUTO_PATH} stroke={LINE} strokeWidth="2" />
      <path d="M120 86 V112" stroke={LINE} strokeWidth="2" />
      <path d={AUTO_PATH} stroke={G} strokeWidth="2" fill="none" className={styles.flow} />
      <circle r="4" fill={C} className={styles.travel} style={v({ dur: 3.6, path: AUTO_PATH })} />

      {/* Trigger: a message comes in */}
      <rect x="14" y="46" width="56" height="36" rx="11" fill={G} className={styles.lit} style={v({ d: 0 })} stroke={G} strokeWidth="1.5" />
      <path d="M30 58 h24 a3 3 0 0 1 3 3 v8 a3 3 0 0 1 -3 3 h-15 l-5 4 v-4 h-4 a3 3 0 0 1 -3 -3 v-8 a3 3 0 0 1 3 -3 z" fill="none" stroke={GD} strokeWidth="1.5" strokeLinejoin="round" />

      {/* Check */}
      <rect x="104" y="48" width="32" height="32" rx="6" transform="rotate(45 120 64)" fill={G} className={styles.lit} style={v({ d: 1.2 })} stroke={G} strokeWidth="1.5" />
      <text x="120" y="68" textAnchor="middle" fontSize="12" fontWeight="700" fill={GD}>?</text>

      {/* Action: reply sent */}
      <rect x="170" y="46" width="56" height="36" rx="11" fill={G} className={styles.lit} style={v({ d: 2.4 })} stroke={G} strokeWidth="1.5" />
      <path d="M188 64 l6 6 l12 -12" fill="none" stroke={GD} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Other branch: wait, then follow up */}
      <rect x="94" y="112" width="52" height="24" rx="12" fill="#fff" stroke={LINE} />
      <circle cx="108" cy="124" r="5" fill="none" stroke={C} strokeWidth="1.5" />
      <path d="M108 121 v3 l2 1.5" stroke={C} strokeWidth="1.5" strokeLinecap="round" />
      <rect x="118" y="122" width="20" height="4" rx="2" fill={MUTED} />
    </svg>
  );
}

export function BroadcastArt() {
  const people = Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI * 2 * i) / 6 - Math.PI / 2;
    return { x: 120 + Math.cos(a) * 92, y: 75 + Math.sin(a) * 54 };
  });
  return (
    <svg {...svgProps} viewBox="0 0 240 150">
      {people.map((p, i) => (
        <line key={`l${i}`} x1="120" y1="75" x2={p.x} y2={p.y} stroke={G} strokeOpacity="0.5" strokeWidth="1.5" className={styles.flow} />
      ))}
      {[0, 1, 2].map((i) => (
        <circle key={i} cx="120" cy="75" r="20" fill="none" stroke={G} strokeWidth="1.5" className={styles.ripple} style={v({ d: i })} />
      ))}
      <circle cx="120" cy="75" r="20" fill={G} />
      <path d="M111 71 h5 l9 -6 v20 l-9 -6 h-5 z" fill="#fff" />
      <path d="M128 70 a7 7 0 0 1 0 10" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      {people.map((p, i) => (
        <g key={`p${i}`}>
          <circle cx={p.x} cy={p.y} r="12" fill="#fff" stroke={LINE} />
          <circle cx={p.x} cy={p.y - 3} r="3.5" fill={MUTED} opacity="0.6" />
          <path d={`M${p.x - 6} ${p.y + 7} a6 5 0 0 1 12 0`} fill={MUTED} opacity="0.6" />
          <circle cx={p.x + 9} cy={p.y - 9} r="5.5" fill={G} className={styles.pop} style={v({ d: 0.5 + i * 0.35, dur: 6 })} />
          <path
            d={`M${p.x + 6.5} ${p.y - 9} l2 2 l3.5 -4`}
            fill="none"
            stroke="#fff"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={styles.pop}
            style={v({ d: 0.5 + i * 0.35, dur: 6 })}
          />
        </g>
      ))}
    </svg>
  );
}

// A fixed QR-like pattern (7 x 7), 1 = filled. Corners are drawn as finder squares.
const QR = [
  '0001000',
  '0010100',
  '1101011',
  '0110110',
  '1011101',
  '0001011',
  '0010110',
];

export function SmartLinkArt() {
  const cell = 10;
  const ox = 26;
  const oy = 26;
  const finder = (x: number, y: number) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width="26" height="26" rx="5" fill="none" stroke={GD} strokeWidth="4" />
      <rect x={x + 8} y={y + 8} width="10" height="10" rx="2" fill={GD} />
    </g>
  );
  return (
    <svg {...svgProps} viewBox="0 0 240 150">
      <rect x="14" y="14" width="122" height="122" rx="16" fill="#fff" stroke={LINE} />
      {QR.flatMap((row, r) =>
        row.split('').map((bit, c) => {
          const inFinder = (r < 3 && c < 3) || (r < 3 && c > 3) || (r > 3 && c < 3);
          if (bit !== '1' || inFinder) return null;
          return <rect key={`${r}-${c}`} x={ox + c * 14} y={oy + r * 14} width={cell} height={cell} rx="2" fill={G} />;
        })
      )}
      {finder(ox, oy)}
      {finder(ox + 72, oy)}
      {finder(ox, oy + 72)}
      <rect x="20" y="24" width="110" height="3" rx="1.5" fill={C} className={styles.scan} style={v({ travel: 100 })} />

      {/* The chat it opens */}
      <path d="M144 75 h12" stroke={G} strokeWidth="2" strokeLinecap="round" className={styles.flow} />
      <rect x="160" y="34" width="66" height="84" rx="14" fill="#fff" stroke={LINE} />
      <rect x="160" y="34" width="66" height="18" rx="14" fill={GD} />
      <rect x="160" y="44" width="66" height="8" fill={GD} />
      <g className={styles.pop} style={{ ...v({ d: 0.6, dur: 5 }), transformOrigin: '100% 100%' }}>
        <rect x="174" y="62" width="44" height="18" rx="7" fill={GL} />
        <rect x="180" y="69" width="30" height="4" rx="2" fill={G} opacity="0.6" />
      </g>
      <g className={styles.pop} style={v({ d: 1.6, dur: 5 })}>
        <rect x="168" y="86" width="40" height="18" rx="7" fill={SOFT} />
        <rect x="174" y="93" width="26" height="4" rx="2" fill={MUTED} opacity="0.7" />
      </g>
    </svg>
  );
}

export function FlowFormArt() {
  return (
    <svg {...svgProps} viewBox="0 0 240 150">
      <rect x="44" y="10" width="152" height="130" rx="16" fill="#fff" stroke={LINE} />
      <rect x="60" y="24" width="70" height="7" rx="3.5" fill="#364153" opacity="0.8" />
      {[42, 66, 90].map((y, i) => (
        <g key={y}>
          <rect x="60" y={y} width="120" height="16" rx="5" fill={SOFT} />
          <rect x="60" y={y} width={[96, 72, 108][i]} height="16" rx="5" fill={GL} className={styles.fill} style={v({ d: i * 0.5 })} />
        </g>
      ))}
      <rect x="60" y="114" width="120" height="16" rx="8" fill={G} />
      <rect x="102" y="120" width="36" height="4" rx="2" fill="#fff" opacity="0.9" />
      <g className={styles.pop} style={v({ d: 1.8, dur: 5 })}>
        <circle cx="196" cy="24" r="13" fill={G} />
      </g>
      <path d="M190 24 l4 4 l8 -8" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={styles.tick} style={v({ d: 0.2 })} />
    </svg>
  );
}

const PAY_PATH = 'M100 112 C 130 112 140 80 158 80';

export function ShopArt() {
  return (
    <svg {...svgProps} viewBox="0 0 240 150">
      <rect x="20" y="14" width="96" height="122" rx="14" fill="#fff" stroke={LINE} />
      <rect x="30" y="24" width="76" height="52" rx="9" fill={GL} />
      <path d="M56 42 h24 l-3 22 h-18 z" fill={G} opacity="0.85" />
      <path d="M62 42 a6 6 0 0 1 12 0" fill="none" stroke={GD} strokeWidth="2" />
      <rect x="30" y="84" width="54" height="6" rx="3" fill="#364153" opacity="0.75" />
      <rect x="30" y="95" width="30" height="6" rx="3" fill={C} />
      <rect x="30" y="106" width="70" height="20" rx="10" fill={G} />
      <rect x="52" y="114" width="26" height="4" rx="2" fill="#fff" />

      <path d={PAY_PATH} fill="none" stroke={G} strokeWidth="1.8" className={styles.flow} />
      <circle r="4" fill={C} className={styles.travel} style={v({ dur: 2.8, path: PAY_PATH })} />

      <rect x="158" y="38" width="66" height="84" rx="12" fill="#fff" stroke={LINE} />
      <rect x="168" y="50" width="34" height="5" rx="2.5" fill="#364153" opacity="0.7" />
      <rect x="168" y="62" width="46" height="4" rx="2" fill={MUTED} opacity="0.5" />
      <rect x="168" y="72" width="40" height="4" rx="2" fill={MUTED} opacity="0.5" />
      <g className={styles.pop} style={v({ d: 1.4, dur: 5.6 })}>
        <rect x="168" y="92" width="46" height="18" rx="9" fill={G} />
        <path d="M176 101 l3 3 l6 -6" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="190" y="99" width="18" height="4" rx="2" fill="#fff" />
      </g>
    </svg>
  );
}

const ROW_PATH = 'M30 26 C 30 60 60 92 84 104';

/** Live tables: a chat's answers land in a table as a new row, on their own. */
export function TablesArt() {
  const cols = [96, 148, 196];
  return (
    <svg {...svgProps} viewBox="0 0 240 150">
      {/* the chat the answers come from */}
      <rect x="10" y="8" width="40" height="26" rx="9" fill={GL} />
      <path d="M22 17 h16 M22 23 h10" stroke={G} strokeWidth="2.2" strokeLinecap="round" />
      <path d={ROW_PATH} fill="none" stroke={G} strokeOpacity="0.55" strokeWidth="1.6" className={styles.flow} />
      <circle r="3.5" fill={C} className={styles.travel} style={v({ dur: 3.2, path: ROW_PATH })} />

      {/* the table */}
      <rect x="66" y="12" width="166" height="128" rx="12" fill="#fff" stroke={LINE} />
      <path d="M66 36 H232" stroke={LINE} />
      <rect x="78" y="21" width="30" height="6" rx="3" fill="#364153" opacity="0.75" />
      <rect x="138" y="21" width="26" height="6" rx="3" fill="#364153" opacity="0.75" />
      <rect x="186" y="21" width="30" height="6" rx="3" fill="#364153" opacity="0.75" />
      {[44, 66].map((y, r) => (
        <g key={y}>
          <circle cx="84" cy={y + 7} r="5" fill={SOFT} stroke={LINE} />
          <rect x={cols[0]} y={y + 4} width={[30, 24][r]} height="5" rx="2.5" fill={MUTED} opacity="0.6" />
          <rect x={cols[1] - 10} y={y + 4} width="28" height="5" rx="2.5" fill={MUTED} opacity="0.5" />
          <rect x={cols[2] - 10} y={y + 1} width="32" height="12" rx="6" fill={r === 0 ? GL : '#fbe9e2'} />
          <rect x={cols[2] - 4} y={y + 5} width="20" height="4" rx="2" fill={r === 0 ? G : C} opacity="0.8" />
          <path d={`M66 ${y + 18} H232`} stroke={LINE} strokeOpacity="0.7" />
        </g>
      ))}
      {/* the new row, written by the chat */}
      <g className={styles.pop} style={v({ d: 2.6, dur: 6.4 })}>
        <rect x="70" y="88" width="158" height="20" rx="6" fill={GL} fillOpacity="0.55" />
        <circle cx="84" cy="98" r="5" fill={G} />
        <rect x={cols[0]} y="95" width="34" height="5" rx="2.5" fill={GD} opacity="0.75" />
        <rect x={cols[1] - 10} y="95" width="22" height="5" rx="2.5" fill={GD} opacity="0.55" />
        <rect x={cols[2] - 10} y="92" width="32" height="12" rx="6" fill={G} />
        <path d={`M${cols[2] - 2} 98 l3 3 l6 -6`} fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* a formula cell totting up */}
      <rect x="78" y="118" width="60" height="14" rx="7" fill={SOFT} />
      <text x="86" y="128" fontSize="8" fontWeight="700" fill={G}>
        fx
      </text>
      <rect x="98" y="123" width="32" height="4" rx="2" fill={G} className={styles.fill} style={v({ d: 3 })} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* How it works: three tiny step marks (viewBox 64 x 64).              */
/* ------------------------------------------------------------------ */

export function StepConnectArt() {
  return (
    <svg {...svgProps} viewBox="0 0 64 64">
      <rect x="8" y="10" width="22" height="40" rx="6" fill="#fff" stroke={G} strokeWidth="2" />
      <rect x="38" y="16" width="20" height="28" rx="5" fill={GL} stroke={G} strokeWidth="2" />
      <path d="M30 30 h8" stroke={C} strokeWidth="2.5" strokeLinecap="round" className={styles.flow} />
      <circle cx="19" cy="44" r="2" fill={G} />
    </svg>
  );
}

export function StepTeamArt() {
  return (
    <svg {...svgProps} viewBox="0 0 64 64">
      {[
        [20, 26],
        [44, 26],
        [32, 40],
      ].map(([x, y], i) => (
        <g key={`${x}-${y}`} className={styles.pop} style={v({ d: i * 0.4, dur: 5 })}>
          <circle cx={x} cy={y} r="9" fill={i === 2 ? G : GL} stroke={G} strokeWidth="2" />
        </g>
      ))}
    </svg>
  );
}

export function StepGrowArt() {
  return (
    <svg {...svgProps} viewBox="0 0 64 64">
      <path d="M10 50 H54" stroke={LINE} strokeWidth="2" strokeLinecap="round" />
      {[
        [16, 40],
        [28, 32],
        [40, 24],
      ].map(([x, h], i) => (
        <rect key={x} x={x - 4} y={50 - (50 - h)} width="8" height={50 - h} rx="2" fill={i === 2 ? G : GL} stroke={G} strokeWidth="1.5" />
      ))}
      <path d="M12 34 L28 24 L40 18 L52 10" fill="none" stroke={C} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={styles.flow} />
    </svg>
  );
}
