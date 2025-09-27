// src/features/auth/services/authService.js

// La URL base de tu API en Spring Boot
const API_URL = 'http://localhost:8080/api/auth/';

/**
 * Llama al endpoint de login del backend.
 * Si tiene éxito, guarda el JWT en localStorage.
 */
const login = async (email, password) => {
  const response = await fetch(API_URL + 'login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    // Si el servidor responde con un error (ej. 401 Unauthorized)
    throw new Error('Credenciales inválidas');
  }

  const data = await response.json();

  // Asumimos que el backend devuelve un objeto como { token: "...", user: {...} }
  if (data.token) {
    localStorage.setItem('jwt_token', data.token);
    // Opcional: También puedes guardar los datos del usuario
    localStorage.setItem('user_data', JSON.stringify(data.user));
  }

  return data;
};

/**
 * Borra el JWT de localStorage para cerrar la sesión.
 */
const logout = () => {
  localStorage.removeItem('jwt_token');
  localStorage.removeItem('user_data');
};

/**
 * Obtiene el token guardado actualmente.
 */
const getCurrentToken = () => {
  return localStorage.getItem('jwt_token');
};

/**
 * Obtiene los datos del usuario guardados.
 */
const getCurrentUser = () => {
    const userStr = localStorage.getItem('user_data');
    return userStr ? JSON.parse(userStr) : null;
};


// Exportamos las funciones para que el AuthProvider las pueda usar
const authService = {
  login,
  logout,
  getCurrentToken,
  getCurrentUser,
};

export default authService;