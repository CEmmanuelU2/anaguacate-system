// src/features/auth/context/AuthProvider.js

import React, { createContext, useState, useEffect, useContext } from 'react';
import { login as authLogin, logout as authLogout, getCurrentUser, getCurrentToken } from '../services/authService';

// 1️⃣ Creamos el Contexto
const AuthContext = createContext(null);

// 2️⃣ Componente Proveedor
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Comprobación inicial al cargar la app
    const token = getCurrentToken();
    if (token) {
      const userData = getCurrentUser();
      setUser(userData || null);
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const data = await authLogin(email, password);
      setUser(data.user || null);
      setIsAuthenticated(true);
      return true;
    } catch (error) {
      console.error('Error en el login:', error);
      setUser(null);
      setIsAuthenticated(false);
      return false;
    }
  };

  const logout = () => {
    authLogout();
    setUser(null);
    setIsAuthenticated(false);
  };

  const contextValue = {
    isAuthenticated,
    user,
    loading,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

// 3️⃣ Hook personalizado para usar el contexto fácilmente
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
};