import 'dotenv/config';
import { PrismaClient, Role, ProductStatus, OrderStatus, PaymentMethod, PaymentStatus } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // ========================
  // 1. USERS
  // ========================
  const adminHash = await bcrypt.hash('Admin@123', 12);
  const vendorHash = await bcrypt.hash('Vendor@123', 12);
  const customerHash = await bcrypt.hash('Customer@123', 12);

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

  // Vendor users
  const vendorUser1 = await prisma.user.upsert({
    where: { email: 'atelier@eshop.com' },
    update: {},
    create: {
      email: 'atelier@eshop.com',
      firstName: 'Emma',
      lastName: 'Laurent',
      passwordHash: vendorHash,
      role: Role.VENDOR,
      isVerified: true,
    },
  });

  const vendorUser2 = await prisma.user.upsert({
    where: { email: 'nordic@eshop.com' },
    update: {},
    create: {
      email: 'nordic@eshop.com',
      firstName: 'Lars',
      lastName: 'Nordstrom',
      passwordHash: vendorHash,
      role: Role.VENDOR,
      isVerified: true,
    },
  });

  const vendorUser3 = await prisma.user.upsert({
    where: { email: 'artisan@eshop.com' },
    update: {},
    create: {
      email: 'artisan@eshop.com',
      firstName: 'Yuki',
      lastName: 'Tanaka',
      passwordHash: vendorHash,
      role: Role.VENDOR,
      isVerified: false,
    },
  });

  // Customers
  const customer1 = await prisma.user.upsert({
    where: { email: 'anya@mail.com' },
    update: {},
    create: {
      email: 'anya@mail.com',
      firstName: 'Anya',
      lastName: 'Lambert',
      passwordHash: customerHash,
      role: Role.CUSTOMER,
      isVerified: true,
    },
  });

  const customer2 = await prisma.user.upsert({
    where: { email: 'felix@mail.com' },
    update: {},
    create: {
      email: 'felix@mail.com',
      firstName: 'Felix',
      lastName: 'Hartmann',
      passwordHash: customerHash,
      role: Role.CUSTOMER,
      isVerified: true,
    },
  });

  const customer3 = await prisma.user.upsert({
    where: { email: 'sofia@mail.com' },
    update: {},
    create: {
      email: 'sofia@mail.com',
      firstName: 'Sofia',
      lastName: 'Reyes',
      passwordHash: customerHash,
      role: Role.CUSTOMER,
      isVerified: true,
    },
  });

  const customer4 = await prisma.user.upsert({
    where: { email: 'liam@mail.com' },
    update: {},
    create: {
      email: 'liam@mail.com',
      firstName: 'Liam',
      lastName: 'Nguyen',
      passwordHash: customerHash,
      role: Role.CUSTOMER,
      isVerified: false,
    },
  });

  console.log('✅ Users created');

  // ========================
  // 2. VENDORS
  // ========================
  const vendor1 = await prisma.vendor.upsert({
    where: { userId: vendorUser1.id },
    update: {},
    create: {
      userId: vendorUser1.id,
      shopName: 'Atelier Nord',
      shopSlug: 'atelier-nord',
      isVerified: true,
      commissionRate: 0.10,
      description: 'Scandinavian-inspired homeware crafted with intention. Every piece tells a story of Nordic minimalism and warm craftsmanship.',
      logoUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=200&fit=crop',
      bannerUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&h=400&fit=crop',
    },
  });

  const vendor2 = await prisma.vendor.upsert({
    where: { userId: vendorUser2.id },
    update: {},
    create: {
      userId: vendorUser2.id,
      shopName: 'Studio Maé',
      shopSlug: 'studio-mae',
      isVerified: true,
      commissionRate: 0.12,
      description: 'French-inspired artisan goods for the modern curator. Handcrafted ceramics and textiles from our atelier in Lyon.',
      logoUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=200&h=200&fit=crop',
    },
  });

  const vendor3 = await prisma.vendor.upsert({
    where: { userId: vendorUser3.id },
    update: {},
    create: {
      userId: vendorUser3.id,
      shopName: 'Crafthaus GmbH',
      shopSlug: 'crafthaus-gmbh',
      isVerified: false,
      commissionRate: 0.15,
      description: 'German precision meets artisan craft. Premium metalwork and woodworking from Bavaria.',
    },
  });

  console.log('✅ Vendors created');

  // ========================
  // 3. CATEGORIES
  // ========================
  const furniture = await prisma.category.upsert({
    where: { slug: 'furniture' },
    update: {},
    create: { name: 'Furniture', slug: 'furniture', sortOrder: 1, imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop' },
  });

  const decor = await prisma.category.upsert({
    where: { slug: 'decor' },
    update: {},
    create: { name: 'Decor', slug: 'decor', sortOrder: 2, imageUrl: 'https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=400&h=300&fit=crop' },
  });

  const textiles = await prisma.category.upsert({
    where: { slug: 'textiles' },
    update: {},
    create: { name: 'Textiles', slug: 'textiles', sortOrder: 3, imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop' },
  });

  const kitchen = await prisma.category.upsert({
    where: { slug: 'kitchen' },
    update: {},
    create: { name: 'Kitchen', slug: 'kitchen', sortOrder: 4, imageUrl: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop' },
  });

  const chairs = await prisma.category.upsert({
    where: { slug: 'chairs' },
    update: {},
    create: { name: 'Chairs', slug: 'chairs', parentId: furniture.id, sortOrder: 1 },
  });

  const tables = await prisma.category.upsert({
    where: { slug: 'tables' },
    update: {},
    create: { name: 'Tables', slug: 'tables', parentId: furniture.id, sortOrder: 2 },
  });

  const sofas = await prisma.category.upsert({
    where: { slug: 'sofas' },
    update: {},
    create: { name: 'Sofas', slug: 'sofas', parentId: furniture.id, sortOrder: 3 },
  });

  const vases = await prisma.category.upsert({
    where: { slug: 'vases' },
    update: {},
    create: { name: 'Vases', slug: 'vases', parentId: decor.id, sortOrder: 1 },
  });

  const candles = await prisma.category.upsert({
    where: { slug: 'candles' },
    update: {},
    create: { name: 'Candles', slug: 'candles', parentId: decor.id, sortOrder: 2 },
  });

  const throws = await prisma.category.upsert({
    where: { slug: 'throws' },
    update: {},
    create: { name: 'Throws & Blankets', slug: 'throws', parentId: textiles.id, sortOrder: 1 },
  });

  console.log('✅ Categories created');

  // ========================
  // 4. TAGS
  // ========================
  await prisma.tag.createMany({
    data: [
      { name: 'Trending', slug: 'trending' },
      { name: 'New Arrival', slug: 'new-arrival' },
      { name: 'Sale', slug: 'sale' },
      { name: 'Best Seller', slug: 'best-seller' },
      { name: 'Handcrafted', slug: 'handcrafted' },
      { name: 'Eco-Friendly', slug: 'eco-friendly' },
      { name: 'Limited Edition', slug: 'limited-edition' },
    ],
    skipDuplicates: true,
  });

  const tagTrending = await prisma.tag.findUnique({ where: { slug: 'trending' } });
  const tagNewArrival = await prisma.tag.findUnique({ where: { slug: 'new-arrival' } });
  const tagSale = await prisma.tag.findUnique({ where: { slug: 'sale' } });
  const tagBestSeller = await prisma.tag.findUnique({ where: { slug: 'best-seller' } });

  // ========================
  // 5. PRODUCTS
  // ========================
  // --- Atelier Nord Products ---
  const oakChair = await prisma.product.upsert({
    where: { slug: 'sculptural-oak-chair' },
    update: {},
    create: {
      vendorId: vendor1.id,
      categoryId: chairs.id,
      name: 'Sculptural Oak Chair',
      slug: 'sculptural-oak-chair',
      description: 'A sculptural statement piece crafted from solid white oak. The gently curved backrest and ergonomic seat make it as comfortable as it is visually striking. Each chair is hand-finished with natural oil, revealing the unique grain pattern of every piece.',
      basePrice: 12400000,
      salePrice: 10800000,
      status: ProductStatus.ACTIVE,
      isFeatured: true,
      totalSold: 47,
      avgRating: 4.8,
      reviewCount: 31,
      images: {
        create: [
          { url: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&h=800&fit=crop', altText: 'Sculptural Oak Chair - Front', isPrimary: true, sortOrder: 1 },
          { url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=800&fit=crop', altText: 'Sculptural Oak Chair - Side', isPrimary: false, sortOrder: 2 },
        ],
      },
      variants: {
        create: [
          { sku: 'SOC-OAK-NAT', attributes: { color: 'Natural Oak', finish: 'Matte' }, price: 12400000, inventory: { create: { quantity: 15 } } },
          { sku: 'SOC-OAK-BLK', attributes: { color: 'Black Oak', finish: 'Matte' }, price: 12800000, inventory: { create: { quantity: 8 } } },
        ],
      },
      tags: tagBestSeller ? { connect: [{ id: tagBestSeller.id }] } : undefined,
    },
  });

  const oakTable = await prisma.product.upsert({
    where: { slug: 'reclaimed-oak-dining-table' },
    update: {},
    create: {
      vendorId: vendor1.id,
      categoryId: tables.id,
      name: 'Reclaimed Oak Dining Table',
      slug: 'reclaimed-oak-dining-table',
      description: 'A stunning dining table crafted from reclaimed French oak. The natural imperfections tell stories of its previous life, now beautifully preserved in this centerpiece for your home. Seats 6-8 comfortably.',
      basePrice: 28500000,
      status: ProductStatus.ACTIVE,
      isFeatured: true,
      totalSold: 12,
      avgRating: 4.9,
      reviewCount: 8,
      images: {
        create: [
          { url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=800&fit=crop', altText: 'Reclaimed Oak Dining Table', isPrimary: true, sortOrder: 1 },
        ],
      },
      variants: {
        create: [
          { sku: 'RODT-180-NAT', attributes: { size: '180cm (seats 6)', material: 'Reclaimed Oak' }, price: 28500000, inventory: { create: { quantity: 5 } } },
          { sku: 'RODT-220-NAT', attributes: { size: '220cm (seats 8)', material: 'Reclaimed Oak' }, price: 34500000, inventory: { create: { quantity: 3 } } },
        ],
      },
      tags: tagNewArrival ? { connect: [{ id: tagNewArrival.id }] } : undefined,
    },
  });

  const linenSofa = await prisma.product.upsert({
    where: { slug: 'cloud-linen-sofa' },
    update: {},
    create: {
      vendorId: vendor1.id,
      categoryId: sofas.id,
      name: 'Cloud Linen Sofa',
      slug: 'cloud-linen-sofa',
      description: 'Sink into pure comfort with our Cloud Linen Sofa. Deep cushions filled with premium foam and down feathers are wrapped in Belgian linen. The low-profile design adds a sense of airiness to any space.',
      basePrice: 42000000,
      status: ProductStatus.ACTIVE,
      isFeatured: true,
      totalSold: 23,
      avgRating: 4.7,
      reviewCount: 15,
      images: {
        create: [
          { url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=800&fit=crop', altText: 'Cloud Linen Sofa - Living Room', isPrimary: true, sortOrder: 1 },
        ],
      },
      variants: {
        create: [
          { sku: 'CLS-2S-OAT', attributes: { seats: '2-Seater', color: 'Oatmeal' }, price: 42000000, inventory: { create: { quantity: 4 } } },
          { sku: 'CLS-3S-OAT', attributes: { seats: '3-Seater', color: 'Oatmeal' }, price: 54000000, inventory: { create: { quantity: 6 } } },
          { sku: 'CLS-3S-SLT', attributes: { seats: '3-Seater', color: 'Sage Light' }, price: 54000000, inventory: { create: { quantity: 2 } } },
        ],
      },
      tags: tagTrending ? { connect: [{ id: tagTrending.id }] } : undefined,
    },
  });

  // --- Studio Maé Products ---
  const tonalVase = await prisma.product.upsert({
    where: { slug: 'artisan-tonal-vase' },
    update: {},
    create: {
      vendorId: vendor2.id,
      categoryId: vases.id,
      name: 'Artisan Tonal Vase',
      slug: 'artisan-tonal-vase',
      description: 'Hand-thrown on the wheel and finished with our signature tonal glaze technique. Each vase transitions seamlessly through earthy tones of terracotta, ochre, and sage. No two pieces are identical.',
      basePrice: 3100000,
      salePrice: 2650000,
      status: ProductStatus.ACTIVE,
      isFeatured: true,
      totalSold: 89,
      avgRating: 4.6,
      reviewCount: 52,
      images: {
        create: [
          { url: 'https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=800&h=800&fit=crop', altText: 'Artisan Tonal Vase', isPrimary: true, sortOrder: 1 },
        ],
      },
      variants: {
        create: [
          { sku: 'ATV-SM-TST', attributes: { size: 'Small (15cm)', color: 'Terracotta' }, price: 2200000, inventory: { create: { quantity: 20 } } },
          { sku: 'ATV-MD-TST', attributes: { size: 'Medium (22cm)', color: 'Terracotta' }, price: 3100000, inventory: { create: { quantity: 15 } } },
          { sku: 'ATV-LG-TST', attributes: { size: 'Large (30cm)', color: 'Terracotta' }, price: 4500000, inventory: { create: { quantity: 8 } } },
        ],
      },
      tags: tagBestSeller ? { connect: [{ id: tagBestSeller.id }] } : undefined,
    },
  });

  const linenBlanket = await prisma.product.upsert({
    where: { slug: 'linen-throw-blanket' },
    update: {},
    create: {
      vendorId: vendor2.id,
      categoryId: throws.id,
      name: 'Linen Throw Blanket',
      slug: 'linen-throw-blanket',
      description: 'Woven from 100% French flax linen in our Lyon atelier. Pre-washed for immediate softness, this throw becomes more beautiful with every wash. The perfect companion for lazy Sunday mornings.',
      basePrice: 1500000,
      status: ProductStatus.ACTIVE,
      totalSold: 156,
      avgRating: 4.9,
      reviewCount: 98,
      images: {
        create: [
          { url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=800&fit=crop', altText: 'Linen Throw Blanket - Stone', isPrimary: true, sortOrder: 1 },
        ],
      },
      variants: {
        create: [
          { sku: 'LTB-STRW', attributes: { color: 'Straw', size: '130x170cm' }, price: 1500000, inventory: { create: { quantity: 45 } } },
          { sku: 'LTB-FOG', attributes: { color: 'Fog', size: '130x170cm' }, price: 1500000, inventory: { create: { quantity: 38 } } },
          { sku: 'LTB-DUST', attributes: { color: 'Dusty Rose', size: '130x170cm' }, price: 1500000, inventory: { create: { quantity: 22 } } },
          { sku: 'LTB-SAGE', attributes: { color: 'Sage', size: '130x170cm' }, price: 1500000, inventory: { create: { quantity: 30 } } },
        ],
      },
      tags: tagSale ? { connect: [{ id: tagSale.id }] } : undefined,
    },
  });

  const soyCandle = await prisma.product.upsert({
    where: { slug: 'hand-poured-soy-candle-set' },
    update: {},
    create: {
      vendorId: vendor2.id,
      categoryId: candles.id,
      name: 'Hand-Poured Soy Candle Set',
      slug: 'hand-poured-soy-candle-set',
      description: 'A trio of hand-poured soy candles in our signature scent, "Bergamot & Cedar". Made with 100% natural soy wax and cotton wicks. Each candle burns for 45+ hours. Set of 3 in reusable ceramic vessels.',
      basePrice: 850000,
      status: ProductStatus.ACTIVE,
      totalSold: 234,
      avgRating: 4.8,
      reviewCount: 142,
      images: {
        create: [
          { url: 'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b8?w=800&h=800&fit=crop', altText: 'Hand-Poured Soy Candle Set', isPrimary: true, sortOrder: 1 },
        ],
      },
      variants: {
        create: [
          { sku: 'HPC-BC', attributes: { scent: 'Bergamot & Cedar', size: '200ml' }, price: 850000, inventory: { create: { quantity: 60 } } },
          { sku: 'HPC-LV', attributes: { scent: 'Lavender & Vanilla', size: '200ml' }, price: 850000, inventory: { create: { quantity: 55 } } },
          { sku: 'HPC-OC', attributes: { scent: 'Oud & Saffron', size: '200ml' }, price: 950000, inventory: { create: { quantity: 30 } } },
        ],
      },
      tags: tagBestSeller ? { connect: [{ id: tagBestSeller.id }] } : undefined,
    },
  });

  // --- Draft product ---
  await prisma.product.upsert({
    where: { slug: 'marble-serving-board' },
    update: {},
    create: {
      vendorId: vendor2.id,
      categoryId: kitchen.id,
      name: 'Marble Serving Board',
      slug: 'marble-serving-board',
      description: 'Italian Carrara marble serving board with brass handles. Perfect for charcuterie and cheese presentations.',
      basePrice: 4200000,
      status: ProductStatus.DRAFT,
      isFeatured: false,
      totalSold: 0,
      images: {
        create: [
          { url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=800&fit=crop', altText: 'Marble Serving Board', isPrimary: true, sortOrder: 1 },
        ],
      },
      variants: {
        create: [
          { sku: 'MSB-SM', attributes: { size: 'Small (25cm)' }, price: 2800000, inventory: { create: { quantity: 10 } } },
          { sku: 'MSB-LG', attributes: { size: 'Large (35cm)' }, price: 4200000, inventory: { create: { quantity: 5 } } },
        ],
      },
    },
  });

  console.log('✅ Products created');

  // Re-fetch products with variants for order creation
  const [oakChairDb, oakTableDb, tonalVaseDb, linenBlanketDb, soyCandleDb] = await Promise.all([
    prisma.product.findUnique({ where: { slug: 'sculptural-oak-chair' }, include: { variants: true } }),
    prisma.product.findUnique({ where: { slug: 'reclaimed-oak-dining-table' }, include: { variants: true } }),
    prisma.product.findUnique({ where: { slug: 'artisan-tonal-vase' }, include: { variants: true } }),
    prisma.product.findUnique({ where: { slug: 'linen-throw-blanket' }, include: { variants: true } }),
    prisma.product.findUnique({ where: { slug: 'hand-poured-soy-candle-set' }, include: { variants: true } }),
  ]);

  // ========================
  // 6. CUSTOMER ADDRESSES
  // ========================
  const addr1 = await prisma.address.create({
    data: {
      userId: customer1.id,
      fullName: 'Anya Lambert',
      phone: '+84 901 234 567',
      province: 'Ho Chi Minh City',
      district: 'District 3',
      ward: 'Ward 4',
      street: '123 Nguyen Trai Street',
      isDefault: true,
    },
  });

  const addr2 = await prisma.address.create({
    data: {
      userId: customer2.id,
      fullName: 'Felix Hartmann',
      phone: '+84 902 345 678',
      province: 'Hanoi',
      district: 'Hoan Kiem District',
      ward: 'Ward 30',
      street: '45 Ly Thuong Kiet Street',
      isDefault: true,
    },
  });

  const addr3 = await prisma.address.create({
    data: {
      userId: customer3.id,
      fullName: 'Sofia Reyes',
      phone: '+84 903 456 789',
      province: 'Da Nang',
      district: 'Hai Chau District',
      ward: 'Ward 10',
      street: '78 Bach Dang Street',
      isDefault: true,
    },
  });

  console.log('✅ Addresses created');

  // ========================
  // 7. COUPONS
  // ========================
  await prisma.coupon.createMany({
    data: [
      {
        code: 'WELCOME20',
        type: 'PERCENTAGE',
        value: 20,
        minOrderValue: 500000,
        maxDiscount: 500000,
        usageLimit: 500,
        usedCount: 142,
        isActive: true,
        startsAt: new Date('2026-01-01'),
        expiresAt: new Date('2026-12-31'),
      },
      {
        code: 'FLAT50',
        type: 'FIXED_AMOUNT',
        value: 50000,
        usageLimit: 200,
        usedCount: 88,
        isActive: true,
        startsAt: new Date('2026-01-01'),
        expiresAt: new Date('2026-06-15'),
      },
      {
        code: 'SPRING10',
        type: 'PERCENTAGE',
        value: 10,
        minOrderValue: 1000000,
        usageLimit: 200,
        usedCount: 200,
        isActive: false,
        startsAt: new Date('2026-02-01'),
        expiresAt: new Date('2026-03-20'),
      },
      {
        code: 'VIP30',
        type: 'PERCENTAGE',
        value: 30,
        minOrderValue: 5000000,
        maxDiscount: 2000000,
        usageLimit: 50,
        usedCount: 12,
        isActive: true,
        startsAt: new Date('2026-01-01'),
        expiresAt: new Date('2026-12-31'),
      },
    ],
    skipDuplicates: true,
  });

  const couponW20 = await prisma.coupon.findUnique({ where: { code: 'WELCOME20' } });
  console.log('✅ Coupons created');

  // ========================
  // 8. ORDERS
  // ========================
  const order1 = await prisma.order.create({
    data: {
      userId: customer1.id,
      addressId: addr1.id,
      couponId: couponW20?.id,
      status: OrderStatus.PROCESSING,
      subtotal: 12400000,
      discountAmount: 2480000,
      shippingFee: 30000,
      total: 9915000,
      note: 'Please leave at door',
      items: {
        create: [
          {
            productId: oakChair.id,
            variantId: oakChairDb!.variants[0].id,
            quantity: 1,
            unitPrice: 12400000,
            subtotal: 12400000,
          },
        ],
      },
      statusHistory: {
        create: [
          { status: OrderStatus.PENDING, note: 'Order placed' },
          { status: OrderStatus.CONFIRMED, note: 'Payment confirmed' },
          { status: OrderStatus.PROCESSING, note: 'Being prepared for shipping' },
        ],
      },
      payment: {
        create: {
          method: PaymentMethod.VNPAY,
          status: PaymentStatus.SUCCESS,
          amount: 9915000,
          transactionId: 'TXN-VNPAY-001',
          paidAt: new Date(),
        },
      },
    },
  });

  const order2 = await prisma.order.create({
    data: {
      userId: customer2.id,
      addressId: addr2.id,
      status: OrderStatus.SHIPPED,
      subtotal: 3100000,
      discountAmount: 0,
      shippingFee: 30000,
      total: 3130000,
      items: {
        create: [
          {
            productId: tonalVase.id,
            variantId: tonalVaseDb!.variants[1].id,
            quantity: 1,
            unitPrice: 3100000,
            subtotal: 3100000,
          },
        ],
      },
      statusHistory: {
        create: [
          { status: OrderStatus.PENDING, note: 'Order placed' },
          { status: OrderStatus.CONFIRMED, note: 'Payment confirmed' },
          { status: OrderStatus.PROCESSING, note: 'Item picked and packed' },
          { status: OrderStatus.SHIPPED, note: 'Shipped via GHTK - Tracking: GHTK123456' },
        ],
      },
      payment: {
        create: {
          method: PaymentMethod.MOMO,
          status: PaymentStatus.SUCCESS,
          amount: 3130000,
          transactionId: 'TXN-MOMO-002',
          paidAt: new Date(),
        },
      },
    },
  });

  const order3 = await prisma.order.create({
    data: {
      userId: customer3.id,
      addressId: addr3.id,
      status: OrderStatus.DELIVERED,
      subtotal: 2390000,
      discountAmount: 50000,
      shippingFee: 30000,
      total: 2370000,
      items: {
        create: [
          {
            productId: linenBlanket.id,
            variantId: linenBlanketDb!.variants[1].id,
            quantity: 1,
            unitPrice: 1500000,
            subtotal: 1500000,
          },
          {
            productId: soyCandle.id,
            variantId: soyCandleDb!.variants[0].id,
            quantity: 1,
            unitPrice: 890000,
            subtotal: 890000,
          },
        ],
      },
      statusHistory: {
        create: [
          { status: OrderStatus.PENDING, note: 'Order placed' },
          { status: OrderStatus.CONFIRMED, note: 'Payment confirmed' },
          { status: OrderStatus.PROCESSING, note: 'Items being prepared' },
          { status: OrderStatus.SHIPPED, note: 'Shipped via GHN' },
          { status: OrderStatus.DELIVERED, note: 'Delivered - Signed by recipient' },
        ],
      },
      payment: {
        create: {
          method: PaymentMethod.COD,
          status: PaymentStatus.SUCCESS,
          amount: 2370000,
          paidAt: new Date(),
        },
      },
    },
  });

  const order4 = await prisma.order.create({
    data: {
      userId: customer1.id,
      addressId: addr1.id,
      status: OrderStatus.CANCELLED,
      subtotal: 28500000,
      discountAmount: 0,
      shippingFee: 30000,
      total: 28530000,
      items: {
        create: [
          {
            productId: oakTable.id,
            variantId: oakTableDb!.variants[0].id,
            quantity: 1,
            unitPrice: 28500000,
            subtotal: 28500000,
          },
        ],
      },
      statusHistory: {
        create: [
          { status: OrderStatus.PENDING, note: 'Order placed' },
          { status: OrderStatus.CANCELLED, note: 'Cancelled by customer - too large for apartment' },
        ],
      },
      payment: {
        create: {
          method: PaymentMethod.STRIPE,
          status: PaymentStatus.REFUNDED,
          amount: 28530000,
          transactionId: 'TXN-STRIPE-004',
        },
      },
    },
  });

  const order5 = await prisma.order.create({
    data: {
      userId: customer4.id,
      addressId: (await prisma.address.create({ data: { userId: customer4.id, fullName: 'Liam Nguyen', phone: '+84 904 567 890', province: 'Ho Chi Minh City', district: 'District 7', ward: 'Ward 5', street: '99 Ton Dat Tien Street', isDefault: true } })).id,
      status: OrderStatus.PENDING,
      subtotal: 850000,
      discountAmount: 0,
      shippingFee: 30000,
      total: 880000,
      items: {
        create: [
          {
            productId: soyCandle.id,
            variantId: soyCandleDb!.variants[1].id,
            quantity: 1,
            unitPrice: 850000,
            subtotal: 850000,
          },
        ],
      },
      statusHistory: {
        create: [{ status: OrderStatus.PENDING, note: 'Order placed - awaiting payment' }],
      },
      payment: {
        create: {
          method: PaymentMethod.VNPAY,
          status: PaymentStatus.PENDING,
          amount: 880000,
        },
      },
    },
  });

  console.log('✅ Orders created');

  // ========================
  // 9. REVIEWS
  // ========================
  await prisma.review.createMany({
    data: [
      {
        userId: customer1.id,
        productId: oakChair.id,
        rating: 5,
        comment: 'Absolutely stunning chair. The craftsmanship is exceptional and it\'s surprisingly comfortable. The oak grain on mine is beautiful.',
        isVerified: true,
      },
      {
        userId: customer2.id,
        productId: oakChair.id,
        rating: 5,
        comment: 'Bought two of these for our dining room. They look amazing and are very well made.',
        isVerified: true,
      },
      {
        userId: customer3.id,
        productId: tonalVase.id,
        rating: 4,
        comment: 'Beautiful vase, exactly as pictured. The tonal glaze is even prettier in person.',
        isVerified: true,
      },
      {
        userId: customer1.id,
        productId: linenBlanket.id,
        rating: 5,
        comment: 'This linen throw is so soft! Washes beautifully and adds the perfect texture to our sofa.',
        isVerified: true,
      },
    ],
    skipDuplicates: true,
  });

  console.log('✅ Reviews created');

  // ========================
  // 10. NOTIFICATIONS
  // ========================
  await prisma.notification.createMany({
    data: [
      {
        userId: customer1.id,
        type: 'ORDER_STATUS',
        title: 'Order Confirmed',
        body: 'Your order #ORD-001 has been confirmed and is being processed.',
        isRead: true,
      },
      {
        userId: customer1.id,
        type: 'ORDER_STATUS',
        title: 'Order Shipped',
        body: 'Your order #ORD-001 has been shipped. Track with GHTK: GHTK123456.',
        isRead: false,
      },
      {
        userId: admin.id,
        type: 'PROMOTION',
        title: 'New Order Received',
        body: 'New order from Anya Lambert for 9,915,000 VND.',
        isRead: false,
      },
      {
        userId: admin.id,
        type: 'PROMOTION',
        title: 'Vendor Pending Verification',
        body: 'New vendor "Crafthaus GmbH" is awaiting verification.',
        isRead: false,
      },
    ],
  });

  console.log('✅ Notifications created');
  console.log('\n🎉 Seeding completed!\n');
  console.log('📧 Credentials:');
  console.log('   Admin:    admin@eshop.com / Admin@123');
  console.log('   Vendor:   atelier@eshop.com / Vendor@123');
  console.log('   Vendor:   nordic@eshop.com / Vendor@123');
  console.log('   Vendor:   artisan@eshop.com / Vendor@123');
  console.log('   Customer: anya@mail.com / Customer@123');
  console.log('   Customer: felix@mail.com / Customer@123');
  console.log('   Customer: sofia@mail.com / Customer@123');
  console.log('   Customer: liam@mail.com / Customer@123');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
