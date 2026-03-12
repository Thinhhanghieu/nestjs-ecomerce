import { PrismaClient, Role, ProductStatus } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // 1. Create admin user
  const adminHash = await bcrypt.hash('Admin@123', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@eshop.com' },
    update: {},
    create: {
      email: 'admin@eshop.com',
      firstName: 'Admin',
      lastName: 'System',
      passwordHash: adminHash,
      role: Role.SUPER_ADMIN,
      isVerified: true,
    },
  });
  console.log('✅ Admin:', admin.email);

  // 2. Create vendor user
  const vendorHash = await bcrypt.hash('Vendor@123', 12);
  const vendorUser = await prisma.user.upsert({
    where: { email: 'vendor@eshop.com' },
    update: {},
    create: {
      email: 'vendor@eshop.com',
      firstName: 'Top',
      lastName: 'Vendor',
      passwordHash: vendorHash,
      role: Role.VENDOR,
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

  // 3. Create categories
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

  // 4. Create products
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
      status: ProductStatus.ACTIVE,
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

  // 5. Create tags
  await prisma.tag.createMany({
    data: [
      { name: 'Trending', slug: 'trending' },
      { name: 'New Arrival', slug: 'new-arrival' },
      { name: 'Sale', slug: 'sale' },
      { name: 'Best Seller', slug: 'best-seller' },
    ],
    skipDuplicates: true,
  });

  // 6. Create sample coupon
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
