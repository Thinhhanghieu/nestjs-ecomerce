"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = __importStar(require("bcrypt"));
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('🌱 Seeding database...');
    const adminHash = await bcrypt.hash('Admin@123', 12);
    const admin = await prisma.user.upsert({
        where: { email: 'admin@eshop.com' },
        update: {},
        create: {
            email: 'admin@eshop.com',
            firstName: 'Admin',
            lastName: 'System',
            passwordHash: adminHash,
            role: client_1.Role.SUPER_ADMIN,
            isVerified: true,
        },
    });
    console.log('✅ Admin:', admin.email);
    const vendorHash = await bcrypt.hash('Vendor@123', 12);
    const vendorUser = await prisma.user.upsert({
        where: { email: 'vendor@eshop.com' },
        update: {},
        create: {
            email: 'vendor@eshop.com',
            firstName: 'Top',
            lastName: 'Vendor',
            passwordHash: vendorHash,
            role: client_1.Role.VENDOR,
            isVerified: true,
        },
    });
    const vendor = await prisma.vendor.upsert({
        where: { userId: vendorUser.id },
        update: {},
        create: {
            userId: vendorUser.id,
            shopName: 'Top Shop',
            shopSlug: 'top-shop',
            isVerified: true,
            description: 'The best shop in town',
        },
    });
    console.log('✅ Vendor:', vendor.shopName);
    const electronics = await prisma.category.upsert({
        where: { slug: 'electronics' },
        update: {},
        create: { name: 'Electronics', slug: 'electronics', sortOrder: 1 },
    });
    const fashion = await prisma.category.upsert({
        where: { slug: 'fashion' },
        update: {},
        create: { name: 'Fashion', slug: 'fashion', sortOrder: 2 },
    });
    const phones = await prisma.category.upsert({
        where: { slug: 'phones' },
        update: {},
        create: { name: 'Smartphones', slug: 'phones', parentId: electronics.id, sortOrder: 1 },
    });
    console.log('✅ Categories created');
    const iphone = await prisma.product.upsert({
        where: { slug: 'iphone-15-pro-max' },
        update: {},
        create: {
            vendorId: vendor.id,
            categoryId: phones.id,
            name: 'iPhone 15 Pro Max',
            slug: 'iphone-15-pro-max',
            description: 'Apple iPhone 15 Pro Max 256GB - Titanium Design',
            basePrice: 29990000,
            salePrice: 27990000,
            status: client_1.ProductStatus.ACTIVE,
            isFeatured: true,
            variants: {
                create: [
                    {
                        sku: 'IP15PM-256-BLK',
                        attributes: { color: 'Black Titanium', storage: '256GB' },
                        price: 27990000,
                        inventory: { create: { quantity: 50 } },
                    },
                    {
                        sku: 'IP15PM-512-BLK',
                        attributes: { color: 'Black Titanium', storage: '512GB' },
                        price: 32990000,
                        inventory: { create: { quantity: 30 } },
                    },
                ],
            },
        },
    });
    console.log('✅ Product:', iphone.name);
    await prisma.tag.createMany({
        data: [
            { name: 'Trending', slug: 'trending' },
            { name: 'New Arrival', slug: 'new-arrival' },
            { name: 'Sale', slug: 'sale' },
            { name: 'Best Seller', slug: 'best-seller' },
        ],
        skipDuplicates: true,
    });
    await prisma.coupon.upsert({
        where: { code: 'WELCOME10' },
        update: {},
        create: {
            code: 'WELCOME10',
            type: 'PERCENTAGE',
            value: 10,
            minOrderValue: 200000,
            maxDiscount: 100000,
            usageLimit: 1000,
            isActive: true,
            startsAt: new Date(),
            expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
        },
    });
    console.log('✅ Coupon WELCOME10 created (10% off, max 100k)');
    console.log('\n🎉 Seeding completed!');
    console.log('📧 Admin: admin@eshop.com / Admin@123');
    console.log('📧 Vendor: vendor@eshop.com / Vendor@123');
}
main()
    .catch((e) => { console.error(e); process.exit(1); })
    .finally(() => prisma.$disconnect());
//# sourceMappingURL=seed.js.map