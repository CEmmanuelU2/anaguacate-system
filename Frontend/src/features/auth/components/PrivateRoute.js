import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthProvider'; // Asegúrate que la ruta al AuthProvider sea correcta

const PrivateRoute = () => {
  const { isAuthenticated } = useAuth();

  // Si el usuario está autenticado, permite el acceso a la ruta hija (Outlet).
  // Si no, lo redirige a la página de inicio.
  return isAuthenticated ? <Outlet /> : <Navigate to="/" />;
};

export default PrivateRoute;