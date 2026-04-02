import { apiClient } from './client';

export interface Order {
  id: string;
  status: 'PENDING' | 'CONFIRMED' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | 'REFUNDED';
  subtotal: string;
  discountAmount: string;
  shippingFee: string;
  total: string;
  note?: string;
  createdAt: string;
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
  };
  address: {
    fullName: string;
    phone: string;
    province: string;
    district: string;
    ward: string;
    street: string;
  };
  coupon?: {
    code: string;
    type: string;
    value: string;
  };
  items: OrderItem[];
  payment?: {
    method: string;
    status: string;
    amount: string;
  };
  statusHistory?: OrderStatusHistory[];
  _count?: { items: number };
}

export interface OrderItem {
  id: string;
  productId: string;
  variantId: string;
  quantity: number;
  unitPrice: string;
  subtotal: string;
  product: {
    name: string;
    slug: string;
    images: { url: string; isPrimary: boolean }[];
  };
  variant?: {
    sku: string;
    attributes: Record<string, string>;
  };
}

export interface OrderStatusHistory {
  id: string;
  status: string;
  note?: string;
  createdAt: string;
}

export interface OrdersResponse {
  data: Order[];
  total: number;
  page: number;
  limit: number;
}

export const ordersApi = {
  getOrders: (params?: { status?: string; page?: number; limit?: number }): Promise<OrdersResponse> => {
    return apiClient.get('/orders/admin/all', { params });
  },

  getOrderDetail: (id: string): Promise<Order> => {
    return apiClient.get(`/orders/admin/${id}`);
  },

  updateOrderStatus: (id: string, data: { status: string; note?: string }): Promise<Order> => {
    return apiClient.put(`/orders/admin/${id}/status`, data);
  },
};
