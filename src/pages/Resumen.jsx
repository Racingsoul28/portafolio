import { resumen, inicio } from '../data.jsx'
import Seccion from '../components/Seccion.jsx'
import LineaTiempo from '../components/LineaTiempo.jsx'
import Grupos from '../components/Grupos.jsx'
import { IconoPdf } from '../components/Iconos.jsx'

export default function Resumen() {
  const botonCurriculum = (
    <a className="boton boton--chico" href={inicio.curriculumUrl} target="_blank" rel="noopener">
      <IconoPdf />
      Ver currículum
    </a>
  )

  return (
    <>
      <Seccion id="experiencia" titulo="Experiencia" extra={botonCurriculum}>
        <LineaTiempo items={resumen.experiencia} />
      </Seccion>

      <Seccion id="formacion" titulo="Formación académica">
        <LineaTiempo items={resumen.formacion} />
      </Seccion>

      <Seccion id="habilidades" titulo="Habilidades">
        <Grupos grupos={resumen.habilidades} />
      </Seccion>
    </>
  )
}
