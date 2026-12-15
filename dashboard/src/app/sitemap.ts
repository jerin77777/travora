import type { MetadataRoute } from 'next';
import { cacheLife } from 'next/cache';
import { PUBLIC_SEO_ROUTES, SITE_URL } from '@/lib/seo/routes';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  'use cache';
  cacheLife('max');

  const lastModified = new Date('2026-12-15T00:00:00.000Z');

  return PUBLIC_SEO_ROUTES.map((entry) => ({
    url: `${SITE_URL}${entry.path}`,
    lastModified,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
}
