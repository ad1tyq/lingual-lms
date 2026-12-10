import React, { useState, useEffect, useCallback } from 'react';
import type { User } from '../types/user';
import { loginUser, registerUser, getCurrentUserProfile } from '../api/auth';
import { AuthContext } from './useAuth';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const cached = localStorage.getItem('user');
    return cached ? JSON.parse(cached) : null;
  });
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('token'));
  const [isLoading, setIsLoading] = useState<boolean>(() => Boolean(localStorage.getItem('token')));

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  }, []);

  const refreshUser = useCallback(async () => {
    if (!localStorage.getItem('token')) {
      setUser(null);
      return;
    }
    try {
      const profile = await getCurrentUserProfile();
      setUser(profile);
      localStorage.setItem('user', JSON.stringify(profile));
    } catch {
      logout();
    }
  }, [logout]);

  useEffect(() => {
    const handleUnauthorized = () => {
      logout();
    };

    window.addEventListener('auth:unauthorized', handleUnauthorized);

    let active = true;
    const initialToken = localStorage.getItem('token');
    if (initialToken) {
      getCurrentUserProfile()
        .then((profile) => {
          if (!active) return;
          setUser(profile);
          localStorage.setItem('user', JSON.stringify(profile));
        })
        .catch(() => {
          if (!active) return;
          logout();
        })
        .finally(() => {
          if (active) setIsLoading(false);
        });
    }

    return () => {
      active = false;
      window.removeEventListener('auth:unauthorized', handleUnauthorized);
    };
  }, [logout]);

  const login = async (email: string, pass: string) => {
    const response = await loginUser(email, pass);
    localStorage.setItem('token', response.token);
    setToken(response.token);
    const initialUser: User = {
      id: response.userId,
      email: response.email,
      subscriptionStatus: response.subscriptionStatus,
      role: response.role,
    };
    setUser(initialUser);
    localStorage.setItem('user', JSON.stringify(initialUser));
    await refreshUser();
  };

  const register = async (email: string, pass: string) => {
    const response = await registerUser(email, pass);
    localStorage.setItem('token', response.token);
    setToken(response.token);
    const initialUser: User = {
      id: response.userId,
      email: response.email,
      subscriptionStatus: response.subscriptionStatus,
      role: response.role,
    };
    setUser(initialUser);
    localStorage.setItem('user', JSON.stringify(initialUser));
    await refreshUser();
  };

  return (
    <AuthContext.Provider value={{ user, token, isLoading, login, register, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
};
