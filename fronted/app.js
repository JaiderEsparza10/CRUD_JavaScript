// Importaciones
import { armarCiudades, armarGenero, armarUsuario } from "./components/index.js";
import { validar } from "./helpers/validarFormulario.js";
import { ciudades, generos } from "./use-case/index.js";
import { createUser } from "./use-case/usuarios/createUser.js";
import { deleteUser } from "./use-case/usuarios/deleteUser.js";
import { editUser } from "./use-case/usuarios/editUser.js";

// variables
const formulario = document.querySelector('form');
const documento = document.querySelector("#documento");
const nombre = document.querySelector("#nombre");
const correo = document.querySelector("#correo");
const divGeneros = document.getElementById("generos");
const ciudad = document.querySelector("#ciudadId");
const usuariosContainer = document.getElementById("usuariosContainer");
let listaUsuarios = [];
let usuarioEditandoId = null;

const reglas =
{
  documento: { required: true, min: 8, max: 10, mensaje: "El campo es obligatorio" },
  nombre: { required: true, mensaje: "El campo es obligatorio" },
  genero: { required: true, mensaje: "Por favor seleccione su genero" },
  ciudad: { required: true, mensaje: "Por favor seleccione su ciudad" },
  correo: { required: true, mensaje: "El campo es obligatorio" }
};

// Métodos

/**
 * Función para validar los campos del formulario formulario
 * 
 * @param {HTMLFormElement} form - Formulario a validar
 * @returns  {Object} - {esValido: boolean, documento: string, nombre: string, genero: string, ciuda: string, correo: string }
 */
const validarFormulario = (e) => {
  let respuesta = validar(e, reglas);
  documento.classList.remove('error')
  nombre.classList.remove('error')
  ciudad.classList.remove('error');
  divGeneros.classList.remove('error')
  correo.classList.remove('error')
  if (!respuesta.valido) {
    if (respuesta.errores.documento) {
      documento.classList.add('error')
    }
    if (respuesta.errores.nombre) {
      nombre.classList.add('error')
    }
    if (respuesta.errores.ciudad) {
      ciudad.classList.add('error')
    }
    if (respuesta.errores.genero) {
      divGeneros.classList.add('error')
    }
    if (respuesta.errores.correo) {
      correo.classList.add('error')
    }
  }
  if (!respuesta.valido) {
    return {
      esValido: respuesta.valido
    }
  } else {
    return {
      esValido: respuesta.valido,
      documento: documento.value,
      nombre: nombre.value,
      genero: e.querySelector('input[name="genero"]:checked').value,
      ciudad: ciudad.value,
      correo: correo.value
    }
  }
}

/**
 * Función para eliminar un usuario por su id
 * 
 * @param {number} id - Id del usuario a eliminar
 */
const eliminarUsuario = async (id) => {
  await deleteUser(id);
  listaUsuarios = listaUsuarios.filter(u => u.id !== id);
  usuariosContainer.innerHTML = "";
  armarUsuario(usuariosContainer, listaUsuarios, eliminarUsuario, editarUsuario);
}

/**
 * Función para cargar los datos del usuario en el formulario para editarlo
 * 
 * @param {Object} usuario - Objeto del usuario a editar
 */
const editarUsuario = (usuario) => {
  usuarioEditandoId = usuario.id;
  documento.value = usuario.documento;
  nombre.value = usuario.nombre;
  correo.value = usuario.correo;
  ciudad.value = usuario.ciudad;
  const radioGenero = divGeneros.querySelector(`input[value="${usuario.genero}"]`);
  if (radioGenero) radioGenero.checked = true;
}


// Eventos
document.addEventListener("DOMContentLoaded", async () => {
  let datosCiudades = [];
  let datosGeneros = [];
  try {
    datosCiudades = await ciudades();
    datosGeneros = await generos();
    const respuesta = await fetch('http://localhost:3001/usuarios');
    listaUsuarios = await respuesta.json();
  } catch (error) {
    console.error("Error al conectar con el servidor en localhost:3001. ¿Está corriendo json-server?", error);
  }

  armarGenero(divGeneros, datosGeneros);
  armarCiudades(ciudad, datosCiudades);
  armarUsuario(usuariosContainer, listaUsuarios, eliminarUsuario, editarUsuario)
})

formulario.addEventListener("submit", async (e) => {
  e.preventDefault()
  const { esValido, documento: doc, nombre: nom, genero: gen, ciudad: ciu, correo: cor } = validarFormulario(e.target);
  if (!esValido) return;
  if (usuarioEditandoId !== null) {
    let usuarioEditado = await editUser(usuarioEditandoId, doc, nom, gen, ciu, cor);
    listaUsuarios = listaUsuarios.map(u => u.id === usuarioEditandoId ? usuarioEditado : u);
    usuarioEditandoId = null;
  } else {
    let usuarioCreado = await createUser(doc, nom, gen, ciu, cor);
    listaUsuarios.push(usuarioCreado);
  }
  usuariosContainer.innerHTML = "";
  armarUsuario(usuariosContainer, listaUsuarios, eliminarUsuario, editarUsuario);
  formulario.reset();
});
