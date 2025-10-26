import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBlogDto } from './dto/create-blog.dto';
import { UpdateBlogDto } from './dto/update-blog.dto';
import slugify from 'slugify';

@Injectable()
export class BlogService {
  constructor(private prisma: PrismaService) {}

  async create(createBlogDto: CreateBlogDto) {
    const slug = slugify(createBlogDto.title, { lower: true, strict: true });
    
    return this.prisma.blog.create({
      data: {
        ...createBlogDto,
        slug,
      },
      include: {
        category: true,
        subcategory: true,
      },
    });
  }

  async findAll(query?: {
    published?: boolean;
    featured?: boolean;
    categoryId?: string;
    subcategoryId?: string;
    search?: string;
  }) {
    const where: any = {};

    if (query?.published !== undefined) {
      where.published = query.published;
    }

    if (query?.featured !== undefined) {
      where.featured = query.featured;
    }

    if (query?.categoryId) {
      where.categoryId = query.categoryId;
    }

    if (query?.subcategoryId) {
      where.subcategoryId = query.subcategoryId;
    }

    if (query?.search) {
      where.OR = [
        { title: { contains: query.search, mode: 'insensitive' } },
        { excerpt: { contains: query.search, mode: 'insensitive' } },
        { content: { contains: query.search, mode: 'insensitive' } },
      ];
    }

    return this.prisma.blog.findMany({
      where,
      include: {
        category: true,
        subcategory: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(slug: string) {
    const blog = await this.prisma.blog.findUnique({
      where: { slug },
      include: {
        category: true,
        subcategory: true,
      },
    });

    if (!blog) {
      throw new NotFoundException(`Blog with slug "${slug}" not found`);
    }

    // Increment views
    await this.prisma.blog.update({
      where: { slug },
      data: { views: { increment: 1 } },
    });

    return blog;
  }

  async findById(id: string) {
    const blog = await this.prisma.blog.findUnique({
      where: { id },
      include: {
        category: true,
        subcategory: true,
      },
    });

    if (!blog) {
      throw new NotFoundException(`Blog with id "${id}" not found`);
    }

    return blog;
  }

  async update(id: string, updateBlogDto: UpdateBlogDto) {
    const blog = await this.prisma.blog.findUnique({ where: { id } });

    if (!blog) {
      throw new NotFoundException(`Blog with id "${id}" not found`);
    }

    const data: any = { ...updateBlogDto };

    if (updateBlogDto.title && updateBlogDto.title !== blog.title) {
      data.slug = slugify(updateBlogDto.title, { lower: true, strict: true });
    }

    return this.prisma.blog.update({
      where: { id },
      data,
      include: {
        category: true,
        subcategory: true,
      },
    });
  }

  async remove(id: string) {
    const blog = await this.prisma.blog.findUnique({ where: { id } });

    if (!blog) {
      throw new NotFoundException(`Blog with id "${id}" not found`);
    }

    return this.prisma.blog.delete({ where: { id } });
  }

  async getRelatedBlogs(slug: string, limit: number = 3) {
    const currentBlog = await this.prisma.blog.findUnique({
      where: { slug },
    });

    if (!currentBlog) {
      return [];
    }

    return this.prisma.blog.findMany({
      where: {
        published: true,
        NOT: { slug },
        OR: [
          { categoryId: currentBlog.categoryId },
          { subcategoryId: currentBlog.subcategoryId },
        ],
      },
      take: limit,
      include: {
        category: true,
        subcategory: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }
}

