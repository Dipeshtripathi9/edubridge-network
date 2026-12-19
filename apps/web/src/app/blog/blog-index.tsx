import Link from 'next/link';
import { BLOG_CATEGORIES, formatDate, type BlogCategory, type BlogListItem } from '@/lib/blog';

export function CategoryTag({ category }: { category: BlogCategory }) {
  const meta = BLOG_CATEGORIES[category];
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${meta.color}`}>{meta.label}</span>
  );
}

export function PostCard({ post }: { post: BlogListItem }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="flex flex-col gap-3 rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary"
    >
      <CategoryTag category={post.category} />
      <h2 className="text-lg font-bold leading-snug">{post.title}</h2>
      <p className="text-sm text-muted-foreground">{post.excerpt}</p>
      <p className="mt-auto text-xs text-muted-foreground">
        {formatDate(post.publishedAt)} · {post.readMinutes} min read
      </p>
    </Link>
  );
}

export function BlogIndex({
  heading,
  intro,
  posts,
  active,
}: {
  heading: string;
  intro: string;
  posts: BlogListItem[];
  active?: BlogCategory;
}) {
  return (
    <div className="space-y-8">
      <div className="max-w-2xl space-y-3">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{heading}</h1>
        <p className="text-lg text-muted-foreground">{intro}</p>
      </div>

      <div className="flex flex-wrap gap-2" role="list" aria-label="Categories">
        <Link
          role="listitem"
          href="/blog"
          className={`rounded-full border px-3 py-1 text-sm ${!active ? 'border-primary bg-primary text-primary-foreground' : 'border-border'}`}
        >
          All
        </Link>
        {(Object.entries(BLOG_CATEGORIES) as [BlogCategory, (typeof BLOG_CATEGORIES)[BlogCategory]][]).map(
          ([key, c]) => (
            <Link
              role="listitem"
              key={key}
              href={`/blog/category/${c.path}`}
              className={`rounded-full border px-3 py-1 text-sm ${active === key ? 'border-primary bg-primary text-primary-foreground' : 'border-border'}`}
            >
              {c.label}
            </Link>
          ),
        )}
      </div>

      {posts.length === 0 ? (
        <p className="text-muted-foreground">No articles here yet — check back soon.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <PostCard key={p.id} post={p} />
          ))}
        </div>
      )}
    </div>
  );
}
