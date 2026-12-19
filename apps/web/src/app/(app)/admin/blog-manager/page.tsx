'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Newspaper } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Skeleton } from '@/components/ui/skeleton';
import { Field, ConfirmDeleteButton } from '@/components/admin/catalog-form-helpers';
import { useAuthStore } from '@/stores/auth.store';
import { BLOG_CATEGORIES, type BlogCategory, type BlogFaq, type BlogSource, type BlogStatus } from '@/lib/blog';
import {
  useAdminBlogPosts,
  useCreateBlogPost,
  useDeleteBlogPost,
  useUpdateBlogPost,
  type BlogPostAdmin,
} from '@/hooks/use-blog-admin';

// Sources are edited one per line as "Title | https://url".
function sourcesToText(s: BlogSource[]) {
  return s.map((x) => `${x.title} | ${x.url}`).join('\n');
}
function textToSources(t: string): BlogSource[] {
  return t
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => {
      const i = l.lastIndexOf('|');
      return i === -1 ? { title: l, url: l } : { title: l.slice(0, i).trim(), url: l.slice(i + 1).trim() };
    });
}

// FAQs are edited as "Q: …" / "A: …" blocks separated by a blank line.
function faqsToText(f: BlogFaq[]) {
  return f.map((x) => `Q: ${x.question}\nA: ${x.answer}`).join('\n\n');
}
function textToFaqs(t: string): BlogFaq[] {
  return t
    .split(/\n\s*\n/)
    .map((block) => {
      const q = block.match(/^\s*Q:\s*([\s\S]*?)\n\s*A:/m)?.[1]?.trim();
      const a = block.match(/\n\s*A:\s*([\s\S]*)$/)?.[1]?.trim();
      return q && a ? { question: q, answer: a } : null;
    })
    .filter((x): x is BlogFaq => x !== null);
}

function BlogPostForm({ initial, onDone }: { initial?: BlogPostAdmin; onDone: () => void }) {
  const [form, setForm] = useState({
    title: initial?.title ?? '',
    slug: initial?.slug ?? '',
    excerpt: initial?.excerpt ?? '',
    body: initial?.body ?? '',
    category: (initial?.category ?? 'STUDENT_SUPPORT') as BlogCategory,
    tags: initial?.tags.join(', ') ?? '',
    sources: sourcesToText(initial?.sources ?? []),
    faqs: faqsToText(initial?.faqs ?? []),
    authorName: initial?.authorName ?? 'EduBridge Editorial Team',
    status: (initial?.status ?? 'DRAFT') as BlogStatus,
  });
  const create = useCreateBlogPost();
  const update = useUpdateBlogPost();
  const pending = create.isPending || update.isPending;
  const set = (patch: Partial<typeof form>) => setForm((f) => ({ ...f, ...patch }));

  const submit = () => {
    if (form.title.trim().length < 5) return toast.error('Title is too short');
    if (form.excerpt.trim().length < 20) return toast.error('Summary must be at least 20 characters');
    if (form.body.trim().length < 50) return toast.error('Article body is too short');
    const sources = textToSources(form.sources);
    if (form.status === 'PUBLISHED' && sources.length === 0) {
      return toast.error('Add at least one official source before publishing');
    }
    const payload = {
      title: form.title.trim(),
      ...(form.slug.trim() ? { slug: form.slug.trim() } : {}),
      excerpt: form.excerpt.trim(),
      body: form.body,
      category: form.category,
      tags: form.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      sources,
      faqs: textToFaqs(form.faqs),
      authorName: form.authorName.trim() || undefined,
      status: form.status,
    };
    const handlers = {
      onSuccess: () => {
        toast.success(initial ? 'Article saved' : 'Article created');
        onDone();
      },
      onError: (e: unknown) => toast.error((e as Error).message),
    };
    if (initial) update.mutate({ id: initial.id, ...payload }, handlers);
    else create.mutate(payload, handlers);
  };

  return (
    <div className="grid gap-3 rounded-lg border border-dashed border-border p-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <Field label="Title (put the main search phrase near the start)">
          <Input value={form.title} onChange={(e) => set({ title: e.target.value })} />
        </Field>
      </div>
      <Field label="URL slug (blank = from title)">
        <Input value={form.slug} onChange={(e) => set({ slug: e.target.value })} placeholder="national-scholarship-portal-guide" />
      </Field>
      <Field label="Category">
        <select
          className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
          value={form.category}
          onChange={(e) => set({ category: e.target.value as BlogCategory })}
        >
          {Object.entries(BLOG_CATEGORIES).map(([value, c]) => (
            <option key={value} value={value}>
              {c.label}
            </option>
          ))}
        </select>
      </Field>
      <div className="sm:col-span-2">
        <Field label="In-short summary (shown at the top + used as the Google description, ≤320 chars)">
          <Textarea value={form.excerpt} onChange={(e) => set({ excerpt: e.target.value })} rows={2} maxLength={320} />
        </Field>
      </div>
      <div className="sm:col-span-2">
        <Field label="Article body (Markdown: ## headings, - lists, | tables |, [links](https://…))">
          <Textarea
            value={form.body}
            onChange={(e) => set({ body: e.target.value })}
            rows={16}
            className="font-mono text-xs"
          />
        </Field>
      </div>
      <div className="sm:col-span-2">
        <Field label="Official sources — one per line: Title | https://official-url">
          <Textarea value={form.sources} onChange={(e) => set({ sources: e.target.value })} rows={4} className="font-mono text-xs" />
        </Field>
      </div>
      <div className="sm:col-span-2">
        <Field label="FAQs — blocks of 'Q: …' then 'A: …', separated by a blank line">
          <Textarea value={form.faqs} onChange={(e) => set({ faqs: e.target.value })} rows={6} className="font-mono text-xs" />
        </Field>
      </div>
      <Field label="Tags (comma separated)">
        <Input value={form.tags} onChange={(e) => set({ tags: e.target.value })} />
      </Field>
      <Field label="Author">
        <Input value={form.authorName} onChange={(e) => set({ authorName: e.target.value })} />
      </Field>
      <Field label="Status">
        <select
          className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
          value={form.status}
          onChange={(e) => set({ status: e.target.value as BlogStatus })}
        >
          <option value="DRAFT">Draft (hidden)</option>
          <option value="PUBLISHED">Published (live)</option>
        </select>
      </Field>
      <div className="flex items-end gap-2">
        <Button size="sm" onClick={submit} disabled={pending}>
          {initial ? 'Save' : 'Create article'}
        </Button>
        <Button size="sm" variant="outline" onClick={onDone}>
          Cancel
        </Button>
      </div>
    </div>
  );
}

