// src/Inicio.js
// -----------------------------------------------------------------------------
// Componente principal de la interfaz de inicio de la aplicación.
// -----------------------------------------------------------------------------
import React, { useState, useEffect } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import { FaFacebook, FaTwitter, FaYoutube } from "react-icons/fa";

import LoginForm from "./components/LoginForm";
import PrivateRoute from "./components/PrivateRoute";

import "./css/App.css";

import logo from "./assets/logo.png";
import logo2 from "./assets/logo2.png"; // Segunda imagen
import user from "./assets/user.png";

// Componentes de contenido
import Testimonios from "./components/Testimonios";
import Documentacion from "./components/Documentacion";
import ContactForm from "./components/ContactForm";
import MapaUbicacion from "./components/MapaUbicacion";

// Páginas
import MisionVision from "./pages/MisionVision";
import Noticias from "./pages/Noticias";
import Modulos from "./pages/Modulos";
import Variedades from "./pages/modules/Variedades";
import Usuarios from "./pages/modules/Usuarios";
import Reportes from "./pages/modules/Reportes";
import Registro from "./pages/modules/Registro";
import Planificacion from "./pages/modules/Planificacion";
import Insumos from "./pages/modules/Insumos";
import Comercializacion from "./pages/modules/Comercializacion";
import Cosechas from "./pages/modules/Cosechas";

import Preguntas from "./pages/Preguntas";
import Contacto from "./pages/Contacto";
import Perfil from "./pages/Perfil";
import Configuracion from "./pages/Configuracion";
import Notificaciones from "./pages/Notificaciones";
import EditarPerfil from "./pages/EditarPerfil";

