import type { MetadataRoute } from 'next';
import { LESSON_SLUGS } from '@/lib/domain/lessons';

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ['', '/learn', '/breathe', '/about', '/privacy', '/terms'].map((route) => ({
    url: `${BASE}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.6,
  }));
  const lessonRoutes = LESSON_SLUGS.map((slug) => ({
    url: `${BASE}/learn/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));
  return [...staticRoutes, ...lessonRoutes];
}
