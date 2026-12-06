// Bloque con título subrayado; `extra` se muestra a la derecha del título (por ejemplo, un botón)
export default function Seccion({ id, titulo, extra, children }) {
  return (
    <section className="seccion" id={id}>
      <div className="seccion__cab">
        <h2>{titulo}</h2>
        {extra}
      </div>
      {children}
    </section>
  )
}
