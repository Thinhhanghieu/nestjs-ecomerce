import { apiClient } from './client';

export interface ProductVariant {
  id: string;
  sku: string;
  attributes: Record<string, string>;
  price: string;
  imageUrl?: string;
  isActive: boolean;
  inventory?: { quantity: number; reserved: number };
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description?: string;
  basePrice: string;
  salePrice?: string;
  status: 'DRAFT' | 'ACTIVE' | 'INACTIVE' | 'BANNED';
  isFeatured: boolean;
  totalSold: number;
  avgRating: number;
  reviewCount: number;
  createdAt: string;
  category: { id: string; name: string; slug: string };
  vendor: { id: string; shopName: string; shopSlug: string };
  images: { id: string; url: string; altText?: string; isPrimary: boolean }[];
  variants?: ProductVariant[];
  tags?: { id: string; name: string; slug: string }[];
  _count?: { variants: number; reviews: number };
}

export interface ProductsResponse {
  data: Product[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface CreateProductDto {
  name: string;
  slug: string;
  categoryId: string;
  description?: string;
  basePrice: number;
  salePrice?: number;
  status?: 'DRAFT' | 'ACTIVE' | 'INACTIVE' | 'BANNED';
  isFeatured?: boolean;
  tagIds?: string[];
  variants?: {
    sku: string;
    attributes: Record<string, string>;
    price: number;
    imageUrl?: string;
    stock: number;
  }[];
}

export const productsApi = {
  getProducts: (params?: {
    search?: string;
    categoryId?: string;
    vendorId?: string;
    status?: string;
    isFeatured?: boolean;
    minPrice?: number;
    maxPrice?: number;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
    page?: number;
    limit?: number;
  }): Promise<ProductsResponse> => {
    return apiClient.get('/products', { params });
  },

  getProductById: (id: string): Promise<Product> => {
    return apiClient.get(`/products/${id}`);
  },

  getProductBySlug: (slug: string): Promise<Product> => {
    return apiClient.get(`/products/${slug}`);
  },

  createProduct: (data: CreateProductDto): Promise<Product> => {
    return apiClient.post('/products', data);
  },

  updateProduct: (id: string, data: Partial<CreateProductDto>): Promise<Product> => {
    return apiClient.put(`/products/${id}`, data);
  },

  deleteProduct: (id: string): Promise<void> => {
    return apiClient.delete(`/products/${id}`);
  },

  getFeatured: (limit = 8): Promise<Product[]> => {
    return apiClient.get('/products/featured', { params: { limit } });
  },

  getBestSellers: (limit = 10): Promise<Product[]> => {
    return apiClient.get('/products/best-sellers', { params: { limit } });
  },
};
