import { perfil } from '../data.jsx'
import Seccion from '../components/Seccion.jsx'

// Al enviar, abre el cliente de correo con los datos escritos (no necesita servidor)
function enviar(e) {
  e.preventDefault()
  const d = Object.fromEntries(new FormData(e.currentTarget))
  const asunto = `Contacto desde el portafolio: ${d.nombre}`
  const cuerpo = `${d.mensaje}\n\n— ${d.nombre}\n${d.correo}${d.telefono ? `\n${d.telefono}` : ''}`
  window.location.href = `mailto:${perfil.correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`
}

export default function Contacto() {
  return (
    <Seccion id="contacto" titulo="Ponte en contacto">
      <p className="texto">
        ¡Trabajemos juntos! Completa el formulario y se abrirá tu aplicación de correo con el mensaje listo para enviar.
      </p>
      <form className="formulario" onSubmit={enviar}>
        <label>
          Nombre completo
          <input name="nombre" type="text" required autoComplete="name" />
        </label>
        <label>
          Correo electrónico
          <input name="correo" type="email" required autoComplete="email" />
        </label>
        <label>
          Número de teléfono
          <input name="telefono" type="tel" autoComplete="tel" />
        </label>
        <label className="ancho">
          Mensaje
          <textarea name="mensaje" rows="6" required />
        </label>
        <button className="boton" type="submit">
          Enviar
        </button>
      </form>
    </Seccion>
  )
}
