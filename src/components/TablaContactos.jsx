import React from "react";

export const TablaContactos = (contactos = []) => {
  return (
    <table className="table">
      <thead>
        <tr>
          <th>Id</th>
          <th>Nombre</th>
          <th>Numero</th>
          <th>acciones</th>
        </tr>
      </thead>
      <tbody>
        {contactos.map((contacto) => (
          <tr key={contacto.id}>
            <td>{contacto.id}</td>
            <td>{contacto.nombre}</td>
            <td>{contacto.numero}</td>
            <td>
              <button className="btn btn-danger">Eliminar</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
