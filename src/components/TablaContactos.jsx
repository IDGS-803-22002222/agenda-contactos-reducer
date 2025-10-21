import React from "react";

export const TablaContactos = ({
  contactos = [],
  dispatch,
  setContactoEditar,
}) => {
  const handleDelete = (id) => {
    const actionDelete = {
      type: "delete",
      payload: id,
    };
    dispatch(actionDelete);
  };

  const handleEdit = (contacto) => {
    setContactoEditar(contacto);
  };

  //Función para calcular la edad
  const calcularEdad = (fechaNacimiento) => {
    const hoy = new Date();
    const nacimiento = new Date(fechaNacimiento);
    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const mes = hoy.getMonth() - nacimiento.getMonth();

    if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
      edad--;
    }

    return edad;
  };

  return (
    <table className="table">
      <thead>
        <tr>
          <th>Id</th>
          <th>Imagen</th>
          <th>Nombre</th>
          <th>Numero</th>
          <th>Sexo</th>
          <th>Cumpleaños</th>
          <th>Edad</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {contactos.map((contacto) => {
          const finalId = contacto.id.split("-")[0];
          return (
            <tr key={contacto.id}>
              <td>{finalId}</td>
              <td>
                <img
                  src={contacto.imagen}
                  alt={contacto.nombre}
                  style={{
                    width: "50px",
                    height: "50px",
                    objectFit: "cover",
                    borderRadius: "50%",
                  }}
                />
              </td>
              <td>{contacto.nombre}</td>
              <td>{contacto.numero}</td>
              <td>{contacto.sexo}</td>
              <td>{contacto.cumpleanos}</td>
              <td>{calcularEdad(contacto.cumpleanos)}</td>
              <td>
                <button
                  onClick={() => handleEdit(contacto)}
                  className="btn btn-warning me-2"
                >
                  Modificar
                </button>
                <button
                  onClick={() => handleDelete(contacto.id)}
                  className="btn btn-danger"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

export default TablaContactos;
