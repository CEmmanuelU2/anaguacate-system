// src/features/auth/services/authService.js

// La URL base de tu API en Spring Boot
const API_URL = 'http://localhost:8080/api/auth/';

/**
 * Llama al endpoint de login del backend.
 * Si tiene éxito, guarda el JWT y los datos del usuario en localStorage.
 */
export const login = async (email, password) => {
  try {
    const response = await fetch(`${API_URL}login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      // Si el servidor responde con un error (ej. 401 Unauthorized)
      const errorData = await response.json().catch(() => ({}));
      const message = errorData.message || 'Credenciales inválidas';
      throw new Error(message);
    }

    const data = await response.json();

    // Guardamos token y datos del usuario
    if (data.token) {
      localStorage.setItem('jwt_token', data.token);
      localStorage.setItem('user_data', JSON.stringify(data.user));
    }

    return data;
  } catch (error) {
    console.error('Error en login:', error);
    throw error;
  }
};

/**
 * Borra el JWT y los datos del usuario para cerrar sesión.
 */
export const logout = () => {
  localStorage.removeItem('jwt_token');
  localStorage.removeItem('user_data');
};

/**
 * Obtiene el token guardado actualmente.
 */
export const getCurrentToken = () => localStorage.getItem('jwt_token');

/**
 * Obtiene los datos del usuario guardados.
 */
export const getCurrentUser = () => {
  const userStr = localStorage.getItem('user_data');
  return userStr ? JSON.parse(userStr) : null;
};