import { Body, Controller, Delete, Get, Header, Param, Patch, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { BlogService } from './blog.service';
import { AdminBlogQueryDto, BlogQueryDto, CreateBlogPostDto, UpdateBlogPostDto } from './dto/blog.dto';
import { Public } from '../common/decorators/public.decorator';
import { Roles } from '../common/decorators/roles.decorator';

const CATALOG_CACHE = 'public, max-age=60, stale-while-revalidate=300';

@ApiTags('blog')
@ApiBearerAuth()
@Controller('blog')
export class BlogController {
  constructor(private readonly blog: BlogService) {}

  @Public()
  @Get()
  @Header('Cache-Control', CATALOG_CACHE)
  @ApiOperation({ summary: 'List published blog posts' })
  list(@Query() query: BlogQueryDto) {
    return this.blog.list(query);
  }

  // Static routes are declared before `:slug` so Nest doesn't treat them as slugs.
  @Public()
  @Get('sitemap')
  @Header('Cache-Control', CATALOG_CACHE)
  @ApiOperation({ summary: 'Published slugs + last-modified times, for sitemap.xml' })
  sitemap() {
    return this.blog.sitemap();
  }

  @Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN)
  @Get('admin/all')
  @ApiOperation({ summary: 'List all posts incl. drafts (platform admin only)' })
  adminList(@Query() query: AdminBlogQueryDto) {
    return this.blog.adminList(query);
  }

  @Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN)
  @Post()
  @ApiOperation({ summary: 'Create a blog post (platform admin only)' })
  create(@Body() dto: CreateBlogPostDto) {
    return this.blog.create(dto);
  }

  @Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN)
  @Patch(':id')
  @ApiOperation({ summary: 'Update / publish / unpublish a blog post (platform admin only)' })
  update(@Param('id') id: string, @Body() dto: UpdateBlogPostDto) {
    return this.blog.update(id, dto);
  }

  @Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN)
  @Delete(':id')
  @ApiOperation({ summary: 'Delete a blog post (platform admin only)' })
  remove(@Param('id') id: string) {
    return this.blog.remove(id);
  }

  @Public()
  @Get(':slug')
  @Header('Cache-Control', CATALOG_CACHE)
  @ApiOperation({ summary: 'Get a published blog post by slug' })
  get(@Param('slug') slug: string) {
    return this.blog.getBySlug(slug);
  }
}
