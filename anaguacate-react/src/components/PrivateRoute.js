// src/components/PrivateRoute.js
import React, { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import LoginForm from './LoginForm';

const PrivateRoute = ({ isAuthenticated, onLoginSuccess, children }) => {
  const [showLogin, setShowLogin] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogin = (user) => {
    if (onLoginSuccess) onLoginSuccess(user);
    setShowLogin(false);
    // Redirige a la ruta original que el usuario intentó visitar
    navigate(location.pathname, { replace: true });
  };

  if (isAuthenticated) {
    return children; // Usuario autenticado → permite pasar
  }

  // Usuario no autenticado → muestra login y redirige al inicio mientras tanto
  return (
    <div>
      {showLogin || !showLogin ? (
        <div className="login-float">
          <h2>Debes iniciar sesión para acceder a esta sección</h2>
          <LoginForm onLoginSuccess={handleLogin} />
        </div>
      ) : null}
      {/* Redirige al inicio para evitar acceso mientras login no se completa */}
      <Navigate to="/" replace />
    </div>
  );
};

export default PrivateRoute;
