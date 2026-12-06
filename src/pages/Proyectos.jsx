import { perfil, proyectos } from '../data.jsx'
import Seccion from '../components/Seccion.jsx'
import { IconoExterno } from '../components/Iconos.jsx'

function Proyecto({ titulo, icono, etiquetas, descripcion, galeria, enlace }) {
  return (
    <article className="proyecto">
      <div className="proyecto__cab">
        <img className="proyecto__icono" src={icono} alt="" loading="lazy" />
        <div>
          <h3>{titulo}</h3>
          {etiquetas && (
            <ul className="etiquetas">
              {etiquetas.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {descripcion.map((d, i) => (
        <p className="texto" key={i}>
          {d}
        </p>
      ))}

      {galeria && (
        <div className="galeria">
          {galeria.map((g) => (
            <figure key={g.src}>
              <a href={g.src} target="_blank" rel="noopener">
                <img src={g.src} alt={g.titulo} loading="lazy" />
              </a>
              <figcaption>{g.titulo}</figcaption>
            </figure>
          ))}
        </div>
      )}

      {enlace && (
        <a className="enlace" href={enlace.url} target="_blank" rel="noopener">
          {enlace.texto}
          <IconoExterno />
        </a>
      )}
    </article>
  )
}

export default function Proyectos() {
  return (
    <>
      {proyectos.map((cat, i) => (
        <Seccion key={cat.categoria} id={`categoria-${i}`} titulo={cat.categoria}>
          {cat.items.map((p) => (
            <Proyecto key={p.titulo} {...p} />
          ))}
        </Seccion>
      ))}

      <section className="cta">
        <h2>¡Construyamos algo juntos!</h2>
        <a className="boton boton--claro" href={`mailto:${perfil.correo}`}>
          Escríbeme
        </a>
      </section>
    </>
  )
}
