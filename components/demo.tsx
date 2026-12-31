"use client"

import { useState, type CSSProperties, type KeyboardEvent } from "react"
import { RUBROS } from "@/lib/contenido"

export function Demo() {
  const [i, setI] = useState(0)
  const r = RUBROS[i]

  function teclas(e: KeyboardEvent<HTMLDivElement>) {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    if (!d) return
    e.preventDefault()
    const n = (i + d + RUBROS.length) % RUBROS.length
    setI(n)
    ;(e.currentTarget.children[n] as HTMLElement).focus()
  }

  return (
    <div className="demo">
      <p id="demo-label">Elegí tu rubro y mirá un ejemplo</p>
      <div className="chips" role="radiogroup" aria-labelledby="demo-label" onKeyDown={teclas}>
        {RUBROS.map((x, n) => (
          <button key={x.id} type="button" role="radio" aria-checked={n === i} tabIndex={n === i ? 0 : -1} onClick={() => setI(n)}>
            {x.rubro}
          </button>
        ))}
      </div>
      <div className="phone" style={{ "--c": r.color, "--bg": r.fondo } as CSSProperties} aria-live="polite">
        <div className="bar">tunegocio.com.ar</div>
        <div className="screen">
          <strong>{r.nombre}</strong>
          <p className="claim">{r.frase}</p>
          <span className="cta">{r.boton}</span>
          <ul>{r.items.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </div>
      <p className="note">Los nombres son de ejemplo.</p>
    </div>
  )
}
