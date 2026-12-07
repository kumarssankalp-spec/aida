import type { CSSProperties, ReactNode } from 'react';
import styles from './AvoxArt.module.css';
import { AvoxBlobatar, type MoodName, type ShapeName } from './AvoxBlobatar';

/*
 * The screens shown inside the device frames on the Avox page: the
 * WhatsApp Business app on a phone and the Avox inbox on a laptop, showing
 * the same chat. Messages appear in turn on a loop (CSS only, paused off
 * screen by PlayWhenVisible, still under reduced motion). Names and orders
 * are made up for the picture.
 */

const LOOP = 10;

function popStyle(d: number, origin: 'left' | 'right' = 'left'): CSSProperties {
  return {
    ['--d' as string]: `${d}s`,
    ['--dur' as string]: `${LOOP}s`,
    transformOrigin: origin === 'left' ? '0% 100%' : '100% 100%',
  } as CSSProperties;
}

function Ticks({ read = true }: { readonly read?: boolean }) {
  return (
    <svg viewBox="0 0 16 11" className={`ml-1 inline h-[9px] w-[13px] ${read ? 'text-[#53bdeb]' : 'text-[#8696a0]'}`} aria-hidden="true">
      <path d="M1 6l3 3 6-7M6 8.5l.5.5 6-7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Bubble({
  side,
  d,
  time,
  children,
  tone = 'wa',
}: {
  readonly side: 'in' | 'out';
  readonly d: number;
  readonly time: string;
  readonly children: ReactNode;
  readonly tone?: 'wa' | 'avox';
}) {
  const out = side === 'out';
  const outBg = tone === 'wa' ? 'bg-[#d9fdd3]' : 'bg-[#e3f1e8]';
  return (
    <div className={`${styles.pop} flex ${out ? 'justify-end' : 'justify-start'}`} style={popStyle(d, out ? 'right' : 'left')}>
      <div
        className={`max-w-[82%] rounded-[10px] px-2.5 py-1.5 text-[10.5px] leading-snug text-[#111b21] shadow-[0_1px_0.5px_rgba(11,20,26,0.13)] ${
          out ? `${outBg} rounded-tr-[3px]` : 'bg-white rounded-tl-[3px]'
        }`}
      >
        {children}
        <span className="float-right ml-2 mt-1 flex items-center text-[8px] text-[#667781]">
          {time}
          {out ? <Ticks /> : null}
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Phone: the WhatsApp Business app, as the business sees it.          */
/* ------------------------------------------------------------------ */

export function PhoneChatScreen() {
  return (
    <div className="flex h-full flex-col bg-[#efeae2]">
      {/* status bar */}
      <div className="flex items-center justify-between bg-white px-6 pt-3.5 pb-1 text-[10px] font-semibold text-black">
        <span>9:41</span>
        <span className="flex items-center gap-1">
          <span className="h-2 w-3 rounded-[2px] border border-black/70" />
        </span>
      </div>
      {/* chat header */}
      <div className="flex items-center gap-2 border-b border-black/5 bg-white px-3 pt-3 pb-2">
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#1c3b2a]" aria-hidden="true">
          <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <AvoxBlobatar name="priya.sharma" size={26} mood="happy" />
        <div className="min-w-0 leading-tight">
          <p className="truncate text-[11px] font-semibold text-[#111b21]">Priya Sharma</p>
          <p className="text-[8.5px] text-[#667781]">online</p>
        </div>
      </div>
      {/* messages */}
      <div
        className="flex flex-1 flex-col justify-end gap-1.5 px-2.5 pb-2"
        style={{
          backgroundImage: 'radial-gradient(rgba(17,27,33,0.05) 1px, transparent 1px)',
          backgroundSize: '10px 10px',
        }}
      >
        <div className="mx-auto mb-1 rounded-md bg-white/90 px-2 py-0.5 text-[8px] font-medium text-[#54656f]">TODAY</div>
        <Bubble side="in" d={0.3} time="10:02">
          Hi! Is the indigo kurta still in stock?
        </Bubble>
        <Bubble side="out" d={1.6} time="10:02">
          Yes, in M and L. Shall I keep one for you?
        </Bubble>
        <Bubble side="in" d={3.0} time="10:03">
          M please. Can I pay here?
        </Bubble>
        <Bubble side="out" d={4.4} time="10:03">
          <span className="block">Order #1042 is ready.</span>
          <span className="mt-1 flex items-center justify-center rounded-md bg-white/70 py-1 text-[10px] font-semibold text-[#1c3b2a]">
            Pay ₹1,499
          </span>
        </Bubble>
        <Bubble side="in" d={6.0} time="10:05">
          Paid! Thank you
        </Bubble>
      </div>
      {/* composer */}
      <div className="flex items-center gap-1.5 bg-[#f0f2f5] px-2 py-2">
        <div className="h-6 flex-1 rounded-full bg-white" />
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1c3b2a]">
          <svg viewBox="0 0 24 24" className="h-3 w-3 text-white" aria-hidden="true">
            <path d="M4 12l16-8-6 16-2.5-6.5z" fill="currentColor" />
          </svg>
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Laptop: the Avox inbox with the same chat.                           */
/* ------------------------------------------------------------------ */

const CHATS: readonly { name: string; seed: string; last: string; time: string; mood: MoodName; shape: ShapeName; unread?: number; tag?: string }[] = [
  { name: 'Priya Sharma', seed: 'priya.sharma', last: 'Paid! Thank you', time: '10:05', mood: 'happy', shape: 'round', tag: 'Paid' },
  { name: 'Rahul Verma', seed: 'rahul.verma', last: 'Do you deliver to Pune?', time: '9:58', mood: 'thinking', shape: 'boxy', unread: 2 },
  { name: 'Ananya Iyer', seed: 'ananya.iyer', last: 'Booked for Saturday 4 pm', time: '9:41', mood: 'love', shape: 'cloud' },
  { name: 'Kabir Singh', seed: 'kabir.singh', last: 'Still waiting on the size chart', time: '9:12', mood: 'unsure', shape: 'hexagon', unread: 1 },
  { name: 'Meera Nair', seed: 'meera.nair', last: 'Okay, will check later', time: 'Yesterday', mood: 'sleepy', shape: 'droplet' },
];

function NavDot({ active = false }: { readonly active?: boolean }) {
  return <span className={`block h-[18px] w-[18px] rounded-[6px] ${active ? 'bg-[#1c3b2a]' : 'bg-black/[0.07]'}`} />;
}

export function InboxScreen() {
  return (
    <div className="flex h-full bg-white text-[#101828]">
      {/* sidebar */}
      <div className="flex w-[7%] flex-col items-center gap-3 border-r border-black/[0.06] bg-[#fafafa] pt-3">
        <span className="mb-1 block h-[18px] w-[18px] rounded-[6px] bg-[url('/products/avox/logo.png')] bg-contain bg-center bg-no-repeat" />
        <NavDot active />
        <NavDot />
        <NavDot />
        <NavDot />
        <NavDot />
      </div>

      {/* chat list */}
      <div className="flex w-[33%] flex-col border-r border-black/[0.06]">
        <div className="px-3 pt-3 pb-2">
          <p className="text-[11px] font-semibold">Inbox</p>
          <div className="mt-2 h-5 rounded-md bg-black/[0.04]" />
          <div className="mt-2 flex gap-1">
            {['All', 'Mine', 'Waiting'].map((c, i) => (
              <span key={c} className={`rounded-full px-2 py-0.5 text-[7.5px] font-medium ${i === 0 ? 'bg-[#1c3b2a] text-white' : 'bg-black/[0.05] text-[#4a5565]'}`}>
                {c}
              </span>
            ))}
          </div>
        </div>
        <div className="flex-1 overflow-hidden">
          {CHATS.map((c, i) => (
            <div key={c.seed} className={`flex items-center gap-2 px-3 py-[7px] ${i === 0 ? 'bg-[#eef6f1]' : ''}`}>
              <AvoxBlobatar name={c.seed} size={24} mood={c.mood} shape={c.shape} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <p className="truncate text-[9px] font-semibold">{c.name}</p>
                  <span className="text-[7px] text-[#6a7282]">{c.time}</span>
                </div>
                <div className="flex items-center justify-between gap-1">
                  <p className="truncate text-[8px] text-[#6a7282]">{c.last}</p>
                  {c.unread ? (
                    <span className="flex h-3 min-w-3 items-center justify-center rounded-full bg-[#d47c62] px-1 text-[6.5px] font-bold text-white">{c.unread}</span>
                  ) : c.tag ? (
                    <span className="rounded-full bg-[#2f7d56]/12 px-1.5 text-[6.5px] font-semibold text-[#2f7d56]">{c.tag}</span>
                  ) : null}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* chat pane */}
      <div className="flex flex-1 flex-col">
        <div className="flex items-center justify-between border-b border-black/[0.06] px-3 py-2">
          <div className="flex items-center gap-2">
            <AvoxBlobatar name="priya.sharma" size={20} mood="happy" />
            <div className="leading-tight">
              <p className="text-[9.5px] font-semibold">Priya Sharma</p>
              <p className="text-[7px] text-[#2f7d56]">From smart link: Instagram bio</p>
            </div>
          </div>
          <span className="rounded-full border border-black/10 px-2 py-0.5 text-[7px] font-medium text-[#4a5565]">Assigned to Asha</span>
        </div>
        <div className="flex flex-1 flex-col justify-end gap-1.5 bg-[#fbfbfa] px-3 pb-2">
          <Bubble side="in" d={0.8} time="10:02" tone="avox">
            Hi! Is the indigo kurta still in stock?
          </Bubble>
          <Bubble side="out" d={2.1} time="10:02" tone="avox">
            Yes, in M and L. Shall I keep one for you?
          </Bubble>
          <Bubble side="in" d={3.5} time="10:03" tone="avox">
            M please. Can I pay here?
          </Bubble>
          <Bubble side="out" d={4.9} time="10:03" tone="avox">
            Order #1042 is ready. Pay ₹1,499
          </Bubble>
          <div className={`${styles.pop} flex justify-center`} style={popStyle(5.6)}>
            <span className="flex items-center gap-1 rounded-full bg-[#d47c62]/12 px-2 py-0.5 text-[7.5px] font-semibold text-[#9c5140]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#d47c62]" />
              Automation: payment link sent
            </span>
          </div>
          <Bubble side="in" d={6.5} time="10:05" tone="avox">
            Paid! Thank you
          </Bubble>
          <div className={`${styles.pop} flex justify-center`} style={popStyle(7.1)}>
            <span className="flex items-center gap-1 rounded-full bg-[#2f7d56]/12 px-2 py-0.5 text-[7.5px] font-semibold text-[#1e5236]">
              ✓ Order #1042 paid
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1.5 border-t border-black/[0.06] px-3 py-1.5">
          <div className="h-5 flex-1 rounded-md bg-black/[0.04]" />
          <span className="h-5 w-5 rounded-md bg-[#1c3b2a]" />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Pillar mockups                                                       */
/* ------------------------------------------------------------------ */

/** Avox AI: a rule in plain words, and the chat it answers. */
export function AiRuleMock({ dark = true }: { readonly dark?: boolean }) {
  const card = dark ? 'bg-white/[0.06] ring-1 ring-white/10 text-white' : 'bg-white ring-1 ring-black/[0.08] text-[#101828]';
  const muted = dark ? 'text-white/55' : 'text-[#6a7282]';
  const steps = [
    { k: 'When', v: 'A message mentions "price"', c: '#d47c62' },
    { k: 'Then', v: 'Send the Price list template', c: '#56a077' },
    { k: 'And', v: 'Tag the chat "Interested"', c: '#86bb9c' },
  ];
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className={`rounded-2xl p-5 ${card}`}>
        <div className="flex items-center gap-2.5">
          <AvoxBlobatar name="avox-ai" size={34} mood="wink" hue={150} animate="always" />
          <div>
            <p className="text-sm font-semibold">Price questions</p>
            <p className={`text-xs ${muted}`}>Avox AI rule · On</p>
          </div>
          <span className="ml-auto h-5 w-9 rounded-full bg-[#2f7d56] p-0.5">
            <span className="block h-4 w-4 translate-x-4 rounded-full bg-white" />
          </span>
        </div>
        <div className="mt-5 space-y-2.5">
          {steps.map((s, i) => (
            <div key={s.k} className={`${styles.pop} flex items-center gap-3 rounded-xl px-3.5 py-3 ${dark ? 'bg-white/[0.05]' : 'bg-[#fafafa]'}`} style={popStyle(0.4 + i * 0.9)}>
              <span className="w-10 text-[11px] font-semibold uppercase tracking-wider" style={{ color: s.c }}>
                {s.k}
              </span>
              <span className="text-[13px]">{s.v}</span>
            </div>
          ))}
        </div>
      </div>
      <div className={`${styles.pop} absolute -bottom-6 -right-2 w-56 rounded-2xl rounded-br-md bg-[#d9fdd3] px-3.5 py-2.5 text-[12px] leading-snug text-[#111b21] shadow-xl sm:-right-8`} style={popStyle(3.6, 'right')}>
        Here is our price list. Anything you like?
        <span className="mt-0.5 block text-right text-[9px] text-[#667781]">sent by Avox AI · 10:12</span>
      </div>
    </div>
  );
}

/** A kurta drawn in SVG, used as the ad's product picture. */
function KurtaArt({ className = '', id }: { readonly className?: string; readonly id: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <pattern id={id} width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="1.1" fill="#f6c0b2" opacity="0.75" />
        </pattern>
      </defs>
      <path d="M36 14 L44 10 Q50 17 56 10 L64 14 L84 28 L76 42 L67 36 L69 92 L31 92 L33 36 L24 42 L16 28 Z" fill="#2f7d56" />
      <path d="M36 14 L44 10 Q50 17 56 10 L64 14 L84 28 L76 42 L67 36 L69 92 L31 92 L33 36 L24 42 L16 28 Z" fill={`url(#${id})`} />
      <path d="M50 16 V44" stroke="#d7e9dd" strokeWidth="1.6" strokeLinecap="round" />
      {[22, 30, 38].map((y) => (
        <circle key={y} cx="50" cy={y} r="1.5" fill="#d7e9dd" />
      ))}
      <path d="M31 84 H69" stroke="#d47c62" strokeWidth="3" />
    </svg>
  );
}

function WhatsAppGlyph({ className = '' }: { readonly className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2.2a9.7 9.7 0 0 0-8.3 14.7L2.3 21.8l5-1.3A9.7 9.7 0 1 0 12 2.2zm0 17.6a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.8zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .1-1.2c0-.2-.2-.2-.4-.3z"
      />
    </svg>
  );
}

/** Smart ads: a sponsored post whose WhatsApp button opens a chat that carries the ad. */
export function AdMock({ idPrefix = 'avox-ad' }: { readonly idPrefix?: string } = {}) {
  return (
    <div className="relative mx-auto aspect-[448/330] w-full max-w-md">
      {/* the ad, as it shows in the feed */}
      <div className="absolute left-0 top-0 w-[56%] overflow-hidden rounded-2xl bg-white shadow-[0_28px_60px_-30px_rgba(16,24,40,0.4)] ring-1 ring-black/[0.07]">
        <div className="flex items-center gap-2 px-3 py-2.5">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1c3b2a] text-[9px] font-bold text-[#f6c0b2]">IT</span>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-[11px] font-semibold text-[#101828]">Indigo Threads</p>
            <p className="text-[9px] text-[#6a7282]">Sponsored</p>
          </div>
          <span className="ml-auto text-[13px] leading-none text-[#99a1af]">···</span>
        </div>
        <div className="relative aspect-[5/4] overflow-hidden bg-[linear-gradient(160deg,#fbe9e2_0%,#f6ddd2_45%,#e9f2ec_100%)]">
          <span className="absolute -right-6 -top-8 h-28 w-28 rounded-full bg-[#d47c62]/25" />
          <span className="absolute -bottom-10 -left-6 h-28 w-28 rounded-full bg-[#2f7d56]/15" />
          <KurtaArt id={`${idPrefix}-kurta`} className="absolute bottom-[-4%] right-[6%] h-[92%] w-auto drop-shadow-[0_10px_14px_rgba(28,59,42,0.25)]" />
          <div className="absolute left-3 top-3">
            <p className="text-[8.5px] font-semibold uppercase tracking-[0.18em] text-[#b0583f]">New season</p>
            <p className="mt-1 text-[17px] font-light leading-[1.05] text-[#1c3b2a]">
              Hand-dyed
              <br />
              <span className="font-semibold">kurtas</span>
            </p>
          </div>
          <span className="absolute bottom-3 left-3 rounded-full bg-[#1c3b2a] px-2 py-0.5 text-[9px] font-semibold text-white">30% off</span>
        </div>
        <div className="relative flex items-center gap-2 border-t border-black/[0.06] px-3 py-2">
          <p className="min-w-0 flex-1 truncate text-[10px] text-[#4a5565]">Chat with us on WhatsApp</p>
          <span className="relative flex shrink-0 items-center gap-1 rounded-md bg-[#25d366] px-2 py-1 text-[9px] font-semibold text-white">
            <span className={`${styles.ripple} absolute inset-0 rounded-md bg-[#25d366]`} style={{ ['--d' as string]: '0.6s' }} />
            <WhatsAppGlyph className="relative h-3 w-3" />
            <span className="relative">Send message</span>
          </span>
        </div>
      </div>

      {/* the hop from the button to the chat */}
      <svg viewBox="0 0 50 60" className="absolute left-[57%] top-[51%] w-[10%] overflow-visible" aria-hidden="true">
        <path d="M2 56 C 30 56 40 40 40 6" fill="none" stroke="#2f7d56" strokeWidth="2" strokeLinecap="round" className={styles.flow} />
        <path d="M34 12 L40 4 L46 12" fill="none" stroke="#2f7d56" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      {/* the chat it opens, with the ad attached */}
      <div className="absolute right-0 top-[10%] w-[50%] overflow-hidden rounded-2xl bg-[#efeae2] shadow-[0_28px_60px_-28px_rgba(16,24,40,0.45)] ring-1 ring-black/[0.07]">
        <div className="flex items-center gap-2 bg-[#1c3b2a] px-3 py-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#f6c0b2] text-[8px] font-bold text-[#1c3b2a]">IT</span>
          <p className="truncate text-[10.5px] font-semibold text-white">Indigo Threads</p>
        </div>
        <div className="space-y-1.5 p-2">
          <div className={`${styles.pop} ml-auto w-[88%] rounded-[10px] rounded-tr-[3px] bg-[#d9fdd3] p-1.5 shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]`} style={popStyle(1.2, 'right')}>
            <div className="flex items-center gap-1.5 rounded-md border-l-2 border-[#2f7d56] bg-black/[0.05] p-1">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded bg-[#fbe9e2]">
                <KurtaArt id={`${idPrefix}-kurta-chat`} className="h-5 w-5" />
              </span>
              <span className="min-w-0 leading-tight">
                <span className="block truncate text-[8.5px] font-semibold text-[#1c3b2a]">Hand-dyed kurtas</span>
                <span className="block text-[7.5px] text-[#667781]">From an ad</span>
              </span>
            </div>
            <p className="mt-1 px-0.5 text-[10px] leading-snug text-[#111b21]">Hi! Is this in size M?</p>
          </div>
          <div className={`${styles.pop} w-[86%] rounded-[10px] rounded-tl-[3px] bg-white px-2 py-1.5 text-[10px] leading-snug text-[#111b21] shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]`} style={popStyle(2.6)}>
            Yes! Here are the sizes in stock.
          </div>
        </div>
      </div>

      {/* what the ad brought in */}
      <div className={`${styles.pop} absolute bottom-0 right-[4%] flex items-center gap-3 rounded-2xl bg-[#1c3b2a] px-3.5 py-2.5 text-white shadow-[0_20px_40px_-20px_rgba(28,59,42,0.7)]`} style={popStyle(4)}>
        <span>
          <span className="block text-[9px] text-white/60">Chats from this ad</span>
          <span className="block text-lg font-semibold leading-tight">128</span>
        </span>
        <span className="h-7 w-px bg-white/15" />
        <span>
          <span className="block text-[9px] text-white/60">Orders</span>
          <span className="block text-lg font-semibold leading-tight">23</span>
        </span>
      </div>
    </div>
  );
}

/** Chat faces: every chat's Blobatar shows how it is going. */
export function FacesMock() {
  const faces: { seed: string; mood: MoodName; shape: ShapeName; label: string; note: string }[] = [
    { seed: 'priya.sharma', mood: 'happy', shape: 'round', label: 'Happy', note: 'Just paid' },
    { seed: 'rahul.verma', mood: 'thinking', shape: 'boxy', label: 'Deciding', note: 'Asked about delivery' },
    { seed: 'kabir.singh', mood: 'unsure', shape: 'hexagon', label: 'Waiting on you', note: 'No reply for 40 min' },
    { seed: 'meera.nair', mood: 'sleepy', shape: 'droplet', label: 'Going quiet', note: 'Last seen yesterday' },
  ];
  return (
    <div className="mx-auto grid w-full max-w-md grid-cols-2 gap-3">
      {faces.map((f, i) => (
        <div key={f.seed} className={`${styles.pop} flex flex-col items-center rounded-2xl bg-white px-3 py-5 text-center ring-1 ring-black/[0.07]`} style={popStyle(0.3 + i * 0.5)}>
          <AvoxBlobatar name={f.seed} size={56} mood={f.mood} shape={f.shape} animate="always" />
          <p className="mt-3 text-sm font-semibold text-[#101828]">{f.label}</p>
          <p className="text-xs text-[#6a7282]">{f.note}</p>
        </div>
      ))}
    </div>
  );
}

/** Builder API: a request and its answer. */
export function ApiMock() {
  const line = (d: number, children: ReactNode) => (
    <div className={styles.pop} style={popStyle(d)}>
      {children}
    </div>
  );
  return (
    <div className="space-y-1">
      {line(0.2, <span className="text-white/40"># Read a live table from your own code</span>)}
      {line(0.6, (
        <span>
          <span className="text-[#86bb9c]">curl</span> <span className="text-white">https://api.theavoxai.com/api/v1/tables</span> \
        </span>
      ))}
      {line(1.0, (
        <span className="pl-4">
          -H <span className="text-[#f6c0b2]">&quot;Authorization: Bearer $AVOX_API_KEY&quot;</span>
        </span>
      ))}
      <div className="h-2" />
      {line(2.0, <span className="text-white/60">{'{'}</span>)}
      {line(2.3, (
        <span className="pl-4">
          <span className="text-[#86bb9c]">&quot;data&quot;</span>
          <span className="text-white/60">: [</span>
        </span>
      ))}
      {line(2.6, (
        <span className="pl-8 text-white/80">
          {'{ '}
          <span className="text-[#86bb9c]">&quot;name&quot;</span>: <span className="text-[#f6c0b2]">&quot;Orders&quot;</span>, <span className="text-[#86bb9c]">&quot;rows&quot;</span>: <span className="text-[#ef9a86]">1284</span>
          {' },'}
        </span>
      ))}
      {line(2.9, (
        <span className="pl-8 text-white/80">
          {'{ '}
          <span className="text-[#86bb9c]">&quot;name&quot;</span>: <span className="text-[#f6c0b2]">&quot;Bookings&quot;</span>, <span className="text-[#86bb9c]">&quot;rows&quot;</span>: <span className="text-[#ef9a86]">312</span>
          {' }'}
        </span>
      ))}
      {line(3.2, <span className="pl-4 text-white/60">]</span>)}
      {line(3.4, <span className="text-white/60">{'}'}</span>)}
    </div>
  );
}

/** Privacy: the switches that keep chats private. */
export function PrivacyMock() {
  const rows = [
    { t: 'Private numbers', s: 'Chats from these numbers stay out of the inbox', on: true },
    { t: 'Only chosen chats', s: 'Bring in chats from the numbers you list', on: false },
    { t: 'Unsubscribed people', s: 'Skipped by every broadcast, always', on: true },
  ];
  return (
    <div className="mx-auto w-full max-w-md rounded-2xl bg-white p-2 ring-1 ring-black/[0.07]">
      {rows.map((r, i) => (
        <div key={r.t} className={`${styles.pop} flex items-center gap-3 rounded-xl px-4 py-3.5 ${i > 0 ? 'border-t border-black/[0.05]' : ''}`} style={popStyle(0.3 + i * 0.6)}>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#eef6f1] text-[#2f7d56]">
            <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <rect x="5" y="10" width="14" height="10" rx="2" />
              <path d="M8 10V7a4 4 0 018 0v3" />
            </svg>
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-[#101828]">{r.t}</p>
            <p className="text-xs text-[#6a7282]">{r.s}</p>
          </div>
          <span className={`h-5 w-9 shrink-0 rounded-full p-0.5 ${r.on ? 'bg-[#2f7d56]' : 'bg-black/15'}`}>
            <span className={`block h-4 w-4 rounded-full bg-white transition-transform ${r.on ? 'translate-x-4' : ''}`} />
          </span>
        </div>
      ))}
    </div>
  );
}

/** Pricing: how the bill is made up, in three lines. */
export function PricingMock() {
  const rows = [
    { k: 'Your plan', v: 'Per WhatsApp number', note: 'Not per message, not per seat' },
    { k: 'Messages', v: "Meta's own rates", note: 'Billed by Meta, shown in Avox' },
    { k: 'Credits', v: 'Roll over', note: 'Top up any time' },
  ];
  return (
    <div className="mx-auto w-full max-w-md overflow-hidden rounded-2xl bg-white/[0.06] ring-1 ring-white/10">
      {rows.map((r, i) => (
        <div key={r.k} className={`${styles.pop} flex items-baseline justify-between gap-4 px-5 py-4 ${i > 0 ? 'border-t border-white/10' : ''}`} style={popStyle(0.3 + i * 0.6)}>
          <span className="text-xs font-medium uppercase tracking-wider text-white/50">{r.k}</span>
          <span className="text-right">
            <span className="block text-base font-semibold text-white">{r.v}</span>
            <span className="block text-xs text-white/55">{r.note}</span>
          </span>
        </div>
      ))}
    </div>
  );
}
