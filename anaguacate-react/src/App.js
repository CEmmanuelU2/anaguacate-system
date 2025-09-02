// src/App.js
// ---------------------------------------------------------
// Componente principal de la aplicación React.
// Maneja la autenticación global y define las rutas.
// ---------------------------------------------------------

import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"; // 👈 Faltaban Routes y Route
import Inicio from "./Inicio";
import Variedades from "./pages/modules/Variedades";  // 👈 Importa el listado
import Fuerte from "./pages/modules/Variedades/Fuerte"; // 👈 Importa el detalle

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => setIsAuthenticated(true);
  const handleLogout = () => setIsAuthenticated(false);

  return (
    <Router>
      {/* Inicio recibe props de autenticación */}
      <Inicio
        isAuthenticated={isAuthenticated}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />

      {/* Definición de rutas */}
      <Routes>
        <Route path="/variedades" element={<Variedades />} />
        <Route path="/variedades/fuerte" element={<Fuerte />} />
        {/* Aquí agregas los demás detalles de variedades */}
      </Routes>
    </Router>
  );
}

export default App;