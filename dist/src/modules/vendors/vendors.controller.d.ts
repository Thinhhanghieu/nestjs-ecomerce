import { VendorsService, CreateVendorDto } from './vendors.service';
export declare class VendorsController {
    private readonly vendorsService;
    constructor(vendorsService: VendorsService);
    register(userId: string, dto: CreateVendorDto): Promise<{
        id: string;
        isVerified: boolean;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        shopSlug: string;
        shopName: string;
        logoUrl: string | null;
        bannerUrl: string | null;
        description: string | null;
        commissionRate: number;
    }>;
    myVendor(userId: string): Promise<{
        id: string;
        isVerified: boolean;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        shopSlug: string;
        shopName: string;
        logoUrl: string | null;
        bannerUrl: string | null;
        description: string | null;
        commissionRate: number;
    }>;
    update(userId: string, dto: Partial<CreateVendorDto>): Promise<{
        id: string;
        isVerified: boolean;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        shopSlug: string;
        shopName: string;
        logoUrl: string | null;
        bannerUrl: string | null;
        description: string | null;
        commissionRate: number;
    }>;
    findBySlug(slug: string): Promise<{
        _count: {
            products: number;
        };
    } & {
        id: string;
        isVerified: boolean;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        shopSlug: string;
        shopName: string;
        logoUrl: string | null;
        bannerUrl: string | null;
        description: string | null;
        commissionRate: number;
    }>;
}
