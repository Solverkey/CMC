import type { Metadata } from 'next'
import Link from 'next/link'
import { BandaContacto, CabeceraPagina } from '@/components/web/Bloques'
import { AREAS, clientesDe, leerWeb, trabajosPublicados, type Area } from '@/lib/web'

export const metadata: Metadata = {
  title: 'Trabajos realizados',
  description: 'Seguimientos ambientales de parques eólicos y líneas eléctricas, estudios de impacto ambiental, restauración y permisos de servidumbre realizados por CMC.',
  alternates: { canonical: '/trabajos' },
}

export default async function TrabajosPage({ searchParams }: { searchParams: Promise<{ area?: string }> }) {
  const { area } = await searchParams
  const [web, todos] = await Promise.all([leerWeb(), trabajosPublicados()])
  const filtro = AREAS.some((a) => a.value === area) ? (area as Area) : null
  const trabajos = filtro ? todos.filter((t) => t.area === filtro) : todos
  const areas = AREAS.filter((a) => todos.some((t) => t.area === a.value))
  const clientes = clientesDe(todos)

  return (
    <>
      <CabeceraPagina antetitulo="Trabajos realizados" titulo="Referencias">
        <p className="lead muted">Una selección de los trabajos que hemos realizado para administraciones públicas, promotores de energías renovables y compañías eléctricas.</p>
      </CabeceraPagina>

      {areas.length > 1 ? (
        <div className="container" style={{ paddingTop: 32 }}>
          <nav aria-label="Filtrar por área" className="row segmentado" style={{ alignSelf: 'flex-start' }}>
            <Link href="/trabajos" className="btn btn--sm" aria-current={!filtro ? 'true' : undefined}>Todos</Link>
            {areas.map((a) => (
              <Link key={a.value} href={`/trabajos?area=${a.value}`} className="btn btn--sm" aria-current={filtro === a.value ? 'true' : undefined}>{a.label}</Link>
            ))}
          </nav>
        </div>
      ) : null}

      {trabajos.length ? areas.filter((a) => !filtro || filtro === a.value).map((a) => {
        const lista = trabajos.filter((t) => t.area === a.value)
        if (!lista.length) return null
        const pauta = a.value === 'gestion'
        return (
          <section key={a.value} className={pauta ? 'oferta oferta--ingenieria' : 'oferta oferta--medio'}>
            <div className="section container stack" style={{ gap: 20 }}>
              <h2 className="titulo-seccion">{a.label}</h2>
              <ol className={pauta ? 'referencias referencias--pauta' : 'referencias'}>
                {lista.map((t) => {
                  const quien = [t.lugar, t.cliente].filter(Boolean).join(' · ')
                  return (
                    <li key={t.id}>
                      <p className="referencias__lado">
                        {t.anio ? <span className="eyebrow">{t.anio}</span> : null}
                        {quien ? <span className="referencias__quien">{quien}</span> : null}
                      </p>
                      <div className="stack" style={{ gap: 6, minWidth: 0 }}>
                        <h3>{t.titulo}</h3>
                        {t.descripcion ? <p className="muted">{t.descripcion}</p> : null}
                      </div>
                    </li>
                  )
                })}
              </ol>
            </div>
          </section>
        )
      }) : (
        <section className="section container">
          <p className="muted">Todavía no hay trabajos publicados en esta área.</p>
        </section>
      )}

      {clientes.length ? (
        <section className="section container stack" style={{ gap: 12 }}>
          <h2 className="titulo-seccion" style={{ fontSize: 28 }}>Han confiado en nosotros</h2>
          <ul className="clientes">
            {clientes.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </section>
      ) : null}

      <BandaContacto web={web} />
    </>
  )
}
