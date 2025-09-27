import React from 'react';
import Testimonios from '../shared/components/Testimonios';
import ContactForm from '../shared/components/ContactForm';
import MapaUbicacion from '../shared/components/MapaUbicacion';

const HomePage = () => {
  return (
    <>
      {/* Testimonios */}
      <Testimonios />

      {/* Formulario de contacto */}
      <ContactForm />

      {/* Mapa de ubicación */}
      <MapaUbicacion />
    </>
  );
};

export default HomePage;
