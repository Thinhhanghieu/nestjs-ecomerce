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
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../database/prisma.service");
const client_1 = require("@prisma/client");
let ProductsService = class ProductsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll(query) {
        const { search, categoryId, vendorId, status = 'ACTIVE', minPrice, maxPrice, isFeatured, sortBy = 'createdAt', sortOrder = 'desc', page = 1, limit = 20, } = query;
        const skip = (page - 1) * limit;
        const where = {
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
                orderBy: { [sortBy]: sortOrder },
                include: {
                    images: { where: { isPrimary: true }, take: 1 },
                    category: { select: { id: true, name: true, slug: true } },
                    vendor: { select: { id: true, shopName: true, shopSlug: true } },
                    _count: { select: { variants: true, reviews: true } },
                },
            }),
            this.prisma.product.count({ where }),
        ]);
        return { data, total, page: +page, limit: +limit, totalPages: Math.ceil(total / limit) };
    }
    async findOne(slug) {
        const product = await this.prisma.product.findUnique({
            where: { slug },
            include: {
                images: { orderBy: { sortOrder: 'asc' } },
                variants: {
                    where: { isActive: true },
                    include: { inventory: true },
                },
                category: true,
                vendor: { select: { id: true, shopName: true, shopSlug: true, logoUrl: true } },
                tags: true,
                reviews: {
                    take: 5,
                    orderBy: { createdAt: 'desc' },
                    include: { user: { select: { firstName: true, lastName: true, avatarUrl: true } } },
                },
            },
        });
        if (!product)
            throw new common_1.NotFoundException('Product not found');
        return product;
    }
    async create(vendorId, dto) {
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
    async update(id, userId, userRole, dto) {
        const product = await this.prisma.product.findUnique({ where: { id } });
        if (!product)
            throw new common_1.NotFoundException('Product not found');
        if (userRole === client_1.Role.VENDOR) {
            const vendor = await this.prisma.vendor.findUnique({ where: { userId } });
            if (!vendor || product.vendorId !== vendor.id) {
                throw new common_1.ForbiddenException('Not your product');
            }
        }
        const { variants, tagIds, ...productData } = dto;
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
        return this.prisma.product.findMany({
            where: { status: 'ACTIVE' },
            take: limit,
            include: { images: { where: { isPrimary: true }, take: 1 } },
            orderBy: { totalSold: 'desc' },
        });
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ProductsService);
//# sourceMappingURL=products.service.js.map