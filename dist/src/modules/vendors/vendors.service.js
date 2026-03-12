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
exports.VendorsService = exports.CreateVendorDto = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../database/prisma.service");
class CreateVendorDto {
    shopName;
    shopSlug;
    description;
}
exports.CreateVendorDto = CreateVendorDto;
let VendorsService = class VendorsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(userId, dto) {
        const existing = await this.prisma.vendor.findUnique({ where: { userId } });
        if (existing)
            throw new common_1.ConflictException('User already has a vendor account');
        const slugExists = await this.prisma.vendor.findUnique({ where: { shopSlug: dto.shopSlug } });
        if (slugExists)
            throw new common_1.ConflictException('Shop slug already taken');
        const vendor = await this.prisma.vendor.create({ data: { ...dto, userId } });
        await this.prisma.user.update({ where: { id: userId }, data: { role: 'VENDOR' } });
        return vendor;
    }
    async findBySlug(slug) {
        const vendor = await this.prisma.vendor.findUnique({
            where: { shopSlug: slug },
            include: { _count: { select: { products: true } } },
        });
        if (!vendor)
            throw new common_1.NotFoundException('Vendor not found');
        return vendor;
    }
    async findMyVendor(userId) {
        const vendor = await this.prisma.vendor.findUnique({ where: { userId } });
        if (!vendor)
            throw new common_1.NotFoundException('You have no vendor account');
        return vendor;
    }
    async update(userId, dto) {
        const vendor = await this.prisma.vendor.findUnique({ where: { userId } });
        if (!vendor)
            throw new common_1.NotFoundException('Vendor account not found');
        return this.prisma.vendor.update({ where: { id: vendor.id }, data: dto });
    }
};
exports.VendorsService = VendorsService;
exports.VendorsService = VendorsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], VendorsService);
//# sourceMappingURL=vendors.service.js.map