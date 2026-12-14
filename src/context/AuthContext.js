import { createContext, createElement, useCallback, useEffect, useMemo, useState } from 'react';
import { getProfile } from '../services/authService.js';

export const AuthContext = createContext(null);

const STORAGE_KEY = 'portfolio_admin';
const USER_KEY = 'portfolio_admin_user';

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(
    () => Boolean(localStorage.getItem('portfolio_auth_token')),
  );
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(USER_KEY) || 'null');
    } catch {
      localStorage.removeItem(USER_KEY);
      return null;
    }
  });

  const login = useCallback((authUser = null) => {
    localStorage.setItem(STORAGE_KEY, 'true');
    if (authUser) {
      localStorage.setItem(USER_KEY, JSON.stringify(authUser));
      setUser(authUser);
    } else {
      setUser(null);
    }
    setIsAuthenticated(true);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem('portfolio_auth_token');
    setUser(null);
    setIsAuthenticated(false);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('portfolio_auth_token');
    if (!token) {
      localStorage.removeItem(STORAGE_KEY);
      return;
    }

    getProfile()
      .then((response) => {
        const profile = response.data;
        if (profile?.role !== 'admin') {
          throw new Error('Administrator access required.');
        }
        localStorage.setItem(STORAGE_KEY, 'true');
        localStorage.setItem(USER_KEY, JSON.stringify(profile));
        setUser(profile);
        setIsAuthenticated(true);
      })
      .catch(() => {
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem(USER_KEY);
        localStorage.removeItem('portfolio_auth_token');
        setUser(null);
        setIsAuthenticated(false);
      })
      .finally(() => setLoading(false));
  }, []);

  const value = useMemo(
    () => ({ isAuthenticated, loading, user, login, logout }),
    [isAuthenticated, loading, user, login, logout],
  );

  return createElement(AuthContext.Provider, { value }, children);
}