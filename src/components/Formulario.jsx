import React from "react";

const Formulario = () => {
  return (
    <div className="container">
      <label className="mx-1 d-grid gp-2">
        Nombre: {""}
        <input type="text" className="form-control" autoComplete="off"></input>
      </label>
      <label className="mx-1 d-grid gp-2">
        Numero: {""}
        <input type="text" className="form-control" autoComplete="off"></input>
      </label>
      <div className="mx-1 d-grid gap-2">
        <button className="btn btn-info mt-2">Agregar</button>
      </div>
    </div>
  );
};

export default Formulario;
