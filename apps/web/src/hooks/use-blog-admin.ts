'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import type { BlogCategory, BlogFaq, BlogPost, BlogSource, BlogStatus } from '@/lib/blog';

export type BlogPostAdmin = Omit<BlogPost, 'readMinutes'>;

export interface BlogPostInput {
  title: string;
  slug?: string;
  excerpt: string;
  body: string;
  category: BlogCategory;
  tags: string[];
  sources: BlogSource[];
  faqs: BlogFaq[];
  authorName?: string;
  status: BlogStatus;
}

const KEY = ['admin', 'blog'];

export function useAdminBlogPosts(q: string) {
  return useQuery({
    queryKey: [...KEY, q],
    queryFn: () => api.paginated<BlogPostAdmin>(`/blog/admin/all?limit=100${q ? `&q=${encodeURIComponent(q)}` : ''}`),
  });
}

export function useCreateBlogPost() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: BlogPostInput) => api.post<BlogPostAdmin>('/blog', input),
    onSuccess: () => qc.invalidateQueries({ queryKey: KEY }),
  });
}

export function useUpdateBlogPost() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...input }: Partial<BlogPostInput> & { id: string }) =>
      api.patch<BlogPostAdmin>(`/blog/${id}`, input),
    onSuccess: () => qc.invalidateQueries({ queryKey: KEY }),
  });
}

export function useDeleteBlogPost() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.delete(`/blog/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: KEY }),
  });
}
