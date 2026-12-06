import { perfil, inicio } from '../data.jsx'
import { curriculum } from '../curriculum.js'
import Seccion from '../components/Seccion.jsx'
import LineaTiempo from '../components/LineaTiempo.jsx'
import Grupos from '../components/Grupos.jsx'

function Chips({ items }) {
  return (
    <ul className="chips chips--claro">
      {items.map((c) => (
        <li key={c}>{c}</li>
      ))}
    </ul>
  )
}

export default function Inicio() {
  return (
    <>
      <section className="hero">
        <span className="hero__badge">{perfil.titulo}</span>
        <p className="hero__ante">{inicio.antetitulo}</p>
        <h2 className="hero__lema">{inicio.lema}</h2>
        <div className="acciones">
          <a className="boton" href={inicio.curriculumUrl} target="_blank" rel="noopener">
            Ver currículum
          </a>
          <a className="boton boton--borde" href="projects.html">
            Proyectos
          </a>
        </div>
      </section>

      <Seccion id="acerca" titulo="Acerca de mí">
        <p className="destacado">{inicio.acercaDe.saludo}</p>
        {curriculum.descripcion.map((p) => (
          <p className="texto" key={p}>
            {p}
          </p>
        ))}
        <dl className="datos-personales">
          <div>
            <dt>Nombre</dt>
            <dd>{curriculum.nombre}</dd>
          </div>
          {curriculum.datos.map((d) => (
            <div key={d.etiqueta}>
              <dt>{d.etiqueta}</dt>
              <dd>{d.valor}</dd>
            </div>
          ))}
        </dl>
      </Seccion>

      {/* Currículum integrado */}
      <div id="curriculum">
        <Seccion id="cv-experiencia" titulo="Experiencia laboral">
          <LineaTiempo items={curriculum.experienciaLaboral} />
        </Seccion>

        <Seccion id="cv-formacion" titulo="Formación académica">
          <LineaTiempo items={curriculum.formacion} />
        </Seccion>

        <Seccion id="cv-experiencias" titulo="Experiencias">
          <Grupos grupos={curriculum.experiencias} />
        </Seccion>

        <Seccion id="cv-conocimientos" titulo="Conocimientos">
          <ul className="conocimientos">
            {curriculum.conocimientos.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </Seccion>

        <Seccion id="cv-tecnologias" titulo="Tecnologías y actitudes">
          <div className="dos-columnas">
            <div>
              <h3 className="subtitulo">Tecnologías</h3>
              <Chips items={curriculum.tecnologias} />
            </div>
            <div>
              <h3 className="subtitulo">Actitudes</h3>
              <Chips items={curriculum.actitudes} />
            </div>
          </div>
        </Seccion>
      </div>
    </>
  )
}
