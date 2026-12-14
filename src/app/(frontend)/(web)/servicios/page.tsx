import type { Metadata } from 'next'
import { Icon } from '@/components/Icon'
import { BandaContacto, CabeceraPagina } from '@/components/web/Bloques'
import { OFERTA, type AreaDossier, type Pieza } from '@/lib/dossier'
import { leerWeb } from '@/lib/web'

export const metadata: Metadata = {
  title: 'Servicios',
  description: 'Medio ambiente, sistemas de gestión, líneas eléctricas, legalización de instalaciones y asesoría técnica en seguridad industrial.',
  alternates: { canonical: '/servicios' },
}

const Lista = ({ piezas }: { piezas: Pieza[] }) => (
  <div className="grid-auto">
    {piezas.map((s) => (
      <article key={s.titulo} className="card stack" style={{ gap: 8 }}>
        <h3>{s.titulo}</h3>
        {s.texto ? <p className="muted">{s.texto}</p> : null}
      </article>
    ))}
  </div>
)

const Notas = ({ notas }: { notas?: string[] }) =>
  notas?.length ? (
    <div className="stack" style={{ gap: 8 }}>
      {notas.map((n) => <p key={n} className="muted">{n}</p>)}
    </div>
  ) : null

const Bloque = ({ titulo, texto, servicios, pasos, notas }: NonNullable<AreaDossier['bloques']>[number]) => (
  <div className="stack" style={{ gap: 20 }}>
    <div className="stack" style={{ gap: 4 }}>
      <h3>{titulo}</h3>
      <p className="muted">{texto}</p>
    </div>
    {pasos?.length ? <Lista piezas={pasos} /> : null}
    {servicios?.length ? <Lista piezas={servicios} /> : null}
    <Notas notas={notas} />
  </div>
)

export default async function ServiciosPage() {
  const web = await leerWeb()

  return (
    <>
      <CabeceraPagina antetitulo="Servicios" titulo="Medio ambiente, calidad, ingeniería y asesoría">
        <p className="lead muted">Cuatro áreas para empresas, promotores y administraciones: el expediente ambiental, el sistema de gestión, la instalación en servicio y el cumplimiento reglamentario.</p>
        <nav aria-label="Áreas" className="row">
          {OFERTA.map((g) => (
            <a key={g.id} href={`#${g.id}`} className="btn btn--secondary btn--sm">{g.label}</a>
          ))}
        </nav>
      </CabeceraPagina>

      {OFERTA.map((g, i) => (
        <section key={g.id} id={g.id} className="ancla" style={i % 2 ? { background: 'var(--surface-sunken)' } : undefined}>
          <div className="section container stack" style={{ gap: 32 }}>
            <div className="area-cabeza">
              <span className="icono-area" aria-hidden="true"><Icon name={g.icono} size={22} /></span>
              <div className="stack" style={{ gap: 4 }}>
                <p className="eyebrow">{g.label}</p>
                <h2 className="titulo-seccion">{g.titulo}</h2>
                <p className="muted">{g.texto}</p>
              </div>
            </div>
            {g.servicios?.length ? <Lista piezas={g.servicios} /> : null}
            {g.pasos?.length ? <Lista piezas={g.pasos} /> : null}
            {g.bloques?.map((b) => <Bloque key={b.titulo} {...b} />)}
            <Notas notas={g.notas} />
            {g.cierre ? <p><strong>{g.cierre}</strong></p> : null}
            {g.personas?.length ? (
              <div className="stack" style={{ gap: 12 }}>
                <h3>Un servicio para cada titular</h3>
                <Lista piezas={g.personas} />
              </div>
            ) : null}
            {g.instalaciones?.length ? (
              <div className="stack" style={{ gap: 12 }}>
                <h3>Instalaciones en seguridad industrial</h3>
                <ul className="row" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                  {g.instalaciones.map((nombre) => <li key={nombre} className="tag">{nombre}</li>)}
                </ul>
              </div>
            ) : null}
            {g.alcance ? <p className="muted">{g.alcance}</p> : null}
          </div>
        </section>
      ))}

      <BandaContacto web={web} titulo="Hablemos de su próximo proyecto" />
    </>
  )
}
