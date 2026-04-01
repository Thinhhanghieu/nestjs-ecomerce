import React, { createContext, useContext, useState, useEffect } from 'react';
import { authApi } from '../api/auth';

export interface User {
  name?: string;
  firstName?: string;
  lastName?: string;
  email: string;
  avatar?: string;
  avatarUrl?: string;
  role?: string;
}

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  login: (credentials: any) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('admin_token');
      if (token) {
        try {
          const userData = await authApi.getMe();
          setUser({
            ...userData,
            name: userData.firstName && userData.lastName ? `${userData.firstName} ${userData.lastName}` : userData.firstName || 'Admin User'
          });
          setIsAuthenticated(true);
        } catch (error) {
          console.error("Failed to fetch user:", error);
          localStorage.removeItem('admin_token');
        }
      }
      setIsLoading(false);
    };

    initAuth();
  }, []);

  const login = async (credentials: any) => {
    const response = await authApi.login(credentials);
    const { accessToken, user } = response;
    
    localStorage.setItem('admin_token', accessToken);
    setIsAuthenticated(true);
    setUser({
      ...user,
      name: user.firstName && user.lastName ? `${user.firstName} ${user.lastName}` : user.firstName || 'Admin User'
    });
  };

  const logout = () => {
    localStorage.removeItem('admin_token');
    setIsAuthenticated(false);
    setUser(null);
    // Optionally call backend logout here
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout, isLoading }}>
      {!isLoading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};


