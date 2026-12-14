'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'

const CIFRAS = [
  { hasta: 2000, etiqueta: 'En Logroño' },
  { hasta: 2007, etiqueta: 'Con Iberdrola' },
  { hasta: 4, etiqueta: 'Áreas' },
] as const

const COPA: [number, number, number, string][] = [
  [162, 84, 50, '#9c9760'],
  [116, 98, 34, '#7a7544'],
  [210, 96, 36, '#8a8552'],
  [142, 58, 32, '#b2ad73'],
  [188, 54, 30, '#a39d66'],
  [96, 80, 20, '#646032'],
  [232, 78, 22, '#c9c496'],
  [162, 38, 20, '#e3dec0'],
  [128, 74, 14, '#efece0'],
  [198, 70, 16, '#5c6856'],
  [164, 112, 18, '#8b916c'],
]

/** Árbol que crece al entrar en pantalla y cifras que cuentan hasta el dato real. */
export function CifrasArbol() {
  const ref = useRef<HTMLElement>(null)
  const [vivo, setVivo] = useState(false)
  const [reducido, setReducido] = useState(false)
  const [valores, setValores] = useState<number[]>(CIFRAS.map(() => 0))

  useLayoutEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setReducido(true)
    setVivo(true)
    setValores(CIFRAS.map((c) => c.hasta))
  }, [])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReducido(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    const el = ref.current
    if (!el) return () => mq.removeEventListener('change', sync)
    const io = new IntersectionObserver(([entrada]) => {
      if (entrada.isIntersecting) {
        setVivo(true)
        io.disconnect()
      }
    }, { threshold: 0.4 })
    io.observe(el)
    return () => {
      mq.removeEventListener('change', sync)
      io.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!vivo || reducido) return
    const inicio = performance.now()
    const duracion = 1400
    let marco = 0
    const tick = (ahora: number) => {
      const t = Math.min(1, (ahora - inicio) / duracion)
      const avance = 1 - (1 - t) ** 3
      setValores(CIFRAS.map((c) => Math.round(c.hasta * avance)))
      if (t < 1) marco = requestAnimationFrame(tick)
    }
    setValores(CIFRAS.map(() => 0))
    marco = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(marco)
  }, [vivo, reducido])

  const crecido = vivo || reducido

  return (
    <aside ref={ref} className={crecido ? 'cifras-viva cifras-viva--viva reparto__estrecho' : 'cifras-viva reparto__estrecho'}>
      <svg className="arbol" viewBox="0 0 320 210" role="img" aria-label="Árbol">
        <ellipse cx="164" cy="198" rx="36" ry="5" fill="#2f3e3f" opacity="0.12" />
        <path className="arbol__tronco" d="M156 200 C154 168 156 142 160 118 L172 118 C176 142 178 168 174 200 Z" />
        <g className="arbol__copa">
          {COPA.map(([cx, cy, r, fill], i) => (
            <circle key={`${cx}-${cy}`} className="arbol__hoja" cx={cx} cy={cy} r={r} fill={fill} style={{ animationDelay: `${0.45 + i * 0.06}s` }} />
          ))}
        </g>
      </svg>
      <dl className="cifras">
        {CIFRAS.map((c, i) => (
          <div key={c.etiqueta}>
            <dd><span className="sr-only">{c.hasta}</span><span aria-hidden="true">{valores[i]}</span></dd>
            <dt>{c.etiqueta}</dt>
          </div>
        ))}
      </dl>
    </aside>
  )
}
