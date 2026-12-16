import { urlServidor } from '@/lib/url'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Icon } from '@/components/Icon'
import { VistaPortal } from '@/components/web/VistaPortal'
import { BandaContacto } from '@/components/web/Bloques'
import { PastillasPortada } from '@/components/web/PastillasPortada'
import { videosRemotos, videosSueltos } from '@/lib/portada'
import { OFERTA } from '@/lib/dossier'
import { clientesDe, leerWeb, trabajosPublicados } from '@/lib/web'

export async function generateMetadata(): Promise<Metadata> {
  const web = await leerWeb()
  return { title: { absolute: 'CMC · Consultoría de calidad y medio ambiente' }, description: web.descripcion, alternates: { canonical: '/' } }
}

export default async function Inicio() {
  const [web, trabajos] = await Promise.all([leerWeb(), trabajosPublicados()])
  const clientes = clientesDe(trabajos)
  const { portada } = web
  const videos = [...new Set([...(await videosRemotos()), ...portada.videos, ...videosSueltos()])]

  const datosEstructurados = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: web.legal.titular,
    description: web.descripcion,
    email: web.email,
    url: urlServidor(),
    foundingDate: '2000',
    address: web.sedes.map((s) => ({ '@type': 'PostalAddress', streetAddress: s.direccion, addressLocality: s.ciudad, postalCode: s.codigoPostal.split(' ')[0], addressCountry: 'ES' })),
    telephone: web.sedes.map((s) => `+34 ${s.telefono}`),
    areaServed: ['La Rioja'],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datosEstructurados).replace(/</g, '\\u003c') }} />

      <section className="hero">
        <div className="container">
          <div className="hero__texto stack">
            <p className="eyebrow" style={{ color: 'var(--olive)' }}>{portada.antetitulo}</p>
            <h1 className="display">{portada.titulo}</h1>
            <p className="lead">{portada.subtitulo}</p>
            <div className="hero__acciones">
              <Link href="/contacto" className="btn btn--olive">Solicitar información</Link>
              <Link href="/servicios" className="btn btn--claro">Ver servicios</Link>
            </div>
          </div>
          <PastillasPortada fuentes={videos}>
            {portada.imagen?.url ? (
              // eslint-disable-next-line @next/next/no-img-element -- la imagen puede venir de S3
              <img className="hero__foto" src={portada.imagen.url} alt={portada.imagen.alt} />
            ) : (
              <div className="hero__art" aria-hidden="true">
                <div style={{ flex: 1.2, height: '100%', background: 'var(--slate)' }} />
                <div style={{ flex: 1, height: '62%', background: 'var(--olive)' }} />
                <div style={{ flex: 0.8, height: '82%', background: 'var(--slate-soft)' }} />
              </div>
            )}
          </PastillasPortada>
        </div>
      </section>

      <section className="section container stack" style={{ gap: 32 }}>
        <div className="stack" style={{ gap: 8 }}>
          <p className="eyebrow">Qué hacemos</p>
          <h2 className="titulo-seccion">Medio ambiente, gestión, líneas, ingeniería y asesoramiento</h2>
          <p className="lead muted">Un equipo multidisciplinar que aborda el proyecto de forma integral, con soluciones adaptadas a cada cliente.</p>
        </div>
        <div className="grid-auto">
          {OFERTA.map((a) => (
            <Link key={a.id} href={`/servicios#${a.id}`} className="card card--enlace stack" style={{ gap: 12 }}>
              <span className="area-marca">
                <span className="icono-area" aria-hidden="true"><Icon name={a.icono} size={22} /></span>
                <span className="eyebrow">{a.label}</span>
              </span>
              <h3>{a.titulo}</h3>
              <p className="muted">{a.texto}</p>
              <span className="mas">Ver el área <Icon name="arrow" size={16} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section style={{ background: 'var(--olive-soft)' }}>
        <div className="container section reparto reparto--centro">
          <div className="stack reparto__ancho">
            <p className="eyebrow">Portal documental</p>
            <h2 className="titulo-seccion">Toda su documentación, al día y en un solo sitio</h2>
            <p className="lead">Las instalaciones de alta tensión, baja tensión y el resto de tipos, con su fecha de caducidad a la vista. Le avisamos antes de que venzan y puede enviarnos las renovaciones desde el portal.</p>
            <ul className="lista-check">
              <li><Icon name="check" /> Avisos por correo antes de cada caducidad</li>
              <li><Icon name="check" /> Histórico completo: nada se borra al renovar</li>
              <li><Icon name="check" /> Envío de documentos y conversaciones con CMC registradas</li>
              <li><Icon name="check" /> Acceso seguro para cada persona de su empresa</li>
            </ul>
            <div><Link href="/portal" className="btn btn--primary">Entrar al portal</Link></div>
          </div>
          <VistaPortal />
        </div>
      </section>

      {trabajos.length ? (
        <section className="section container stack" style={{ gap: 32 }}>
          <div className="seccion-cabeza">
            <div className="stack" style={{ gap: 8 }}>
              <p className="eyebrow">Trabajos realizados</p>
              <h2 className="titulo-seccion">Experiencia sobre el terreno</h2>
            </div>
            <Link href="/trabajos" className="btn btn--secondary">Ver todos los trabajos</Link>
          </div>
          <ol className="referencias referencias--breve">
            {trabajos.slice(0, 3).map((t) => (
              <li key={t.id}>
                <p className="referencias__lado">
                  <span className="referencias__quien">{[t.lugar, t.cliente].filter(Boolean).join(' · ')}</span>
                </p>
                <h3>{t.titulo}</h3>
              </li>
            ))}
          </ol>
          {clientes.length ? (
            <div className="stack" style={{ gap: 12 }}>
              <p className="eyebrow">Han confiado en nosotros</p>
              <ul className="clientes">
                {clientes.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </div>
          ) : null}
        </section>
      ) : null}

      <BandaContacto web={web} />
    </>
  )
}
