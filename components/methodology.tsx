import { ScanSearch, Boxes, Code2, Rocket } from "lucide-react"

const phases = [
  {
    n: "01",
    icon: ScanSearch,
    title: "Diagnóstico de Arquitectura",
    desc: "Analizamos el cuello de botella y mapeamos el sistema real antes de proponer una sola línea de código.",
  },
  {
    n: "02",
    icon: Boxes,
    title: "Prototipado Rápido",
    desc: "Validación de lógica y flujos críticos antes de escribir código masivo, reduciendo el riesgo técnico.",
  },
  {
    n: "03",
    icon: Code2,
    title: "Desarrollo Modular",
    desc: "Código limpio, documentado y escalable. Componentes desacoplados que crecen con tu operación.",
  },
  {
    n: "04",
    icon: Rocket,
    title: "Despliegue e Inmunidad",
    desc: "Pruebas de estrés y puesta en producción automatizada con observabilidad desde el día uno.",
  },
]

export function Methodology() {
  return (
    <section id="proceso" className="border-b border-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            Nuestro proceso
          </p>
          <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight md:text-4xl">
            Un enfoque metodológico, sin improvisación.
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Cada proyecto avanza por fases verificables. Sabes exactamente en
            qué punto está tu plataforma en todo momento.
          </p>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {phases.map((p) => (
            <div
              key={p.n}
              className="group relative bg-card p-7 transition-colors hover:bg-accent/40"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors group-hover:border-primary group-hover:text-primary">
                  <p.icon className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <span className="font-mono text-xs text-muted-foreground">
                  Fase {p.n}
                </span>
              </div>
              <h3 className="mt-6 text-lg font-bold tracking-tight">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {p.desc}
              </p>
              <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
