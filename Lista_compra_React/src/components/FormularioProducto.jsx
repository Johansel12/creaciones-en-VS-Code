// formulario para agregar productos, guarda lo que se escribe en el input
// y le avisa a App con la funcion onAgregar que recibe por props
import { useState } from 'react'

function FormularioProducto({ onAgregar }) {
  const [texto, setTexto] = useState('')

  // agrega un producto nuevo, sin permitir vacios
  // se ejecuta con el botón o al presionar enter (submit del formulario)
  function manejarEnvio(evento) {
    evento.preventDefault()
    const nombre = texto.trim()

    if (nombre === '') {
      return
    }

    onAgregar(nombre)
    setTexto('')
  }

  return (
    <form className="formulario" onSubmit={manejarEnvio}>
      <input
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
