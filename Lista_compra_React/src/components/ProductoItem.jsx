// un producto de la lista: la casilla, el nombre y el botón de eliminar
// el producto le llega por props y le avisa a App cuando lo marco o lo elimino
function ProductoItem({ producto, onMarcar, onEliminar }) {
  return (
    // si el producto está completado, le pongo la clase que lo tacha
    <li className={producto.completado ? 'completado' : ''}>
      <input
        // al marcar la casilla le aviso a App para que cambie el completado
        type="checkbox"
        checked={producto.completado}
        onChange={() => onMarcar(producto.id)}
      />
      <span>{producto.nombre}</span>

      <button
        // el boton elimina este producto en especifico
        className="btn-eliminar"
        onClick={() => onEliminar(producto.id)}
      >
        Eliminar
      </button>
    </li>
  )
}

export default ProductoItem
