'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { api } from '@/lib/axios';
import { AuthState, User } from '@/types/user';

interface AuthContextType {
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (credentials: { email: string; password: string }) => Promise<void>;
  signup: (credentials: { username: string; email: string; password: string }) => Promise<void>;
  logout: () => void;
  refreshToken: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    accessToken: null,
    isAuthenticated: false,
    loading: true,
  });

  useEffect(() => {
    const initAuth = async () => {
      try {
        const token = localStorage.getItem('accessToken');
        if (token) {
          // Verify token by making a protected request or decode it
          setState(prev => ({ ...prev, accessToken: token, loading: false }));
        } else {
          setState(prev => ({ ...prev, loading: false }));
        }
      } catch (error) {
        localStorage.removeItem('accessToken');
        setState(prev => ({ ...prev, loading: false }));
      }
    };

    initAuth();
  }, []);

  const login = async (credentials: { email: string; password: string }) => {
    setState(prev => ({ ...prev, loading: true }));
    try {
      const { data } = await api.post('/user/login', credentials);
      if (data.success && data.accessToken) {
        localStorage.setItem('accessToken', data.accessToken);
        setState({
          user: data.user!,
          accessToken: data.accessToken,
          isAuthenticated: true,
          loading: false,
        });
      }
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Login failed');
    }
  };

  const signup = async (credentials: { username: string; email: string; password: string }) => {
    setState(prev => ({ ...prev, loading: true }));
    try {
      const { data } = await api.post('/user/signup', credentials);
      if (data.success) {
        // Auto login after signup
        await login({ email: credentials.email, password: credentials.password });
      }
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Signup failed');
    }
  };

  const logout = async () => {
    try {
      await api.post('/user/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('accessToken');
      setState({
        user: null,
        accessToken: null,
        isAuthenticated: false,
        loading: false,
      });
    }
  };

  const refreshToken = async () => {
    try {
      const { data } = await api.post('/user/refresh-token');
      if (data.success && data.accessToken) {
        localStorage.setItem('accessToken', data.accessToken);
        setState(prev => ({ ...prev, accessToken: data.accessToken }));
      }
    } catch (error) {
      logout();
    }
  };

  const value = {
    ...state,
    login,
    signup,
    logout,
    refreshToken,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};