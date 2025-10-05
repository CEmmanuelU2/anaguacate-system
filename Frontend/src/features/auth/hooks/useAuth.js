import { useState, useEffect } from 'react';
import { getCurrentUser, getCurrentToken } from '../services/authService';

export const useAuth = () => {
  const [user, setUser] = useState(getCurrentUser());
  const [token, setToken] = useState(getCurrentToken());

  // Escucha cambios en localStorage si otros tabs modifican token
  useEffect(() => {
    const handleStorageChange = () => {
      setUser(getCurrentUser());
      setToken(getCurrentToken());
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return { user, token, isLoggedIn: !!token, setUser, setToken };
};