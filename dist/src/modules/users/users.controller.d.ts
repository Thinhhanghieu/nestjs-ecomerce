import { UsersService } from './users.service';
import { UpdateProfileDto, CreateAddressDto } from './dto/user.dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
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
    getProfile(user: any): Promise<{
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
    updateProfile(userId: string, dto: UpdateProfileDto): Promise<{
        id: string;
        email: string;
        phone: string | null;
        firstName: string;
        lastName: string;
        avatarUrl: string | null;
        updatedAt: Date;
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
    deleteAddress(userId: string, id: string): Promise<{
        message: string;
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
    deactivate(id: string): Promise<{
        id: string;
        isActive: boolean;
    }>;
}
