import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

export class CreateVendorDto {
  shopName: string;
  shopSlug: string;
  description?: string;
}

@Injectable()
export class VendorsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, dto: CreateVendorDto) {
    const existing = await this.prisma.vendor.findUnique({ where: { userId } });
    if (existing)
      throw new ConflictException('User already has a vendor account');
    const slugExists = await this.prisma.vendor.findUnique({
      where: { shopSlug: dto.shopSlug },
    });
    if (slugExists) throw new ConflictException('Shop slug already taken');

    const vendor = await this.prisma.vendor.create({
      data: { ...dto, userId },
    });
    await this.prisma.user.update({
      where: { id: userId },
      data: { role: 'VENDOR' },
    });
    return vendor;
  }

  async findBySlug(slug: string) {
    const vendor = await this.prisma.vendor.findUnique({
      where: { shopSlug: slug },
      include: { _count: { select: { products: true } } },
    });
    if (!vendor) throw new NotFoundException('Vendor not found');
    return vendor;
  }

  async findMyVendor(userId: string) {
    const vendor = await this.prisma.vendor.findUnique({ where: { userId } });
    if (!vendor) throw new NotFoundException('You have no vendor account');
    return vendor;
  }

  async update(userId: string, dto: Partial<CreateVendorDto>) {
    const vendor = await this.prisma.vendor.findUnique({ where: { userId } });
    if (!vendor) throw new NotFoundException('Vendor account not found');
    return this.prisma.vendor.update({ where: { id: vendor.id }, data: dto });
  }

  async adminFindAll(page = 1, limit = 20) {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      this.prisma.vendor.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          user: {
            select: {
              email: true,
              firstName: true,
              lastName: true,
              isVerified: true,
            },
          },
          _count: { select: { products: true } },
        },
      }),
      this.prisma.vendor.count(),
    ]);
    return { data, total, page, limit };
  }
}
