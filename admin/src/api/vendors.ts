import { apiClient } from './client';

export interface Vendor {
  id: string;
  userId: string;
  shopName: string;
  shopSlug: string;
  logoUrl?: string;
  bannerUrl?: string;
  description?: string;
  isVerified: boolean;
  isActive: boolean;
  commissionRate: number;
  createdAt: string;
  user?: {
    email: string;
    phone?: string;
    firstName: string;
    lastName: string;
    avatarUrl?: string;
  };
  _count?: { products: number };
}

export interface VendorsResponse {
  data: Vendor[];
  total: number;
  page: number;
  limit: number;
}

export const vendorsApi = {
  getVendors: (params?: { page?: number; limit?: number }): Promise<VendorsResponse> => {
    return apiClient.get('/vendors', { params });
  },

  getVendorBySlug: (slug: string): Promise<Vendor> => {
    return apiClient.get(`/vendors/${slug}`);
  },

  getMyVendor: (): Promise<Vendor> => {
    return apiClient.get('/vendors/me');
  },

  registerVendor: (data: { shopName: string; shopSlug: string; description?: string }): Promise<Vendor> => {
    return apiClient.post('/vendors/register', data);
  },

  updateVendor: (data: Partial<{ shopName: string; shopSlug: string; description?: string }>): Promise<Vendor> => {
    return apiClient.put('/vendors/me', data);
  },
};
