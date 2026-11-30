// el formulario para agregar productos, guarda lo que voy escribiendo en el input
// y le avisa a App con la funcion onAgregar que le llega por props
import { useState } from 'react'

function FormularioProducto({ onAgregar }) {
  // lo que esta escrito en el campo
  const [texto, setTexto] = useState('')

  // agrega un producto nuevo, sin permitir vacios
  // funciona con el botón y con enter porque los dos envian el formulario
  function manejarEnvio(evento) {
    // esto evita que la pagina se recargue al enviar el formulario
    evento.preventDefault()
    const nombre = texto.trim()

    if (nombre === '') {
      return
    }

    onAgregar(nombre)
    // limpio el campo despues de agregar
    setTexto('')
  }

  return (
    <form className="formulario" onSubmit={manejarEnvio}>
      <input
        // cada vez que escribo algo se guarda en texto
        type="text"
        id="inputProducto"
        placeholder="Agregar artículo..."
        value={texto}
        onChange={(evento) => setTexto(evento.target.value)}
        autoFocus
      />
      <button type="submit" id="btnAgregar">
        Agregar
      </button>
    </form>
  )
}

export default FormularioProducto
