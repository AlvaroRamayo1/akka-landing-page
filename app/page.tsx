import { Demo } from "@/components/demo"
import { Contacto } from "@/components/contacto"
import { FAQ, PROCESO, SERVICIOS, URL_SITIO } from "@/lib/contenido"

export const metadata = { alternates: { canonical: "/" } }

const schema = { "@context": "https://schema.org", "@type": "ProfessionalService", name: "akka", url: URL_SITIO, areaServed: "AR" }

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="hero">
        <div className="wrap split">
          <div>
            <h1>Tu negocio, con una página que trae consultas</h1>
            <p className="lead">Diseñamos landing pages, sitios, tiendas online y sistemas para comercios, profesionales, freelancers y pymes.</p>
            <div className="actions">
              <a className="btn" href="#contacto">Pedir presupuesto</a>
              <a className="link" href="#servicios">Ver servicios</a>
            </div>
          </div>
          <Demo />
        </div>
      </section>
      <section id="servicios">
        <div className="wrap">
          <h2>Qué podemos hacer por vos</h2>
          <p className="intro">Empezá por lo que necesitás hoy. Después podés sumar el resto.</p>
          <ul className="services">
            {SERVICIOS.map((s) => (
              <li key={s.slug}>
                <a href={`/${s.slug}`}>
                  <h3>{s.nombre}</h3>
                  <p>{s.resumen}<small>{s.para}</small></p>
                  <span>{s.precio ? `Desde ${s.precio}` : "Presupuesto sin cargo"}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section id="proceso" className="process">
        <div className="wrap">
          <h2>Cómo trabajamos</h2>
          <ol>{PROCESO.map((p) => <li key={p.titulo}><h3>{p.titulo}</h3><p>{p.texto}</p></li>)}</ol>
        </div>
      </section>
      <section id="preguntas">
        <div className="wrap narrow">
          <h2>Preguntas frecuentes</h2>
          {FAQ.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
        </div>
      </section>
      <Contacto />
    </>
  )
}
