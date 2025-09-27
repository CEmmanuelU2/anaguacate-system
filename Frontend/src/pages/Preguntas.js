// src/pages/Preguntas.js
// ============================================================
// Componente de Objetivos y Preguntas.
// Mantiene el estilo corporativo y estructura consistente.
// ============================================================

import React from 'react';
import TituloSeccion from '../shared/components/TituloSeccion'; // Verificar ruta real
import '../css/Preguntas.css'; // Debe contener estilos para .preguntas-page, .faq-list, etc.
import Valle009 from '../assets/Valle_009.jpg';
import Valle006 from '../assets/Valle_006.jpg';

const Preguntas = () => {
  return (
    <div className="preguntas-page">
      {/* ==== Encabezado reutilizable ==== */}
      <TituloSeccion titulo="Objetivos y Preguntas" />

      {/* ==== Información organizacional ==== */}
      <section className="informacion-organizacion">
        <h2>Anaguacate</h2>
        <p>
          Somos la organización guatemalteca referente del Aguacate, que agrupa a agricultores e interesados en su cultivo, procesamiento, investigación, industrialización y comercialización en el mercado nacional e internacional.
        </p>

        <h3>Objetivos organizacionales</h3>
        <img src={Valle009} alt="Objetivos Organizacionales" />
        <ul>
          <li>Gestionar y ejecutar acciones para la promoción del cultivo y la fruta con origen Guatemala a nivel nacional e internacional</li>
          <li>Gestionar y ejecutar acciones con centros tecnológicos, la formación técnica profesional de sus miembros en el cultivo de Aguacate</li>
        </ul>

        <h3>Objetivos estratégicos</h3>
        <img src={Valle006} alt="Objetivos Estratégicos" />
        <ul>
          <li>Promotor de iniciativas del sector Agrícola en Guatemala</li>
          <li>Promover y desarrollar temas de investigación de interés del sector y de sus miembros</li>
          <li>Hacer alianzas estratégicas para desarrollar técnicos y empresarios del aguacate</li>
          <li>Promover y facilitar la agricultura moderna y técnico-científica</li>
          <li>Buscar mercados nacionales e internacionales especializados</li>
          <li>Certificar áreas del cultivo de Aguacate mediante Sellos de Calidad</li>
        </ul>
      </section>

      {/* ==== Lista de FAQs ==== */}
      <div className="faq-list">
        <div className="faq-item">
          <h3 className="faq-pregunta">¿Cómo me afilio a la asociación?</h3>
          <p className="faq-respuesta">
            Puede completar el formulario de contacto y nos pondremos en contacto con usted.
          </p>
        </div>

        <div className="faq-item">
          <h3 className="faq-pregunta">¿Qué beneficios tengo al unirme?</h3>
          <p className="faq-respuesta">
            Acceso a capacitación, certificaciones, ferias, y más.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Preguntas;