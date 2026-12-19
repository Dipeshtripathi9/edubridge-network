import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { BLOG_CATEGORIES, fetchBlogPost, fetchBlogPosts, formatDate, SITE_URL } from '@/lib/blog';
import { CategoryTag, PostCard } from '../blog-index';

export const revalidate = 300;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await fetchBlogPost(slug);
  if (!post) return { title: 'Article not found — EduBridge Network' };
  const url = `${SITE_URL}/blog/${post.slug}`;
  return {
    title: `${post.title} | EduBridge Network`,
    description: post.excerpt,
    keywords: post.tags,
    alternates: { canonical: url },
    authors: [{ name: post.authorName }],
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url,
      type: 'article',
      siteName: 'EduBridge Network',
      publishedTime: post.publishedAt ?? undefined,
      modifiedTime: post.updatedAt,
      section: BLOG_CATEGORIES[post.category].label,
      tags: post.tags,
    },
    twitter: { card: 'summary', title: post.title, description: post.excerpt },
  };
}

// Escape "<" so a "</script>" inside post content can't break out of the JSON-LD tag.
function jsonLd(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, '\\u003c') };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await fetchBlogPost(slug);
  if (!post) notFound();

  const cat = BLOG_CATEGORIES[post.category];
  const url = `${SITE_URL}/blog/${post.slug}`;
  const related = (await fetchBlogPosts(post.category)).filter((p) => p.slug !== post.slug).slice(0, 3);

  const structured = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: post.excerpt,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      author: { '@type': 'Organization', name: post.authorName, url: SITE_URL },
      publisher: { '@type': 'Organization', name: 'EduBridge Network', url: SITE_URL, logo: `${SITE_URL}/icon-512.png` },
      mainEntityOfPage: url,
      articleSection: cat.label,
      keywords: post.tags.join(', '),
      inLanguage: 'en-IN',
      citation: post.sources.map((s) => ({ '@type': 'CreativeWork', name: s.title, url: s.url })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Blog', item: `${SITE_URL}/blog` },
        { '@type': 'ListItem', position: 2, name: cat.label, item: `${SITE_URL}/blog/category/${cat.path}` },
        { '@type': 'ListItem', position: 3, name: post.title, item: url },
      ],
    },
    ...(post.faqs.length
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: post.faqs.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: { '@type': 'Answer', text: f.answer },
            })),
          },
        ]
      : []),
  ];

  return (
    <article className="mx-auto max-w-3xl">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structured)} />

      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <Link href="/blog" className="hover:text-primary">
          Blog
        </Link>{' '}
        /{' '}
        <Link href={`/blog/category/${cat.path}`} className="hover:text-primary">
          {cat.label}
        </Link>
      </nav>

      <header className="space-y-4">
        <CategoryTag category={post.category} />
        <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{post.title}</h1>
        <p className="text-sm text-muted-foreground">
          By {post.authorName} · Published {formatDate(post.publishedAt)}
          {post.updatedAt && post.publishedAt && post.updatedAt.slice(0, 10) !== post.publishedAt.slice(0, 10)
            ? ` · Updated ${formatDate(post.updatedAt)}`
            : ''}{' '}
          · {post.readMinutes} min read
        </p>
        <div className="rounded-xl border border-primary/30 bg-primary/5 p-4">
          <p className="mb-1 text-xs font-bold uppercase tracking-wide text-primary">In short</p>
          <p className="text-base">{post.excerpt}</p>
        </div>
      </header>

      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert prose-headings:scroll-mt-20 prose-a:text-primary prose-table:text-sm">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            a: ({ href, children }) => {
              const external = href?.startsWith('http');
              return (
                <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                  {children}
                </a>
              );
            },
            table: ({ children }) => (
              <div className="overflow-x-auto">
                <table>{children}</table>
              </div>
            ),
          }}
        >
          {post.body}
        </ReactMarkdown>
      </div>

      {post.faqs.length > 0 && (
        <section className="mt-12" aria-labelledby="faq">
          <h2 id="faq" className="mb-4 text-2xl font-bold">
            Frequently asked questions
          </h2>
          <div className="divide-y divide-border rounded-xl border border-border">
            {post.faqs.map((f) => (
              <details key={f.question} className="group p-4">
                <summary className="cursor-pointer list-none font-semibold marker:hidden">
                  <span className="mr-2 text-primary group-open:rotate-90">›</span>
                  {f.question}
                </summary>
                <p className="mt-2 text-muted-foreground">{f.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {post.sources.length > 0 && (
        <section className="mt-12" aria-labelledby="sources">
          <h2 id="sources" className="mb-2 text-2xl font-bold">
            Official sources
          </h2>
          <p className="mb-4 text-sm text-muted-foreground">
            Every number in this article comes from these official pages. Rules can change, so check them before you apply.
          </p>
          <ol className="list-decimal space-y-2 pl-5 text-sm">
            {post.sources.map((s) => (
              <li key={s.url + s.title}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </section>
      )}

      {related.length > 0 && (
        <section className="mt-12" aria-labelledby="related">
          <h2 id="related" className="mb-4 text-xl font-bold">
            More in {cat.label}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {related.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
