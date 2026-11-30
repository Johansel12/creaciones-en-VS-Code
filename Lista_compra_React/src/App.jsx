// componente principal: aqui guardo los productos y se los paso a los otros componentes por props
import { useState, useEffect } from 'react'
import FormularioProducto from './components/FormularioProducto.jsx'
import ListaProductos from './components/ListaProductos.jsx'

const CLAVE_STORAGE = 'listaCompras'

// lee los productos guardados en localStorage, si no hay nada empieza vacia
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

  // cada vez que cambian los productos los guardo en localStorage
  useEffect(() => {
    localStorage.setItem(CLAVE_STORAGE, JSON.stringify(productos))
  }, [productos])

  // agrega un producto nuevo (el formulario ya revisó que no esté vacio)
  function agregarProducto(nombre) {
    setProductos([...productos, { id: Date.now(), nombre: nombre, completado: false }])
  }

  // al marcar la casilla cambio el completado de ese producto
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
    const ordenados = [...productos].sort((a, b) =>
      ordenAscendente ? a.nombre.localeCompare(b.nombre) : b.nombre.localeCompare(a.nombre),
    )
    setProductos(ordenados)
    setOrdenAscendente(!ordenAscendente)
  }

  // cuento los productos que todavia no están completados
  const pendientes = productos.filter((producto) => !producto.completado).length

  return (
    <main className="container">
      <h1>Lista de compras</h1>

      {/* este componente es el formulario */}
      <FormularioProducto onAgregar={agregarProducto} />

      {/* este es el botón de ordenar, el texto cambia segun el orden que toca */}
      <button id="btnOrdenar" onClick={ordenarProductos}>
        {ordenAscendente ? 'Ordenar A-Z' : 'Ordenar Z-A'}
      </button>

      {/* contador de productos pendientes */}
      <p className="contador">
        {pendientes} {pendientes === 1 ? 'pendiente' : 'pendientes'}
      </p>

      {/* esta es la lista de los productos */}
      <ListaProductos
        productos={productos}
        onMarcar={marcarProducto}
        onEliminar={eliminarProducto}
      />
    </main>
  )
}

export default App
