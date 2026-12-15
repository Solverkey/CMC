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

const numero = (i: number) => String(i + 1).padStart(2, '0')

const Cabeza = ({ g }: { g: AreaDossier }) => (
  <div className="area-cabeza">
    <span className="icono-area" aria-hidden="true"><Icon name={g.icono} size={22} /></span>
    <div className="stack" style={{ gap: 4 }}>
      <p className="eyebrow">{g.label}</p>
      <h2 className="titulo-seccion">{g.titulo}</h2>
      <p className="muted">{g.texto}</p>
    </div>
  </div>
)

const Catalogo = ({ piezas }: { piezas: Pieza[] }) => (
  <ol className="catalogo">
    {piezas.map((s, i) => (
      <li key={s.titulo}>
        <span className="catalogo__n" aria-hidden="true">{numero(i)}</span>
        <div className="stack" style={{ gap: 4 }}>
          <h3>{s.titulo}</h3>
          {s.texto ? <p className="muted">{s.texto}</p> : null}
        </div>
      </li>
    ))}
  </ol>
)

const Tramo = ({ piezas }: { piezas: Pieza[] }) => (
  <ol className="tramo">
    {piezas.map((s, i) => (
      <li key={s.titulo}>
        <span className="tramo__n" aria-hidden="true">{i + 1}</span>
        <h3>{s.titulo}</h3>
        {s.texto ? <p className="muted">{s.texto}</p> : null}
      </li>
    ))}
  </ol>
)

const Expediente = ({ piezas }: { piezas: Pieza[] }) => (
  <div className="expediente">
    {piezas.map((s) => (
      <div key={s.titulo} className="expediente__fila">
        <h3>{s.titulo}</h3>
        {s.texto ? <p className="muted">{s.texto}</p> : null}
      </div>
    ))}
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

      <section id="medio-ambiente" className="ancla oferta oferta--medio">
        <div className="section container stack" style={{ gap: 40 }}>
          <Cabeza g={OFERTA[0]} />
          <Catalogo piezas={OFERTA[0].servicios ?? []} />
          {OFERTA[0].cierre ? <p className="oferta__cierre">{OFERTA[0].cierre}</p> : null}
        </div>
      </section>

      <section id="calidad" className="ancla oferta oferta--calidad">
        <div className="section container stack" style={{ gap: 40 }}>
          <Cabeza g={OFERTA[1]} />
          <div className="par">
            {(OFERTA[1].servicios ?? []).map((s) => (
              <article key={s.titulo} className="stack" style={{ gap: 8 }}>
                <h3>{s.titulo}</h3>
                {s.texto ? <p className="muted">{s.texto}</p> : null}
              </article>
            ))}
          </div>
          {OFERTA[1].notas?.length ? (
            <div className="llamada stack" style={{ gap: 8 }}>
              {OFERTA[1].notas.map((n) => <p key={n}>{n}</p>)}
            </div>
          ) : null}
        </div>
      </section>

      <section id="ingenieria" className="ancla oferta oferta--ingenieria">
        <div className="section container stack" style={{ gap: 48 }}>
          <Cabeza g={OFERTA[2]} />
          {(OFERTA[2].bloques ?? []).map((b) => (
            <div key={b.titulo} className="stack" style={{ gap: 20 }}>
              <div className="stack" style={{ gap: 4 }}>
                <h3>{b.titulo}</h3>
                <p className="muted">{b.texto}</p>
              </div>
              {b.pasos?.length ? <Tramo piezas={b.pasos} /> : null}
              {b.servicios?.length ? <Expediente piezas={b.servicios} /> : null}
              {b.notas?.map((n) => <p key={n} className="muted">{n}</p>)}
            </div>
          ))}
        </div>
      </section>

      <section id="asesoria" className="ancla oferta oferta--asesoria">
        <div className="section container stack" style={{ gap: 40 }}>
          <Cabeza g={OFERTA[3]} />
          <ol className="cronologia">
            {(OFERTA[3].pasos ?? []).map((s, i) => (
              <li key={s.titulo}>
                <span className="cronologia__marca" aria-hidden="true"><span className="cronologia__punto" />{i < (OFERTA[3].pasos?.length ?? 0) - 1 ? <span className="cronologia__linea" /> : null}</span>
                <div className="stack" style={{ gap: 4 }}>
                  <h3>{s.titulo}</h3>
                  {s.texto ? <p className="muted">{s.texto}</p> : null}
                </div>
              </li>
            ))}
          </ol>
          {OFERTA[3].notas?.map((n) => <p key={n} className="muted">{n}</p>)}
          {OFERTA[3].personas?.length ? (
            <div className="stack" style={{ gap: 16 }}>
              <h3>Un servicio para cada titular</h3>
              <ul className="titulares">
                {OFERTA[3].personas.map((s) => (
                  <li key={s.titulo}>
                    <h3>{s.titulo}</h3>
                    {s.texto ? <p className="muted">{s.texto}</p> : null}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {OFERTA[3].instalaciones?.length ? (
            <div className="stack" style={{ gap: 12 }}>
              <h3>Instalaciones en seguridad industrial</h3>
              <ul className="oferta__tags">
                {OFERTA[3].instalaciones.map((nombre) => <li key={nombre}>{nombre}</li>)}
              </ul>
            </div>
          ) : null}
          {OFERTA[3].alcance ? <p className="muted">{OFERTA[3].alcance}</p> : null}
        </div>
      </section>

      <BandaContacto web={web} titulo="Hablemos de su próximo proyecto" />
    </>
  )
}
