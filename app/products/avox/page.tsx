import Link from 'next/link';
import type { ReactNode } from 'react';
import { PRODUCTS } from '@/lib/products';
import ScrollStack, { ScrollStackItem } from '@/components/ui/scrollstack';
import { AvoxGradient, AvoxMetalLogo, PlayWhenVisible, Reveal } from '@/components/products/avox/AvoxClient';
import { HeroDevices, ScrollWords } from '@/components/products/avox/AvoxScroll';
import { AvoxSteps, type AvoxStep } from '@/components/products/avox/AvoxSteps';
import { CodeWindow } from '@/components/products/avox/Devices';
import { AdMock, AiRuleMock, ApiMock, FacesMock, PricingMock, PrivacyMock } from '@/components/products/avox/Screens';
import {
  AutomationArt,
  BroadcastArt,
  FlowFormArt,
  InboxArt,
  ShopArt,
  SmartLinkArt,
  TablesArt,
} from '@/components/products/avox/AvoxArt';
import { AppIcon, HistoryIcon, NumberIcon } from '@/components/products/avox/CoexistenceIcons';
import { AvoxFaq, type FaqGroup } from '@/components/products/avox/AvoxFaq';
import { AvoxButton } from '@/components/products/avox/AvoxButton';
import { WaveRibbon } from '@/components/products/avox/WaveRibbon';
import { APP_GLYPHS, type AppMarkId } from '@/components/products/avox/appGlyphs';
import type { TextLoopItem } from '@/components/effects/TextLoop';
import { JsonLd, ORGANIZATION_ID, breadcrumbs } from '@/lib/json-ld';
import { SITE_URL } from '@/lib/site';

/*
 * Avox product page. AIDA's crisp, light type (Wix Madefor, a touch of its
 * Borel script) and its scroll-driven sections (scroll stack, scroll-linked
 * motion), dressed in Avox's own look: deep green and coral, the gradient
 * wash, the liquid-metal logo and Blobatar faces.
 */

const avox = PRODUCTS.find((p) => p.slug === 'avox');
const AVOX_URL = avox?.siteUrl ?? 'https://www.theavoxai.com';

const GREEN = 'text-[#2f7d56]';
const HAND = { fontFamily: 'var(--font-borel)' } as const;

const KEEP = [
  { icon: NumberIcon, title: 'Your number', body: 'The WhatsApp number your customers already have. Nothing new to share.' },
  { icon: AppIcon, title: 'Your app', body: 'Keep replying from the WhatsApp Business app on your phone, as you do today.' },
  {
    icon: HistoryIcon,
    title: 'Your chat history',
    body: 'Your chats stay on your phone, and you can bring past chats into Avox when you connect.',
  },
] as const;

const FEATURES: readonly { title: string; body: string; art: ReactNode; href: string; wide?: boolean; big?: boolean }[] = [
  {
    title: 'Shared inbox',
    body: "Every chat in one place, shared with your team. See who's replying, so nobody answers twice.",
    href: `${AVOX_URL}/features`,
    art: <InboxArt />,
    wide: true,
  },
  {
    title: 'Automations',
    body: 'Replies, follow-ups and bookings that run on their own.',
    href: `${AVOX_URL}/avox-ai`,
    art: <AutomationArt />,
  },
  {
    title: 'Broadcasts',
    body: 'Offers and updates to the people who said yes, paced safely.',
    href: `${AVOX_URL}/features`,
    art: <BroadcastArt />,
  },
  {
    title: 'Smart links and QR codes',
    body: 'Links that open a chat with you and show where it came from.',
    href: `${AVOX_URL}/features`,
    art: <SmartLinkArt />,
  },
  {
    title: 'Forms and templates',
    body: 'WhatsApp Flows and approved messages, filled in right in the chat.',
    href: `${AVOX_URL}/features`,
    art: <FlowFormArt />,
  },
  {
    title: 'Shop and payments',
    body: 'Share products from your catalogue, take orders and ask for payment inside the conversation.',
    href: `${AVOX_URL}/apps`,
    art: <ShopArt />,
    wide: true,
  },
  {
    title: 'Live tables',
    body: 'Orders, bookings and leads filled in from chats and forms, with formulas that keep themselves up to date.',
    href: `${AVOX_URL}/features`,
    art: <TablesArt />,
  },
  {
    title: 'Smart ads',
    body: 'Click-to-WhatsApp ads made right inside Avox from ready-made ideas. Every chat shows the ad it came from, and results sit next to your chats and orders.',
    href: `${AVOX_URL}/features`,
    art: <AdMock />,
    big: true,
  },
];

