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
exports.CategoriesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../database/prisma.service");
let CategoriesService = class CategoriesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll() {
        return this.prisma.category.findMany({
            where: { isActive: true },
            include: {
                children: { where: { isActive: true }, orderBy: { sortOrder: 'asc' } },
                _count: { select: { products: true } },
            },
            orderBy: { sortOrder: 'asc' },
        });
    }
    async findTree() {
        return this.prisma.category.findMany({
            where: { parentId: null, isActive: true },
            include: {
                children: {
                    where: { isActive: true },
                    include: { children: { where: { isActive: true } } },
                    orderBy: { sortOrder: 'asc' },
                },
            },
            orderBy: { sortOrder: 'asc' },
        });
    }
    async findOne(slug) {
        const category = await this.prisma.category.findUnique({
            where: { slug },
            include: {
                children: { where: { isActive: true } },
                parent: true,
                _count: { select: { products: true } },
            },
        });
        if (!category)
            throw new common_1.NotFoundException('Category not found');
        return category;
    }
    async create(dto) {
        const exists = await this.prisma.category.findUnique({ where: { slug: dto.slug } });
        if (exists)
            throw new common_1.ConflictException('Slug already exists');
        return this.prisma.category.create({ data: dto });
    }
    async update(id, dto) {
        return this.prisma.category.update({ where: { id }, data: dto });
    }
    async remove(id) {
        return this.prisma.category.update({ where: { id }, data: { isActive: false } });
    }
};
exports.CategoriesService = CategoriesService;
exports.CategoriesService = CategoriesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CategoriesService);
//# sourceMappingURL=categories.service.js.map