import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import {
  CreateProductDto,
  UpdateProductDto,
  QueryProductDto,
} from './dto/product.dto';
import { Prisma, Role } from '@prisma/client';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async findAll(query: QueryProductDto) {
    const {
      search,
      categoryId,
      vendorId,
      status = 'ACTIVE',
      minPrice,
      maxPrice,
      isFeatured,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      page = 1,
      limit = 20,
    } = query;

    const skip = (page - 1) * limit;

    const where: Prisma.ProductWhereInput = {
      status,
      ...(isFeatured !== undefined && { isFeatured }),
      ...(categoryId && { categoryId }),
      ...(vendorId && { vendorId }),
      ...(search && {
        OR: [
          { name: { contains: search, mode: 'insensitive' } },
          { description: { contains: search, mode: 'insensitive' } },
        ],
      }),
      ...((minPrice || maxPrice) && {
        basePrice: {
          ...(minPrice && { gte: minPrice }),
          ...(maxPrice && { lte: maxPrice }),
        },
      }),
    };

    const [data, total] = await Promise.all([
      this.prisma.product.findMany({
        where,
        skip,
        take: +limit,
        orderBy: {
          [sortBy]: sortOrder,
        } as Prisma.ProductOrderByWithRelationInput,
        include: {
          images: { where: { isPrimary: true }, take: 1 },
          category: { select: { id: true, name: true, slug: true } },
          vendor: { select: { id: true, shopName: true, shopSlug: true } },
          _count: { select: { variants: true, reviews: true } },
        },
      }),
      this.prisma.product.count({ where }),
    ]);

    return {
      data,
      total,
      page: +page,
      limit: +limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(slug: string) {
    const product = await this.prisma.product.findUnique({
      where: { slug },
      include: {
        images: { orderBy: { sortOrder: 'asc' } },
        variants: {
          where: { isActive: true },
          include: { inventory: true },
        },
        category: true,
        vendor: {
          select: { id: true, shopName: true, shopSlug: true, logoUrl: true },
        },
        tags: true,
        reviews: {
          take: 5,
          orderBy: { createdAt: 'desc' },
          include: {
            user: {
              select: { firstName: true, lastName: true, avatarUrl: true },
            },
          },
        },
      },
    });
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  async create(vendorId: string, dto: CreateProductDto) {
    const { variants, tagIds, ...productData } = dto;

    const product = await this.prisma.product.create({
      data: {
        ...productData,
        basePrice: productData.basePrice,
        vendorId,
        ...(tagIds?.length && {
          tags: { connect: tagIds.map((id) => ({ id })) },
        }),
        ...(variants?.length && {
          variants: {
            create: variants.map(({ stock, ...v }) => ({
              ...v,
              inventory: { create: { quantity: stock } },
            })),
          },
        }),
      },
      include: { variants: { include: { inventory: true } }, images: true },
    });

    return product;
  }

  async update(
    id: string,
    userId: string,
    userRole: Role,
    dto: UpdateProductDto,
  ) {
    const product = await this.prisma.product.findUnique({ where: { id } });
    if (!product) throw new NotFoundException('Product not found');

    // Only vendor owner or admin can update
    if (userRole === Role.VENDOR) {
      const vendor = await this.prisma.vendor.findUnique({ where: { userId } });
      if (!vendor || product.vendorId !== vendor.id) {
        throw new ForbiddenException('Not your product');
      }
    }

    const { tagIds, variants, ...productData } = dto;
    void variants;
    return this.prisma.product.update({
      where: { id },
      data: {
        ...productData,
        ...(tagIds && {
          tags: { set: tagIds.map((tagId) => ({ id: tagId })) },
        }),
      },
    });
  }

  async getFeatured(limit = 8) {
    return this.prisma.product.findMany({
      where: { status: 'ACTIVE', isFeatured: true },
      take: limit,
      include: {
        images: { where: { isPrimary: true }, take: 1 },
        vendor: { select: { shopName: true } },
      },
      orderBy: { totalSold: 'desc' },
    });
  }

  async getBestSellers(limit = 10) {
    console.log('getBestSellers');
    return this.prisma.product.findMany({
      where: { status: 'ACTIVE' },
      take: limit,
      include: { images: { where: { isPrimary: true }, take: 1 } },
      orderBy: { totalSold: 'desc' },
    });
  }

  async delete(id: string, userId: string, userRole: Role) {
    const product = await this.prisma.product.findUnique({ where: { id } });
    if (!product) throw new NotFoundException('Product not found');

    if (userRole === Role.VENDOR) {
      const vendor = await this.prisma.vendor.findUnique({ where: { userId } });
      if (!vendor || product.vendorId !== vendor.id) {
        throw new ForbiddenException('Not your product');
      }
    }

    return this.prisma.product.delete({ where: { id } });
  }
}
