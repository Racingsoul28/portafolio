import { perfil } from './data.jsx'
import Lateral from './components/Lateral.jsx'
import Inicio from './pages/Inicio.jsx'
import Resumen from './pages/Resumen.jsx'
import Proyectos from './pages/Proyectos.jsx'
import Contacto from './pages/Contacto.jsx'

const paginas = {
  inicio: Inicio,
  resumen: Resumen,
  proyectos: Proyectos,
  contacto: Contacto,
}

// `pagina` viene del atributo data-pagina del <body> de cada archivo HTML
export default function App({ pagina }) {
  const clave = pagina in paginas ? pagina : 'inicio'
  const Pagina = paginas[clave]

  return (
    <div className="cv">
      <Lateral pagina={clave} />
      <main className="principal">
        <Pagina />
        <footer className="pie">{perfil.correo}</footer>
      </main>
    </div>
  )
}
