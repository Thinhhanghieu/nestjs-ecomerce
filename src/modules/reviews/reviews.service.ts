import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

export class CreateReviewDto {
  orderItemId: string;
  rating: number; // 1-5
  comment?: string;
}

@Injectable()
export class ReviewsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, dto: CreateReviewDto) {
    const orderItem = await this.prisma.orderItem.findFirst({
      where: { id: dto.orderItemId },
      include: { order: true },
    });

    if (!orderItem) throw new NotFoundException('Order item not found');
    if (orderItem.order.userId !== userId) throw new ForbiddenException();
    if (orderItem.order.status !== 'DELIVERED') {
      throw new BadRequestException('Can only review after delivery');
    }

    const existing = await this.prisma.review.findUnique({
      where: { orderItemId: dto.orderItemId },
    });
    if (existing) throw new BadRequestException('Already reviewed this item');

    const review = await this.prisma.review.create({
      data: {
        userId,
        productId: orderItem.productId,
        orderItemId: dto.orderItemId,
        rating: dto.rating,
        comment: dto.comment,
        isVerified: true,
      },
    });

    // Update product rating
    const stats = await this.prisma.review.aggregate({
      where: { productId: orderItem.productId },
      _avg: { rating: true },
      _count: { rating: true },
    });

    await this.prisma.product.update({
      where: { id: orderItem.productId },
      data: {
        avgRating: stats._avg.rating ?? 0,
        reviewCount: stats._count.rating,
      },
    });

    return review;
  }

  async findByProduct(productId: string, page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      this.prisma.review.findMany({
        where: { productId },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          user: {
            select: { firstName: true, lastName: true, avatarUrl: true },
          },
        },
      }),
      this.prisma.review.count({ where: { productId } }),
    ]);
    return { data, total, page, limit };
  }
}
