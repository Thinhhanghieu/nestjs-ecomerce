import { PrismaService } from '../../database/prisma.service';
import { CreateCategoryDto, UpdateCategoryDto } from './dto/category.dto';
export declare class CategoriesService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<({
        children: {
            id: string;
            isActive: boolean;
            createdAt: Date;
            name: string;
            slug: string;
            imageUrl: string | null;
            parentId: string | null;
            sortOrder: number;
        }[];
        _count: {
            products: number;
        };
    } & {
        id: string;
        isActive: boolean;
        createdAt: Date;
        name: string;
        slug: string;
        imageUrl: string | null;
        parentId: string | null;
        sortOrder: number;
    })[]>;
    findTree(): Promise<({
        children: ({
            children: {
                id: string;
                isActive: boolean;
                createdAt: Date;
                name: string;
                slug: string;
                imageUrl: string | null;
                parentId: string | null;
                sortOrder: number;
            }[];
        } & {
            id: string;
            isActive: boolean;
            createdAt: Date;
            name: string;
            slug: string;
            imageUrl: string | null;
            parentId: string | null;
            sortOrder: number;
        })[];
    } & {
        id: string;
        isActive: boolean;
        createdAt: Date;
        name: string;
        slug: string;
        imageUrl: string | null;
        parentId: string | null;
        sortOrder: number;
    })[]>;
    findOne(slug: string): Promise<{
        parent: {
            id: string;
            isActive: boolean;
            createdAt: Date;
            name: string;
            slug: string;
            imageUrl: string | null;
            parentId: string | null;
            sortOrder: number;
        } | null;
        children: {
            id: string;
            isActive: boolean;
            createdAt: Date;
            name: string;
            slug: string;
            imageUrl: string | null;
            parentId: string | null;
            sortOrder: number;
        }[];
        _count: {
            products: number;
        };
    } & {
        id: string;
        isActive: boolean;
        createdAt: Date;
        name: string;
        slug: string;
        imageUrl: string | null;
        parentId: string | null;
        sortOrder: number;
    }>;
    create(dto: CreateCategoryDto): Promise<{
        id: string;
        isActive: boolean;
        createdAt: Date;
        name: string;
        slug: string;
        imageUrl: string | null;
        parentId: string | null;
        sortOrder: number;
    }>;
    update(id: string, dto: UpdateCategoryDto): Promise<{
        id: string;
        isActive: boolean;
        createdAt: Date;
        name: string;
        slug: string;
        imageUrl: string | null;
        parentId: string | null;
        sortOrder: number;
    }>;
    remove(id: string): Promise<{
        id: string;
        isActive: boolean;
        createdAt: Date;
        name: string;
        slug: string;
        imageUrl: string | null;
        parentId: string | null;
        sortOrder: number;
    }>;
}
