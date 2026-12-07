import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Find answers to frequently asked questions about AIDA\'s AI, Big Data, Technology Services, and Digital Marketing solutions.',
  keywords: 'AIDA FAQ, questions, big data questions, AI questions, technology services FAQ, digital marketing questions',
  alternates: { canonical: '/faq' },
  openGraph: {
    images: '/opengraph-image',
    title: 'FAQ - AIDA Corporation',
    description: 'Get answers to common questions about our AI, Big Data, Technology, and Marketing services.',
    url: 'https://aidacorp.in/faq',
    siteName: 'AIDA Corporation',
    locale: 'en_US',
    type: 'website',
  },
};

export default function FAQLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
