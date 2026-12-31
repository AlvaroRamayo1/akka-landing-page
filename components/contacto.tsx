"use client"

import { useState, type FormEvent } from "react"
import Script from "next/script"
import { submitContactForm } from "@/app/actions/contact"
import { EMAIL, SERVICIOS, WHATSAPP } from "@/lib/contenido"

export function Contacto({ servicio }: { servicio?: string }) {
  const [enviando, setEnviando] = useState(false)
  const [estado, setEstado] = useState({ error: false, texto: "" })

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const datos = new FormData(form)
    setEnviando(true)
    setEstado({ error: false, texto: "" })
    try {
      // 1. El servidor valida el captcha
      const captcha = await submitContactForm(datos)
      if (captcha?.error) {
        setEstado({ error: true, texto: captcha.error })
        return
      }
      // 2. FormSubmit envía el correo
      const res = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          Nombre: datos.get("name"),
          Email: datos.get("email"),
          Negocio: datos.get("business"),
          Servicio: datos.get("service"),
          Mensaje: datos.get("challenge"),
          _subject: `Nueva consulta de ${datos.get("name")}`,
        }),
      })
      const cuerpo = await res.json().catch(() => ({}))
      if (!res.ok || cuerpo.success === "false") throw new Error(cuerpo.message)
      form.reset()
      setEstado({ error: false, texto: "Recibimos tu consulta. Te respondemos en menos de 48 horas." })
    } catch {
      setEstado({ error: true, texto: `No pudimos enviar tu consulta. Probá de nuevo o escribinos a ${EMAIL}.` })
    } finally {
      // El token del captcha sirve una sola vez
      ;(window as unknown as { turnstile?: { reset: () => void } }).turnstile?.reset()
      setEnviando(false)
    }
  }

  return (
    <section id="contacto" className="contact">
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
      <div className="wrap split">
        <div>
          <h2>Contanos sobre tu negocio</h2>
          <p>Te respondemos en menos de 48 horas con una primera recomendación. No hace falta que sepas de tecnología.</p>
          <p className="wa"><a className="btn" href={WHATSAPP} target="_blank" rel="noopener">Escribinos por WhatsApp</a></p>
        </div>
        <form onSubmit={enviar}>
          <label>Tu nombre<input name="name" autoComplete="name" required /></label>
          <label>Tu correo<input name="email" type="email" autoComplete="email" required /></label>
          <label>Tu negocio o rubro<input name="business" required /></label>
          <label>
            Qué necesitás
            <select name="service" defaultValue={servicio}>
              {SERVICIOS.map((s) => <option key={s.slug}>{s.nombre}</option>)}
              <option>Todavía no sé</option>
            </select>
          </label>
          <label>Contanos un poco más<textarea name="challenge" rows={4} /></label>
          <div className="cf-turnstile" data-sitekey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY} />
          <button className="btn" type="submit" disabled={enviando}>{enviando ? "Enviando..." : "Enviar consulta"}</button>
          <p className={estado.error ? "status error" : "status"} role="status">{estado.texto}</p>
        </form>
      </div>
    </section>
  )
}
