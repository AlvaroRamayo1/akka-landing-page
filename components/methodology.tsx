import {
  ScanSearch,
  Boxes,
  Code2,
  Rocket,
  PenTool,
  TerminalSquare,
  TestTube2,
  ServerCog,
  Wrench,
  ChevronRight,
} from "lucide-react"

const lifecycle = [
  { label: "Análisis", icon: ScanSearch },
  { label: "Diseño", icon: PenTool },
  { label: "Desarrollo", icon: TerminalSquare },
  { label: "Pruebas", icon: TestTube2 },
  { label: "Implementación", icon: ServerCog },
  { label: "Mantenimiento", icon: Wrench },
]

const phases = [
  {
    n: "01",
    icon: ScanSearch,
    title: "Diagnóstico de Arquitectura",
    desc: "Analizamos el problema y mapeamos el sistema real antes de proponer una sola línea de código. Llevamos a cabo una auditoría técnica profunda y un levantamiento detallado de requerimientos para comprender a fondo los desafíos particulares de tu empresa.",
  },
  {
    n: "02",
    icon: Boxes,
    title: "Prototipado Rápido",
    desc: "Validación de lógica y flujos críticos antes de escribir código masivo, reduciendo el riesgo técnico. Diseñamos interfaces y prototipos que te permiten visualizar cómo funcionará el producto final en las etapas iniciales del proyecto.",
  },
  {
    n: "03",
    icon: Code2,
    title: "Desarrollo Modular",
    desc: "Código limpio, documentado y escalable. Construimos componentes desacoplados que crecen con tu operación. Aplicamos estándares rigurosos de ingeniería para asegurar que el sistema sea fácil de mantener y esté preparado para futuras integraciones.",
  },
  {
    n: "04",
    icon: Rocket,
    title: "Despliegue e Inmunidad",
    desc: "Pruebas de estrés y puesta en producción automatizada con observabilidad desde el día uno. Supervisamos continuamente el rendimiento del sistema en vivo para asegurar una alta disponibilidad, proteger los datos y brindar una experiencia de usuario impecable.",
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
            Cada proyecto avanza por fases. Sabes exactamente en qué punto está
            tu plataforma en todo momento.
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

        <div className="mt-20 flex flex-col items-center text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            Ciclo de vida del software
          </p>


          <ol className="mt-8 flex max-w-full flex-wrap items-stretch justify-center gap-1.5 overflow-x-auto sm:gap-2">
            {lifecycle.map((step, i) => (
              <li key={step.label} className="flex items-center gap-1.5 sm:gap-2">
                <div className="group flex shrink-0 items-center gap-2 rounded-lg border border-border bg-card px-2.5 py-2 transition-colors hover:border-primary">
                  <span className="flex h-7 w-7 items-center justify-center rounded-md bg-secondary text-muted-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <step.icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </span>
                  <span className="whitespace-nowrap text-xs font-semibold tracking-tight">
                    {step.label}
                  </span>
                </div>
                {i < lifecycle.length - 1 && (
                  <ChevronRight
                    className="h-3.5 w-3.5 shrink-0 text-primary/60"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
