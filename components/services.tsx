import { Bot, MessagesSquare, Database, Workflow } from "lucide-react"

const services = [
  {
    icon: Bot,
    title: "Agentes IA",
    desc: "Agentes autónomos que razonan, deciden y ejecutan tareas complejas al conectarse con tus datos y herramientas internas. Automatizan procesos repetitivos, lo que permite a tu equipo centrarse en tareas de mayor impacto y reduce considerablemente el margen de error operativo.",
  },
  {
    icon: MessagesSquare,
    title: "Chatbots Asistentes",
    desc: "Asistentes conversacionales entrenados con tu propia base de conocimiento, listos para atender a tus clientes o dar soporte interno las 24 horas del día. Mejoran los tiempos de respuesta y garantizan una atención precisa en todo momento, elevando la satisfacción del usuario.",
  },
  {
    icon: Database,
    title: "Sistemas ERP y de Gestión",
    desc: "Plataformas desarrolladas a medida para unificar el control de inventarios, ventas, finanzas y toda la operativa diaria en un sistema centralizado y confiable. Integramos paneles administrativos claros que facilitan la toma de decisiones estratégicas basadas en datos concretos.",
  },
  {
    icon: Workflow,
    title: "Integraciones y Automatizaciones",
    desc: "Conectamos tus distintos sistemas informáticos para eliminar las tareas manuales a través de flujos automatizados de principio a fin. Garantizamos que la información viaje de manera segura y sincronizada entre todas tus aplicaciones, mejorando notablemente la productividad general.",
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