/** The rest of Avox, in small tiles under "Around every chat". */
const AROUND: readonly { title: string; body: string; icon: ReactNode }[] = [
  {
    title: 'Roles for your team',
    body: 'Choose who can reply, send broadcasts or change settings.',
    icon: (
      <>
        <circle cx="9" cy="8" r="3.2" />
        <path d="M3.5 19a5.5 5.5 0 0111 0" />
        <path d="M16 6.5a3 3 0 010 6M18 19a5 5 0 00-2.5-4.3" />
      </>
    ),
  },
  {
    title: 'Several numbers',
    body: 'Run every branch or brand from one place, each on its own number.',
    icon: (
      <>
        <rect x="4" y="3" width="9" height="15" rx="2" />
        <path d="M11 6h7a2 2 0 012 2v11a2 2 0 01-2 2h-7" />
        <path d="M8 15h1" />
      </>
    ),
  },
  {
    title: 'WhatsApp calling',
    body: 'Take and make WhatsApp calls from the browser on numbers that support it.',
    icon: <path d="M6.5 4h3l1.5 4-2 1.3a10 10 0 004.7 4.7L15 12l4 1.5v3a2 2 0 01-2 2A14 14 0 014.5 6a2 2 0 012-2z" />,
  },
  {
    title: 'Chat signals',
    body: 'See which chats are waiting, going cold or ready to buy.',
    icon: (
      <>
        <path d="M3 12h3.5l2-5 4 10 2-5H21" />
      </>
    ),
  },
  {
    title: 'Send later',
    body: 'Write a message now and have it sent at the time you pick.',
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5V12l3 2" />
      </>
    ),
  },
  {
    title: 'Results you can read',
    body: 'Reply times, broadcast results and orders, in plain numbers.',
    icon: (
      <>
        <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
      </>
    ),
  },
];

/** Apps Avox connects to; their glyphs ride the ribbon (copied from Avox). */
const APPS: readonly { name: string; id: AppMarkId }[] = [
  { name: 'Shopify', id: 'shopify' },
  { name: 'WooCommerce', id: 'woocommerce' },
  { name: 'Razorpay', id: 'razorpay' },
  { name: 'Stripe', id: 'stripe' },
  { name: 'PayPal', id: 'paypal' },
  { name: 'Calendly', id: 'calendly' },
  { name: 'Zoom', id: 'zoom' },
  { name: 'Shiprocket', id: 'shiprocket' },
  { name: 'Zoho Books', id: 'zoho_books' },
];

/** The ribbon's labels, each with its app's glyph drawn in white outline before it. */
const RIBBON_ITEMS: readonly TextLoopItem[] = APPS.flatMap((app) => {
  const glyph = APP_GLYPHS[app.id];
  return glyph ? [{ label: app.name, viewBox: glyph.viewBox, paths: glyph.paths }] : [];
});


type Pillar = {
  eyebrow: string;
  title: string;
  body: string;
  points: readonly string[];
  link?: { label: string; href: string };
  mock: ReactNode;
  bg: string;
  dark: boolean;
};

