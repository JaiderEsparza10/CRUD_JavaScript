export const deleteUser = (id) => {
  return fetch(`http://localhost:3001/usuarios/${id}`, {
    method: 'DELETE',
    headers: {
      'Content-type': 'application/json; charset=UTF-8',
    },
  })
    .then((response) => response.json())
    .then((json) => {
      console.log("Usuario eliminado:", json);
      return json;
    });
}
