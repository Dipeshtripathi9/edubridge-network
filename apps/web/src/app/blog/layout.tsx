import Link from 'next/link';
import { BrandLockup } from '@/components/brand-lockup';
import { BLOG_CATEGORIES } from '@/lib/blog';

// Public, server-rendered shell for the blog — deliberately outside the (app)
// group, whose client layout renders nothing until auth hydrates (crawlers and
// AI answer engines would see an empty page).
export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <BrandLockup />
          <nav aria-label="Blog sections" className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium">
            <Link href="/blog" className="hover:text-primary">
              All articles
            </Link>
            {Object.values(BLOG_CATEGORIES).map((c) => (
              <Link key={c.path} href={`/blog/category/${c.path}`} className="text-muted-foreground hover:text-primary">
                {c.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-10">{children}</main>
      <footer className="border-t border-border">
        <div className="mx-auto max-w-5xl px-4 py-6 text-sm text-muted-foreground">
          Every figure on this blog comes from an official government or statutory-body source, linked at the end of each
          article. Rules and amounts change — always confirm on the official portal before you apply.
        </div>
      </footer>
    </div>
  );
}
