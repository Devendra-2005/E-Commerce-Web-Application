import React, { createContext, useContext, useState } from 'react';
import { User } from '../types';
import { authAPI } from '../services/api';
import { useToast } from './ToastContext';

interface AuthResult {
  success: boolean;
  message: string;
  user?: User;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (credentials: any) => Promise<AuthResult>;
  register: (data: any) => Promise<AuthResult>;
  logout: () => void;
  updateProfile: (data: any) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem('thrinex_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [loading, setLoading] = useState<boolean>(false);
  const { showToast } = useToast();

  const login = async (credentials: any): Promise<AuthResult> => {
    try {
      setLoading(true);
      const res = await authAPI.login(credentials);
      const userData = res.data;
      setUser(userData);
      localStorage.setItem('thrinex_user', JSON.stringify(userData));
      showToast(`Welcome back, ${userData.name}!`, 'success');
      return { success: true, message: 'Login successful', user: userData };
    } catch (err: any) {
      const errorMsg = err.response?.data?.message || 'Login failed. Please check your credentials.';
      showToast(errorMsg, 'error');
      return { success: false, message: errorMsg };
    } finally {
      setLoading(false);
    }
  };

  const register = async (data: any): Promise<AuthResult> => {
    try {
      setLoading(true);
      const res = await authAPI.register(data);
      const userData = res.data;
      setUser(userData);
      localStorage.setItem('thrinex_user', JSON.stringify(userData));
      showToast(`Account created! Welcome, ${userData.name}!`, 'success');
      return { success: true, message: 'Registration successful', user: userData };
    } catch (err: any) {
      const errorMsg = err.response?.data?.message || 'Registration failed. Please try again.';
      showToast(errorMsg, 'error');
      return { success: false, message: errorMsg };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('thrinex_user');
    showToast('Logged out successfully', 'info');
  };

  const updateProfile = async (data: any) => {
    try {
      setLoading(true);
      const res = await authAPI.updateProfile(data);
      const updated = { ...user, ...res.data };
      setUser(updated);
      localStorage.setItem('thrinex_user', JSON.stringify(updated));
      showToast('Profile updated successfully!', 'success');
      return true;
    } catch (err: any) {
      showToast(err.response?.data?.message || 'Failed to update profile', 'error');
      return false;
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
