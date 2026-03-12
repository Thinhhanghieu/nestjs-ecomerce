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
exports.WishlistService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../database/prisma.service");
let WishlistService = class WishlistService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async get(userId) {
        const includeQuery = { items: { include: { product: { include: { images: { where: { isPrimary: true }, take: 1 } } } } } };
        let wishlist = await this.prisma.wishlist.findUnique({
            where: { userId },
            include: includeQuery,
        });
        if (!wishlist) {
            wishlist = await this.prisma.wishlist.create({ data: { userId }, include: includeQuery });
        }
        return wishlist;
    }
    async toggle(userId, productId) {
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
        await this.prisma.wishlistItem.create({ data: { wishlistId: wishlist.id, productId } });
        return { action: 'added', productId };
    }
};
exports.WishlistService = WishlistService;
exports.WishlistService = WishlistService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], WishlistService);
//# sourceMappingURL=wishlist.service.js.map