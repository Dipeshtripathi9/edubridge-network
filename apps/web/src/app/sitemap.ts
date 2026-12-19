import type { MetadataRoute } from 'next';
import { BLOG_CATEGORIES, fetchBlogSitemap, SITE_URL } from '@/lib/blog';

export const revalidate = 3600;

// Public, crawlable pages only — signed-in areas (dashboard, admin, messages…)
// are left out on purpose.
const STATIC_ROUTES = ['/home', '/about', '/internship', '/colleges', '/career-path-test', '/services', '/contact'];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await fetchBlogSitemap();
  const now = new Date();
  return [
    ...STATIC_ROUTES.map((path) => ({ url: `${SITE_URL}${path}`, lastModified: now })),
    { url: `${SITE_URL}/blog`, lastModified: posts[0]?.updatedAt ?? now, changeFrequency: 'weekly' as const, priority: 0.8 },
    ...Object.values(BLOG_CATEGORIES).map((c) => ({
      url: `${SITE_URL}/blog/category/${c.path}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
    })),
    ...posts.map((p) => ({
      url: `${SITE_URL}/blog/${p.slug}`,
      lastModified: p.updatedAt,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];
}
