import React, { useState } from "react";
// 🚨 CORRECCIÓN: La ruta correcta es subir un nivel (..) y entrar a 'context'
// Ya estamos en 'features/auth/components', solo necesitamos ir a 'features/auth/context'
import { useAuth } from "../context/AuthProvider";
import { loginService } from "../../auth/services/authService"; // Necesitas el servicio real

const LoginForm = ({ onLoginSuccess }) => {
  const { login } = useAuth(); // Usamos la función login del contexto

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      // Usar la función 'login' del contexto, que internamente llamará al servicio
      const success = await login(email, password);

      if (success) {
        // En un caso real, el perfil y el usuario vendrían del contexto/servicio
        onLoginSuccess(); // Simplemente notificamos el éxito
      } else {
         throw new Error("Credenciales inválidas. Por favor, intente de nuevo.");
      }

    } catch (err) {
      // Si el error viene de la simulación o del servicio real:
      setErrorMsg(err.message || "Error al iniciar sesión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="login-form">
      <h2 className="login-title">Iniciar Sesión</h2>

      {errorMsg && <p className="error-message">{errorMsg}</p>}

      <input
        type="email"
        placeholder="Correo electrónico"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="input-field"
        required
      />
      <input
        type="password"
        placeholder="Contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="input-field"
        required
      />

      <button type="submit" disabled={loading} className="login-button">
        {loading ? "Ingresando..." : "Acceder"}
      </button>
    </form>
  );
};

export default LoginForm;
