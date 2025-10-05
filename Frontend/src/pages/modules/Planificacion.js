// src/pages/modules/Planificacion.js
import React from "react";
import "../../css/modules/Planificacion.css"; // <--- RUTA CORREGIDA

const Planificacion = () => {
  const fasesDelCultivo = [
    {
      titulo: "1. Establecimiento y Siembra",
      icono: "🌱",
      descripcion: "Define el inicio del ciclo productivo. Es crucial seleccionar el marco de siembra adecuado (ej. 6x5 m o 7x4 m para Hass) y realizar un análisis de suelo para corregir el pH y garantizar un drenaje óptimo. El sistema registra la fecha de siembra y las coordenadas exactas de cada parcela.",
      detalles: [
        "Preparación del suelo: Labranza profunda y enmiendas orgánicas.",
        "Selección de Patrones: Uso de portainjertos tolerantes a Phytophthora (ej. Duke 7).",
        "Registro: Captura de la variedad, patrón y densidad por hectárea."
      ]
    },
    {
      titulo: "2. Nutrición y Fertilización",
      icono: "🧪",
      descripcion: "La gestión nutricional se planifica en fases fenológicas críticas: brotación, floración y desarrollo del fruto. Se utiliza el análisis foliar como herramienta principal para diagnosticar deficiencias. El módulo genera alertas basadas en el plan de aplicación de NPK y micronutrientes.",
      detalles: [
        "Fases Críticas: Aplicación de Fósforo (P) antes de la floración y Potasio (K) en el llenado de fruto.",
        "Micronutrientes: Énfasis en Zinc (Zn) y Boro (B) para la floración y cuajado.",
        "Seguimiento: Registro de la marca y dosis de cada insumo aplicado (Insumos.js)."
      ]
    },
    {
      titulo: "3. Manejo Fitosanitario (Plagas)",
      icono: "🐛",
      descripcion: "Planificación de un Manejo Integrado de Plagas (MIP). Esto incluye el monitoreo constante mediante trampas y recorridos de campo para identificar umbrales de daño económico. El sistema recomienda productos de bajo impacto para cumplir con normativas de exportación.",
      detalles: [
        "Plagas Clave: Monitoreo de Persea americana (taladrador) y trips (Frankliniella occidentalis).",
        "Enfermedades: Detección temprana de *Phytophthora cinnamomi* (pudrición de raíz) mediante indicadores hídricos.",
        "Actividades: Registro de monitoreo y aplicaciones fitosanitarias."
      ]
    },
    {
      titulo: "4. Manejo Hídrico y Riego",
      icono: "💧",
      descripcion: "El aguacate requiere una gestión precisa del agua, especialmente durante la floración y la expansión del fruto. El plan define la dotación de riego según la evapotranspiración y la etapa de crecimiento. El módulo permite registrar las lecturas de tensiómetros o sensores de humedad si están disponibles.",
      detalles: [
        "Fase de Estrés Hídrico Controlado: Planificación de la restricción hídrica para inducir floración (si aplica).",
        "Riego Crítico: Asegurar la dotación durante los primeros 90 días de desarrollo del fruto (cuajado).",
        "Método: Uso de riego por goteo o microaspersión para eficiencia."
      ]
    },
    {
      titulo: "5. Poda y Mantenimiento de Estructura",
      icono: "✂️",
      descripcion: "Planificación de la poda de formación (primeros 3 años) y la poda de mantenimiento/sanitaria. La poda garantiza la penetración de luz, mejora la aireación y facilita la aplicación de agroquímicos y la cosecha. Se registran las fechas de poda para evaluar su impacto en la producción del siguiente ciclo.",
      detalles: [
        "Poda de Formación: Creación de una estructura fuerte y abierta.",
        "Poda Sanitaria: Eliminación de ramas secas o enfermas después de la cosecha.",
        "Herramientas: Registro del tipo de poda (mecánica o manual)."
      ]
    },
    {
      titulo: "6. Estimación y Planificación de Cosecha",
      icono: "⚖️",
      descripcion: "El plan culmina con la estimación de la fecha óptima de cosecha, basada en la edad del fruto y el Índice de Madurez (porcentaje de materia seca). El sistema utiliza datos históricos de la parcela para predecir rendimientos y facilita la logística de recolección y entrega al centro de acopio.",
      detalles: [
        "Criterio de Madurez: El aguacate Hass requiere un mínimo de 23% de materia seca para corte.",
        "Registro de Rendimiento: Proyección de cajas por hectárea basadas en el muestreo de fruto.",
        "Trazabilidad: Generación automática de la orden de corte y el QR del lote."
      ]
    }
  ];

  return (
    <section className="planificacion-container">
      <header className="planificacion-header">
        <h1 className="planificacion-titulo">📅 Módulo de Planificación y Seguimiento de Cultivos</h1>
        <p className="planificacion-subtitulo">
          Guía técnica y registro de las fases fenológicas clave para la producción óptima de Aguacate Hass, siguiendo estándares de exportación.
        </p>
      </header>

      <div className="planificacion-contenido">
        {fasesDelCultivo.map((fase, index) => (
          <div key={index} className="fase-card encarta-style">
            <div className="fase-header">
              <span className="fase-icono">{fase.icono}</span>
              <h3 className="fase-titulo">{fase.titulo}</h3>
            </div>
            <p className="fase-descripcion">{fase.descripcion}</p>
            <ul className="fase-detalles">
              {fase.detalles.map((detalle, i) => (
                <li key={i}>{detalle}</li>
              ))}
            </ul>
            <div className="fase-accion">
                {/* Esta es la acción que llevaría al registro de la actividad en el sistema */}
                <span className="btn-registro">Registrar Actividad »</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Planificacion;