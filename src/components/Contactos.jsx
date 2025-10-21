import React, { useEffect, useReducer, useState } from "react";
import { TablaContactos } from "./TablaContactos";
import Formulario from "./Formulario";
import { ContactosReducer } from "../reduces/ContactosReducer";

//funcion init para inicializar localStorage
const init = () => {
  const contactos = localStorage.getItem("contactos");

  return contactos ? JSON.parse(contactos) : [];
};

const Contactos = () => {
  //Creamos el reducer pasandole el Contactosreducer y el estado inicial
  const [state, dispatch] = useReducer(ContactosReducer, [], init);

  //estado para determinar si el formulario es visible o no
  const [formView, setFormView] = useState(false);

  //estado para manejar el contacto a editar
  const [contactoEditar, setContactoEditar] = useState(null);

  useEffect(() => {
    //actualizamos el localstorage
    localStorage.setItem("contactos", JSON.stringify(state));
  }, [state]);

  //Mostrar formulario al editar
  useEffect(() => {
    if (contactoEditar) {
      setFormView(true);
    }
  }, [contactoEditar]);

  return (
    <div className="container mt-3">
      <button
        onClick={() => {
          setFormView(!formView);
          setContactoEditar(null);
        }}
        className="btn btn-success"
      >
        {!formView ? "+ Agregar Contacto" : "- Cerrar formulario"}
      </button>
      {formView && (
        <Formulario
          dispatch={dispatch}
          contactoEditar={contactoEditar}
          setContactoEditar={setContactoEditar}
        />
      )}
      <TablaContactos
        contactos={state}
        dispatch={dispatch}
        setContactoEditar={setContactoEditar}
      />
    </div>
  );
};

export default Contactos;
