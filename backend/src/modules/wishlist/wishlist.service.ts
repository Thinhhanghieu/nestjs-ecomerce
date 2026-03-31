import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class WishlistService {
  constructor(private prisma: PrismaService) {}

  async get(userId: string) {
    const includeQuery = {
      items: {
        include: {
          product: {
            include: { images: { where: { isPrimary: true }, take: 1 } },
          },
        },
      },
    };
    let wishlist = await this.prisma.wishlist.findUnique({
      where: { userId },
      include: includeQuery,
    });
    if (!wishlist) {
      wishlist = await this.prisma.wishlist.create({
        data: { userId },
        include: includeQuery,
      });
    }
    return wishlist;
  }

  async toggle(userId: string, productId: string) {
    let wishlist = await this.prisma.wishlist.findUnique({ where: { userId } });
    if (!wishlist)
      wishlist = await this.prisma.wishlist.create({ data: { userId } });

    const existing = await this.prisma.wishlistItem.findFirst({
      where: { wishlistId: wishlist.id, productId },
    });

    if (existing) {
      await this.prisma.wishlistItem.delete({ where: { id: existing.id } });
      return { action: 'removed', productId };
    }

    await this.prisma.wishlistItem.create({
      data: { wishlistId: wishlist.id, productId },
    });
    return { action: 'added', productId };
  }
}
