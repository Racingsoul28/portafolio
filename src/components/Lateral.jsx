import { perfil, navegacion } from '../data.jsx'
import { IconoCorreo, iconosRedes } from './Iconos.jsx'

export default function Lateral({ pagina }) {
  return (
    <aside className="lateral">
      <img className="foto" src={perfil.foto} alt={`Foto de ${perfil.nombre}`} width="180" height="180" />
      <h1>{perfil.nombre}</h1>
      <p className="titulo">{perfil.titulo}</p>

      <nav className="menu" aria-label="Secciones">
        {navegacion.map((n) => (
          <a key={n.id} href={n.href} aria-current={n.id === pagina ? 'page' : undefined}>
            {n.etiqueta}
          </a>
        ))}
      </nav>

      <div className="bloque">
        <h3>Contacto</h3>
        <a className="contacto" href={`mailto:${perfil.correo}`}>
          <IconoCorreo />
          <span>{perfil.correo}</span>
        </a>
        {perfil.redes.map((r) => {
          const Icono = iconosRedes[r.tipo]
          return (
            <a key={r.tipo} className="contacto" href={r.url} target="_blank" rel="noopener">
              {Icono && <Icono />}
              <span>{r.etiqueta}</span>
            </a>
          )
        })}
      </div>

      <div className="bloque">
        <h3>Lenguajes</h3>
        <ul className="chips chips--tec">
          {perfil.lenguajes.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </div>
    </aside>
  )
}
