"use client"

import { useEffect, useState } from "react"

// Lista de palabras en español con sus definiciones
const palabras = [
  {
    palabra: "EFÍMERO",
    definicion: "Que dura poco tiempo o es pasajero",
  },
  {
    palabra: "SERENDIPIA",
    definicion: "Hallazgo valioso que se produce de manera accidental",
  },
  {
    palabra: "RESILIENCIA",
    definicion: "Capacidad de adaptarse y superar situaciones adversas",
  },
  {
    palabra: "NOSTALGIA",
    definicion: "Tristeza melancólica por el recuerdo de algo pasado",
  },
  {
    palabra: "EPIFANÍA",
    definicion: "Momento de revelación o comprensión súbita",
  },
  {
    palabra: "SUBLIME",
    definicion: "Excelso, eminente o de elevación extraordinaria",
  },
  {
    palabra: "ETÉREO",
    definicion: "Sutil, vaporoso, celestial o inmaterial",
  },
  {
    palabra: "MELANCOLÍA",
    definicion: "Tristeza vaga, profunda y permanente",
  },
  {
    palabra: "AURORA",
    definicion: "Luz sonrosada que precede la salida del sol",
  },
  {
    palabra: "UMBRAL",
    definicion: "Entrada o principio de algo",
  },
]

export function WordOfTheDay() {
  const [palabraDelDia, setPalabraDelDia] = useState(palabras[0])
  const [fecha, setFecha] = useState("")

  useEffect(() => {
    // Obtener la fecha actual y usarla como seed para seleccionar la palabra
    const hoy = new Date()
    const fechaStr = hoy.toLocaleDateString("es-ES", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
    setFecha(fechaStr)

    // Usar el día del año para seleccionar una palabra consistente cada día
    const inicioDia = new Date(hoy.getFullYear(), 0, 0)
    const diff = hoy.getTime() - inicioDia.getTime()
    const diaDelAno = Math.floor(diff / (1000 * 60 * 60 * 24))
    const indice = diaDelAno % palabras.length

    setPalabraDelDia(palabras[indice])
  }, [])

  return (
    <div className="w-full max-w-2xl">
      {/* Header pixelado */}
      <div className="bg-card/80 backdrop-blur-md border-4 border-foreground p-4 mb-8">
        <h1 className="text-xs md:text-sm text-primary text-center leading-relaxed">PALABRA DEL DÍA</h1>
      </div>

      {/* Card principal con la palabra */}
      <div className="bg-card/80 backdrop-blur-md border-4 border-foreground p-8 md:p-12 relative">
        {/* Decoración de esquinas estilo 8-bit */}
        <div className="absolute top-0 left-0 w-4 h-4 bg-primary"></div>
        <div className="absolute top-0 right-0 w-4 h-4 bg-primary"></div>
        <div className="absolute bottom-0 left-0 w-4 h-4 bg-primary"></div>
        <div className="absolute bottom-0 right-0 w-4 h-4 bg-primary"></div>

        {/* Palabra principal */}
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-4xl text-foreground mb-6 leading-relaxed break-words">
            {palabraDelDia.palabra}
          </h2>

          {/* Línea separadora pixelada */}
          <div className="flex justify-center gap-2 mb-6">
            <div className="w-2 h-2 bg-primary"></div>
            <div className="w-2 h-2 bg-primary"></div>
            <div className="w-2 h-2 bg-primary"></div>
          </div>

          {/* Definición */}
          <p className="text-xs md:text-sm text-muted-foreground leading-relaxed max-w-lg mx-auto">
            {palabraDelDia.definicion}
          </p>
        </div>

        {/* Fecha */}
        <div className="text-center">
          <p className="text-[10px] md:text-xs text-muted-foreground leading-relaxed">{fecha}</p>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-8 text-center">
        <div className="inline-flex items-center gap-2 bg-primary/90 backdrop-blur-sm px-4 py-2 border-2 border-foreground">
          <div className="w-2 h-2 bg-primary-foreground animate-pulse"></div>
          <span className="text-[10px] text-primary-foreground">PRESS START</span>
        </div>
      </div>
    </div>
  )
}
