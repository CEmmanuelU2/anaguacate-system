// src/pages/Modulos.js
import React from "react";
import { Link } from "react-router-dom";
import "../css/Modulos.css"; // Estilos para los módulos

const Modulos = ({ isAuthenticated, handlePrivateClick }) => {
  const modulos = [
    {
      icono: "🌱",
      texto: "Variedades de Aguacate en Guatemala - AGuaPedia",
      link: "/variedades",  // ← corregido
      privado: false,
    },
    {
      icono: "📝",
      texto: "Módulo de Registro de Productores y Parcelas Agrícolas",
      link: "/modules/registro",
      privado: true,  // privada
    },
    {
      icono: "📅",
      texto: "Módulo de Planificación y Seguimiento de Cultivos",
      link: "/modules/planificacion",
      privado: true,
    },
    {
      icono: "🧪",
      texto: "Módulo de Control de Insumos y Actividades Agrícolas",
      link: "/modules/insumos",
      privado: true,
    },
    {
      icono: "🌾",
      texto: "Módulo de Registro de Cosechas y Producción por Parcela",
      link: "/modules/cosechas",
      privado: true,
    },
    {
      icono: "🚛",
      texto: "Módulo de Comercialización y Control de Entregas",
      link: "/modules/comercializacion",
      privado: true,
    },
    {
      icono: "👥",
      texto: "Módulo de Usuarios y Roles (Asociados, Técnicos, Administrador)",
      link: "/modules/usuarios",
      privado: true,
    },
    {
      icono: "📊",
      texto: "Módulo de Reportes Productivos y Estadísticas Agrícolas",
      link: "/modules/reportes",
      privado: true,
    },
  ];

  return (
    <section className="modulos-container">
      <h2 className="modulos-titulo">🌿 Módulos de Trazabilidad</h2>
      <ul className="modulos-lista">
        {modulos.map((modulo, index) => (
          <li key={index} className="modulo-item">
            <Link
              to={modulo.link}
              className="modulo-link"
              onClick={(e) => {
                if (modulo.privado && !isAuthenticated) {
                  handlePrivateClick(e, modulo.texto);
                }
              }}
            >
              <span className="modulo-icono">{modulo.icono}</span>
              <span className="modulo-texto">{modulo.texto}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );



};
export default Modulos;