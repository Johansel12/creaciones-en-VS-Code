// un producto de la lista: la casilla, el nombre y el botón de eliminar
// recibe el producto por props y le avisa a App cuando se marca o se elimina
function ProductoItem({ producto, onMarcar, onEliminar }) {
  return (
    // si el producto está completado, le pongo la clase que lo tacha
    <li className={producto.completado ? 'completado' : ''}>
      <input
        type="checkbox"
        checked={producto.completado}
        onChange={() => onMarcar(producto.id)}
      />
      <span>{producto.nombre}</span>

      {/* el boton elimina este producto en especifico */}
      <button className="btn-eliminar" onClick={() => onEliminar(producto.id)}>
        Eliminar
      </button>
    </li>
  )
}

export default ProductoItem
