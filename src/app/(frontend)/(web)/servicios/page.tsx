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

const oferta = (id: string) => OFERTA.find((a) => a.id === id) ?? OFERTA[0]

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
      <CabeceraPagina antetitulo="Servicios" titulo="Medio ambiente, gestión, líneas, ingeniería y asesoramiento">
        <p className="lead muted">Cinco áreas para empresas, promotores y administraciones: el expediente ambiental, el sistema de gestión, la gestión de líneas eléctricas, la instalación en servicio y el cumplimiento reglamentario.</p>
        <nav aria-label="Áreas" className="row">
          {OFERTA.map((g) => (
            <a key={g.id} href={`#${g.id}`} className="btn btn--secondary btn--sm">{g.label}</a>
          ))}
        </nav>
      </CabeceraPagina>

      <section id="medio-ambiente" className="ancla oferta oferta--medio">
        <div className="section container stack" style={{ gap: 40 }}>
          <Cabeza g={oferta('medio-ambiente')} />
          <Catalogo piezas={oferta('medio-ambiente').servicios ?? []} />
          {oferta('medio-ambiente').cierre ? <p className="oferta__cierre">{oferta('medio-ambiente').cierre}</p> : null}
        </div>
      </section>

      <section id="calidad" className="ancla oferta oferta--calidad">
        <div className="section container stack" style={{ gap: 40 }}>
          <Cabeza g={oferta('calidad')} />
          <div className="par">
            {(oferta('calidad').servicios ?? []).map((s) => (
              <article key={s.titulo} className="stack" style={{ gap: 8 }}>
                <h3>{s.titulo}</h3>
                {s.texto ? <p className="muted">{s.texto}</p> : null}
              </article>
            ))}
          </div>
          {oferta('calidad').notas?.length ? (
            <div className="llamada stack" style={{ gap: 8 }}>
              {oferta('calidad').notas?.map((n) => <p key={n}>{n}</p>)}
            </div>
          ) : null}
        </div>
      </section>

      <section id="lineas" className="ancla oferta oferta--lineas">
        <div className="section container stack" style={{ gap: 40 }}>
          <Cabeza g={oferta('lineas')} />
          <Tramo piezas={oferta('lineas').pasos ?? []} />
          {oferta('lineas').notas?.map((n) => <p key={n} className="muted">{n}</p>)}
        </div>
      </section>

      <section id="ingenieria" className="ancla oferta oferta--ingenieria">
        <div className="section container stack" style={{ gap: 40 }}>
          <Cabeza g={oferta('ingenieria')} />
          <Expediente piezas={oferta('ingenieria').servicios ?? []} />
          {oferta('ingenieria').notas?.map((n) => <p key={n} className="muted">{n}</p>)}
        </div>
      </section>

      <section id="asesoria" className="ancla oferta oferta--asesoria">
        <div className="section container stack" style={{ gap: 40 }}>
          <Cabeza g={oferta('asesoria')} />
          <ol className="cronologia">
            {(oferta('asesoria').pasos ?? []).map((s, i) => (
              <li key={s.titulo}>
                <span className="cronologia__marca" aria-hidden="true"><span className="cronologia__punto" />{i < (oferta('asesoria').pasos?.length ?? 0) - 1 ? <span className="cronologia__linea" /> : null}</span>
                <div className="stack" style={{ gap: 4 }}>
                  <h3>{s.titulo}</h3>
                  {s.texto ? <p className="muted">{s.texto}</p> : null}
                </div>
              </li>
            ))}
          </ol>
          {oferta('asesoria').notas?.map((n) => <p key={n} className="muted">{n}</p>)}
          {oferta('asesoria').personas?.length ? (
            <div className="stack" style={{ gap: 16 }}>
              <h3>Un servicio para cada titular</h3>
              <ul className="titulares">
                {oferta('asesoria').personas?.map((s) => (
                  <li key={s.titulo}>
                    <h3>{s.titulo}</h3>
                    {s.texto ? <p className="muted">{s.texto}</p> : null}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {oferta('asesoria').instalaciones?.length ? (
            <div className="stack" style={{ gap: 12 }}>
              <h3>Instalaciones en seguridad industrial</h3>
              <ul className="oferta__tags">
                {oferta('asesoria').instalaciones?.map((nombre) => <li key={nombre}>{nombre}</li>)}
              </ul>
            </div>
          ) : null}
          {oferta('asesoria').alcance ? <p className="muted">{oferta('asesoria').alcance}</p> : null}
        </div>
      </section>

      <BandaContacto web={web} titulo="Hablemos de su próximo proyecto" />
    </>
  )
}
