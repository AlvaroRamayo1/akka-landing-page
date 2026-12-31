"use client"

import { useState } from "react"

const LINKS = [
  ["/#servicios", "Servicios"],
  ["/#proceso", "Cómo trabajamos"],
  ["/notas", "Notas"],
  ["/#preguntas", "Preguntas"],
]

export function Header() {
  const [abierto, setAbierto] = useState(false)
  const cerrar = () => setAbierto(false)
  return (
    <header className="top">
      <div className="wrap">
        <a className="logo" href="/">akka<i>.</i></a>
        <button className="menu" aria-expanded={abierto} aria-controls="nav" onClick={() => setAbierto(!abierto)}>Menú</button>
        <nav id="nav" aria-label="Principal" className={abierto ? "open" : undefined}>
          {LINKS.map(([href, texto]) => <a key={href} href={href} onClick={cerrar}>{texto}</a>)}
          <a className="btn small" href="#contacto" onClick={cerrar}>Pedir presupuesto</a>
        </nav>
      </div>
    </header>
  )
}
