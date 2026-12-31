import { notFound } from "next/navigation"
import { Contacto } from "@/components/contacto"
import { NOTAS } from "@/lib/contenido"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => NOTAS.map((n) => ({ slug: n.slug }))

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const n = NOTAS.find((x) => x.slug === slug)
  return n && { title: `${n.titulo} | akka`, description: n.resumen, alternates: { canonical: `/notas/${slug}` } }
}

export default async function Nota({ params }: Props) {
  const { slug } = await params
  const n = NOTAS.find((x) => x.slug === slug)
  if (!n) notFound()
  return (
    <>
      <article className="hero sub">
        <div className="wrap narrow">
          <h1>{n.titulo}</h1>
          <p className="lead">{n.resumen}</p>
          {n.partes.map((p) => <div key={p.h}><h2>{p.h}</h2><p>{p.p}</p></div>)}
          <p><a className="btn" href="#contacto">Pedir presupuesto</a></p>
        </div>
      </article>
      <Contacto />
    </>
  )
}
