import { PrismaService } from '../../database/prisma.service';
export declare class CreateReviewDto {
    orderItemId: string;
    rating: number;
    comment?: string;
}
export declare class ReviewsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(userId: string, dto: CreateReviewDto): Promise<{
        id: string;
        isVerified: boolean;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        images: import("@prisma/client/runtime/library").JsonValue | null;
        productId: string;
        orderItemId: string | null;
        rating: number;
        comment: string | null;
    }>;
    findByProduct(productId: string, page?: number, limit?: number): Promise<{
        data: ({
            user: {
                firstName: string;
                lastName: string;
                avatarUrl: string | null;
            };
        } & {
            id: string;
            isVerified: boolean;
            createdAt: Date;
            updatedAt: Date;
            userId: string;
            images: import("@prisma/client/runtime/library").JsonValue | null;
            productId: string;
            orderItemId: string | null;
            rating: number;
            comment: string | null;
        })[];
        total: number;
        page: number;
        limit: number;
    }>;
}
