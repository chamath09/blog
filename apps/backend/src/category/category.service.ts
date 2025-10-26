import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import slugify from 'slugify';

@Injectable()
export class CategoryService {
  constructor(private prisma: PrismaService) {}

  async create(createCategoryDto: CreateCategoryDto) {
    const slug = slugify(createCategoryDto.name, { lower: true, strict: true });
    
    return this.prisma.category.create({
      data: {
        ...createCategoryDto,
        slug,
      },
      include: {
        subcategories: true,
        _count: {
          select: { blogs: true },
        },
      },
    });
  }

  async findAll() {
    return this.prisma.category.findMany({
      include: {
        subcategories: true,
        _count: {
          select: { blogs: true },
        },
      },
      orderBy: {
        name: 'asc',
      },
    });
  }

  async findOne(slug: string) {
    const category = await this.prisma.category.findUnique({
      where: { slug },
      include: {
        subcategories: true,
        _count: {
          select: { blogs: true },
        },
      },
    });

    if (!category) {
      throw new NotFoundException(`Category with slug "${slug}" not found`);
    }

    return category;
  }

  async update(id: string, updateCategoryDto: UpdateCategoryDto) {
    const category = await this.prisma.category.findUnique({ where: { id } });

    if (!category) {
      throw new NotFoundException(`Category with id "${id}" not found`);
    }

    const data: any = { ...updateCategoryDto };

    if (updateCategoryDto.name && updateCategoryDto.name !== category.name) {
      data.slug = slugify(updateCategoryDto.name, { lower: true, strict: true });
    }

    return this.prisma.category.update({
      where: { id },
      data,
      include: {
        subcategories: true,
        _count: {
          select: { blogs: true },
        },
      },
    });
  }

  async remove(id: string) {
    const category = await this.prisma.category.findUnique({ where: { id } });

    if (!category) {
      throw new NotFoundException(`Category with id "${id}" not found`);
    }

    return this.prisma.category.delete({ where: { id } });
  }
}

