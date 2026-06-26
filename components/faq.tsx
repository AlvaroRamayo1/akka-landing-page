"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import { cn } from "@/lib/utils"

const faqs = [
  {
    q: "¿Cómo garantizan la propiedad intelectual?",
    a: "Garantizamos la seguridad jurídica de su inversión estructurando la propiedad intelectual desde los primeros procesos de consultoría. El cliente define el modelo de su preferencia: el uso del software mediante suscripción o la propiedad exclusiva del código con un servicio asociado de mantenimiento mensual.",
  },
  {
    q: "¿Cómo es la comunicación durante el proyecto?",
    a: "Trabajamos con reportes técnicos semanales y canales directos de comunicación para que siempre sepas el estado real del despliegue.",
  },
  {
    q: "¿Trabajan con tecnologías específicas?",
    a: "Seleccionamos el stack según las necesidades de cada proyecto. Evaluamos rendimiento, escalabilidad y mantenibilidad antes de decidir.",
  },
  {
    q: "¿Qué pasa después del despliegue?",
    a: "Entregamos documentación completa, observabilidad y pruebas. Podemos acompañarte en la operación o transferir el conocimiento a tu equipo.",
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="border-b border-border py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            Preguntas frecuentes
          </p>
          <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight md:text-4xl">
            Confianza, sin letra pequeña.
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Resolvemos de forma directa las dudas antes de empezar.
          </p>
        </div>

        <div className="divide-y divide-border border-y border-border">
          {faqs.map((item, i) => {
            const isOpen = open === i
            return (
              <div key={item.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-semibold tracking-tight md:text-lg">
                    {item.q}
                  </span>
                  <Plus
                    className={cn(
                      "h-5 w-5 shrink-0 text-primary transition-transform duration-300",
                      isOpen && "rotate-45",
                    )}
                  />
                </button>
                <div
                  className={cn(
                    "grid transition-all duration-300 ease-out",
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-xl pb-6 leading-relaxed text-muted-foreground">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
