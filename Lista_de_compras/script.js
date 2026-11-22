// aqui guardo los productos, cada uno con su nombre y si ya está completado
let productos = [];

// me dice en qué orden toca ordenar (true = a-z, false = z-a)
let ordenAscendente = true;

const listaProductos = document.getElementById("listaProductos");
const inputProducto = document.getElementById("inputProducto");
const btnAgregar = document.getElementById("btnAgregar");
const btnOrdenar = document.getElementById("btnOrdenar");

// dibuja la lista en la pagina, la llamo cada vez que cambia el arreglo
function renderLista() {
  listaProductos.innerHTML = "";

  productos.forEach(function (producto) {
    const li = document.createElement("li");

    // si el producto está completado, le pongo la clase que lo tacha
    if (producto.completado) {
      li.classList.add("completado");
    }

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = producto.completado;

    // al marcar la casilla guardo el cambio y redibujo
    checkbox.addEventListener("change", function () {
      producto.completado = checkbox.checked;
      renderLista();
    });

    const texto = document.createElement("span");
    texto.textContent = producto.nombre;

    // el boton elimina este producto en especifico
    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";
    btnEliminar.classList.add("btn-eliminar");
    btnEliminar.addEventListener("click", function () {
      eliminarProducto(producto);
    });

    li.appendChild(checkbox);
    li.appendChild(texto);
    li.appendChild(btnEliminar);
    listaProductos.appendChild(li);
  });
}

// agrega un producto nuevo, sin permitir vacios
function agregarProducto() {
  const texto = inputProducto.value.trim();

  if (texto === "") {
    inputProducto.focus();
    return;
  }

  productos.push({ nombre: texto, completado: false });
  inputProducto.value = "";
  inputProducto.focus();
  renderLista();
}

// deja en el arreglo todos los productos menos el que quiero eliminar
function eliminarProducto(productoAEliminar) {
  productos = productos.filter(function (producto) {
    return producto !== productoAEliminar;
  });
  renderLista();
}

// ordena a-z o z-a, cada clic cambia al contrario
function ordenarProductos() {
  if (ordenAscendente) {
    productos.sort(function (a, b) {
      return a.nombre.localeCompare(b.nombre);
    });
    btnOrdenar.textContent = "Ordenar Z-A";
  } else {
    productos.sort(function (a, b) {
      return b.nombre.localeCompare(a.nombre);
    });
    btnOrdenar.textContent = "Ordenar A-Z";
  }

  ordenAscendente = !ordenAscendente;
  renderLista();
}

btnAgregar.addEventListener("click", agregarProducto);
btnOrdenar.addEventListener("click", ordenarProductos);

// si presiono enter en el campo, agrega igual que el boton
inputProducto.addEventListener("keydown", function (evento) {
  if (evento.key === "Enter") {
    agregarProducto();
  }
});

renderLista();