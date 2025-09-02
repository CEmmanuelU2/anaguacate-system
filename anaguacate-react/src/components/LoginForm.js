// src/components/LoginForm.js
import React, { useState } from "react";
import { login, getUserProfile } from "../auth";

const LoginForm = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      // Intentar login con Supabase
      const { user, error } = await login(email, password);
      if (error) throw error;

      // Obtener perfil
      const { profile, error: profileError } = await getUserProfile();
      if (profileError) throw profileError;

      // Login exitoso
      onLoginSuccess(user, profile);
    } catch (err) {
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