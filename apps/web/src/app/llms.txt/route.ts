import { BLOG_CATEGORIES, fetchBlogPosts, SITE_URL } from '@/lib/blog';

export const revalidate = 3600;

// /llms.txt — a plain-text map of the site for AI assistants (llmstxt.org).
export async function GET() {
  const posts = await fetchBlogPosts();
  const sections = Object.entries(BLOG_CATEGORIES).map(([key, c]) => {
    const items = posts
      .filter((p) => p.category === key)
      .map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.excerpt}`);
    return `## ${c.label}\n${c.blurb}\n\n${items.length ? items.join('\n') : '- (no articles yet)'}`;
  });
  const body = `# EduBridge Network

> EduBridge Network helps students already in college in India with transfers, scholarships, internships, mentorship and college reviews. Its blog publishes plain-English guides where every figure is taken from official government or statutory-body sources (Ministry of Education, AISHE, NIRF, National Scholarship Portal, AICTE, UGC, MoSPI), cited at the end of each article.

- [Blog home](${SITE_URL}/blog)

${sections.join('\n\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
