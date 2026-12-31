import { notFound } from "next/navigation"
import { Contacto } from "@/components/contacto"
import { SERVICIOS, URL_SITIO } from "@/lib/contenido"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => SERVICIOS.map((s) => ({ slug: s.slug }))

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const s = SERVICIOS.find((x) => x.slug === slug)
  return s && { title: `${s.titulo} | akka`, description: `${s.resumen} ${s.para}`, alternates: { canonical: `/${slug}` } }
}

export default async function Servicio({ params }: Props) {
  const { slug } = await params
  const s = SERVICIOS.find((x) => x.slug === slug)
  if (!s) notFound()
  const schema = { "@context": "https://schema.org", "@type": "Service", name: s.titulo, areaServed: "AR", provider: { "@type": "Organization", name: "akka", url: URL_SITIO } }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="hero sub">
        <div className="wrap split">
          <div>
            <h1>{s.titulo}</h1>
            <p className="lead">{s.resumen}</p>
            <div className="actions"><a className="btn" href="#contacto">Pedir presupuesto</a></div>
          </div>
          <dl className="facts">
            <dt>Precio</dt><dd>{s.precio ? `Desde ${s.precio}` : "Presupuesto sin cargo"}</dd>
            <dt>Plazo</dt><dd>{s.plazo}</dd>
            <dt>Ideal para</dt><dd>{s.para}</dd>
          </dl>
        </div>
      </section>
      <section>
        <div className="wrap split">
          <div><h2>Qué incluye</h2><p>{s.detalle}</p></div>
          <ul className="checks">{s.incluye.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      </section>
      <Contacto servicio={s.nombre} />
    </>
  )
}
