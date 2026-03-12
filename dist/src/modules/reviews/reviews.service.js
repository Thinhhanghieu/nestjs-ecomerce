"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReviewsService = exports.CreateReviewDto = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../database/prisma.service");
class CreateReviewDto {
    orderItemId;
    rating;
    comment;
}
exports.CreateReviewDto = CreateReviewDto;
let ReviewsService = class ReviewsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(userId, dto) {
        const orderItem = await this.prisma.orderItem.findFirst({
            where: { id: dto.orderItemId },
            include: { order: true },
        });
        if (!orderItem)
            throw new common_1.NotFoundException('Order item not found');
        if (orderItem.order.userId !== userId)
            throw new common_1.ForbiddenException();
        if (orderItem.order.status !== 'DELIVERED') {
            throw new common_1.BadRequestException('Can only review after delivery');
        }
        const existing = await this.prisma.review.findUnique({ where: { orderItemId: dto.orderItemId } });
        if (existing)
            throw new common_1.BadRequestException('Already reviewed this item');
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
    async findByProduct(productId, page = 1, limit = 10) {
        const skip = (page - 1) * limit;
        const [data, total] = await Promise.all([
            this.prisma.review.findMany({
                where: { productId },
                skip,
                take: limit,
                orderBy: { createdAt: 'desc' },
                include: {
                    user: { select: { firstName: true, lastName: true, avatarUrl: true } },
                },
            }),
            this.prisma.review.count({ where: { productId } }),
        ]);
        return { data, total, page, limit };
    }
};
exports.ReviewsService = ReviewsService;
exports.ReviewsService = ReviewsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ReviewsService);
//# sourceMappingURL=reviews.service.js.map