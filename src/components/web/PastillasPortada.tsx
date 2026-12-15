'use client'

import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type SyntheticEvent } from 'react'

const PASTILLAS: { estilo: CSSProperties; fondo: string }[] = [
  { estilo: { flex: 1.2, height: '100%' }, fondo: 'var(--slate)' },
  { estilo: { flex: 1, height: '62%' }, fondo: 'var(--olive)' },
  { estilo: { flex: 0.8, height: '82%' }, fondo: 'var(--slate-soft)' },
]

function reparto(fuentes: string[]): string[][] {
  const grupos: string[][] = [[], [], []]
  fuentes.forEach((fuente, i) => grupos[i % 3].push(fuente))
  return grupos
}

const enCurso = new WeakMap<HTMLVideoElement, { url: string; promesa: Promise<void> }>()

/** Safari no hace caso al atributo muted de React: sin la propiedad, bloquea el arranque y se ve un fotograma quieto. */
function silenciar(video: HTMLVideoElement) {
  video.muted = true
  video.defaultMuted = true
  video.playsInline = true
}

function arrancar(video: HTMLVideoElement) {
  silenciar(video)
  return video.play().catch((error: unknown) => {
    const otra = () => {
      silenciar(video)
      video.play().catch(() => {})
    }
    video.addEventListener('canplay', otra, { once: true })
    document.addEventListener('pointerdown', otra, { once: true })
    throw error
  })
}

/** Deja el siguiente vídeo parado en un fotograma ya pintado, detrás del que se está viendo. */
function presentar(video: HTMLVideoElement, url: string) {
  if (video.dataset.listo === url && video.readyState >= 2 && video.currentTime > 0) return Promise.resolve()
  const pendiente = enCurso.get(video)
  if (pendiente?.url === url) return pendiente.promesa
  const promesa = new Promise<void>((resolve) => {
    let cerrado = false
    const fin = () => {
      if (cerrado) return
      cerrado = true
      video.pause()
      video.dataset.listo = url
      resolve()
    }
    const mostrarCuadro = () => {
      arrancar(video).then(() => {
        const conMarco = video as HTMLVideoElement & { requestVideoFrameCallback?: (cb: () => void) => void }
        let pintado = false
        const acabar = () => {
          if (pintado) return
          pintado = true
          fin()
        }
        if (conMarco.requestVideoFrameCallback) conMarco.requestVideoFrameCallback(() => acabar())
        window.setTimeout(acabar, 400)
      }).catch(fin)
    }
    const alDato = () => {
      if (video.readyState >= 2 && video.currentTime > 0.02) {
        mostrarCuadro()
        return
      }
      const alSeek = () => {
        video.removeEventListener('seeked', alSeek)
        mostrarCuadro()
      }
      video.addEventListener('seeked', alSeek)
      try {
        video.currentTime = 0.04
      } catch {
        video.removeEventListener('seeked', alSeek)
        fin()
      }
    }
    // Con preload none el navegador no pide el archivo y loadeddata no llega nunca: el de delante se queda parado.
    video.preload = 'auto'
    if (video.getAttribute('src') === url && video.readyState >= 2) {
      alDato()
      return
    }
    video.dataset.listo = ''
    video.addEventListener('loadeddata', alDato, { once: true })
    video.addEventListener('error', () => fin(), { once: true })
    if (video.getAttribute('src') !== url) video.src = url
    else video.load()
  })
  enCurso.set(video, { url, promesa })
  return promesa
}

