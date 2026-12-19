import type { Metadata } from 'next';
import { fetchBlogPosts, SITE_URL } from '@/lib/blog';
import { BlogIndex } from './blog-index';

export const revalidate = 300;

const DESCRIPTION =
  'Simple, fact-checked guides for Indian college students on scholarships, internships, mentorship, placements and higher studies — every number taken from official government sources.';

export const metadata: Metadata = {
  title: 'Student Guides & Blog — EduBridge Network',
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: { title: 'Student Guides & Blog — EduBridge Network', description: DESCRIPTION, url: `${SITE_URL}/blog`, type: 'website' },
};

export default async function BlogPage() {
  const posts = await fetchBlogPosts();
  return (
    <BlogIndex
      heading="Plain-English guides for college students"
      intro="Scholarships, internships, placements and more — explained simply, with every number taken from official government sources."
      posts={posts}
    />
  );
}
