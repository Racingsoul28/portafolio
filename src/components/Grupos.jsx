// Tarjetas con un título y una lista de viñetas (habilidades, experiencias, etc.)
export default function Grupos({ grupos }) {
  return (
    <div className="grupos">
      {grupos.map((g) => (
        <div className="grupo" key={g.grupo}>
          <h3>{g.grupo}</h3>
          <ul>
            {g.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
