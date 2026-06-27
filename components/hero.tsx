import { NetworkCanvas } from "@/components/network-canvas"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      {/* technical grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.55]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 0%, black 40%, transparent 100%)",
        }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-36 md:grid-cols-2 md:pb-28 md:pt-44">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Ingeniería de software de alta confianza
          </div>

          <h1 className="text-balance font-sans text-5xl font-extrabold leading-[1.02] tracking-tight md:text-6xl lg:text-7xl">
            Infraestructura de <span className="text-primary">software</span> a{" "}
            <span className="text-primary">medida</span>.
          </h1>

          <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
            Diseñamos, desarrollamos y escalamos las plataformas que tu negocio
            necesita para operar de manera eficiente.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#contacto"
              className="group inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:shadow-[0_0_0_3px_var(--accent)] hover:brightness-110"
            >
              Agendar una llamada técnica
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#proceso"
              className="inline-flex items-center justify-center gap-2 rounded-md px-4 py-3.5 text-sm font-medium text-foreground transition-colors hover:text-primary"
            >
              Ver nuestro proceso
            </a>
          </div>
        </div>

        {/* visual: interconnected nodes + code architecture card */}
        <div className="relative">
          <div className="relative h-[340px] w-full overflow-hidden rounded-xl border border-border bg-card md:h-[420px]">
            <NetworkCanvas className="absolute inset-0 h-full w-full" />

            <div className="absolute left-4 top-4 flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-primary/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
              <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
            </div>

            <div className="absolute bottom-4 left-4 right-4 rounded-lg border border-border bg-background/85 p-4 font-mono text-[11px] leading-relaxed text-muted-foreground backdrop-blur-sm md:text-xs">
              <div>
                <span className="text-primary">service</span> akka.core {"{"}
              </div>
              <div className="pl-4">scale: <span className="text-foreground">auto</span></div>
              <div className="pl-4">latency: <span className="text-foreground">&lt; 40ms</span></div>
              <div className="pl-4">uptime: <span className="text-foreground">99.99%</span></div>
              <div>{"}"}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
