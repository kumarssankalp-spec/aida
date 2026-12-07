import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // This site's own folder is the project root (it can sit inside another
  // project's folder, whose lockfile Turbopack would otherwise pick).
  turbopack: {
    root: path.resolve(__dirname),
  },

  // Old and short addresses of pages that live elsewhere. A permanent redirect
  // keeps old links and bookmarks working and tells search engines which
  // address is the real one (serving the same page twice counts as duplicate content).
  async redirects() {
    return [
      { source: '/artificial-intelligence', destination: '/services/artificial-intelligence', permanent: true },
      { source: '/big-data-analysis', destination: '/services/big-data-analysis', permanent: true },
      { source: '/digital-marketing', destination: '/services/digital-marketing', permanent: true },
      { source: '/technology-services', destination: '/services/technology-services', permanent: true },
      { source: '/contact-us', destination: '/contact', permanent: true },
      { source: '/privacy-policy', destination: '/legal/privacy-policy', permanent: true },
      { source: '/terms-conditions', destination: '/legal/terms-conditions', permanent: true },
      { source: '/cookie-policy', destination: '/legal/cookie-policy', permanent: true },
      { source: '/disclaimer', destination: '/legal/disclaimer', permanent: true },
      { source: '/avox', destination: '/products/avox', permanent: true },
      // The team page was removed; its address goes to About.
      { source: '/team', destination: '/about', permanent: true },
      { source: '/products', destination: '/products/avox', permanent: false },
    ];
  },

  // Security headers
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
