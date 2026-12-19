import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { BlogStatus, Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { RedisService } from '../redis/redis.service';
import { buildPaginatedResult } from '../common/dto/pagination.dto';
import { AdminBlogQueryDto, BlogQueryDto, CreateBlogPostDto, UpdateBlogPostDto } from './dto/blog.dto';

const LIST_CACHE = 'blog:list:*';

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 100)
    .replace(/-+$/, '');
}

/** ~200 words per minute — a comfortable pace for the simple-English audience. */
export function readMinutes(markdown: string): number {
  const words = markdown.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

// Public list rows omit the body (it can be long) but still return a read time.
const LIST_SELECT = {
  id: true,
  slug: true,
  title: true,
  excerpt: true,
  category: true,
  tags: true,
  authorName: true,
  publishedAt: true,
  updatedAt: true,
  body: true,
} satisfies Prisma.BlogPostSelect;

@Injectable()
export class BlogService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
  ) {}

  async list(query: BlogQueryDto) {
    const where: Prisma.BlogPostWhereInput = {
      status: BlogStatus.PUBLISHED,
      ...(query.category ? { category: query.category } : {}),
    };
    const cacheKey = `blog:list:${JSON.stringify(query)}`;
    return this.redis.remember(cacheKey, 60, async () => {
      const rows = await this.prisma.blogPost.findMany({
        where,
        select: LIST_SELECT,
        orderBy: [{ publishedAt: 'desc' }, { id: 'desc' }],
        ...(query.cursor ? { cursor: { id: query.cursor }, skip: 1 } : { skip: query.skip }),
        take: query.limit,
      });
      const items = rows.map(({ body, ...rest }) => ({ ...rest, readMinutes: readMinutes(body) }));
      return buildPaginatedResult(items, query);
    });
  }

  /** Every published slug + last-modified time, for the sitemap. */
  async sitemap() {
    return this.prisma.blogPost.findMany({
      where: { status: BlogStatus.PUBLISHED },
      select: { slug: true, updatedAt: true },
      orderBy: { publishedAt: 'desc' },
    });
  }

  async getBySlug(slug: string) {
    const post = await this.prisma.blogPost.findUnique({ where: { slug } });
    if (!post || post.status !== BlogStatus.PUBLISHED) throw new NotFoundException('Blog post not found');
    return { ...post, readMinutes: readMinutes(post.body) };
  }

  // ---- Admin ----

  async adminList(query: AdminBlogQueryDto) {
    const where: Prisma.BlogPostWhereInput = {
      ...(query.category ? { category: query.category } : {}),
      ...(query.status ? { status: query.status } : {}),
      ...(query.q ? { title: { contains: query.q, mode: 'insensitive' } } : {}),
    };
    const items = await this.prisma.blogPost.findMany({
      where,
      orderBy: [{ updatedAt: 'desc' }, { id: 'desc' }],
      skip: query.skip,
      take: query.limit,
    });
    return buildPaginatedResult(items, query);
  }

  private async uniqueSlug(base: string, excludeId?: string) {
    const root = base || 'post';
    let slug = root;
    for (let i = 2; ; i++) {
      const hit = await this.prisma.blogPost.findUnique({ where: { slug }, select: { id: true } });
      if (!hit || hit.id === excludeId) return slug;
      slug = `${root}-${i}`;
    }
  }

  async create(dto: CreateBlogPostDto) {
    const slug = dto.slug
      ? await this.assertSlugFree(dto.slug)
      : await this.uniqueSlug(slugify(dto.title));
    const status = dto.status ?? BlogStatus.DRAFT;
    const post = await this.prisma.blogPost.create({
      data: {
        ...dto,
        slug,
        status,
        sources: (dto.sources ?? []) as unknown as Prisma.InputJsonValue,
        faqs: (dto.faqs ?? []) as unknown as Prisma.InputJsonValue,
        publishedAt: status === BlogStatus.PUBLISHED ? new Date() : null,
      },
    });
    await this.redis.delPattern(LIST_CACHE);
    return post;
  }

  async update(id: string, dto: UpdateBlogPostDto) {
    const existing = await this.prisma.blogPost.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Blog post not found');
    if (dto.slug && dto.slug !== existing.slug) await this.assertSlugFree(dto.slug);

    // First publish stamps publishedAt; unpublishing keeps it so a re-publish
    // doesn't reshuffle the post to the top of the list.
    const publishing = dto.status === BlogStatus.PUBLISHED && !existing.publishedAt;
    const { sources, faqs, ...rest } = dto;
    const post = await this.prisma.blogPost.update({
      where: { id },
      data: {
        ...rest,
        ...(sources ? { sources: sources as unknown as Prisma.InputJsonValue } : {}),
        ...(faqs ? { faqs: faqs as unknown as Prisma.InputJsonValue } : {}),
        ...(publishing ? { publishedAt: new Date() } : {}),
      },
    });
    await this.redis.delPattern(LIST_CACHE);
    return post;
  }

  async remove(id: string) {
    const existing = await this.prisma.blogPost.findUnique({ where: { id }, select: { id: true } });
    if (!existing) throw new NotFoundException('Blog post not found');
    await this.prisma.blogPost.delete({ where: { id } });
    await this.redis.delPattern(LIST_CACHE);
    return { success: true };
  }

  private async assertSlugFree(slug: string) {
    const hit = await this.prisma.blogPost.findUnique({ where: { slug }, select: { id: true } });
    if (hit) throw new ConflictException('Another post already uses this slug');
    return slug;
  }
}
