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
exports.OrdersService = exports.CreateOrderDto = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../database/prisma.service");
const client_1 = require("@prisma/client");
class CreateOrderDto {
    addressId;
    couponCode;
    note;
    paymentMethod;
}
exports.CreateOrderDto = CreateOrderDto;
let OrdersService = class OrdersService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(userId, dto) {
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
        if (!cart?.items?.length)
            throw new common_1.BadRequestException('Cart is empty');
        let subtotal = new client_1.Prisma.Decimal(0);
        for (const item of cart.items) {
            const avail = (item.variant.inventory?.quantity ?? 0) - (item.variant.inventory?.reserved ?? 0);
            if (avail < item.quantity) {
                throw new common_1.BadRequestException(`Not enough stock for ${item.product.name}`);
            }
            subtotal = subtotal.plus(item.variant.price.mul(item.quantity));
        }
        let discountAmount = new client_1.Prisma.Decimal(0);
        let couponId;
        if (dto.couponCode) {
            const coupon = await this.prisma.coupon.findUnique({ where: { code: dto.couponCode } });
            if (coupon && coupon.isActive && new Date() < coupon.expiresAt) {
                if (coupon.type === 'PERCENTAGE') {
                    discountAmount = subtotal.mul(coupon.value).div(100);
                }
                else if (coupon.type === 'FIXED_AMOUNT') {
                    discountAmount = coupon.value;
                }
                if (coupon.maxDiscount && discountAmount.gt(coupon.maxDiscount)) {
                    discountAmount = coupon.maxDiscount;
                }
                couponId = coupon.id;
            }
        }
        const shippingFee = new client_1.Prisma.Decimal(30000);
        const total = subtotal.minus(discountAmount).plus(shippingFee);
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
                        create: { status: client_1.OrderStatus.PENDING, note: 'Order placed' },
                    },
                },
            });
            for (const item of cart.items) {
                await tx.inventory.update({
                    where: { variantId: item.variantId },
                    data: { reserved: { increment: item.quantity } },
                });
            }
            if (couponId) {
                await tx.coupon.update({
                    where: { id: couponId },
                    data: { usedCount: { increment: 1 } },
                });
            }
            await tx.cartItem.deleteMany({ where: { cartId: cart.id } });
            return newOrder;
        });
        return this.findOne(order.id, userId);
    }
    async findAll(userId, page = 1, limit = 10) {
        const skip = (page - 1) * limit;
        const [data, total] = await Promise.all([
            this.prisma.order.findMany({
                where: { userId },
                skip,
                take: limit,
                orderBy: { createdAt: 'desc' },
                include: {
                    items: {
                        include: { product: { include: { images: { where: { isPrimary: true }, take: 1 } } } },
                    },
                    payment: true,
                },
            }),
            this.prisma.order.count({ where: { userId } }),
        ]);
        return { data, total, page, limit };
    }
    async findOne(id, userId) {
        const order = await this.prisma.order.findFirst({
            where: { id, userId },
            include: {
                items: {
                    include: {
                        product: { include: { images: { where: { isPrimary: true }, take: 1 } } },
                        variant: true,
                    },
                },
                address: true,
                coupon: true,
                payment: true,
                statusHistory: { orderBy: { createdAt: 'desc' } },
            },
        });
        if (!order)
            throw new common_1.NotFoundException('Order not found');
        return order;
    }
    async cancel(id, userId) {
        const order = await this.prisma.order.findFirst({ where: { id, userId } });
        if (!order)
            throw new common_1.NotFoundException('Order not found');
        if (!['PENDING', 'CONFIRMED'].includes(order.status)) {
            throw new common_1.BadRequestException('Cannot cancel this order');
        }
        return this.prisma.$transaction(async (tx) => {
            const updated = await tx.order.update({
                where: { id },
                data: { status: client_1.OrderStatus.CANCELLED },
            });
            await tx.orderStatusHistory.create({
                data: { orderId: id, status: client_1.OrderStatus.CANCELLED, note: 'Cancelled by customer' },
            });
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
    async adminFindAll(status, page = 1, limit = 20) {
        const skip = (page - 1) * limit;
        const where = status ? { status } : {};
        const [data, total] = await Promise.all([
            this.prisma.order.findMany({
                where,
                skip,
                take: limit,
                orderBy: { createdAt: 'desc' },
                include: {
                    user: { select: { id: true, email: true, firstName: true, lastName: true } },
                    _count: { select: { items: true } },
                },
            }),
            this.prisma.order.count({ where }),
        ]);
        return { data, total, page, limit };
    }
    async adminUpdateStatus(id, status, note) {
        return this.prisma.$transaction(async (tx) => {
            const order = await tx.order.update({ where: { id }, data: { status } });
            await tx.orderStatusHistory.create({ data: { orderId: id, status, note } });
            if (status === client_1.OrderStatus.DELIVERED) {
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
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], OrdersService);
//# sourceMappingURL=orders.service.js.map