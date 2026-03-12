import { PrismaService } from '../../database/prisma.service';
export declare class CreateVendorDto {
    shopName: string;
    shopSlug: string;
    description?: string;
}
export declare class VendorsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(userId: string, dto: CreateVendorDto): Promise<{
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
    findMyVendor(userId: string): Promise<{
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
}
