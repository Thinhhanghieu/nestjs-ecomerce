import { PrismaService } from '../../database/prisma.service';
import { CreateProductDto, UpdateProductDto, QueryProductDto } from './dto/product.dto';
import { Role } from '@prisma/client';
export declare class ProductsService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(query: QueryProductDto): Promise<{
        data: ({
            vendor: {
                id: string;
                shopSlug: string;
                shopName: string;
            };
            category: {
                id: string;
                name: string;
                slug: string;
            };
            images: {
                id: string;
                sortOrder: number;
                isPrimary: boolean;
                productId: string;
                url: string;
                altText: string | null;
            }[];
            _count: {
                reviews: number;
                variants: number;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            description: string | null;
            slug: string;
            vendorId: string;
            categoryId: string;
            basePrice: import("@prisma/client/runtime/library").Decimal;
            salePrice: import("@prisma/client/runtime/library").Decimal | null;
            status: import(".prisma/client").$Enums.ProductStatus;
            isFeatured: boolean;
            totalSold: number;
            avgRating: number;
            reviewCount: number;
        })[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findOne(slug: string): Promise<{
        reviews: ({
            user: {
                firstName: string;
                lastName: string;
                avatarUrl: string | null;
            };
        } & {
            id: string;
            isVerified: boolean;
            createdAt: Date;
            updatedAt: Date;
            userId: string;
            images: import("@prisma/client/runtime/library").JsonValue | null;
            productId: string;
            orderItemId: string | null;
            rating: number;
            comment: string | null;
        })[];
        vendor: {
            id: string;
            shopSlug: string;
            shopName: string;
            logoUrl: string | null;
        };
        category: {
            id: string;
            isActive: boolean;
            createdAt: Date;
            name: string;
            slug: string;
            imageUrl: string | null;
            parentId: string | null;
            sortOrder: number;
        };
        images: {
            id: string;
            sortOrder: number;
            isPrimary: boolean;
            productId: string;
            url: string;
            altText: string | null;
        }[];
        variants: ({
            inventory: {
                id: string;
                updatedAt: Date;
                quantity: number;
                reserved: number;
                lowStockAt: number;
                variantId: string;
            } | null;
        } & {
            id: string;
            isActive: boolean;
            imageUrl: string | null;
            sku: string;
            attributes: import("@prisma/client/runtime/library").JsonValue;
            price: import("@prisma/client/runtime/library").Decimal;
            productId: string;
        })[];
        tags: {
            id: string;
            name: string;
            slug: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        description: string | null;
        slug: string;
        vendorId: string;
        categoryId: string;
        basePrice: import("@prisma/client/runtime/library").Decimal;
        salePrice: import("@prisma/client/runtime/library").Decimal | null;
        status: import(".prisma/client").$Enums.ProductStatus;
        isFeatured: boolean;
        totalSold: number;
        avgRating: number;
        reviewCount: number;
    }>;
    create(vendorId: string, dto: CreateProductDto): Promise<{
        images: {
            id: string;
            sortOrder: number;
            isPrimary: boolean;
            productId: string;
            url: string;
            altText: string | null;
        }[];
        variants: ({
            inventory: {
                id: string;
                updatedAt: Date;
                quantity: number;
                reserved: number;
                lowStockAt: number;
                variantId: string;
            } | null;
        } & {
            id: string;
            isActive: boolean;
            imageUrl: string | null;
            sku: string;
            attributes: import("@prisma/client/runtime/library").JsonValue;
            price: import("@prisma/client/runtime/library").Decimal;
            productId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        description: string | null;
        slug: string;
        vendorId: string;
        categoryId: string;
        basePrice: import("@prisma/client/runtime/library").Decimal;
        salePrice: import("@prisma/client/runtime/library").Decimal | null;
        status: import(".prisma/client").$Enums.ProductStatus;
        isFeatured: boolean;
        totalSold: number;
        avgRating: number;
        reviewCount: number;
    }>;
    update(id: string, userId: string, userRole: Role, dto: UpdateProductDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        description: string | null;
        slug: string;
        vendorId: string;
        categoryId: string;
        basePrice: import("@prisma/client/runtime/library").Decimal;
        salePrice: import("@prisma/client/runtime/library").Decimal | null;
        status: import(".prisma/client").$Enums.ProductStatus;
        isFeatured: boolean;
        totalSold: number;
        avgRating: number;
        reviewCount: number;
    }>;
    getFeatured(limit?: number): Promise<({
        vendor: {
            shopName: string;
        };
        images: {
            id: string;
            sortOrder: number;
            isPrimary: boolean;
            productId: string;
            url: string;
            altText: string | null;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        description: string | null;
        slug: string;
        vendorId: string;
        categoryId: string;
        basePrice: import("@prisma/client/runtime/library").Decimal;
        salePrice: import("@prisma/client/runtime/library").Decimal | null;
        status: import(".prisma/client").$Enums.ProductStatus;
        isFeatured: boolean;
        totalSold: number;
        avgRating: number;
        reviewCount: number;
    })[]>;
    getBestSellers(limit?: number): Promise<({
        images: {
            id: string;
            sortOrder: number;
            isPrimary: boolean;
            productId: string;
            url: string;
            altText: string | null;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        description: string | null;
        slug: string;
        vendorId: string;
        categoryId: string;
        basePrice: import("@prisma/client/runtime/library").Decimal;
        salePrice: import("@prisma/client/runtime/library").Decimal | null;
        status: import(".prisma/client").$Enums.ProductStatus;
        isFeatured: boolean;
        totalSold: number;
        avgRating: number;
        reviewCount: number;
    })[]>;
}
