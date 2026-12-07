import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Avox: WhatsApp for business, made simple',
  description:
    'Avox by AIDA adds a shared inbox, automations, broadcasts, smart links and more to the WhatsApp Business number you already use. Your app keeps working and your chats stay yours.',
  keywords: [
    'Avox',
    'WhatsApp Business',
    'WhatsApp Coexistence',
    'shared inbox',
    'WhatsApp automation',
    'WhatsApp broadcasts',
    'AIDA Corporation',
  ],
  alternates: { canonical: '/products/avox' },
  openGraph: {
    title: 'Avox by AIDA: WhatsApp for business, made simple',
    description:
      'A shared inbox, automations and broadcasts on the WhatsApp Business number you already use.',
    url: 'https://aidacorp.in/products/avox',
    siteName: 'AIDA Corporation',
    locale: 'en_US',
    type: 'website',
  },
};

export default function AvoxLayout({ children }: { children: React.ReactNode }) {
  return children;
}