const PILLARS: readonly Pillar[] = [
  {
    eyebrow: 'Avox AI',
    title: 'Rules that reply for you, day and night.',
    body: 'Pick what starts it, add what it should do, and Avox sends the replies you wrote. Written in plain words, no code.',
    points: ['Keywords, new chats, orders, payments and more', 'Send templates, tag chats, update tables', 'Included on every plan'],
    link: { label: 'About Avox AI', href: `${AVOX_URL}/avox-ai` },
    mock: <AiRuleMock />,
    bg: '#1c3b2a',
    dark: true,
  },
  {
    eyebrow: 'Blobatar',
    title: 'Every chat gets a face.',
    body: "Blobatars give each contact a friendly face whose mood shows how the chat is going, so a glance at the inbox tells you who's happy and who's waiting.",
    points: ['A face for every contact, no photos needed', 'Moods that follow the chat', 'Your team gets one too'],
    mock: <FacesMock />,
    bg: '#f7f4f0',
    dark: false,
  },
  {
    eyebrow: 'Developer API',
    title: 'Plug Avox into your own systems.',
    body: 'Read and change your tables, Flows, templates and automations from your own code, with keys that only open what you allow.',
    points: ['Scoped keys with daily limits', 'Clear error codes, each with a fix', 'Full OpenAPI reference'],
    link: { label: 'Read the API docs', href: 'https://docs.theavoxai.com' },
    mock: (
      <CodeWindow title="Terminal" className="w-full max-w-md">
        <ApiMock />
      </CodeWindow>
    ),
    bg: '#0d1210',
    dark: true,
  },
  {
    eyebrow: 'Privacy and policy',
    title: 'Your chats stay yours.',
    body: "Built on Meta's official WhatsApp Business Platform. Keep any number's chats out of your inbox entirely, and people who unsubscribe are always left out.",
    points: ['Private numbers kept out of the inbox', 'Access keys stored encrypted', 'Data processing agreement and GDPR pages'],
    link: { label: 'Privacy policy', href: `${AVOX_URL}/privacy-policy` },
    mock: <PrivacyMock />,
    bg: '#ffffff',
    dark: false,
  },
  {
    eyebrow: 'Pricing',
    title: 'Pay per number, not per message.',
    body: 'Every plan includes a set number of WhatsApp numbers, so your bill follows how many you run. Meta bills messages separately at its own rates. Change plans any time.',
    points: ['No per-seat charges for your team', 'Credits roll over', 'A plan for one number or many'],
    link: { label: 'See plans and prices', href: `${AVOX_URL}/pricing` },
    mock: <PricingMock />,
    bg: '#1c3b2a',
    dark: true,
  },
];

const STEPS: readonly AvoxStep[] = [
  {
    title: 'Connect your number',
    body: "Link the WhatsApp Business number you already use through Meta's own sign-up. Minutes, no code, no new number.",
  },
  {
    title: 'Bring your team',
    body: 'Invite teammates, choose who can do what, and work from one shared inbox while the app keeps working.',
  },
  {
    title: 'Automate and grow',
    body: 'Switch on ready-made automations, smart links, ads and broadcasts, then see what works.',
  },
];

const L = 'font-medium text-[#1c3b2a] underline decoration-[#2f7d56]/40 underline-offset-4 hover:decoration-[#2f7d56]';

