import { apiClient } from './client';

export interface Coupon {
  id: string;
  code: string;
  type: 'PERCENTAGE' | 'FIXED_AMOUNT' | 'FREE_SHIPPING';
  value: string;
  minOrderValue?: string;
  maxDiscount?: string;
  usageLimit?: number;
  usedCount: number;
  isActive: boolean;
  startsAt: string;
  expiresAt: string;
  createdAt: string;
}

export interface CreateCouponDto {
  code: string;
  type: 'PERCENTAGE' | 'FIXED_AMOUNT' | 'FREE_SHIPPING';
  value: number;
  minOrderValue?: number;
  maxDiscount?: number;
  usageLimit?: number;
  startsAt: string;
  expiresAt: string;
}

export const couponsApi = {
  getCoupons: (): Promise<Coupon[]> => {
    return apiClient.get('/coupons');
  },

  createCoupon: (data: CreateCouponDto): Promise<Coupon> => {
    return apiClient.post('/coupons', data);
  },

  toggleCoupon: (id: string): Promise<Coupon> => {
    return apiClient.put(`/coupons/${id}/toggle`);
  },

  validateCoupon: (code: string, orderValue: number): Promise<{ valid: boolean; discount: number }> => {
    return apiClient.get('/coupons/validate', { params: { code, orderValue } });
  },
};