const Inicio = ({ isAuthenticated, onLogin, onLogout }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const [showAlert, setShowAlert] = useState(false);

  const location = useLocation();

  const handleLinkClick = () => setMenuOpen(false);
  const toggleProfileMenu = () => setProfileOpen(!profileOpen);

  // CARRUSEL
  const imagenesCarrusel = [logo, logo2];
  const [indiceLogo, setIndiceLogo] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndiceLogo((prev) => (prev + 1) % imagenesCarrusel.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest(".profile-container")) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const handlePrivateClick = (e, moduleName) => {
    if (!isAuthenticated) {
      e.preventDefault();
      setAlertMessage(`No puedes acceder a ${moduleName} sin ser miembro de la Asociación.`);
      setShowAlert(true);
    }
  };

  const closeAlert = () => {
    setShowAlert(false);
  };

  return (
    <div className="Inicio">
      {/* HEADER */}
      <header className={`Inicio-header ${menuOpen ? "open" : ""}`}>
        <div className="logo-title">
          <img src={logo} alt="Logo Aguacate" className="logo-small" />
          <div>
            <h1>Asociación Nacional de  Productores</h1>
            <h1>de Aguacate de Guatemala</h1>
          </div>
        </div>

        {/* Redes + login/perfil */}
        <div className="social-links desktop">
          <a href="https://www.facebook.com/profile.php?id=100071822044823" target="_blank" rel="noopener noreferrer"><FaFacebook /> Facebook</a>
          <a href="https://twitter.com/anaguacate502" target="_blank" rel="noopener noreferrer"><FaTwitter /> Twitter</a>
          <a href="https://www.youtube.com/watch?v=jnGw80LNm-w" target="_blank" rel="noopener noreferrer"><FaYoutube /> YouTube</a>
          <span className="email">info@anaguacate.com</span>

          <div className="profile-container">
            {!isAuthenticated ? (
              <>
                <button
                  style={{ background: "none", border: "none", color: "white", cursor: "pointer", fontSize: "1rem", marginRight: "10px" }}
                  onClick={(e) => { e.stopPropagation(); setProfileOpen(!profileOpen); }}
                >
                  Iniciar Sesión
                </button>
                {profileOpen && (
                  <div className="login-float">
                    <LoginForm onLoginSuccess={onLogin} />
                  </div>
                )}
              </>
            ) : (
              <>
                <img
                  src={user}
                  alt="Usuario"
                  className={`user ${profileOpen ? "active" : ""}`}
                  onClick={(e) => { e.stopPropagation(); toggleProfileMenu(); }}
                />
                {profileOpen && (
                  <ul className="profile-menu">
                    <li><Link to="/perfil" onClick={() => setProfileOpen(false)}>🧑 Mi perfil</Link></li>
                    <li><Link to="/configuracion" onClick={() => setProfileOpen(false)}>⚙️ Configuración</Link></li>
                    <li><Link to="/notificaciones" onClick={() => setProfileOpen(false)}>📥 Notificaciones</Link></li>
                    <li><Link to="/editar" onClick={() => setProfileOpen(false)}>📝 Editar</Link></li>
                    <li>
                      <button onClick={onLogout} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "1rem" }}>
                        🚪 Cerrar sesión
                      </button>
                    </li>
                  </ul>
                )}
              </>
            )}
          </div>
        </div>

        {/* Hamburguesa mobile */}
        <button className="menu-toggle" aria-label="Abrir menú" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
        {menuOpen && (
          <div className="social-links mobile">
            <a href="https://www.facebook.com/p/Anaguacate-100071822044823/?locale=es_LA" target="_blank" rel="noopener noreferrer"><FaFacebook /> Facebook</a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter /> Twitter</a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer"><FaYoutube /> YouTube</a>
            <span className="email">info@anaguacate.com</span>
            {isAuthenticated && <img src={user} alt="Usuario" className="user" />}
          </div>
        )}
      </header>

      {/* Carrusel de logos en la página principal */}
      {location.pathname === "/" && (
        <main className="main-section">
          <div className="carrusel-logo-container">
            <div className="carrusel-slide" style={{ transform: `translateX(-${indiceLogo * 100}%)` }}>
              <img src={logo} alt="Logo 1" />
              <img src={logo2} alt="Logo 2" />
            </div>
          </div>
        </main>
      )}

      {/* Menú inferior */}
      <nav className="footer-menu">
        <Link to="/" onClick={handleLinkClick}>Inicio</Link>
        <Link to="/mision-vision" onClick={handleLinkClick}>Misión y Visión</Link>
        <Link to="/documentos" onClick={handleLinkClick}>Documentos</Link>
        <Link to="/noticias" onClick={handleLinkClick}>Noticias</Link>
        <Link to="/modulos" onClick={handleLinkClick}>Módulos</Link>
        <Link to="/preguntas" onClick={handleLinkClick}>Objetivos y Preguntas</Link>
        <Link to="/contacto" onClick={handleLinkClick}>Contáctanos</Link>

      </nav>

      {/* Rutas */}
      <Routes>
        {/* públicas */}
        <Route path="/" element={<><Testimonios /><ContactForm /><MapaUbicacion /></>} />
        <Route path="/mision-vision" element={<MisionVision />} />
        <Route path="/documentos" element={<Documentacion />} />
        <Route path="/noticias" element={<Noticias />} />
        <Route path="/variedades" element={<Variedades />} />
        <Route path="/preguntas" element={<Preguntas />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route
          path="/modulos"
          element={<Modulos isAuthenticated={isAuthenticated} handlePrivateClick={handlePrivateClick} />}
        />

        {/* privadas */}
        <Route path="/perfil" element={<PrivateRoute isAuthenticated={isAuthenticated}><Perfil /></PrivateRoute>} />
        <Route path="/configuracion" element={<PrivateRoute isAuthenticated={isAuthenticated}><Configuracion /></PrivateRoute>} />
        <Route path="/notificaciones" element={<PrivateRoute isAuthenticated={isAuthenticated}><Notificaciones /></PrivateRoute>} />
        <Route path="/editar" element={<PrivateRoute isAuthenticated={isAuthenticated}><EditarPerfil /></PrivateRoute>} />

        <Route path="/modules/usuarios" element={<PrivateRoute isAuthenticated={isAuthenticated}><Usuarios /></PrivateRoute>} />
        <Route path="/modules/reportes" element={<PrivateRoute isAuthenticated={isAuthenticated}><Reportes /></PrivateRoute>} />
        <Route path="/modules/registro" element={<PrivateRoute isAuthenticated={isAuthenticated}><Registro /></PrivateRoute>} />
        <Route path="/modules/planificacion" element={<PrivateRoute isAuthenticated={isAuthenticated}><Planificacion /></PrivateRoute>} />
        <Route path="/modules/insumos" element={<PrivateRoute isAuthenticated={isAuthenticated}><Insumos /></PrivateRoute>} />
        <Route path="/modules/comercializacion" element={<PrivateRoute isAuthenticated={isAuthenticated}><Comercializacion /></PrivateRoute>} />
        <Route path="/modules/cosechas" element={<PrivateRoute isAuthenticated={isAuthenticated}><Cosechas /></PrivateRoute>} />
      </Routes>

      {/* Alerta modal */}
      {showAlert && (
        <div className="alert-modal">
          <div className="alert-content">
            <p>{alertMessage}</p>
            <button onClick={closeAlert}>Aceptar</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inicio;