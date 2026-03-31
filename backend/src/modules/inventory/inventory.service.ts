import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class InventoryService {
  constructor(private prisma: PrismaService) {}

  async getByVariant(variantId: string) {
    return this.prisma.inventory.findUnique({ where: { variantId } });
  }

  async updateStock(variantId: string, quantity: number) {
    return this.prisma.inventory.upsert({
      where: { variantId },
      create: { variantId, quantity },
      update: { quantity },
    });
  }

  async getLowStock(threshold = 5) {
    return this.prisma.inventory.findMany({
      where: { quantity: { lte: threshold } },
      include: {
        variant: {
          include: {
            product: { select: { id: true, name: true, slug: true } },
          },
        },
      },
    });
  }
}
