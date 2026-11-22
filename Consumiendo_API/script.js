// la direccion de la api, la guardo aqui para no repetirla
const API_URL = "https://rickandmortyapi.com/api/character";

const contenedor = document.getElementById("contenedor");
const mensaje = document.getElementById("mensaje");
const inputBusqueda = document.getElementById("inputBusqueda");
const btnBuscar = document.getElementById("btnBuscar");
const btnAnterior = document.getElementById("btnAnterior");
const btnSiguiente = document.getElementById("btnSiguiente");
const indicador = document.getElementById("indicador");

// let porque estos valores van cambiando cuando me muevo entre paginas
let paginaActual = 1;
let urlAnterior = null;
let urlSiguiente = null;

// escribe un mensaje en la pagina, si es error le pongo la clase que lo pinta de rojo
function mostrarMensaje(texto, esError) {
  mensaje.textContent = texto;

  if (esError) {
    mensaje.classList.add("error");
  } else {
    mensaje.classList.remove("error");
  }
}

// fabrica la tarjeta de un personaje y la devuelve (todavia no la pone en la pagina)
function crearTarjeta(personaje) {
  const tarjeta = document.createElement("article");
  tarjeta.classList.add("tarjeta");

  const imagen = document.createElement("img");
  imagen.src = personaje.image;
  imagen.alt = personaje.name;

  // en este div va el texto, asi le puedo dar espacio sin afectar la foto
  const info = document.createElement("div");
  info.classList.add("info");

  const nombre = document.createElement("h2");
  nombre.textContent = personaje.name;

  // le pongo una clase segun el estado (alive, dead o unknown) para el color del puntito
  const estado = document.createElement("p");
  estado.classList.add("estado");
  estado.classList.add(personaje.status.toLowerCase());
  estado.textContent = personaje.status;

  const especie = document.createElement("p");
  especie.textContent = "Especie: " + personaje.species;

  info.appendChild(nombre);
  info.appendChild(estado);
  info.appendChild(especie);

  tarjeta.appendChild(imagen);
  tarjeta.appendChild(info);

  return tarjeta;
}

// borra las tarjetas viejas y pone una tarjeta por cada personaje
function dibujarTarjetas(personajes) {
  contenedor.innerHTML = "";

  personajes.forEach(function (personaje) {
    const tarjeta = crearTarjeta(personaje);
    contenedor.appendChild(tarjeta);
  });
}

// guarda a donde llevan los botones y los apaga si no hay pagina
function actualizarPaginacion(info) {
  urlAnterior = info.prev;
  urlSiguiente = info.next;
  btnAnterior.disabled = urlAnterior === null;
  btnSiguiente.disabled = urlSiguiente === null;
  indicador.textContent = "Página " + paginaActual + " de " + info.pages;
}

// apaga los botones mientras carga o cuando hay un error
function desactivarPaginacion() {
  urlAnterior = null;
  urlSiguiente = null;
  btnAnterior.disabled = true;
  btnSiguiente.disabled = true;
  indicador.textContent = "";
}

// pide los personajes a la api y segun lo que responda dibuja o muestra un error
async function cargarPersonajes(url) {
  mostrarMensaje("Cargando...", false);
  contenedor.innerHTML = "";
  desactivarPaginacion();

  try {
    const respuesta = await fetch(url);

    // 404 significa que la busqueda no encontro a nadie
    if (respuesta.status === 404) {
      mostrarMensaje("No se encontraron personajes", true);
      return;
    }

    // si no salio bien por otra razon, salto al catch
    if (!respuesta.ok) {
      throw new Error("Error del servidor: " + respuesta.status);
    }

    const datos = await respuesta.json();
    mostrarMensaje("", false);
    dibujarTarjetas(datos.results);
    actualizarPaginacion(datos.info);
  } catch (error) {
    mostrarMensaje("No se pudo cargar la información. Revisa tu conexión e inténtalo de nuevo.", true);
  }
}

// busca por nombre, si el campo esta vacio vuelve a mostrar todos
function buscarPersonajes() {
  const texto = inputBusqueda.value.trim();
  paginaActual = 1;

  if (texto === "") {
    cargarPersonajes(API_URL);
  } else {
    cargarPersonajes(API_URL + "/?name=" + texto);
  }
}

// va a la pagina anterior usando la direccion que me dio la api
function irAnterior() {
  if (urlAnterior !== null) {
    paginaActual = paginaActual - 1;
    cargarPersonajes(urlAnterior);
  }
}

// va a la pagina siguiente, la direccion ya trae la busqueda si habia una
function irSiguiente() {
  if (urlSiguiente !== null) {
    paginaActual = paginaActual + 1;
    cargarPersonajes(urlSiguiente);
  }
}

btnBuscar.addEventListener("click", buscarPersonajes);
btnAnterior.addEventListener("click", irAnterior);
btnSiguiente.addEventListener("click", irSiguiente);

// si presiono enter en el campo, busca igual que el boton
inputBusqueda.addEventListener("keydown", function (evento) {
  if (evento.key === "Enter") {
    buscarPersonajes();
  }
});

// al abrir la pagina cargo los primeros personajes
cargarPersonajes(API_URL);
