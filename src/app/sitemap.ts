import type { MetadataRoute } from 'next';

const BASE = 'https://www.colinklich.com';

// Single-page site: sections are anchors (#work, #books…), not routes.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BASE,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
      images: [`${BASE}/icon.svg`, `${BASE}/icon-512.png`, `${BASE}/images/r1.webp`],
    },
  ];
}