const FAQS: readonly FaqGroup[] = [
  {
    category: 'Getting started',
    items: [
      {
        question: 'What is WhatsApp Coexistence?',
        answer:
          "It's Meta's way of letting one WhatsApp Business number work in the WhatsApp Business app and on Meta's business platform at the same time. Avox connects through it, so you keep your number and your app while your team works in Avox.",
      },
      {
        question: 'Do I need a new number?',
        answer:
          "No. You connect the WhatsApp Business number you already use, through Meta's own sign-up window. Your customers keep messaging the number they know.",
      },
      {
        question: 'Can I keep using the WhatsApp Business app?',
        answer:
          'Yes. Reply from the app on your phone or from Avox; both show the same chats, so you can switch between them whenever you like.',
      },
      {
        question: 'What happens to my old chats?',
        answer:
          "They stay on your phone. When you connect, you choose whether to bring your recent chats into Avox, and you can keep any number's chats out of your inbox completely.",
      },
      {
        question: 'How long does it take to set up?',
        answer: 'Most businesses are connected in a few minutes. There is nothing to install and no code to write.',
      },
    ],
  },
  {
    category: 'Using Avox',
    items: [
      {
        question: 'Can my whole team share one number?',
        answer:
          "Yes. Everyone works from one shared inbox, sees who's replying, and only gets the access you give them.",
      },
      {
        question: 'Can I run more than one number?',
        answer: 'Yes. Each plan includes a set number of WhatsApp numbers, and you can run them all from one place.',
      },
      {
        question: 'What is Avox AI?',
        answer: (
          <>
            Avox AI is how you set up replies and follow-ups that run on their own: pick what starts it, choose what
            it does, all in plain words. It is included on every plan.{' '}
            <a href={`${AVOX_URL}/avox-ai`} target="_blank" rel="noopener noreferrer" className={L}>
              Learn more
            </a>
          </>
        ),
      },
      {
        question: 'Does it work with my store and other tools?',
        answer:
          'Avox connects to Shopify, WooCommerce, Razorpay, Stripe, PayPal, Calendly, Zoom, Shiprocket and Zoho Books, so orders, payments and bookings can start a chat or an automation.',
      },
      {
        question: 'Is there an API for developers?',
        answer: (
          <>
            Yes. Read and change your tables, Flows, templates and automations from your own code with keys that only
            open what you allow.{' '}
            <a href="https://docs.theavoxai.com" target="_blank" rel="noopener noreferrer" className={L}>
              Read the docs
            </a>
          </>
        ),
      },
    ],
  },
  {
    category: 'Pricing and privacy',
    items: [
      {
        question: 'How does pricing work?',
        answer: (
          <>
            You pay for your plan, which includes a set number of WhatsApp numbers, with no charge per teammate. You can
            change plans any time.{' '}
            <a href={`${AVOX_URL}/pricing`} target="_blank" rel="noopener noreferrer" className={L}>
              See plans and prices
            </a>
          </>
        ),
      },
      {
        question: "Who pays for WhatsApp's message charges?",
        answer:
          'Meta bills message charges at its own rates, separately from your Avox plan. Avox shows you what you are spending so there are no surprises.',
      },
      {
        question: 'Are my chats safe?',
        answer: (
          <>
            Avox is built on Meta&apos;s official WhatsApp Business Platform. Access keys are stored encrypted, chats from
            numbers you mark private stay out of the inbox, and people who unsubscribe are always left out of broadcasts.{' '}
            <a href={`${AVOX_URL}/privacy-policy`} target="_blank" rel="noopener noreferrer" className={L}>
              Privacy policy
            </a>
          </>
        ),
      },
      {
        question: 'Who makes Avox?',
        answer: (
          <>
            Avox is built by AIDA Corporation.{' '}
            <Link href="/get-started" className={L}>
              Talk to us
            </Link>{' '}
            about how it could work for your business.
          </>
        ),
      },
    ],
  },
];



function Eyebrow({ children, onDark = false }: { readonly children: ReactNode; readonly onDark?: boolean }) {
  return <p className={`text-xs font-semibold uppercase tracking-[0.22em] ${onDark ? 'text-[#86bb9c]' : GREEN}`}>{children}</p>;
}

/** Crisp panel behind each feature picture: a fine dot grid, no flat grey. */
const ART_PANEL =
  'bg-white bg-[radial-gradient(rgba(16,24,40,0.07)_1px,transparent_1px)] [background-size:14px_14px] border-b border-black/[0.06]';

// What Avox is, for search engines: the product, who makes it, and where it sits on this site.
const AVOX_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Avox',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  url: `${SITE_URL}/products/avox`,
  sameAs: [AVOX_URL],
  image: `${SITE_URL}/products/avox/logo.png`,
  description:
    'Avox adds a shared inbox, automations, broadcasts, smart links and more to the WhatsApp Business number you already use, through WhatsApp Coexistence.',
  publisher: { '@id': ORGANIZATION_ID },
  creator: { '@id': ORGANIZATION_ID },
};

