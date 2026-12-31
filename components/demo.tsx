"use client"

import { useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react"

const fondo = (p: string) => ({ "--p": p }) as CSSProperties
const HORARIOS = ["9:00", "10:30", "11:15", "15:00", "16:30", "18:00"]

function Turnos() {
  const [hora, setHora] = useState("")
  return (
    <div className="turnos">
      <p>Elegí un horario</p>
      <div>
        {HORARIOS.map((h) => (
          <button key={h} type="button" aria-pressed={h === hora} onClick={() => setHora(h)}>{h}</button>
        ))}
      </div>
      <small role="status">{hora ? `Turno de ejemplo a las ${hora}. No se reserva nada.` : ""}</small>
    </div>
  )
}

// Ejemplos ilustrativos: nombres, precios y fechas inventados (no son clientes).
const EJEMPLOS: { id: string; rubro: string; marca: string; menu: string; titulo: string; texto: string; boton: string; extra: ReactNode }[] = [
  {
    id: "comercio", rubro: "Comercio", marca: "La Esquina", menu: "Ofertas · Envíos · Horarios",
    titulo: "El almacén del barrio, ahora en tu celular", texto: "Armá tu pedido y pasá a buscarlo.", boton: "Pedir por WhatsApp",
    extra: (
      <ul className="productos">
        {[["Yerba 1 kg", "$4.200", "#8fb573"], ["Café molido", "$6.900", "#8a5a3b"], ["Miel pura", "$5.100", "#e9b13c"]].map(([n, p, c]) => (
          <li key={n}><i style={fondo(`radial-gradient(circle at 50% 55%, ${c} 0 38%, ${c}33 39%)`)} /><span>{n}</span><b>{p}</b></li>
        ))}
      </ul>
    ),
  },
  {
    id: "gastronomia", rubro: "Gastronomía", marca: "Fuego Manso", menu: "Carta · Reservas · Cómo llegar",
    titulo: "Cocina a las brasas, sin apuro", texto: "Martes a domingo, desde las 20 h.", boton: "Reservar mesa",
    extra: (
      <ul className="carta">
        {[["Provoleta", "Orégano y tomates asados", "$9.500"], ["Ojo de bife", "Con papas al rescoldo", "$24.000"], ["Flan casero", "Dulce de leche y crema", "$6.000"]].map(([n, d, p]) => (
          <li key={n}><span>{n}<small>{d}</small></span><b>{p}</b></li>
        ))}
      </ul>
    ),
  },
  {
    id: "profesional", rubro: "Profesional", marca: "Estudio Ledesma", menu: "Servicios · Vencimientos · Contacto",
    titulo: "Tus impuestos al día, sin vueltas", texto: "Contabilidad para monotributistas y pymes.", boton: "Pedir una consulta",
    extra: (
      <ul className="agenda">
        {[["13", "Ingresos brutos"], ["20", "Monotributo"], ["23", "Declaración de IVA"]].map(([d, n]) => <li key={n}><b>{d}</b>{n}</li>)}
      </ul>
    ),
  },
  {
    id: "salud", rubro: "Salud y belleza", marca: "Sala Clara", menu: "Tratamientos · Equipo · Obras sociales",
    titulo: "Volvé a moverte sin dolor", texto: "Kinesiología y bienestar con turno online.", boton: "Sacar turno", extra: <Turnos />,
  },
  {
    id: "freelance", rubro: "Freelance", marca: "Vera Molina", menu: "Trabajos · Paquetes · Sobre mí",
    titulo: "Fotos que venden tu producto", texto: "Fotografía para marcas y emprendimientos.", boton: "Ver disponibilidad",
    extra: (
      <div className="galeria" aria-hidden="true">
        {["linear-gradient(150deg,#ff9a76,#7b3fb0)", "#f2c14e", "#2d8c8a", "linear-gradient(#d9c7f0,#8a6bc0)", "#e4607a"].map((c) => <i key={c} style={fondo(c)} />)}
      </div>
    ),
  },
]

export function Demo() {
  const [i, setI] = useState(0)
  const e = EJEMPLOS[i]

  function teclas(ev: KeyboardEvent<HTMLDivElement>) {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[ev.key]
    if (!d) return
    ev.preventDefault()
    const n = (i + d + EJEMPLOS.length) % EJEMPLOS.length
    setI(n)
    ;(ev.currentTarget.children[n] as HTMLElement).focus()
  }

  return (
    <div className="demo">
      <p id="demo-label">Así podría verse la tuya. Elegí tu rubro:</p>
      <div className="chips" role="radiogroup" aria-labelledby="demo-label" onKeyDown={teclas}>
        {EJEMPLOS.map((x, n) => (
          <button key={x.id} type="button" role="radio" aria-checked={n === i} tabIndex={n === i ? 0 : -1} onClick={() => setI(n)}>{x.rubro}</button>
        ))}
      </div>
      <div className="browser">
        <div className="bar">tunegocio.com.ar</div>
        <div className={`site ${e.id}`}>
          <header><b>{e.marca}</b><span>{e.menu}</span></header>
          <div className="body">
            <div><h4>{e.titulo}</h4><p>{e.texto}</p><span className="accion">{e.boton}</span></div>
            {e.extra}
          </div>
        </div>
      </div>
      <p className="note">Ejemplos ilustrativos, con nombres y precios inventados.</p>
    </div>
  )
}
