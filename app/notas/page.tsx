import { Contacto } from "@/components/contacto"
import { NOTAS } from "@/lib/contenido"

export const metadata = {
  title: "Notas para tu negocio | akka",
  description: "Consejos sobre páginas web y automatización para negocios.",
  alternates: { canonical: "/notas" },
}

export default function Notas() {
  return (
    <>
      <section className="hero sub">
        <div className="wrap narrow">
          <h1>Notas para tu negocio</h1>
          <ul className="posts">
            {NOTAS.map((n) => <li key={n.slug}><a href={`/notas/${n.slug}`}><h2>{n.titulo}</h2><p>{n.resumen}</p></a></li>)}
          </ul>
        </div>
      </section>
      <Contacto />
    </>
  )
}
