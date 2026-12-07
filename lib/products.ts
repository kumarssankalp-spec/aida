/*
 * AIDA's own products, in menu order. The header's Products dropdown, the
 * mobile menu and the sitemap all read this list, so a new product is one
 * entry here plus its page under app/products/<slug>.
 */

export type Product = {
  readonly slug: string;
  readonly name: string;
  /** One short line under the name in the menus. */
  readonly tagline: string;
  /** The product's page on this site. */
  readonly href: string;
  /** The product's own website. */
  readonly siteUrl: string;
  /** Square logo shown beside the name. */
  readonly logo: string;
  /** Wide picture shown on the right of the dropdown while the item is hovered. */
  readonly image: string;
  /** Background behind the picture (the product's brand colour). */
  readonly imageBackground: string;
  /** Short words over the picture. */
  readonly imageTitle: string;
  readonly imageText: string;
  /** Shows a "New" badge next to the name in the Products menus. */
  readonly isNew?: boolean;
};

export const PRODUCTS: readonly Product[] = [
  {
    slug: 'avox',
    name: 'Avox',
    tagline: 'WhatsApp for business, made simple',
    href: '/products/avox',
    siteUrl: 'https://www.theavoxai.com',
    logo: '/products/avox/logo.png',
    image: '/products/avox/dashboard.webp',
    imageBackground: '#fbfaf7',
    imageTitle: 'Avox',
    imageText: 'One inbox, automations and broadcasts on the WhatsApp number you already use.',
    isNew: true,
  },
];
