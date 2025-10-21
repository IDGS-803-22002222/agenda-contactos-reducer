import React, { useState, useEffect } from "react";
import { v4 as uuid } from "uuid";

const Formulario = ({ dispatch, contactoEditar, setContactoEditar }) => {
  //agregamos un state para almacenar los datos
  const [data, setData] = useState({
    nombre: "",
    numero: "",
    sexo: "",
    cumpleanos: "",
    imagen: "",
  });

  //Desestructuramos los datos
  const { nombre, numero, sexo, cumpleanos, imagen } = data;

  //Cargar datos si hay un contacto a editar
  useEffect(() => {
    if (contactoEditar) {
      setData(contactoEditar);
    }
  }, [contactoEditar]);

  //metodo para manejar el evento onChange de los input
  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  //metodo para el evento click de agregar o modificar
  const handleSubmit = () => {
    //Validaciones
    if (!nombre.trim()) {
      alert("El nombre es obligatorio");
      return;
    }
    if (!numero.trim()) {
      alert("El número es obligatorio");
      return;
    }
    if (!sexo) {
      alert("El sexo es obligatorio");
      return;
    }
    if (!cumpleanos) {
      alert("La fecha de cumpleaños es obligatoria");
      return;
    }
    if (!imagen.trim()) {
      alert("La URL de la imagen es obligatoria");
      return;
    }

    if (contactoEditar) {
      //Si hay contacto a editar, disparamos acción edit
      const actionEdit = {
        type: "edit",
        payload: data,
      };
      dispatch(actionEdit);
      setContactoEditar(null);
    } else {
      //Si no, disparamos acción add
      const actionAdd = {
        type: "add",
        payload: {
          id: uuid(),
          nombre,
          numero,
          sexo,
          cumpleanos,
          imagen,
        },
      };
      dispatch(actionAdd);
    }

    //Limpiar formulario
    setData({ nombre: "", numero: "", sexo: "", cumpleanos: "", imagen: "" });
  };

  return (
    <div className="container">
      <label className="mx-1 d-grid gp-2">
        Nombre: {""}
        <input
          onChange={handleChange}
          name="nombre"
          value={nombre}
          type="text"
          className="form-control"
          autoComplete="off"
        ></input>
      </label>
      <label className="mx-1 d-grid gp-2">
        Numero: {""}
        <input
          onChange={handleChange}
          name="numero"
          value={numero}
          type="text"
          className="form-control"
          autoComplete="off"
        ></input>
      </label>
      <label className="mx-1 d-grid gp-2">
        Sexo: {""}
        <select
          onChange={handleChange}
          name="sexo"
          value={sexo}
          className="form-control"
        >
          <option value="">Seleccione...</option>
          <option value="Masculino">Masculino</option>
          <option value="Femenino">Femenino</option>
        </select>
      </label>
      <label className="mx-1 d-grid gp-2">
        Cumpleaños: {""}
        <input
          onChange={handleChange}
          name="cumpleanos"
          value={cumpleanos}
          type="date"
          className="form-control"
          autoComplete="off"
        ></input>
      </label>
      <label className="mx-1 d-grid gp-2">
        Imagen (URL): {""}
        <input
          onChange={handleChange}
          name="imagen"
          value={imagen}
          type="text"
          className="form-control"
          autoComplete="off"
          placeholder=""
        ></input>
      </label>
      <div className="mx-1 d-grid gap-2">
        <button onClick={handleSubmit} className="btn btn-info mt-2">
          {contactoEditar ? "Modificar" : "Agregar"}
        </button>
      </div>
    </div>
  );
};

export default Formulario;
