import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Thank You',
  description: 'Thank you for contacting AIDA Corporation. We\'ve received your request and will respond within one business day. Subscribe to our newsletter for the latest tech insights.',
  // A page people only reach after sending the form: kept out of search results.
  robots: { index: false, follow: true },
  alternates: { canonical: '/thank-you' },
};

export default function ThankYouLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
