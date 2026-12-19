import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { BlogCategory, BlogStatus } from '@prisma/client';
import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsEnum,
  IsOptional,
  IsString,
  IsUrl,
  Matches,
  MaxLength,
  MinLength,
  ValidateNested,
} from 'class-validator';
import { PaginationDto } from '../../common/dto/pagination.dto';

export class BlogQueryDto extends PaginationDto {
  @ApiPropertyOptional({ enum: BlogCategory })
  @IsOptional()
  @IsEnum(BlogCategory)
  category?: BlogCategory;
}

export class AdminBlogQueryDto extends BlogQueryDto {
  @ApiPropertyOptional({ description: 'Search by title' })
  @IsOptional()
  @IsString()
  q?: string;

  @ApiPropertyOptional({ enum: BlogStatus })
  @IsOptional()
  @IsEnum(BlogStatus)
  status?: BlogStatus;
}

export class BlogSourceDto {
  @ApiProperty({ description: 'e.g. "AISHE 2021-22 Final Report, Ministry of Education"' })
  @IsString()
  @MinLength(2)
  @MaxLength(300)
  title!: string;

  @ApiProperty()
  @IsUrl({ protocols: ['https', 'http'], require_protocol: true })
  url!: string;
}

export class BlogFaqDto {
  @ApiProperty()
  @IsString()
  @MinLength(5)
  @MaxLength(300)
  question!: string;

  @ApiProperty()
  @IsString()
  @MinLength(5)
  @MaxLength(2000)
  answer!: string;
}

export class CreateBlogPostDto {
  @ApiProperty()
  @IsString()
  @MinLength(5)
  @MaxLength(200)
  title!: string;

  @ApiPropertyOptional({ description: 'URL slug; derived from the title when omitted' })
  @IsOptional()
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, { message: 'slug must be lowercase words separated by hyphens' })
  @MaxLength(120)
  slug?: string;

  @ApiProperty({ description: 'Short summary, also used as the meta description' })
  @IsString()
  @MinLength(20)
  @MaxLength(320)
  excerpt!: string;

  @ApiProperty({ description: 'Markdown body' })
  @IsString()
  @MinLength(50)
  body!: string;

  @ApiProperty({ enum: BlogCategory })
  @IsEnum(BlogCategory)
  category!: BlogCategory;

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(12)
  @IsString({ each: true })
  tags?: string[];

  @ApiPropertyOptional({ type: [BlogSourceDto] })
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(30)
  @ValidateNested({ each: true })
  @Type(() => BlogSourceDto)
  sources?: BlogSourceDto[];

  @ApiPropertyOptional({ type: [BlogFaqDto] })
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(20)
  @ValidateNested({ each: true })
  @Type(() => BlogFaqDto)
  faqs?: BlogFaqDto[];

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(100)
  authorName?: string;

  @ApiPropertyOptional({ enum: BlogStatus, default: BlogStatus.DRAFT })
  @IsOptional()
  @IsEnum(BlogStatus)
  status?: BlogStatus;
}

export class UpdateBlogPostDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MinLength(5)
  @MaxLength(200)
  title?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, { message: 'slug must be lowercase words separated by hyphens' })
  @MaxLength(120)
  slug?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MinLength(20)
  @MaxLength(320)
  excerpt?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MinLength(50)
  body?: string;

  @ApiPropertyOptional({ enum: BlogCategory })
  @IsOptional()
  @IsEnum(BlogCategory)
  category?: BlogCategory;

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(12)
  @IsString({ each: true })
  tags?: string[];

  @ApiPropertyOptional({ type: [BlogSourceDto] })
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(30)
  @ValidateNested({ each: true })
  @Type(() => BlogSourceDto)
  sources?: BlogSourceDto[];

  @ApiPropertyOptional({ type: [BlogFaqDto] })
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(20)
  @ValidateNested({ each: true })
  @Type(() => BlogFaqDto)
  faqs?: BlogFaqDto[];

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(100)
  authorName?: string;

  @ApiPropertyOptional({ enum: BlogStatus })
  @IsOptional()
  @IsEnum(BlogStatus)
  status?: BlogStatus;
}
