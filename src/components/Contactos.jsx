import React, { useEffect, useReducer, useState } from "react";
import { TablaContactos } from "./TablaContactos";
import Formulario from "./Formulario";
import { ContactosReducer } from "../reduces/ContactosReducer";
//Datos de prueba
/*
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
  {
    id: "c3",
    nombre: "sandra",
    numero: "246810",
  },
];*/

//funcion init para inicializar localStorage
const init = () => {
  const contactos = localStorage.getItem("contantos");

  return contactos ? JSON.parse(contactos) : [];
};

const Contactos = () => {
  //Creamos el reducer pasandole el Cntactosreducer y el estado inicial
  const [state, dispatch] = useReducer(ContactosReducer, [], init);

  //estado para determinar si el formualrio es visible o no
  const [formView, setFormView] = useState(false);

  useEffect(() => {
    //actualizamos el localstorage
    localStorage.setItem("contactos", JSON.stringify(state));
  }, [state]);

  return (
    <div className="container mt-3">
      <button
        onClick={() => setFormView(!formView)}
        className="btn btn-success"
      >
        {!formView ? "+ Agregar Contanto" : "- Cerrar formulario"}
      </button>
      {formView && <Formulario dispatch={dispatch} />}
      <TablaContactos contactos={state} dispatch={dispatch} />
    </div>
  );
};

export default Contactos;
