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
exports.CartService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../database/prisma.service");
let CartService = class CartService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getCart(userId) {
        let cart = await this.prisma.cart.findUnique({
            where: { userId },
            include: {
                items: {
                    include: {
                        product: {
                            include: { images: { where: { isPrimary: true }, take: 1 } },
                        },
                        variant: { include: { inventory: true } },
                    },
                },
            },
        });
        if (!cart) {
            cart = await this.prisma.cart.create({
                data: { userId },
                include: {
                    items: {
                        include: {
                            product: { include: { images: { where: { isPrimary: true }, take: 1 } } },
                            variant: { include: { inventory: true } },
                        },
                    },
                },
            });
        }
        return cart;
    }
    async addItem(userId, productId, variantId, quantity) {
        const cart = await this.getOrCreateCart(userId);
        const inventory = await this.prisma.inventory.findUnique({ where: { variantId } });
        const available = (inventory?.quantity ?? 0) - (inventory?.reserved ?? 0);
        if (available < quantity) {
            throw new common_1.BadRequestException(`Only ${available} items available in stock`);
        }
        const existingItem = await this.prisma.cartItem.findUnique({
            where: { cartId_variantId: { cartId: cart.id, variantId } },
        });
        if (existingItem) {
            return this.prisma.cartItem.update({
                where: { id: existingItem.id },
                data: { quantity: existingItem.quantity + quantity },
            });
        }
        return this.prisma.cartItem.create({
            data: { cartId: cart.id, productId, variantId, quantity },
        });
    }
    async updateItem(userId, itemId, quantity) {
        const cart = await this.getOrCreateCart(userId);
        const item = await this.prisma.cartItem.findFirst({
            where: { id: itemId, cartId: cart.id },
        });
        if (!item)
            throw new common_1.NotFoundException('Cart item not found');
        if (quantity <= 0) {
            await this.prisma.cartItem.delete({ where: { id: itemId } });
            return { message: 'Item removed' };
        }
        return this.prisma.cartItem.update({
            where: { id: itemId },
            data: { quantity },
        });
    }
    async removeItem(userId, itemId) {
        const cart = await this.getOrCreateCart(userId);
        const item = await this.prisma.cartItem.findFirst({
            where: { id: itemId, cartId: cart.id },
        });
        if (!item)
            throw new common_1.NotFoundException('Cart item not found');
        await this.prisma.cartItem.delete({ where: { id: itemId } });
        return { message: 'Item removed from cart' };
    }
    async clearCart(userId) {
        const cart = await this.getOrCreateCart(userId);
        await this.prisma.cartItem.deleteMany({ where: { cartId: cart.id } });
        return { message: 'Cart cleared' };
    }
    async getOrCreateCart(userId) {
        let cart = await this.prisma.cart.findUnique({ where: { userId } });
        if (!cart)
            cart = await this.prisma.cart.create({ data: { userId } });
        return cart;
    }
};
exports.CartService = CartService;
exports.CartService = CartService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CartService);
//# sourceMappingURL=cart.service.js.map