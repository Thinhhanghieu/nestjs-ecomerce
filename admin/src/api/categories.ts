import { apiClient } from './client';

export interface Category {
  id: string;
  name: string;
  slug: string;
  imageUrl?: string;
  parentId?: string;
  isActive: boolean;
  sortOrder: number;
  createdAt: string;
  parent?: Category;
  children?: Category[];
  _count?: { products: number };
}

export interface CreateCategoryDto {
  name: string;
  slug: string;
  imageUrl?: string;
  parentId?: string;
  isActive?: boolean;
  sortOrder?: number;
}

export const categoriesApi = {
  getCategories: (): Promise<Category[]> => {
    return apiClient.get('/categories');
  },

  getCategoryTree: (): Promise<Category[]> => {
    return apiClient.get('/categories/tree');
  },

  getCategoryBySlug: (slug: string): Promise<Category> => {
    return apiClient.get(`/categories/${slug}`);
  },

  createCategory: (data: CreateCategoryDto): Promise<Category> => {
    return apiClient.post('/categories', data);
  },

  updateCategory: (id: string, data: Partial<CreateCategoryDto>): Promise<Category> => {
    return apiClient.put(`/categories/${id}`, data);
  },

  deleteCategory: (id: string): Promise<void> => {
    return apiClient.delete(`/categories/${id}`);
  },
};
