export default function LineaTiempo({ items }) {
  return (
    <ol className="linea">
      {items.map((e) => (
        <li key={`${e.puesto}-${e.lugar}`}>
          <div className="linea__cuerpo">
            <div>
              <div className="linea__cab">
                <h3>{e.puesto}</h3>
                {e.periodo && <span className="periodo">{e.periodo}</span>}
              </div>
              <p className="lugar">{e.lugar}</p>
              {e.detalle && <p>{e.detalle}</p>}
            </div>
            {e.logo && <img className="logo" src={e.logo} alt="" loading="lazy" />}
          </div>
        </li>
      ))}
    </ol>
  )
}
