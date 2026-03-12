import { PrismaService } from '../../database/prisma.service';
import { UpdateProfileDto, CreateAddressDto } from './dto/user.dto';
export declare class UsersService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(page?: number, limit?: number): Promise<{
        data: {
            id: string;
            email: string;
            phone: string | null;
            firstName: string;
            lastName: string;
            avatarUrl: string | null;
            role: import(".prisma/client").$Enums.Role;
            isVerified: boolean;
            isActive: boolean;
            createdAt: Date;
        }[];
        total: number;
        page: number;
        limit: number;
    }>;
    findOne(id: string): Promise<{
        id: string;
        email: string;
        phone: string | null;
        firstName: string;
        lastName: string;
        avatarUrl: string | null;
        role: import(".prisma/client").$Enums.Role;
        isVerified: boolean;
        isActive: boolean;
        createdAt: Date;
        addresses: {
            id: string;
            phone: string;
            userId: string;
            fullName: string;
            province: string;
            district: string;
            ward: string;
            street: string;
            isDefault: boolean;
        }[];
        _count: {
            orders: number;
            reviews: number;
        };
    }>;
    updateProfile(id: string, dto: UpdateProfileDto): Promise<{
        id: string;
        email: string;
        phone: string | null;
        firstName: string;
        lastName: string;
        avatarUrl: string | null;
        updatedAt: Date;
    }>;
    deactivate(id: string): Promise<{
        id: string;
        isActive: boolean;
    }>;
    getAddresses(userId: string): Promise<{
        id: string;
        phone: string;
        userId: string;
        fullName: string;
        province: string;
        district: string;
        ward: string;
        street: string;
        isDefault: boolean;
    }[]>;
    addAddress(userId: string, dto: CreateAddressDto): Promise<{
        id: string;
        phone: string;
        userId: string;
        fullName: string;
        province: string;
        district: string;
        ward: string;
        street: string;
        isDefault: boolean;
    }>;
    deleteAddress(userId: string, addressId: string): Promise<{
        message: string;
    }>;
}
