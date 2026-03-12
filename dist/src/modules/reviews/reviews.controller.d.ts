import { ReviewsService, CreateReviewDto } from './reviews.service';
export declare class ReviewsController {
    private readonly reviewsService;
    constructor(reviewsService: ReviewsService);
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
