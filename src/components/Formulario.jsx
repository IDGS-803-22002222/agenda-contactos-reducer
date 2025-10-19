import React, { useState } from "react";
import { v4 as uuid } from "uuid";

const Formulario = ({ dispatch }) => {
  //agregamos un state para almacenar los datos
  const [data, setData] = useState({ nombrre: "", numero: "" });

  //Desestructuramos los datos
  const { nombre, numero } = data;

  //metodo para manejar el evento onChange de los input
  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  //definimos el objeto de accion para add
  const actionAdd = {
    type: "add",
    payload: {
      id: uuid(),
      nombre,
      numero,
    },
  };

  //metodo para el evento click de agregar
  const handleAdd = () => {
    dispatch(actionAdd);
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
      <div className="mx-1 d-grid gap-2">
        <button onClick={handleAdd} className="btn btn-info mt-2">
          Agregar
        </button>
      </div>
    </div>
  );
};

export default Formulario;
