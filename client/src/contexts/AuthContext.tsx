import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import axiosInstance from '@api/axiosInstance';
import toast from 'react-hot-toast';

interface User {
  _id: string;
  email: string;
  name?: string;
  role: 'admin' | 'user';
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  loginAsGuest: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const res = await axiosInstance.get('/admin/me');
      if (res.data.success) {
        setUser({ ...res.data.data, role: 'admin' });
      } else {
        throw new Error('Invalid response');
      }
    } catch (err) {
      // Check if user is logged in as guest
      const guestUser = localStorage.getItem('guestUser');
      if (guestUser) {
        setUser(JSON.parse(guestUser));
      } else {
        setUser(null);
      }
    } finally {
      setLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    try {
      const response = await axiosInstance.post('/admin/login', { email, password });
      if (response.data.success) {
        const userData = { ...response.data.data.admin, role: 'admin' as const };
        setUser(userData);
        toast.success(response.data.message || 'Logged in successfully');
      } else {
        throw new Error(response.data.message || 'Login failed');
      }
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || 'Login failed';
      toast.error(errorMessage);
      throw error;
    }
  };

  const logout = async () => {
    try {
      if (user?.role === 'admin') {
        await axiosInstance.post('/admin/logout');
      } else {
        localStorage.removeItem('guestUser');
      }
      setUser(null);
      toast.success('Logged out successfully');
    } catch (error: any) {
      console.error('Logout error:', error);
      toast.error('Logout failed');
    }
  };

  const loginAsGuest = () => {
    const guestUser: User = {
      _id: 'guest',
      email: 'guest@user.com',
      name: 'Guest User',
      role: 'user',
    };
    setUser(guestUser);
    localStorage.setItem('guestUser', JSON.stringify(guestUser));
    toast.success('Logged in as guest');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'admin',
        loading,
        login,
        logout,
        loginAsGuest,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
