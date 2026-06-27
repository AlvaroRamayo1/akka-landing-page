const principles = [
  {
    k: "Stack flexible",
    v: "No imponemos herramientas. Seleccionamos el lenguaje y la tecnología más adecuada para el desafío específico de tu proyecto, buscando siempre el mejor equilibrio entre rendimiento a largo plazo y costos de infraestructura.",
  },
  {
    k: "Asesoría exhaustiva",
    v: "Las decisiones técnicas se toman pensando en tus metas comerciales. Nuestro objetivo es actuar como un socio tecnológico estratégico que te acompañe y oriente a lo largo de todo el proceso de transformación y desarrollo digital.",
  },
  {
    k: "Rendimiento y escala",
    v: "Diseñamos arquitecturas enfocadas en crecer a la par de tu negocio, evitando la necesidad de reescribir todo desde cero en el futuro. Construimos soluciones robustas, capaces de gestionar altos volúmenes de tráfico con tiempos de respuesta excepcionales.",
  },
]

export function Philosophy() {
  return (
    <section id="ingenieria" className="border-b border-border py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            Filosofía de ingeniería
          </p>
          <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight md:text-4xl">
            Nuestro stack tecnológico no es fijo.
          </h2>
          <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
            Varía según las necesidades específicas de cada proyecto. Realizamos
            un asesoramiento personalizado basado en las necesidades técnicas y
            objetivos de negocio de cada cliente para garantizar el mejor
            rendimiento y escalabilidad.
          </p>

          <div className="mt-8 space-y-4">
            {principles.map((p) => (
              <div key={p.k} className="flex gap-4">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <p className="text-sm leading-relaxed">
                  <span className="font-semibold text-foreground">{p.k}.</span>{" "}
                  <span className="text-muted-foreground">{p.v}</span>
                </p>
              </div>
            ))}
          </div>
        </div>

        <figure className="relative flex items-center">
          <blockquote className="rounded-2xl border border-border bg-card p-8 md:p-10">
            <p className="text-balance text-2xl font-bold leading-snug tracking-tight md:text-3xl">
              {'"'}No te adaptas a nuestra tecnología;{" "}
              <span className="text-primary">
                elegimos la mejor tecnología para ti
              </span>
              .{'"'}
            </p>
            <figcaption className="mt-6 flex items-center gap-3 text-sm text-muted-foreground">
              <span className="font-mono text-primary">//</span>
              Principio de arquitectura · akka
            </figcaption>
          </blockquote>
        </figure>
      </div>
    </section>
  )
}
