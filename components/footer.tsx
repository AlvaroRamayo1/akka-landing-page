import { EMAIL, SERVICIOS } from "@/lib/contenido"

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div>
          <a className="logo" href="/">akka<i>.</i></a>
          <p>Páginas web y software para negocios. Argentina.</p>
        </div>
        <div className="links">{SERVICIOS.map((s) => <a key={s.slug} href={`/${s.slug}`}>{s.nombre}</a>)}</div>
        <div className="links">
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <p>© {new Date().getFullYear()} akka</p>
        </div>
      </div>
    </footer>
  )
}
