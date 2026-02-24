export const armarUsuario = (elemento, datos, onEliminar, onEditar) => {
    const fragmento = document.createDocumentFragment();
    datos.forEach(usuario => {
        // CONSTANTES CREADAS PARA USO DEL CODIGO
        const div = document.createElement('div');
        const divDatos = document.createElement('div');
        const divAcciones = document.createElement('div');
        const pDocumento = document.createElement('p');
        const pNombre = document.createElement('p');
        const pGenero = document.createElement('p');
        const pCiudad = document.createElement('p');
        const pCorreo = document.createElement('p');
        const iconoEliminar = document.createElement(`i`);
        const btnEditar = document.createElement(`button`);

        // CLASES DE LAS ETIQUETAS
        div.classList.add(`card-usuario`);
        divDatos.classList.add(`datos-card`);
        divAcciones.classList.add(`acciones-card`);
        iconoEliminar.classList.add(`bi`, `bi-trash`, `delete-bts`);
        btnEditar.classList.add(`btn-edit`);
        btnEditar.textContent = `Editar`;

        // DATASET PARA IDENTIFICAR AL USUARIO
        iconoEliminar.dataset.id = usuario.id;
        btnEditar.dataset.id = usuario.id;

        // CONTENIDO
        pDocumento.textContent = `Documento : ${usuario.documento}`;
        pNombre.textContent = `Nombre : ${usuario.nombre}`;
        pGenero.textContent = `Genero : ${usuario.genero}`;
        pCiudad.textContent = `Ciudad : ${usuario.ciudad}`;
        pCorreo.textContent = `Correo : ${usuario.correo}`;

        // EVENTOS
        iconoEliminar.addEventListener(`click`, () => onEliminar(usuario.id));
        btnEditar.addEventListener(`click`, () => onEditar(usuario));

        divDatos.append(pDocumento, pNombre, pGenero, pCiudad, pCorreo);
        divAcciones.append(iconoEliminar, btnEditar);
        div.append(divDatos, divAcciones);
        fragmento.append(div);
    });
    elemento.append(fragmento);
}

