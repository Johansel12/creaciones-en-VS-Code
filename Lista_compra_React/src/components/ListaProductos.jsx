// dibuja la lista, un ProductoItem por cada producto del arreglo
// es lo mismo que hacia renderLista() en la practica 4, pero React lo actualiza solo
import ProductoItem from './ProductoItem.jsx'

function ListaProductos({ productos, onMarcar, onEliminar }) {
  // si no hay productos muestro un mensaje
  if (productos.length === 0) {
    return <p className="vacio">No hay productos en la lista</p>
  }

  return (
    <ul id="listaProductos">
      {productos.map((producto) => (
        <ProductoItem
          key={producto.id}
          producto={producto}
          onMarcar={onMarcar}
          onEliminar={onEliminar}
        />
      ))}
    </ul>
  )
}

export default ListaProductos
