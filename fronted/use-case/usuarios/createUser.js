export const createUser = (documento, nombre, genero, ciudad, correo) => {
  return fetch('http://localhost:3001/usuarios', {
    method: 'POST',
    body: JSON.stringify({
      documento : documento,
      nombre : nombre,
      genero : genero,
      ciudad : ciudad,
      correo : correo
    }),
    headers: {
      'Content-type': 'application/json; charset=UTF-8',
    },
  })
    .then((response) => response.json())
    .then((json) => {
      console.log("Usuario guardado:", json);
      return json;
    });
}

export const obtenerUsuarios = () => {
  return fetch('http://localhost:3001/usuarios')
    .then((response) => response.json())
    .then((data) => {
      return data; // Aquí vienen los usuarios que ya existen
    });
}