import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

// Everything is open to search engines except the form endpoint and the
// page people only see after sending a form.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/thank-you'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
