//definimos el reducer de contactos como arrow funtion que recibe solo dos parametros
// uno que es el state y otro el action

export const ContactosReducer = (state, action) => {
  //toda accion tiene un tipo, para lo cual agregamos un switch case
  //para determinar que tipo de accion es
  switch (action.type) {
    case "add":
      return [...state, action.payload];
    case "delete":
      return state.filter((actual) => actual.id !== action.payload);
    case "edit":
      return state.map((contacto) =>
        contacto.id === action.payload.id ? action.payload : contacto
      );
    default:
      return state;
  }
};
