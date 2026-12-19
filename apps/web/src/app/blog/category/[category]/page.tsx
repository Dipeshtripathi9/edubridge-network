import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BLOG_CATEGORIES, categoryFromPath, fetchBlogPosts, SITE_URL } from '@/lib/blog';
import { BlogIndex } from '../../blog-index';

export const revalidate = 300;

interface Props {
  params: Promise<{ category: string }>;
}

export function generateStaticParams() {
  return Object.values(BLOG_CATEGORIES).map((c) => ({ category: c.path }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const key = categoryFromPath(category);
  if (!key) return {};
  const meta = BLOG_CATEGORIES[key];
  const url = `${SITE_URL}/blog/category/${meta.path}`;
  return {
    title: `${meta.label} — Student Guides | EduBridge Network`,
    description: `${meta.blurb} Simple guides for Indian college students, based on official government data.`,
    alternates: { canonical: url },
    openGraph: { title: `${meta.label} — EduBridge Network`, description: meta.blurb, url, type: 'website' },
  };
}

export default async function BlogCategoryPage({ params }: Props) {
  const { category } = await params;
  const key = categoryFromPath(category);
  if (!key) notFound();
  const meta = BLOG_CATEGORIES[key];
  const posts = await fetchBlogPosts(key);
  return <BlogIndex heading={meta.label} intro={meta.blurb} posts={posts} active={key} />;
}
