// src/features/auth/context/AuthProvider.js

import React, { createContext, useState, useEffect, useContext } from 'react';
import authService from '../services/authService'; // 🚀 ¡Importamos el servicio real!

// 1. Creamos el Contexto
const AuthContext = createContext(null);

// 2. Creamos el Componente Proveedor
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true); // Para la comprobación inicial

  useEffect(() => {
    // Esta función se ejecuta solo una vez, cuando la app carga.
    // Comprueba si ya existe un token en localStorage para mantener la sesión.
    const token = authService.getCurrentToken();
    if (token) {
      const userData = authService.getCurrentUser();
      setUser(userData);
      setIsAuthenticated(true);
    }
    setLoading(false); // Terminamos de cargar
  }, []);

  const login = async (email, password) => {
    try {
      const data = await authService.login(email, password);
      setUser(data.user);
      setIsAuthenticated(true);
      return true; // Login exitoso
    } catch (error) {
      console.error('Error en el login:', error);
      setIsAuthenticated(false);
      setUser(null);
      return false; // Login fallido
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
    setIsAuthenticated(false);
  };

  const contextValue = {
    isAuthenticated,
    user,
    loading, // Exponemos el estado de carga
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {/* No renderizamos los hijos hasta que la comprobación inicial termine */}
      {!loading && children}
    </AuthContext.Provider>
  );
};

// 3. Hook personalizado para un uso fácil
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
};