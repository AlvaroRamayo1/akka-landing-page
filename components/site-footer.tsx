"use client"

import { useState } from "react"
import Script from "next/script"
import { ArrowRight, Check } from "lucide-react"
import { Logo } from "@/components/logo"
import { submitContactForm } from "@/app/actions/contact"

export function SiteFooter() {
  const [sent, setSent] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSubmitting(true)
    setErrorMsg("")

    const formData = new FormData(e.currentTarget)

    try {
      // 1. Validamos el captcha en el servidor
      const result = await submitContactForm(formData)
      
      if (result?.error) {
        setErrorMsg(result.error)
        setIsSubmitting(false)
        return
      }
      
      if (result?.success) {
        // 2. Si el captcha es válido, enviamos el formulario desde el cliente
        const name = formData.get("name")
        const email = formData.get("email")
        const challenge = formData.get("challenge")

        const fsResponse = await fetch("https://formsubmit.co/ajax/alvaro.ramayo@akka.com.ar", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            Nombre: name,
            Email: email,
            Desafío: challenge,
            _subject: `Nuevo desafío de ${name}`,
          }),
        })

        const fsData = await fsResponse.json().catch(() => ({}))

        if (!fsResponse.ok || fsData.success === "false") {
          if (fsData.message && fsData.message.includes("Activation")) {
            setErrorMsg("Formulario no activado. Revisa la bandeja de alvaro.ramayo@akka.com.ar para activar FormSubmit.")
          } else {
            setErrorMsg(`Hubo un problema: ${fsData.message || "Error al enviar a FormSubmit"}`)
          }
        } else {
          setSent(true)
        }
      }
    } catch (error: any) {
      console.error("Error al enviar el formulario", error)
      setErrorMsg(`Hubo un problema (Frontend): ${error.message || 'Error desconocido'}`)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <footer
      id="contacto"
      className="bg-[oklch(0.16_0.006_285)] text-[oklch(0.97_0_0)]"
    >
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
      <div className="mx-auto max-w-6xl px-6 pt-24 pb-16">
        <div className="grid gap-14 lg:grid-cols-2">
          {/* left: pitch */}
          <div>
            <Logo className="text-2xl text-white" />
            <h2 className="mt-8 text-balance text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">
              ¿Qué desafío quieres{" "}
              <span className="text-primary">resolver</span>?
            </h2>
            <p className="mt-4 max-w-md text-pretty leading-relaxed text-white/60">
              Cuéntanos el problema. Un ingeniero —no un comercial— revisará tu
              caso y te responderá con una primera lectura técnica.
            </p>

            <div className="mt-10 space-y-3 text-sm text-white/50">
              <p className="font-mono">// respuesta en menos de 48h</p>
              <p>alvaro.ramayo@akka.com.ar</p>
            </div>
          </div>

          {/* right: form */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 md:p-8">
            {sent ? (
              <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="h-6 w-6" />
                </span>
                <p className="mt-5 text-lg font-semibold">Mensaje recibido.</p>
                <p className="mt-2 max-w-xs text-sm text-white/60">
                  Gracias. Revisaremos tu desafío y te contactaremos en breve.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <Field label="Nombre completo" htmlFor="name">
                  <input
                    id="name"
                    name="name"
                    required
                    autoComplete="name"
                    placeholder="Tu nombre"
                    className="form-input"
                  />
                </Field>
                <Field label="Correo electrónico empresarial" htmlFor="email">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="nombre@empresa.com"
                    className="form-input"
                  />
                </Field>
                <Field label="¿Qué desafío quieres resolver?" htmlFor="challenge">
                  <textarea
                    id="challenge"
                    name="challenge"
                    required
                    rows={4}
                    placeholder="Describe la plataforma que necesitas…"
                    className="form-input resize-none"
                  />
                </Field>

                <div 
                  className="cf-turnstile" 
                  data-sitekey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY} 
                  data-theme="dark"
                ></div>

                {errorMsg && (
                  <p className="text-sm text-red-500 font-medium">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Enviando..." : "Enviar desafío"}
                  {!isSubmitting && (
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-6 text-sm text-white/40 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} akka. Todos los derechos reservados.</p>
          <p className="font-mono">Infraestructura de software a medida.</p>
        </div>
      </div>

      <style>{`
        .form-input {
          width: 100%;
          border-radius: 0.5rem;
          border: 1px solid rgba(255,255,255,0.12);
          background: rgba(255,255,255,0.04);
          padding: 0.7rem 0.85rem;
          font-size: 0.875rem;
          color: oklch(0.97 0 0);
          outline: none;
          transition: border-color .2s, box-shadow .2s;
        }
        .form-input::placeholder { color: rgba(255,255,255,0.35); }
        .form-input:focus {
          border-color: var(--primary);
          box-shadow: 0 0 0 3px color-mix(in oklch, var(--primary) 25%, transparent);
        }
      `}</style>
    </footer>
  )
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string
  htmlFor: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-2 block text-xs font-medium uppercase tracking-wide text-white/50"
      >
        {label}
      </label>
      {children}
    </div>
  )
}
