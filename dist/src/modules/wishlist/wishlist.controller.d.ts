import { WishlistService } from './wishlist.service';
export declare class WishlistController {
    private readonly wishlistService;
    constructor(wishlistService: WishlistService);
    get(userId: string): Promise<{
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
        } & {
            id: string;
            productId: string;
            addedAt: Date;
            wishlistId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        userId: string;
    }>;
    toggle(userId: string, body: {
        productId: string;
    }): Promise<{
        action: string;
        productId: string;
    }>;
}
