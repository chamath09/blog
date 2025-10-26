import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSubcategoryDto } from './dto/create-subcategory.dto';
import { UpdateSubcategoryDto } from './dto/update-subcategory.dto';
import slugify from 'slugify';

@Injectable()
export class SubcategoryService {
  constructor(private prisma: PrismaService) {}

  async create(createSubcategoryDto: CreateSubcategoryDto) {
    const slug = slugify(createSubcategoryDto.name, { lower: true, strict: true });
    
    return this.prisma.subcategory.create({
      data: {
        ...createSubcategoryDto,
        slug,
      },
      include: {
        category: true,
        _count: {
          select: { blogs: true },
        },
      },
    });
  }

  async findAll(categoryId?: string) {
    const where = categoryId ? { categoryId } : {};
    
    return this.prisma.subcategory.findMany({
      where,
      include: {
        category: true,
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
    const subcategory = await this.prisma.subcategory.findUnique({
      where: { slug },
      include: {
        category: true,
        _count: {
          select: { blogs: true },
        },
      },
    });

    if (!subcategory) {
      throw new NotFoundException(`Subcategory with slug "${slug}" not found`);
    }

    return subcategory;
  }

  async update(id: string, updateSubcategoryDto: UpdateSubcategoryDto) {
    const subcategory = await this.prisma.subcategory.findUnique({ where: { id } });

    if (!subcategory) {
      throw new NotFoundException(`Subcategory with id "${id}" not found`);
    }

    const data: any = { ...updateSubcategoryDto };

    if (updateSubcategoryDto.name && updateSubcategoryDto.name !== subcategory.name) {
      data.slug = slugify(updateSubcategoryDto.name, { lower: true, strict: true });
    }

    return this.prisma.subcategory.update({
      where: { id },
      data,
      include: {
        category: true,
        _count: {
          select: { blogs: true },
        },
      },
    });
  }

  async remove(id: string) {
    const subcategory = await this.prisma.subcategory.findUnique({ where: { id } });

    if (!subcategory) {
      throw new NotFoundException(`Subcategory with id "${id}" not found`);
    }

    return this.prisma.subcategory.delete({ where: { id } });
  }
}

