'use client'

import { useEffect, useState } from 'react'
import { StatusBadge } from '@/components/StatusBadge'
import type { Estado } from '@/lib/estado'

const DOCUMENTOS: { nombre: string; estado: Estado }[] = [
  { nombre: 'Alta tensión · Centro 1', estado: 'verde' },
  { nombre: 'Baja tensión · Nave 2', estado: 'amarillo' },
  { nombre: 'Baja tensión · Oficina', estado: 'naranja' },
  { nombre: 'Alta tensión · Nave 4', estado: 'rojo' },
  { nombre: 'Centro de transformación · Polígono', estado: 'verde' },
  { nombre: 'Baja tensión · Almacén', estado: 'amarillo' },
  { nombre: 'Alta tensión · Línea norte', estado: 'naranja' },
  { nombre: 'Grupo electrógeno · Sótano', estado: 'verde' },
]

const A_LA_VEZ = 4

/** Van entrando documentos nuevos. Cuando ya hay cuatro, el más antiguo sale y entra otro. */
export function VistaPortal() {
  const [cuenta, setCuenta] = useState(1)
  const [reducido, setReducido] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReducido(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (reducido) return
    const id = window.setInterval(() => setCuenta((n) => n + 1), 1500)
    return () => window.clearInterval(id)
  }, [reducido])

  const total = reducido ? A_LA_VEZ : cuenta
  const desde = Math.max(0, total - A_LA_VEZ)
  const visibles = Array.from({ length: Math.min(A_LA_VEZ, total) }, (_, i) => {
    const n = desde + i
    return { ...DOCUMENTOS[n % DOCUMENTOS.length], clave: n }
  })

  return (
    <div aria-hidden="true" className="card stack vista-portal reparto__estrecho" style={{ gap: 4, boxShadow: 'var(--shadow-card)' }}>
      {visibles.map((fila) => (
        <div key={fila.clave} className="vista-portal__fila">
          <strong>{fila.nombre}</strong>
          <StatusBadge estado={fila.estado} />
        </div>
      ))}
    </div>
  )
}
