import { apiClient } from './client';

export interface Customer {
  id: string;
  email: string;
  phone?: string;
  firstName: string;
  lastName: string;
  avatarUrl?: string;
  role: string;
  isVerified: boolean;
  isActive: boolean;
  createdAt: string;
  addresses?: Address[];
  _count?: { orders: number };
  orders?: OrderSummary[];
}

export interface Address {
  id: string;
  fullName: string;
  phone: string;
  province: string;
  district: string;
  ward: string;
  street: string;
  isDefault: boolean;
}

export interface OrderSummary {
  id: string;
  total: string;
  status: string;
  createdAt: string;
}

export interface CustomersResponse {
  data: Customer[];
  total: number;
  page: number;
  limit: number;
}

export const customersApi = {
  getCustomers: (params?: { page?: number; limit?: number }): Promise<CustomersResponse> => {
    return apiClient.get('/users', { params });
  },

  getCustomerById: (id: string): Promise<Customer> => {
    return apiClient.get(`/users/${id}`);
  },

  deactivateCustomer: (id: string): Promise<void> => {
    return apiClient.delete(`/users/${id}`);
  },
};
