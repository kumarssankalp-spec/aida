import { SITE_NAME, SITE_URL } from '@/lib/site';

/*
 * Structured data (schema.org JSON-LD): tells search engines who AIDA is and
 * what each page is about, so results can show the company name, logo and
 * page trail. `<` is escaped so text can never close the script tag.
 */
export function JsonLd({ data }: { readonly data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\u003c') }}
    />
  );
}

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

export const SITE_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': ORGANIZATION_ID,
      name: SITE_NAME,
      alternateName: 'AIDA',
      url: SITE_URL,
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/aidalogo2.png`, width: 500, height: 500 },
      email: 'info@aidacorp.in',
      description:
        'Technology company offering Artificial Intelligence, Big Data Analysis, Technology Services and Digital Marketing, and the maker of Avox.',
      contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: 'info@aidacorp.in', url: `${SITE_URL}/contact` },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      publisher: { '@id': ORGANIZATION_ID },
      inLanguage: 'en',
    },
  ],
};

/** A page trail (Home > Products > Avox) for search results. */
export function breadcrumbs(items: readonly { readonly name: string; readonly path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
