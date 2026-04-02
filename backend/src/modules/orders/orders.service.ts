import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { OrderStatus, Prisma } from '@prisma/client';

export class CreateOrderDto {
  addressId: string;
  couponCode?: string;
  note?: string;
  paymentMethod: string;
}

@Injectable()
export class OrdersService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, dto: CreateOrderDto) {
    // 1. Get cart
    const cart = await this.prisma.cart.findUnique({
      where: { userId },
      include: {
        items: {
          include: {
            variant: { include: { inventory: true } },
            product: true,
          },
        },
      },
    });

    if (!cart?.items?.length) throw new BadRequestException('Cart is empty');

    // 2. Validate stock & calculate
    let subtotal = new Prisma.Decimal(0);
    for (const item of cart.items) {
      const avail =
        (item.variant.inventory?.quantity ?? 0) -
        (item.variant.inventory?.reserved ?? 0);
      if (avail < item.quantity) {
        throw new BadRequestException(
          `Not enough stock for ${item.product.name}`,
        );
      }
      subtotal = subtotal.plus(item.variant.price.mul(item.quantity));
    }

    // 3. Apply coupon
    let discountAmount = new Prisma.Decimal(0);
    let couponId: string | undefined;
    if (dto.couponCode) {
      const coupon = await this.prisma.coupon.findUnique({
        where: { code: dto.couponCode },
      });
      if (coupon && coupon.isActive && new Date() < coupon.expiresAt) {
        if (coupon.type === 'PERCENTAGE') {
          discountAmount = subtotal.mul(coupon.value).div(100);
        } else if (coupon.type === 'FIXED_AMOUNT') {
          discountAmount = coupon.value;
        }
        if (coupon.maxDiscount && discountAmount.gt(coupon.maxDiscount)) {
          discountAmount = coupon.maxDiscount;
        }
        couponId = coupon.id;
      }
    }

    const shippingFee = new Prisma.Decimal(30000); // 30k VND flat
    const total = subtotal.minus(discountAmount).plus(shippingFee);

    // 4. Create order in transaction
    const order = await this.prisma.$transaction(async (tx) => {
      const newOrder = await tx.order.create({
        data: {
          userId,
          addressId: dto.addressId,
          couponId,
          note: dto.note,
          subtotal,
          discountAmount,
          shippingFee,
          total,
          items: {
            create: cart.items.map((item) => ({
              productId: item.productId,
              variantId: item.variantId,
              quantity: item.quantity,
              unitPrice: item.variant.price,
              subtotal: item.variant.price.mul(item.quantity),
            })),
          },
          statusHistory: {
            create: { status: OrderStatus.PENDING, note: 'Order placed' },
          },
        },
      });

      // Reserve inventory
      for (const item of cart.items) {
        await tx.inventory.update({
          where: { variantId: item.variantId },
          data: { reserved: { increment: item.quantity } },
        });
      }

      // Update coupon usage
      if (couponId) {
        await tx.coupon.update({
          where: { id: couponId },
          data: { usedCount: { increment: 1 } },
        });
      }

      // Clear cart
      await tx.cartItem.deleteMany({ where: { cartId: cart.id } });

      return newOrder;
    });

    return this.findOne(order.id, userId);
  }

  async findAll(userId: string, page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      this.prisma.order.findMany({
        where: { userId },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          items: {
            include: {
              product: {
                include: { images: { where: { isPrimary: true }, take: 1 } },
              },
            },
          },
          payment: true,
        },
      }),
      this.prisma.order.count({ where: { userId } }),
    ]);
    return { data, total, page, limit };
  }

  async findOne(id: string, userId: string) {
    const order = await this.prisma.order.findFirst({
      where: { id, userId },
      include: {
        items: {
          include: {
            product: {
              include: { images: { where: { isPrimary: true }, take: 1 } },
            },
            variant: true,
          },
        },
        address: true,
        coupon: true,
        payment: true,
        statusHistory: { orderBy: { createdAt: 'desc' } },
      },
    });
    if (!order) throw new NotFoundException('Order not found');
    return order;
  }

  async cancel(id: string, userId: string) {
    const order = await this.prisma.order.findFirst({ where: { id, userId } });
    if (!order) throw new NotFoundException('Order not found');
    if (!['PENDING', 'CONFIRMED'].includes(order.status)) {
      throw new BadRequestException('Cannot cancel this order');
    }

    return this.prisma.$transaction(async (tx) => {
      const updated = await tx.order.update({
        where: { id },
        data: { status: OrderStatus.CANCELLED },
      });

      await tx.orderStatusHistory.create({
        data: {
          orderId: id,
          status: OrderStatus.CANCELLED,
          note: 'Cancelled by customer',
        },
      });

      // Release inventory reservation
      const items = await tx.orderItem.findMany({ where: { orderId: id } });
      for (const item of items) {
        await tx.inventory.update({
          where: { variantId: item.variantId },
          data: { reserved: { decrement: item.quantity } },
        });
      }

      return updated;
    });
  }

  async adminFindOne(id: string) {
    const order = await this.prisma.order.findUnique({
      where: { id },
      include: {
        user: {
          select: { id: true, email: true, firstName: true, lastName: true },
        },
        items: {
          include: {
            product: {
              include: { images: { where: { isPrimary: true }, take: 1 } },
            },
            variant: true,
          },
        },
        address: true,
        coupon: true,
        payment: true,
        statusHistory: { orderBy: { createdAt: 'desc' } },
      },
    });
    if (!order) throw new NotFoundException('Order not found');
    return order;
  }

  // Admin
  async adminFindAll(status?: OrderStatus, page = 1, limit = 20) {
    const skip = (page - 1) * limit;
    const where = status ? { status } : {};
    const [data, total] = await Promise.all([
      this.prisma.order.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          user: {
            select: { id: true, email: true, firstName: true, lastName: true },
          },
          _count: { select: { items: true } },
        },
      }),
      this.prisma.order.count({ where }),
    ]);
    return { data, total, page, limit };
  }

  async adminUpdateStatus(id: string, status: OrderStatus, note?: string) {
    return this.prisma.$transaction(async (tx) => {
      const order = await tx.order.update({ where: { id }, data: { status } });
      await tx.orderStatusHistory.create({
        data: { orderId: id, status, note },
      });

      // Release reserve when delivered
      if (status === OrderStatus.DELIVERED) {
        const items = await tx.orderItem.findMany({ where: { orderId: id } });
        for (const item of items) {
          await tx.inventory.update({
            where: { variantId: item.variantId },
            data: {
              quantity: { decrement: item.quantity },
              reserved: { decrement: item.quantity },
            },
          });
          await tx.product.update({
            where: { id: item.productId },
            data: { totalSold: { increment: item.quantity } },
          });
        }
      }

      return order;
    });
  }
}
