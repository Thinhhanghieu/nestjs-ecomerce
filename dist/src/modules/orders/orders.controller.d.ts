import { OrdersService, CreateOrderDto } from './orders.service';
import { OrderStatus } from '@prisma/client';
export declare class OrdersController {
    private readonly ordersService;
    constructor(ordersService: OrdersService);
    create(userId: string, dto: CreateOrderDto): Promise<{
        coupon: {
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
            amount: import("@prisma/client/runtime/library").Decimal;
            transactionId: string | null;
            gatewayResponse: import("@prisma/client/runtime/library").JsonValue | null;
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
                basePrice: import("@prisma/client/runtime/library").Decimal;
                salePrice: import("@prisma/client/runtime/library").Decimal | null;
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
                attributes: import("@prisma/client/runtime/library").JsonValue;
                price: import("@prisma/client/runtime/library").Decimal;
                productId: string;
            };
        } & {
            id: string;
            quantity: number;
            productId: string;
            variantId: string;
            unitPrice: import("@prisma/client/runtime/library").Decimal;
            subtotal: import("@prisma/client/runtime/library").Decimal;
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
        total: import("@prisma/client/runtime/library").Decimal;
        subtotal: import("@prisma/client/runtime/library").Decimal;
        discountAmount: import("@prisma/client/runtime/library").Decimal;
        shippingFee: import("@prisma/client/runtime/library").Decimal;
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
                amount: import("@prisma/client/runtime/library").Decimal;
                transactionId: string | null;
                gatewayResponse: import("@prisma/client/runtime/library").JsonValue | null;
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
                quantity: number;
                productId: string;
                variantId: string;
                unitPrice: import("@prisma/client/runtime/library").Decimal;
                subtotal: import("@prisma/client/runtime/library").Decimal;
                orderId: string;
            })[];
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            userId: string;
            status: import(".prisma/client").$Enums.OrderStatus;
            total: import("@prisma/client/runtime/library").Decimal;
            subtotal: import("@prisma/client/runtime/library").Decimal;
            discountAmount: import("@prisma/client/runtime/library").Decimal;
            shippingFee: import("@prisma/client/runtime/library").Decimal;
            note: string | null;
            addressId: string;
            couponId: string | null;
        })[];
        total: number;
        page: number;
        limit: number;
    }>;
    findOne(userId: string, id: string): Promise<{
        coupon: {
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
            amount: import("@prisma/client/runtime/library").Decimal;
            transactionId: string | null;
            gatewayResponse: import("@prisma/client/runtime/library").JsonValue | null;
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
                basePrice: import("@prisma/client/runtime/library").Decimal;
                salePrice: import("@prisma/client/runtime/library").Decimal | null;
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
                attributes: import("@prisma/client/runtime/library").JsonValue;
                price: import("@prisma/client/runtime/library").Decimal;
                productId: string;
            };
        } & {
            id: string;
            quantity: number;
            productId: string;
            variantId: string;
            unitPrice: import("@prisma/client/runtime/library").Decimal;
            subtotal: import("@prisma/client/runtime/library").Decimal;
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
        total: import("@prisma/client/runtime/library").Decimal;
        subtotal: import("@prisma/client/runtime/library").Decimal;
        discountAmount: import("@prisma/client/runtime/library").Decimal;
        shippingFee: import("@prisma/client/runtime/library").Decimal;
        note: string | null;
        addressId: string;
        couponId: string | null;
    }>;
    cancel(userId: string, id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        status: import(".prisma/client").$Enums.OrderStatus;
        total: import("@prisma/client/runtime/library").Decimal;
        subtotal: import("@prisma/client/runtime/library").Decimal;
        discountAmount: import("@prisma/client/runtime/library").Decimal;
        shippingFee: import("@prisma/client/runtime/library").Decimal;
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
            total: import("@prisma/client/runtime/library").Decimal;
            subtotal: import("@prisma/client/runtime/library").Decimal;
            discountAmount: import("@prisma/client/runtime/library").Decimal;
            shippingFee: import("@prisma/client/runtime/library").Decimal;
            note: string | null;
            addressId: string;
            couponId: string | null;
        })[];
        total: number;
        page: number;
        limit: number;
    }>;
    adminUpdateStatus(id: string, body: {
        status: OrderStatus;
        note?: string;
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        status: import(".prisma/client").$Enums.OrderStatus;
        total: import("@prisma/client/runtime/library").Decimal;
        subtotal: import("@prisma/client/runtime/library").Decimal;
        discountAmount: import("@prisma/client/runtime/library").Decimal;
        shippingFee: import("@prisma/client/runtime/library").Decimal;
        note: string | null;
        addressId: string;
        couponId: string | null;
    }>;
}
