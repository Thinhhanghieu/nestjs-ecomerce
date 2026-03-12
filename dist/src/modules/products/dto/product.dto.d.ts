import { ProductStatus } from '@prisma/client';
export declare class CreateProductVariantDto {
    sku: string;
    attributes: Record<string, string>;
    price: number;
    imageUrl?: string;
    stock: number;
}
export declare class CreateProductDto {
    name: string;
    slug: string;
    categoryId: string;
    description?: string;
    basePrice: number;
    salePrice?: number;
    status?: ProductStatus;
    isFeatured?: boolean;
    tagIds?: string[];
    variants?: CreateProductVariantDto[];
}
export declare class UpdateProductDto extends CreateProductDto {
}
export declare class QueryProductDto {
    search?: string;
    categoryId?: string;
    vendorId?: string;
    status?: ProductStatus;
    isFeatured?: boolean;
    minPrice?: number;
    maxPrice?: number;
    sortBy?: 'price' | 'createdAt' | 'avgRating' | 'totalSold';
    sortOrder?: 'asc' | 'desc';
    page?: number;
    limit?: number;
}
