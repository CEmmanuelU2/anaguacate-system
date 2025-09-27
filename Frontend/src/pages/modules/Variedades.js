// src/pages/modules/Variedades.js
import React from "react";
import { Link } from "react-router-dom";   // 👈 Importar Link
import "../../css/modules/Variedades.css";

const Variedades = () => {
  const variedades = [
    { nombre: "Fuerte", desc: "Más alargado, piel lisa, sabor suave, más grande", ruta: "/variedades/fuerte" },
    { nombre: "Gwen", desc: "Más alargado, piel lisa, sabor suave, más grande", ruta: "/variedades/gwen" },
    { nombre: "Bacon", desc: "Fruto verde claro, menos grasa, piel delgada", ruta: "/variedades/bacon" },
    { nombre: "Reed", desc: "Redondo, piel gruesa, madura en verano", ruta: "/variedades/reed" },
    { nombre: "Pinkerton", desc: "Largo, más pulpa, fácil de pelar", ruta: "/variedades/pinkerton" },
    { nombre: "Zutano", desc: "Buen polinizador. Sabor menos intenso.", ruta: "/variedades/zutano" },
    { nombre: "Lamb Hass", desc: "Variante tardía del Hass. Buen rendimiento.", ruta: "/variedades/lambhass" },
    { nombre: "Hass", desc: "Variante tardía del Hass. Buen rendimiento.", ruta: "/variedades/hass" },
  ];

  return (
    <section className="variedades-container">
      <h2 className="variedades-titulo">Variedades de Aguacate en Guatemala</h2>

      <div className="variedades-grid">
        {variedades.map((item, index) => (
          <div key={index} className="variedad-card">
            <h3 className="variedad-nombre">{item.nombre}</h3>
            <p className="variedad-desc">{item.desc}</p>

            {/* 👇 Ahora es un Link que lleva a la ruta */}
            <Link to={item.ruta} className="btn-variedad">
              Detalles
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Variedades;