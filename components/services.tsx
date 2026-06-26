import { Bot, MessagesSquare, Database, Workflow } from "lucide-react"

const services = [
  {
    icon: Bot,
    title: "Agentes IA",
    desc: "Agentes autónomos que razonan, deciden y ejecutan tareas complejas conectándose a tus datos y herramientas internas.",
  },
  {
    icon: MessagesSquare,
    title: "Chatbots Asistentes",
    desc: "Asistentes conversacionales entrenados con tu conocimiento para atender clientes y soportar a tu equipo 24/7.",
  },
  {
    icon: Database,
    title: "Sistemas ERP y de Gestión",
    desc: "Plataformas a medida para centralizar inventario, ventas, finanzas y operación en un solo lugar confiable.",
  },
  {
    icon: Workflow,
    title: "Integraciones y Automatizaciones",
    desc: "Conectamos tus sistemas y eliminamos tareas manuales con flujos automatizados de extremo a extremo.",
  },
]

export function Services() {
  return (
    <section id="servicios" className="border-b border-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            Lo que ofrecemos
          </p>
          <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight md:text-4xl">
            Soluciones de software para cada desafío.
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Desde inteligencia artificial hasta sistemas de gestión, construimos
            la tecnología que tu operación necesita.
          </p>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
          {services.map((s) => (
            <div
              key={s.title}
              className="group relative bg-card p-8 transition-colors hover:bg-accent/40"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors group-hover:border-primary group-hover:text-primary">
                <s.icon className="h-5 w-5" strokeWidth={1.5} />
              </span>
              <h3 className="mt-6 text-lg font-bold tracking-tight">
                {s.title}
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                {s.desc}
              </p>
              <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
