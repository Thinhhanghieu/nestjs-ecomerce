import { CouponsService, CreateCouponDto } from './coupons.service';
export declare class CouponsController {
    private readonly couponsService;
    constructor(couponsService: CouponsService);
    validate(code: string, orderValue: number): Promise<{
        id: string;
        isActive: boolean;
        createdAt: Date;
        code: string;
        type: import(".prisma/client").$Enums.CouponType;
        value: import("@prisma/client/runtime/library").Decimal;
        minOrderValue: import("@prisma/client/runtime/library").Decimal | null;
        maxDiscount: import("@prisma/client/runtime/library").Decimal | null;
        usageLimit: number | null;
        usedCount: number;
        startsAt: Date;
        expiresAt: Date;
    }>;
    findAll(): Promise<{
        id: string;
        isActive: boolean;
        createdAt: Date;
        code: string;
        type: import(".prisma/client").$Enums.CouponType;
        value: import("@prisma/client/runtime/library").Decimal;
        minOrderValue: import("@prisma/client/runtime/library").Decimal | null;
        maxDiscount: import("@prisma/client/runtime/library").Decimal | null;
        usageLimit: number | null;
        usedCount: number;
        startsAt: Date;
        expiresAt: Date;
    }[]>;
    create(dto: CreateCouponDto): Promise<{
        id: string;
        isActive: boolean;
        createdAt: Date;
        code: string;
        type: import(".prisma/client").$Enums.CouponType;
        value: import("@prisma/client/runtime/library").Decimal;
        minOrderValue: import("@prisma/client/runtime/library").Decimal | null;
        maxDiscount: import("@prisma/client/runtime/library").Decimal | null;
        usageLimit: number | null;
        usedCount: number;
        startsAt: Date;
        expiresAt: Date;
    }>;
    toggle(id: string): Promise<{
        id: string;
        isActive: boolean;
        createdAt: Date;
        code: string;
        type: import(".prisma/client").$Enums.CouponType;
        value: import("@prisma/client/runtime/library").Decimal;
        minOrderValue: import("@prisma/client/runtime/library").Decimal | null;
        maxDiscount: import("@prisma/client/runtime/library").Decimal | null;
        usageLimit: number | null;
        usedCount: number;
        startsAt: Date;
        expiresAt: Date;
    }>;
}
