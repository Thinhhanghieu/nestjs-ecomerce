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
exports.CouponsService = exports.CreateCouponDto = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../database/prisma.service");
class CreateCouponDto {
    code;
    type;
    value;
    minOrderValue;
    maxDiscount;
    usageLimit;
    startsAt;
    expiresAt;
}
exports.CreateCouponDto = CreateCouponDto;
let CouponsService = class CouponsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async validate(code, orderValue) {
        const coupon = await this.prisma.coupon.findUnique({ where: { code } });
        if (!coupon || !coupon.isActive)
            throw new common_1.NotFoundException('Coupon not found or inactive');
        if (new Date() < coupon.startsAt)
            throw new common_1.BadRequestException('Coupon not yet active');
        if (new Date() > coupon.expiresAt)
            throw new common_1.BadRequestException('Coupon expired');
        if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
            throw new common_1.BadRequestException('Coupon usage limit reached');
        }
        if (coupon.minOrderValue && orderValue < Number(coupon.minOrderValue)) {
            throw new common_1.BadRequestException(`Minimum order value is ${coupon.minOrderValue}`);
        }
        return coupon;
    }
    async create(dto) {
        return this.prisma.coupon.create({
            data: {
                ...dto,
                startsAt: new Date(dto.startsAt),
                expiresAt: new Date(dto.expiresAt),
            },
        });
    }
    async findAll() {
        return this.prisma.coupon.findMany({ orderBy: { createdAt: 'desc' } });
    }
    async toggle(id) {
        const coupon = await this.prisma.coupon.findUnique({ where: { id } });
        if (!coupon)
            throw new common_1.NotFoundException();
        return this.prisma.coupon.update({ where: { id }, data: { isActive: !coupon.isActive } });
    }
};
exports.CouponsService = CouponsService;
exports.CouponsService = CouponsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CouponsService);
//# sourceMappingURL=coupons.service.js.map