export declare class CreateCategoryDto {
    name: string;
    slug: string;
    imageUrl?: string;
    parentId?: string;
    isActive?: boolean;
    sortOrder?: number;
}
export declare class UpdateCategoryDto extends CreateCategoryDto {
}