function Pastilla({ fuentes, estilo, fondo }: { fuentes: string[]; estilo: CSSProperties; fondo: string }) {
  const a = useRef<HTMLVideoElement>(null)
  const b = useRef<HTMLVideoElement>(null)
  const [frente, setFrente] = useState(0)
  const frenteRef = useRef(0)
  const indiceRef = useRef(0)
  const cambiando = useRef(false)
  const fuentesRef = useRef(fuentes)
  fuentesRef.current = fuentes

  const clip = (i: number) => {
    const lista = fuentesRef.current
    if (lista.length === 0) return ''
    return lista[((i % lista.length) + lista.length) % lista.length]
  }

  const refs = [a, b]

  const ponerFrente = (cual: number) => {
    frenteRef.current = cual
    refs.forEach((ref, n) => {
      if (ref.current) ref.current.dataset.frente = n === cual ? '1' : '0'
    })
    setFrente(cual)
  }

  useEffect(() => {
    const video = a.current
    const espera = b.current
    if (!video || fuentes.length === 0) return
    indiceRef.current = 0
    cambiando.current = false
    ponerFrente(0)
    video.loop = fuentes.length < 2
    video.preload = 'auto'
    video.setAttribute('fetchpriority', 'high')
    espera?.setAttribute('fetchpriority', 'low')
    silenciar(video)
    if (espera) silenciar(espera)
    video.src = fuentes[0]
    const prepararSiguiente = () => {
      if (espera && fuentes.length > 1) presentar(espera, fuentes[1])
    }
    video.addEventListener('playing', prepararSiguiente, { once: true })
    arrancar(video).catch(prepararSiguiente)
  }, [fuentes])

  const cortar = (origen: HTMLVideoElement) => {
    if (fuentesRef.current.length < 2 || cambiando.current) return
    const saliente = refs[frenteRef.current].current
    const entrante = refs[frenteRef.current === 0 ? 1 : 0].current
    if (!entrante || origen !== saliente) return
    if (entrante.dataset.listo !== entrante.getAttribute('src')) {
      const url = entrante.getAttribute('src') || clip(indiceRef.current + 1)
      origen.loop = true
      if (origen.paused) {
        origen.currentTime = 0
        arrancar(origen)
      }
      if (url) presentar(entrante, url).then(() => cortar(origen))
      return
    }
    origen.loop = fuentesRef.current.length < 2
    cambiando.current = true
    const mostrar = () => {
      indiceRef.current += 1
      ponerFrente(frenteRef.current === 0 ? 1 : 0)
      const siguiente = clip(indiceRef.current + 1)
      presentar(saliente, siguiente).finally(() => { cambiando.current = false })
    }
    arrancar(entrante).then(() => {
      const conMarco = entrante as HTMLVideoElement & { requestVideoFrameCallback?: (cb: () => void) => void }
      if (conMarco.requestVideoFrameCallback) conMarco.requestVideoFrameCallback(() => mostrar())
      else mostrar()
    }).catch(() => { cambiando.current = false })
  }

  const alTiempo = (evento: SyntheticEvent<HTMLVideoElement>) => {
    const video = evento.currentTarget
    if (fuentesRef.current.length < 2) return
    if (!Number.isFinite(video.duration) || video.duration < 0.4) return
    if (video.currentTime < video.duration - 0.05) return
    cortar(video)
  }

  return (
    <div style={{ ...estilo, background: fondo }}>
      {refs.map((ref, n) => (
        <video
          key={n}
          ref={ref}
          data-frente={frente === n ? '1' : '0'}
          muted
          playsInline
          preload={n === 0 ? 'auto' : 'none'}
          onTimeUpdate={alTiempo}
          onEnded={(evento) => cortar(evento.currentTarget)}
        />
      ))}
    </div>
  )
}

/** Tres pastillas. El siguiente vídeo ya está pintado detrás y el cambio es un corte. */
export function PastillasPortada({ fuentes, children }: { fuentes: string[]; children: ReactNode }) {
  const [reducido, setReducido] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReducido(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  if (reducido || fuentes.length === 0) return children

  const grupos = reparto(fuentes)
  return (
    <div className="hero__art" aria-hidden="true">
      {PASTILLAS.map((pastilla, i) => (
        <Pastilla key={i} fuentes={grupos[i]} estilo={pastilla.estilo} fondo={pastilla.fondo} />
      ))}
    </div>
  )
}
