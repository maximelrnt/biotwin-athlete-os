import type { MetadataRoute } from 'next';
import { getSiteUrl } from '../modules/showcase/domain/siteUrls';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  return ['/', '/showcase', '/app', '/login', '/signup'].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
  }));
}
