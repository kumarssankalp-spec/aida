'use client';

import styles from './AvoxArt.module.css';
import { PhoneFrame } from './Devices';
import { ScaledScreen } from './AvoxClient';
import { PhoneChatScreen } from './Screens';

/*
 * The picture side of the header's Products dropdown for Avox: Avox's
 * gradient, and an iPhone running the same WhatsApp chat as the product
 * page, rising out of the top of the card. Hovering the card lifts and
 * straightens the phone. ProductsMenu draws the logo, name and button row
 * over the bottom. Everything is CSS, so it is sharp and needs no download.
 */
export function AvoxMenuPreview() {
  return (
    <>
      {/* background, clipped to the card: Avox's mint to coral wash, a soft light, fine dots */}
      <div className="absolute inset-0 overflow-hidden rounded-2xl ring-1 ring-inset ring-black/[0.05]" aria-hidden="true">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#e4f1e9_0%,#f4f1ec_52%,#f6dccf_100%)]" />
        <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full bg-[#d47c62]/25 blur-2xl transition-transform duration-700 ease-out group-hover/preview:translate-x-[-12px] group-hover/preview:translate-y-2" />
        <div className="absolute -bottom-16 -left-10 h-44 w-44 rounded-full bg-[#2f7d56]/20 blur-2xl transition-transform duration-700 ease-out group-hover/preview:translate-x-3" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(16,24,40,0.07)_1px,transparent_1px)] [background-size:12px_12px] [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />
      </div>

      {/* words, top left */}
      <div className="relative z-10 max-w-[9.5rem] p-5">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-2.5 py-1 text-[11px] font-medium text-[#1c3b2a] ring-1 ring-black/5">
          <span className={`${styles.pulse} h-1.5 w-1.5 rounded-full bg-[#2f7d56]`} />
          Coexistence
        </span>
        <p className="mt-3 text-[13px] leading-relaxed text-[#364153]">
          Your team&apos;s inbox on the number you already use.
        </p>
      </div>

      {/* the phone: peeks over the top of the card; the logo bar in ProductsMenu crosses it and its foot shows below */}
      <div className="pointer-events-none absolute inset-x-0 -top-4 bottom-0" aria-hidden="true">
        <div className="absolute right-7 top-0 w-[100px] rotate-[7deg] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/preview:-translate-y-2.5 group-hover/preview:rotate-[2deg]">
          <PhoneFrame>
            <ScaledScreen width={240} height={512}>
              <PhoneChatScreen />
            </ScaledScreen>
          </PhoneFrame>
        </div>

      </div>
    </>
  );
}
