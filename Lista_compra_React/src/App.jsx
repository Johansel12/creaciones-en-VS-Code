// este es el componente principal, aqui guardo los productos y se los paso a los otros componentes
import { useState, useEffect } from 'react'
import FormularioProducto from './components/FormularioProducto.jsx'
import ListaProductos from './components/ListaProductos.jsx'

// el nombre con el que guardo la lista en localStorage, lo dejo aqui para no repetirlo
const CLAVE_STORAGE = 'listaCompras'

// busca la lista guardada en localStorage, si no hay nada o esta dañada empieza vacia
function cargarProductos() {
  try {
    const guardados = localStorage.getItem(CLAVE_STORAGE)
    return guardados ? JSON.parse(guardados) : []
  } catch {
    return []
  }
}

function App() {
  // aqui guardo los productos, cada uno con su id, su nombre y si ya está completado
  const [productos, setProductos] = useState(cargarProductos)

  // me dice en qué orden toca ordenar (true = a-z, false = z-a)
  const [ordenAscendente, setOrdenAscendente] = useState(true)

  // cada vez que cambian los productos los guardo en localStorage para que no se pierdan al recargar
  useEffect(() => {
    localStorage.setItem(CLAVE_STORAGE, JSON.stringify(productos))
  }, [productos])

  // agrega un producto nuevo al final de la lista (el formulario ya reviso que no este vacio)
  function agregarProducto(nombre) {
    setProductos([...productos, { id: Date.now(), nombre: nombre, completado: false }])
  }

  // le cambia el completado solo al producto que marque, los demas se quedan igual
  function marcarProducto(id) {
    setProductos(
      productos.map((producto) =>
        producto.id === id ? { ...producto, completado: !producto.completado } : producto,
      ),
    )
  }

  // deja en el arreglo todos los productos menos el que quiero eliminar
  function eliminarProducto(id) {
    setProductos(productos.filter((producto) => producto.id !== id))
  }

  // ordena a-z o z-a, cada clic cambia al contrario
  function ordenarProductos() {
    // hago una copia porque el estado no se puede cambiar directo
    const ordenados = [...productos].sort((a, b) =>
      ordenAscendente ? a.nombre.localeCompare(b.nombre) : b.nombre.localeCompare(a.nombre),
    )
    setProductos(ordenados)
    setOrdenAscendente(!ordenAscendente)
  }

  // cuento los productos que todavia no estan completados
  const pendientes = productos.filter((producto) => !producto.completado).length

  return (
    <main className="container">
      <h1>Lista de compras</h1>

      <FormularioProducto
        // este componente es el formulario
        onAgregar={agregarProducto}
      />

      <button
        // este es el botón de ordenar, el texto cambia segun el orden que toca
        id="btnOrdenar"
        onClick={ordenarProductos}
      >
        {ordenAscendente ? 'Ordenar A-Z' : 'Ordenar Z-A'}
      </button>

      <p
        // aqui se ve cuantos productos faltan por comprar
        className="contador"
      >
        {pendientes} {pendientes === 1 ? 'pendiente' : 'pendientes'}
      </p>

      <ListaProductos
        // esta es la lista de los productos, le paso las funciones para marcar y eliminar
        productos={productos}
        onMarcar={marcarProducto}
        onEliminar={eliminarProducto}
      />
    </main>
  )
}

export default App
