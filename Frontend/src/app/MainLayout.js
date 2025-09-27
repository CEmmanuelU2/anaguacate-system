import React, { useState, useEffect } from "react";
import { Link, useLocation, Outlet } from "react-router-dom";
import { FaFacebook, FaTwitter, FaYoutube } from "react-icons/fa";
import { useAuth } from "../features/auth/context/AuthProvider";
import LoginForm from "../features/auth/components/LoginForm";
import "../shared/styles/App.css";
import logo from "../assets/logo.png";
import logo2 from "../assets/logo2.png";
import userIcon from "../assets/user.png";

const MainLayout = () => {
  const { isAuthenticated, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const location = useLocation();

  const handleLinkClick = () => setMenuOpen(false);
  const toggleProfileMenu = () => setProfileOpen(!profileOpen);

  const imagenesCarrusel = [logo, logo2];
  const [indiceLogo, setIndiceLogo] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndiceLogo((prev) => (prev + 1) % imagenesCarrusel.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [imagenesCarrusel.length]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest(".profile-container")) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const handleLoginSuccess = () => {
    setProfileOpen(false);
  };

  const closeAlert = () => {
    setShowAlert(false);
  };

  return (
    <div className="MainLayout">
      {/* HEADER (sin cambios) */}
      <header className={`Inicio-header ${menuOpen ? "open" : ""}`}>
        <div className="logo-title">
          <img src={logo} alt="Logo Aguacate" className="logo-small" />
          <div>
            <h1>Asociación Nacional de Productores</h1>
            <h1>de Aguacate de Guatemala</h1>
          </div>
        </div>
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
                    <LoginForm onLoginSuccess={handleLoginSuccess} />
                  </div>
                )}
              </>
            ) : (
              <>
                <img
                  src={userIcon}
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
                      <button onClick={logout} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "1rem" }}>
                        🚪 Cerrar sesión
                      </button>
                    </li>
                  </ul>
                )}
              </>
            )}
          </div>
        </div>
        <button className="menu-toggle" aria-label="Abrir menú" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
        {menuOpen && (
          <div className="social-links mobile">
            <a href="https://www.facebook.com/p/Anaguacate-100071822044823/?locale=es_LA" target="_blank" rel="noopener noreferrer"><FaFacebook /> Facebook</a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter /> Twitter</a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer"><FaYoutube /> YouTube</a>
            <span className="email">info@anaguacate.com</span>
            {isAuthenticated && <img src={userIcon} alt="Usuario" className="user" />}
          </div>
        )}
      </header>

      {/* CARRUSEL EN SU POSICIÓN ORIGINAL (antes del menú) */}
      {location.pathname === "/" && (
        <div className="main-section">
          <div className="carrusel-logo-container">
            <div className="carrusel-slide" style={{ transform: `translateX(-${indiceLogo * 100}%)` }}>
              <img src={logo} alt="Logo 1" />
              <img src={logo2} alt="Logo 2" />
            </div>
          </div>
        </div>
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

      {/* ÁREA DE CONTENIDO DINÁMICO */}
      <main className="page-content">
        <Outlet />
      </main>

      {/* Alerta modal (sin cambios) */}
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

export default MainLayout;

