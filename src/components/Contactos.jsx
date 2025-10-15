import React from "react";
import { TablaContactos } from "./TablaContactos";
import Formulario from "./Formulario";

const Contactos = () => {
  //Datos de prueba
  const contactos = [
    {
      id: "c1",
      nombre: "Eduardo Balderas",
      numero: "1234567890",
    },
    {
      id: "c2",
      nombre: "Juan Perez",
      numero: "987654321",
    },
  ];

  return (
    <div className="container mt-3">
      <Formulario />
      <TablaContactos contactos={contactos} />
    </div>
  );
};

export default Contactos;
