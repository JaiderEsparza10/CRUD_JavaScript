export const editUser = (id, documento, nombre, genero, ciudad, correo) => {
    return fetch(`http://localhost:3001/usuarios/${id}`, {
        method: 'PUT',
        body: JSON.stringify({
            documento: documento,
            nombre: nombre,
            genero: genero,
            ciudad: ciudad,
            correo: correo
        }),
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        },
    })
        .then((response) => response.json())
        .then((json) => {
            console.log("Usuario editado:", json);
            return json;
        });
}
