import { PrismaService } from '../../database/prisma.service';
export declare class CartService {
    private prisma;
    constructor(prisma: PrismaService);
    getCart(userId: string): Promise<{
        items: ({
            product: {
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
            };
            variant: {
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
            };
        } & {
            id: string;
            quantity: number;
            productId: string;
            variantId: string;
            addedAt: Date;
            cartId: string;
        })[];
    } & {
        id: string;
        updatedAt: Date;
        userId: string;
    }>;
    addItem(userId: string, productId: string, variantId: string, quantity: number): Promise<{
        id: string;
        quantity: number;
        productId: string;
        variantId: string;
        addedAt: Date;
        cartId: string;
    }>;
    updateItem(userId: string, itemId: string, quantity: number): Promise<{
        id: string;
        quantity: number;
        productId: string;
        variantId: string;
        addedAt: Date;
        cartId: string;
    } | {
        message: string;
    }>;
    removeItem(userId: string, itemId: string): Promise<{
        message: string;
    }>;
    clearCart(userId: string): Promise<{
        message: string;
    }>;
    private getOrCreateCart;
}
