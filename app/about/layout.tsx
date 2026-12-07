import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about AIDA Corporation - where data, technology, and strategy converge. Discover our story, mission, vision, and core values driving innovation in AI, Big Data, and Digital Marketing.',
  keywords: [
    'About AIDA Corporation',
    'Company Story',
    'Mission and Vision',
    'Core Values',
    'Technology Innovation',
    'AI Solutions Provider',
    'Data-Driven Company',
    'Digital Transformation',
    'AIDA Corporation History',
    'Tech Company About Us'
  ],
  openGraph: {
    images: '/opengraph-image',
    title: 'About AIDA Corporation - Transforming Businesses Through Technology',
    description: 'Discover how AIDA Corporation merges science with creativity to help organizations grow smarter, faster, and further through data-driven solutions.',
    url: '/about',
    siteName: 'AIDA Corporation',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About AIDA Corporation - Our Story & Values',
    description: 'Where data, technology, and strategy converge to transform businesses. Learn about our mission, vision, and commitment to innovation.',
  },
  alternates: {
    canonical: '/about',
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