export default function AvoxPage() {
  return (
    <div className="overflow-x-clip bg-white text-[#101828]">
      <JsonLd data={AVOX_JSON_LD} />
      <JsonLd
        data={breadcrumbs([
          { name: 'Home', path: '/' },
          { name: 'Avox', path: '/products/avox' },
        ])}
      />
      {/* ------------------------------ Hero ------------------------------ */}
      <section className="relative isolate pt-16 pb-28 sm:pt-24 sm:pb-36">
        <AvoxGradient className="h-[85vh]" />
        <div className="container mx-auto px-6">
          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <Reveal>
              <AvoxMetalLogo size={68} />
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="mt-8 text-[clamp(1.75rem,7.4vw,5.25rem)] font-light leading-[1.08] tracking-tight">
                <span className="whitespace-nowrap">
                  WhatsApp <span className={`font-medium italic ${GREEN}`}>Coexistence</span>
                </span>
                <br /> without the guesswork.
              </h1>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mx-auto mt-6 max-w-2xl text-lg font-light leading-relaxed text-[#4a5565] sm:text-xl">
                A shared inbox, automations, broadcasts and more on the WhatsApp Business number you already use.
                Your app keeps working. Your chats stay yours.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
                <AvoxButton href={AVOX_URL} external>
                  Visit Avox
                </AvoxButton>
                <AvoxButton href="#how" variant="outline">
                  See how it works
                </AvoxButton>
              </div>
            </Reveal>
          </div>

          <div className="mt-16 sm:mt-24">
            <HeroDevices />
          </div>
        </div>
      </section>

      {/* --------------------------- Statement --------------------------- */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-6">
          <ScrollWords
            className="mx-auto max-w-5xl text-center text-3xl font-light leading-[1.25] tracking-tight sm:text-5xl"
            text="Avox doesn't replace WhatsApp. It makes the app your team already uses work the way it always should have."
          />
        </div>
      </section>

      {/* ------------------------- Keep what works ------------------------- */}
      <section className="pb-20 sm:pb-28">
        <div className="container mx-auto px-6">
          <PlayWhenVisible className="mx-auto grid max-w-6xl gap-px overflow-hidden rounded-3xl border border-black/[0.08] bg-black/[0.08] sm:grid-cols-3">
            {KEEP.map((k, i) => {
              const Icon = k.icon;
              return (
                <Reveal key={k.title} delay={i * 0.08} className="bg-white">
                  <div className="h-full p-8 sm:p-10">
                    <Icon className={`h-9 w-9 ${GREEN}`} />
                    <h3 className="mt-6 text-xl font-normal tracking-tight">{k.title}</h3>
                    <p className="mt-2 text-[15px] font-light leading-relaxed text-[#4a5565]">{k.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </PlayWhenVisible>
        </div>
      </section>

      {/* ----------------------------- Features ----------------------------- */}
      <section className="pb-12 sm:pb-16">
        <div className="container mx-auto px-6">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 className="text-4xl font-light tracking-tight sm:text-6xl">
              Everything your team needs <span className="font-medium">on WhatsApp.</span>
            </h2>
          </Reveal>
          <div className="mx-auto mt-14 grid max-w-6xl gap-5 md:grid-cols-3">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.06} className={f.big ? 'md:col-span-3' : f.wide ? 'md:col-span-2' : ''}>
                <article
                  className={`group flex h-full overflow-hidden rounded-3xl border border-black/[0.08] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#2f7d56]/30 hover:shadow-[0_30px_60px_-30px_rgba(28,59,42,0.35)] ${
                    f.big ? 'flex-col md:flex-row-reverse' : 'flex-col'
                  }`}
                >
                  <PlayWhenVisible
                    className={`${ART_PANEL} flex items-center justify-center ${f.big ? 'px-6 py-10 md:w-[58%] md:border-b-0 md:border-l md:px-12 md:py-14' : 'px-8 py-8'}`}
                  >
                    <div className={f.big ? 'w-full max-w-lg' : f.wide ? 'w-full max-w-md' : 'w-full'}>{f.art}</div>
                  </PlayWhenVisible>
                  <div className={`flex flex-1 flex-col ${f.big ? 'justify-center p-8 md:p-12' : 'p-7'}`}>
                    <h3 className={`font-normal tracking-tight ${f.big ? 'text-3xl sm:text-4xl' : 'text-xl'}`}>{f.title}</h3>
                    <p className={`mt-2 font-light leading-relaxed text-[#4a5565] ${f.big ? 'max-w-md text-base sm:text-lg' : 'text-[15px]'}`}>{f.body}</p>
                    <AvoxButton
                      href={f.href}
                      external
                      variant={f.big ? 'solid' : 'outline'}
                      size={f.big ? 'md' : 'sm'}
                      className={f.big ? 'mt-8' : 'mt-6'}
                      ariaLabel={`Learn more about ${f.title}`}
                    >
                      Learn more
                    </AvoxButton>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------ Pillars (scroll stack) ------------------------ */}
      <section className="bg-white">
        <Reveal className="container mx-auto px-6 pt-16 text-center sm:pt-24">
          <h2 className="mx-auto max-w-3xl text-4xl font-light tracking-tight sm:text-6xl">
            More than an inbox, <span className="font-medium">built for how you sell.</span>
          </h2>
        </Reveal>
        <ScrollStack
          useWindowScroll
          itemDistance={260}
          itemStackDistance={26}
          baseScale={0.9}
          rotationAmount={0}
          blurAmount={4}
          cardColors={PILLARS.map((p) => p.bg)}
        >
          {PILLARS.map((p) => (
            <ScrollStackItem
              key={p.eyebrow}
              itemClassName={`mx-auto max-w-6xl !shadow-[0_30px_80px_-40px_rgba(16,24,40,0.45)] ${p.dark ? '' : 'ring-1 ring-black/[0.07]'}`}
              style={{ backgroundColor: p.bg }}
            >
              <div className={`grid items-center gap-8 md:grid-cols-2 md:gap-12 ${p.dark ? 'text-white' : 'text-[#101828]'}`}>
                <div>
                  <Eyebrow onDark={p.dark}>{p.eyebrow}</Eyebrow>
                  <h3 className="mt-3 text-2xl font-light leading-tight tracking-tight sm:text-4xl">{p.title}</h3>
                  <p className={`mt-4 text-sm font-light leading-relaxed sm:text-base ${p.dark ? 'text-white/70' : 'text-[#4a5565]'}`}>{p.body}</p>
                  <ul className="mt-5 hidden space-y-2 sm:block">
                    {p.points.map((pt) => (
                      <li key={pt} className={`flex items-start gap-2.5 text-sm ${p.dark ? 'text-white/85' : 'text-[#364153]'}`}>
                        <svg viewBox="0 0 24 24" className={`mt-0.5 h-4 w-4 shrink-0 ${p.dark ? 'text-[#86bb9c]' : GREEN}`} fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                          <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        {pt}
                      </li>
                    ))}
                  </ul>
                  {p.link ? (
                    <AvoxButton href={p.link.href} external variant={p.dark ? 'onDark' : 'outline'} size="sm" className="mt-6">
                      {p.link.label}
                    </AvoxButton>
                  ) : null}
                </div>
                <PlayWhenVisible className="flex min-h-[220px] items-center justify-center sm:min-h-[300px]">{p.mock}</PlayWhenVisible>
              </div>
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </section>

      {/* -------------------------- Around every chat -------------------------- */}
      <section className="py-20 sm:py-28">
        <div className="container mx-auto px-6">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 className="text-4xl font-light tracking-tight sm:text-6xl">
              And everything <span className="font-medium">around the chat.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg font-light text-[#4a5565]">
              The pieces a growing team needs, already in the box.
            </p>
          </Reveal>
          <div className="mx-auto mt-14 grid max-w-6xl gap-px overflow-hidden rounded-3xl border border-black/[0.08] bg-black/[0.08] sm:grid-cols-2 lg:grid-cols-3">
            {AROUND.map((a, i) => (
              <Reveal key={a.title} delay={(i % 3) * 0.06} className="bg-white">
                <div className="group h-full p-8 transition-colors duration-300 hover:bg-[#f6faf7]">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eef6f1] text-[#2f7d56] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:rotate-[-4deg]">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      {a.icon}
                    </svg>
                  </span>
                  <h3 className="mt-5 text-lg font-normal tracking-tight">{a.title}</h3>
                  <p className="mt-1.5 text-[15px] font-light leading-relaxed text-[#4a5565]">{a.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Connected apps: the wavy ribbon carries each app's icon and name */}
          <Reveal className="mx-auto mt-20 max-w-3xl text-center">
            <p className="text-2xl font-light leading-snug tracking-tight text-[#101828] sm:text-4xl">
              <span className="mr-2 text-[#2f7d56]" style={HAND}>
                connects
              </span>
              to the shop, payment, booking and shipping apps <span className="font-medium">you already run.</span>
            </p>
          </Reveal>
        </div>
        <div className="mt-6 text-[#1c3b2a]">
          <WaveRibbon text={APPS.map((a) => a.name).join(' · ')} items={RIBBON_ITEMS} ribbonColor="#2f7d56" compact />
        </div>
      </section>

      {/* --------------------------- How it works --------------------------- */}
      <section id="how" className="scroll-mt-16">
        <AvoxSteps steps={STEPS} href={AVOX_URL} />
      </section>

      {/* -------------------------------- FAQ -------------------------------- */}
      <section id="faq" className="scroll-mt-24 py-16 sm:py-24">
        <div className="container mx-auto px-6">
          <AvoxFaq groups={FAQS} />
        </div>
      </section>

      {/* ------------------------------- CTA ------------------------------- */}
      <section className="relative isolate overflow-hidden pt-20 pb-28 sm:pt-28 sm:pb-36">
        <AvoxGradient className="h-full" fadeTo="top" />
        <div className="container mx-auto px-6">
          <Reveal className="mx-auto flex max-w-3xl flex-col items-center text-center">
              <AvoxMetalLogo size={56} />
              <p className="mt-6 text-2xl text-[#2f7d56]" style={HAND}>
                ready when you are
              </p>
              <h2 className="mt-3 text-4xl font-light tracking-tight sm:text-6xl">
                Bring your WhatsApp <span className="font-medium">into one place.</span>
              </h2>
              <p className="mt-5 max-w-xl text-lg font-light text-[#4a5565]">
                Connect your number in minutes. Keep the app you know, and give your team everything around it.
              </p>
              <div className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
                <AvoxButton href={AVOX_URL} external>
                  Get started with Avox
                </AvoxButton>
                <AvoxButton href="/get-started" variant="outline">
                  Talk to AIDA
                </AvoxButton>
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-[#4a5565]">
                <a href={`${AVOX_URL}/pricing`} target="_blank" rel="noopener noreferrer" className="hover:text-[#1c3b2a]">
                  Pricing
                </a>
                <span aria-hidden="true">·</span>
                <a href="https://docs.theavoxai.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#1c3b2a]">
                  Docs
                </a>
                <span aria-hidden="true">·</span>
                <a href={`${AVOX_URL}/privacy-policy`} target="_blank" rel="noopener noreferrer" className="hover:text-[#1c3b2a]">
                  Privacy
                </a>
                <span aria-hidden="true">·</span>
                <a href={`${AVOX_URL}/terms-of-service`} target="_blank" rel="noopener noreferrer" className="hover:text-[#1c3b2a]">
                  Terms
                </a>
              </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
