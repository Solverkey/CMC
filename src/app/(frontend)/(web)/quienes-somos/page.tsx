import type { Metadata } from 'next'
import { BandaContacto, CabeceraPagina, Parrafos } from '@/components/web/Bloques'
import { CifrasArbol } from '@/components/web/CifrasArbol'
import { OFERTA } from '@/lib/dossier'
import { leerWeb } from '@/lib/web'

const PASOS = [
  ['1', 'Revisión del punto de partida', 'Analizamos el proyecto, la documentación disponible y el estado del expediente antes de comprometer un alcance o un plazo.'],
  ['2', 'Propuesta con alcance cerrado', 'Definimos qué asume CMC, qué corresponde a la Administración y qué debe aportar el cliente, para evitar zonas grises durante la tramitación.'],
  ['3', 'Ejecución con interlocutor único', 'Una misma persona responde del expediente y coordina internamente a los perfiles técnicos que hagan falta en cada momento.'],
  ['4', 'Cierre documentado', 'Entregamos el expediente ordenado y trazable, en condiciones de ser revisado por la Administración, por la propiedad o por un auditor.'],
]

export const metadata: Metadata = {
  title: 'Quiénes somos',
  description: 'CMC nace en el año 2000 en Logroño. Consultoría, ingeniería y asesoramiento técnico para empresas, promotores y administraciones.',
  alternates: { canonical: '/quienes-somos' },
}

export default async function QuienesSomos() {
  const web = await leerWeb()
  return (
    <>
      <CabeceraPagina antetitulo="Quiénes somos" titulo="Más de 25 años de experiencia al servicio de nuestros clientes" />

      <section className="section container reparto">
        <div className="stack reparto__ancho" style={{ gap: 16 }}>
          <h2 className="titulo-seccion">Presentación</h2>
          <ul className="oferta__tags" aria-label="Áreas">
            {OFERTA.map((a) => <li key={a.id}>{a.label}</li>)}
          </ul>
          <Parrafos texto={web.presentacion} className="lead" />
        </div>
        <CifrasArbol />
      </section>

      <section style={{ background: 'var(--surface-sunken)' }}>
        <div className="section container stack" style={{ gap: 32 }}>
          <div className="stack" style={{ gap: 8 }}>
            <p className="eyebrow">Equipo</p>
            <h2 className="titulo-seccion">El equipo con el que va a trabajar</h2>
            <p className="muted">Contamos con profesionales especializados en consultoría, medio ambiente, ingeniería y gestión administrativa. La combinación de perfiles facilita la coordinación técnica y el seguimiento de cada proyecto.</p>
          </div>
          <ul className="perfiles">
            {web.profesionales.map((p) => (
              <li key={p.titulo}>
                <h3>{p.titulo}</h3>
                <p className="muted">{p.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section style={{ background: 'var(--surface-raised)' }}>
        <div className="section container stack" style={{ gap: 32 }}>
          <div className="stack" style={{ gap: 8 }}>
            <p className="eyebrow">Cómo trabajamos</p>
            <h2 className="titulo-seccion">Un interlocutor, un expediente cerrado</h2>
          </div>
          <ol className="tramo">
            {PASOS.map(([n, titulo, texto]) => (
              <li key={n}>
                <span className="tramo__n" aria-hidden="true">{n}</span>
                <h3>{titulo}</h3>
                <p className="muted">{texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <BandaContacto web={web} />
    </>
  )
}
