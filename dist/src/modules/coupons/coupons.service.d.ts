import { PrismaService } from '../../database/prisma.service';
import { CouponType } from '@prisma/client';
export declare class CreateCouponDto {
    code: string;
    type: CouponType;
    value: number;
    minOrderValue?: number;
    maxDiscount?: number;
    usageLimit?: number;
    startsAt: string;
    expiresAt: string;
}
export declare class CouponsService {
    private prisma;
    constructor(prisma: PrismaService);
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
