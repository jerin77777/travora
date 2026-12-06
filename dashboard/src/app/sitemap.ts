import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://travora.anythingventures.in/', lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: 'https://travora.anythingventures.in/fleet-management-software', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: 'https://travora.anythingventures.in/docs', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
  ];
}
