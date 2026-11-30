// dibuja la lista, pone un ProductoItem por cada producto del arreglo
// hace lo mismo que renderLista() en la practica 4, pero aqui React la actualiza solo
import ProductoItem from './ProductoItem.jsx'

function ListaProductos({ productos, onMarcar, onEliminar }) {
  // si no hay productos muestro un mensaje en vez de la lista vacia
  if (productos.length === 0) {
    return <p className="vacio">No hay productos en la lista</p>
  }

  return (
    <ul id="listaProductos">
      {productos.map((producto) => (
        <ProductoItem
          // el key es el id del producto, asi React sabe cual es cual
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
