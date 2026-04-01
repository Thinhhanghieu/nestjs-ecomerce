import { apiClient } from './client';
import type { User } from '../contexts/AuthContext';

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export const authApi = {
  login: (credentials: any): Promise<LoginResponse> => {
    return apiClient.post('/auth/login', credentials);
  },
  
  logout: () => {
    return apiClient.post('/auth/logout');
  },
  
  getMe: (): Promise<User> => {
    return apiClient.get('/auth/me');
  }
};
