import { PrismaService } from '../../database/prisma.service';
import { OrderStatus, Prisma } from '@prisma/client';
export declare class CreateOrderDto {
    addressId: string;
    couponCode?: string;
    note?: string;
    paymentMethod: string;
}
export declare class OrdersService {
    private prisma;
    constructor(prisma: PrismaService);
    create(userId: string, dto: CreateOrderDto): Promise<{
        coupon: {
            id: string;
            isActive: boolean;
            createdAt: Date;
            code: string;
            type: import(".prisma/client").$Enums.CouponType;
            value: Prisma.Decimal;
            minOrderValue: Prisma.Decimal | null;
            maxDiscount: Prisma.Decimal | null;
            usageLimit: number | null;
            usedCount: number;
            startsAt: Date;
            expiresAt: Date;
        } | null;
        address: {
            id: string;
            phone: string;
            userId: string;
            fullName: string;
            province: string;
            district: string;
            ward: string;
            street: string;
            isDefault: boolean;
        };
        payment: {
            id: string;
            createdAt: Date;
            status: import(".prisma/client").$Enums.PaymentStatus;
            orderId: string;
            method: import(".prisma/client").$Enums.PaymentMethod;
            amount: Prisma.Decimal;
            transactionId: string | null;
            gatewayResponse: Prisma.JsonValue | null;
            paidAt: Date | null;
        } | null;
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
                basePrice: Prisma.Decimal;
                salePrice: Prisma.Decimal | null;
                status: import(".prisma/client").$Enums.ProductStatus;
                isFeatured: boolean;
                totalSold: number;
                avgRating: number;
                reviewCount: number;
            };
            variant: {
                id: string;
                isActive: boolean;
                imageUrl: string | null;
                sku: string;
                attributes: Prisma.JsonValue;
                price: Prisma.Decimal;
                productId: string;
            };
        } & {
            id: string;
            quantity: number;
            productId: string;
            variantId: string;
            unitPrice: Prisma.Decimal;
            subtotal: Prisma.Decimal;
            orderId: string;
        })[];
        statusHistory: {
            id: string;
            createdAt: Date;
            status: import(".prisma/client").$Enums.OrderStatus;
            orderId: string;
            note: string | null;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        status: import(".prisma/client").$Enums.OrderStatus;
        total: Prisma.Decimal;
        subtotal: Prisma.Decimal;
        discountAmount: Prisma.Decimal;
        shippingFee: Prisma.Decimal;
        note: string | null;
        addressId: string;
        couponId: string | null;
    }>;
    findAll(userId: string, page?: number, limit?: number): Promise<{
        data: ({
            payment: {
                id: string;
                createdAt: Date;
                status: import(".prisma/client").$Enums.PaymentStatus;
                orderId: string;
                method: import(".prisma/client").$Enums.PaymentMethod;
                amount: Prisma.Decimal;
                transactionId: string | null;
                gatewayResponse: Prisma.JsonValue | null;
                paidAt: Date | null;
            } | null;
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
                    basePrice: Prisma.Decimal;
                    salePrice: Prisma.Decimal | null;
                    status: import(".prisma/client").$Enums.ProductStatus;
                    isFeatured: boolean;
                    totalSold: number;
                    avgRating: number;
                    reviewCount: number;
                };
            } & {
                id: string;
                quantity: number;
                productId: string;
                variantId: string;
                unitPrice: Prisma.Decimal;
                subtotal: Prisma.Decimal;
                orderId: string;
            })[];
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            userId: string;
            status: import(".prisma/client").$Enums.OrderStatus;
            total: Prisma.Decimal;
            subtotal: Prisma.Decimal;
            discountAmount: Prisma.Decimal;
            shippingFee: Prisma.Decimal;
            note: string | null;
            addressId: string;
            couponId: string | null;
        })[];
        total: number;
        page: number;
        limit: number;
    }>;
    findOne(id: string, userId: string): Promise<{
        coupon: {
            id: string;
            isActive: boolean;
            createdAt: Date;
            code: string;
            type: import(".prisma/client").$Enums.CouponType;
            value: Prisma.Decimal;
            minOrderValue: Prisma.Decimal | null;
            maxDiscount: Prisma.Decimal | null;
            usageLimit: number | null;
            usedCount: number;
            startsAt: Date;
            expiresAt: Date;
        } | null;
        address: {
            id: string;
            phone: string;
            userId: string;
            fullName: string;
            province: string;
            district: string;
            ward: string;
            street: string;
            isDefault: boolean;
        };
        payment: {
            id: string;
            createdAt: Date;
            status: import(".prisma/client").$Enums.PaymentStatus;
            orderId: string;
            method: import(".prisma/client").$Enums.PaymentMethod;
            amount: Prisma.Decimal;
            transactionId: string | null;
            gatewayResponse: Prisma.JsonValue | null;
            paidAt: Date | null;
        } | null;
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
                basePrice: Prisma.Decimal;
                salePrice: Prisma.Decimal | null;
                status: import(".prisma/client").$Enums.ProductStatus;
                isFeatured: boolean;
                totalSold: number;
                avgRating: number;
                reviewCount: number;
            };
            variant: {
                id: string;
                isActive: boolean;
                imageUrl: string | null;
                sku: string;
                attributes: Prisma.JsonValue;
                price: Prisma.Decimal;
                productId: string;
            };
        } & {
            id: string;
            quantity: number;
            productId: string;
            variantId: string;
            unitPrice: Prisma.Decimal;
            subtotal: Prisma.Decimal;
            orderId: string;
        })[];
        statusHistory: {
            id: string;
            createdAt: Date;
            status: import(".prisma/client").$Enums.OrderStatus;
            orderId: string;
            note: string | null;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        status: import(".prisma/client").$Enums.OrderStatus;
        total: Prisma.Decimal;
        subtotal: Prisma.Decimal;
        discountAmount: Prisma.Decimal;
        shippingFee: Prisma.Decimal;
        note: string | null;
        addressId: string;
        couponId: string | null;
    }>;
    cancel(id: string, userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        status: import(".prisma/client").$Enums.OrderStatus;
        total: Prisma.Decimal;
        subtotal: Prisma.Decimal;
        discountAmount: Prisma.Decimal;
        shippingFee: Prisma.Decimal;
        note: string | null;
        addressId: string;
        couponId: string | null;
    }>;
    adminFindAll(status?: OrderStatus, page?: number, limit?: number): Promise<{
        data: ({
            user: {
                id: string;
                email: string;
                firstName: string;
                lastName: string;
            };
            _count: {
                items: number;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            userId: string;
            status: import(".prisma/client").$Enums.OrderStatus;
            total: Prisma.Decimal;
            subtotal: Prisma.Decimal;
            discountAmount: Prisma.Decimal;
            shippingFee: Prisma.Decimal;
            note: string | null;
            addressId: string;
            couponId: string | null;
        })[];
        total: number;
        page: number;
        limit: number;
    }>;
    adminUpdateStatus(id: string, status: OrderStatus, note?: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        status: import(".prisma/client").$Enums.OrderStatus;
        total: Prisma.Decimal;
        subtotal: Prisma.Decimal;
        discountAmount: Prisma.Decimal;
        shippingFee: Prisma.Decimal;
        note: string | null;
        addressId: string;
        couponId: string | null;
    }>;
}
