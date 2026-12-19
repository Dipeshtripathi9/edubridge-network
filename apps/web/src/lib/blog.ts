// Shared blog types + server-side fetchers for the public /blog pages,
// sitemap.ts and the admin Blog Manager.

export type BlogCategory = 'STUDENT_SUPPORT' | 'STUDENT_OPPORTUNITIES' | 'STUDENT_OUTCOMES';
export type BlogStatus = 'DRAFT' | 'PUBLISHED';

export interface BlogSource {
  title: string;
  url: string;
}
export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogListItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  tags: string[];
  authorName: string;
  publishedAt: string | null;
  updatedAt: string;
  readMinutes: number;
}

export interface BlogPost extends BlogListItem {
  body: string;
  sources: BlogSource[];
  faqs: BlogFaq[];
  status: BlogStatus;
  createdAt: string;
}

// Category ↔ URL segment ↔ label. The three pillars mirror the student-success
// framework (Support 30% · Opportunities 30% · Outcomes 40%).
export const BLOG_CATEGORIES: Record<
  BlogCategory,
  { label: string; path: string; blurb: string; color: string }
> = {
  STUDENT_SUPPORT: {
    label: 'Student Support',
    path: 'student-support',
    blurb: 'Mentorship, academic help, scholarships and career guidance.',
    color: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/40 dark:text-emerald-100',
  },
  STUDENT_OPPORTUNITIES: {
    label: 'Student Opportunities',
    path: 'student-opportunities',
    blurb: 'Internships, research, projects, competitions and entrepreneurship.',
    color: 'bg-sky-100 text-sky-900 dark:bg-sky-900/40 dark:text-sky-100',
  },
  STUDENT_OUTCOMES: {
    label: 'Student Outcomes',
    path: 'student-outcomes',
    blurb: 'Placements, higher studies, innovation, startups and recognised achievements.',
    color: 'bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-100',
  },
};

export function categoryFromPath(path: string): BlogCategory | null {
  const hit = (Object.entries(BLOG_CATEGORIES) as [BlogCategory, { path: string }][]).find(([, m]) => m.path === path);
  return hit ? hit[0] : null;
}

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://edubridgenetwork.in').replace(/\/$/, '');
const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api/v1';

export async function fetchBlogPosts(category?: BlogCategory): Promise<BlogListItem[]> {
  try {
    const qs = new URLSearchParams({ limit: '100', ...(category ? { category } : {}) });
    const res = await fetch(`${API_URL}/blog?${qs}`, { next: { revalidate: 300 } });
    if (!res.ok) return [];
    const json = await res.json();
    return json.data ?? [];
  } catch {
    return [];
  }
}

export async function fetchBlogPost(slug: string): Promise<BlogPost | null> {
  try {
    const res = await fetch(`${API_URL}/blog/${encodeURIComponent(slug)}`, { next: { revalidate: 300 } });
    if (!res.ok) return null;
    const json = await res.json();
    return json.data ?? null;
  } catch {
    return null;
  }
}

export async function fetchBlogSitemap(): Promise<{ slug: string; updatedAt: string }[]> {
  try {
    const res = await fetch(`${API_URL}/blog/sitemap`, { next: { revalidate: 3600 } });
    if (!res.ok) return [];
    const json = await res.json();
    return json.data ?? [];
  } catch {
    return [];
  }
}

export function formatDate(iso: string | null): string {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
}
