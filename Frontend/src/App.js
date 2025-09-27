import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// --- Proveedor y Plantilla Principal ---
import { AuthProvider } from "./features/auth/context/AuthProvider";
import MainLayout from "./app/MainLayout";

// --- Componente para Rutas Privadas ---
import PrivateRoute from "./features/auth/components/PrivateRoute";

// --- Páginas Públicas ---
import HomePage from "./pages/HomePage";
import MisionVision from "./pages/MisionVision";
import Documentacion from "./shared/components/Documentacion";
import Noticias from "./pages/Noticias";
import Variedades from "./pages/modules/Variedades";
import Preguntas from "./pages/Preguntas";
import Contacto from "./pages/Contacto";
import Modulos from "./pages/Modulos";

// --- Páginas Privadas (requieren login) ---
import Perfil from "./pages/Perfil";
import Configuracion from "./pages/Configuracion";
import Notificaciones from "./pages/Notificaciones";
import EditarPerfil from "./pages/EditarPerfil";
import Usuarios from "./pages/modules/Usuarios";
import Reportes from "./pages/modules/Reportes";
import Registro from "./pages/modules/Registro";
import Planificacion from "./pages/modules/Planificacion";
import Insumos from "./pages/modules/Insumos";
import Comercializacion from "./pages/modules/Comercializacion";
import Cosechas from "./pages/modules/Cosechas";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Todas las rutas anidadas aquí usarán MainLayout como plantilla */}
          <Route path="/" element={<MainLayout />}>

            {/* --- RUTAS PÚBLICAS --- */}
            <Route index element={<HomePage />} />
            <Route path="mision-vision" element={<MisionVision />} />
            <Route path="documentos" element={<Documentacion />} />
            <Route path="noticias" element={<Noticias />} />
            <Route path="variedades" element={<Variedades />} />
            <Route path="preguntas" element={<Preguntas />} />
            <Route path="contacto" element={<Contacto />} />
            <Route path="modulos" element={<Modulos />} />

            {/* --- RUTAS PRIVADAS --- */}
            <Route element={<PrivateRoute />}>
              <Route path="perfil" element={<Perfil />} />
              <Route path="configuracion" element={<Configuracion />} />
              <Route path="notificaciones" element={<Notificaciones />} />
              <Route path="editar" element={<EditarPerfil />} />
              <Route path="modules/usuarios" element={<Usuarios />} />
              <Route path="modules/reportes" element={<Reportes />} />
              <Route path="modules/registro" element={<Registro />} />
              <Route path="modules/planificacion" element={<Planificacion />} />
              <Route path="modules/insumos" element={<Insumos />} />
              <Route path="modules/comercializacion" element={<Comercializacion />} />
              <Route path="modules/cosechas" element={<Cosechas />} />
            </Route>

          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;