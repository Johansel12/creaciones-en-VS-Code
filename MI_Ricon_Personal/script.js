// variables que voy a usar
const btnModo = document.getElementById("boton_modo");
const body = document.querySelector("body");
 
const btnLike = document.getElementById("btn_like");
const textoLikes = document.getElementById("contador_likes");
 
const btnLeer = document.getElementById("btn_leer");
const textoExtra = document.getElementById("texto_extra");
 
// let porque el número de likes va a cambiar con cada click
let likes = 0;
 
 
// funciones
 
// agrega o quita la clase modo-oscuro del body y cambia el texto del botón
function cambiarModo() {
    body.classList.toggle("modo-oscuro");
 
    if (body.classList.contains("modo-oscuro")) {
        btnModo.textContent = "Modo claro";
    } else {
        btnModo.textContent = "Modo oscuro";
    }
}
 
// suma 1 al contador y muestra el nuevo valor en la página
function sumarLike() {
    likes = likes + 1;
    textoLikes.textContent = likes;
}
 
// muestra u oculta el texto extra y cambia el texto del botón
function alternarTexto() {
    textoExtra.classList.toggle("oculto");
 
    if (textoExtra.classList.contains("oculto")) {
        btnLeer.textContent = "Leer más";
    } else {
        btnLeer.textContent = "Leer menos";
    }
}
 
 
// eventos que con cada botón ejecuta su función al hacer click
btnModo.addEventListener("click", cambiarModo);
btnLike.addEventListener("click", sumarLike);
btnLeer.addEventListener("click", alternarTexto);