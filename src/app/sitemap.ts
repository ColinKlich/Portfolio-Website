import type { MetadataRoute } from 'next';
import { SITE_URL, books } from '@/content/books';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 1,
      images: [`${SITE_URL}/icon.svg`, `${SITE_URL}/icon-512.png`, `${SITE_URL}/images/r1.webp`],
    },
    {
      url: `${SITE_URL}/books`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
      images: books.map((book) => book.cover),
    },
    ...books.map((book) => ({
      url: `${SITE_URL}/books/${book.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      images: [book.cover],
    })),
  ];
}
