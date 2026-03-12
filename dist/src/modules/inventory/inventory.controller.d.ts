import { InventoryService } from './inventory.service';
export declare class InventoryController {
    private readonly inventoryService;
    constructor(inventoryService: InventoryService);
    getLowStock(threshold?: number): Promise<({
        variant: {
            product: {
                id: string;
                name: string;
                slug: string;
            };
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
        updatedAt: Date;
        quantity: number;
        reserved: number;
        lowStockAt: number;
        variantId: string;
    })[]>;
    getByVariant(variantId: string): Promise<{
        id: string;
        updatedAt: Date;
        quantity: number;
        reserved: number;
        lowStockAt: number;
        variantId: string;
    } | null>;
    updateStock(variantId: string, body: {
        quantity: number;
    }): Promise<{
        id: string;
        updatedAt: Date;
        quantity: number;
        reserved: number;
        lowStockAt: number;
        variantId: string;
    }>;
}