function BlogPostsSection() {
  const [q, setQ] = useState('');
  const [editing, setEditing] = useState<BlogPostAdmin | 'new' | null>(null);
  const { data, isLoading } = useAdminBlogPosts(q);
  const update = useUpdateBlogPost();
  const del = useDeleteBlogPost();
  const posts = data?.data ?? [];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Articles</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Input placeholder="Search by title…" value={q} onChange={(e) => setQ(e.target.value)} className="max-w-xs" />
          <Button size="sm" onClick={() => setEditing('new')}>
            + New article
          </Button>
        </div>

        {editing === 'new' && <BlogPostForm onDone={() => setEditing(null)} />}

        {isLoading ? (
          <Skeleton className="h-24 w-full" />
        ) : (
          <div className="divide-y divide-border rounded-lg border border-border">
            {posts.length === 0 && <p className="p-4 text-sm text-muted-foreground">No articles yet.</p>}
            {posts.map((p) =>
              editing !== 'new' && editing?.id === p.id ? (
                <div key={p.id} className="p-2">
                  <BlogPostForm initial={p} onDone={() => setEditing(null)} />
                </div>
              ) : (
                <div key={p.id} className="flex flex-wrap items-center justify-between gap-3 p-3 text-sm">
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{p.title}</p>
                    <p className="text-muted-foreground">
                      {BLOG_CATEGORIES[p.category].label} ·{' '}
                      <span className={p.status === 'PUBLISHED' ? 'font-semibold text-emerald-600' : ''}>
                        {p.status === 'PUBLISHED' ? 'Published' : 'Draft'}
                      </span>{' '}
                      · {p.sources.length} source{p.sources.length === 1 ? '' : 's'} · {p.faqs.length} FAQ
                      {p.status === 'PUBLISHED' && (
                        <>
                          {' '}
                          ·{' '}
                          <Link href={`/blog/${p.slug}`} target="_blank" className="text-primary hover:underline">
                            View
                          </Link>
                        </>
                      )}
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={update.isPending}
                      onClick={() =>
                        update.mutate(
                          { id: p.id, status: p.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED' },
                          {
                            onSuccess: () => toast.success(p.status === 'PUBLISHED' ? 'Unpublished' : 'Published'),
                            onError: (e) => toast.error((e as Error).message),
                          },
                        )
                      }
                    >
                      {p.status === 'PUBLISHED' ? 'Unpublish' : 'Publish'}
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => setEditing(p)}>
                      Edit
                    </Button>
                    <ConfirmDeleteButton
                      onConfirm={() =>
                        del.mutate(p.id, {
                          onSuccess: () => toast.success('Article deleted'),
                          onError: (e) => toast.error((e as Error).message),
                        })
                      }
                    />
                  </div>
                </div>
              ),
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default function BlogManagerPage() {
  const router = useRouter();
  const role = useAuthStore((s) => s.user?.role);
  const hydrated = useAuthStore((s) => s.hydrated);
  const isAdmin = role === 'ADMIN' || role === 'SUPER_ADMIN';

  useEffect(() => {
    if (hydrated && !isAdmin) router.replace('/home');
  }, [hydrated, isAdmin, router]);

  if (!hydrated || !isAdmin) return null;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="flex items-center gap-2 text-2xl font-bold">
          <Newspaper className="h-6 w-6 text-primary" />
          Blog Manager
        </h1>
        <p className="text-muted-foreground">
          Write, publish and unpublish articles on <code>/blog</code>. Only use figures from official government or
          statutory-body sources, and list every one under Sources.
        </p>
      </div>
      <BlogPostsSection />
    </div>
  );
}
