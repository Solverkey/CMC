import { Enlace as Link } from '@/components/Enlace'
import { notFound, redirect } from 'next/navigation'
import { BotonDescarga } from '@/components/BotonDescarga'
import { CamposRevision } from '@/components/CamposRevision'
import { FormAccion } from '@/components/FormAccion'
import { VisorArchivo } from '@/components/VisorArchivo'
import { resolverEnvio } from '@/app/(frontend)/portal/acciones'
import { conversacionDeEnvio } from '@/datos/adjuntos'
import { envioPorId } from '@/datos/consultas'
import type { Documento, Empresa } from '@/datos/tipos'
import { bool, filas } from '@/lib/db'
import { contexto, fmt, idDe } from '@/lib/payload'

export const metadata = { title: 'Revisar envío' }

const dia = (v?: string | null) => (v ? v.slice(0, 10) : '')

export default async function RevisarEnvio({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const { user, cmc } = await contexto(`/portal/enviar/${id}`)
  if (!cmc) redirect('/portal/enviar')
  const envio = await envioPorId(id, user)
  if (!envio) notFound()
  const empresaId = String(idDe(envio.empresa))
  const [empresasFilas, documentosFilas, instalacionesFilas, conversacion] = await Promise.all([
    filas<Record<string, unknown>>('SELECT id, razon_social, activa FROM empresas ORDER BY razon_social'),
    filas<Record<string, unknown>>('SELECT id, titulo, empresa_id FROM documentos ORDER BY titulo'),
    filas<Record<string, unknown>>('SELECT id, nombre, empresa_id, archivada FROM categorias ORDER BY nombre'),
    conversacionDeEnvio(envio.id),
  ])
  const empresa = envio.empresa as Empresa
  const relacionado = envio.documentoRelacionado as Documento | null

  return (
    <>
      <Link href="/portal/enviar" className="small">← Bandeja de envíos</Link>
      <p className="small muted">{empresa?.razonSocial}</p>
      <div className={envio.url ? 'revision' : 'stack'}>
      <div className="revision__form stack" style={{ gap: 16 }}>
        <div className="stack" style={{ gap: 4 }}>
          <h1>{envio.titulo}</h1>
          <p className="muted">
            {envio.relacion}
            {relacionado && typeof relacionado === 'object' ? ` de «${relacionado.titulo}»` : ''}
            {envio.nuevaCaducidad ? ` · caducidad propuesta ${fmt(envio.nuevaCaducidad)}` : ''}
          </p>
          {envio.comentario && <p>{envio.comentario}</p>}
          {conversacion && (
            <p className="small">
              Viene de un archivo de la conversación <Link href={`/portal/mensajes/${conversacion.hilo_id}`}>{conversacion.asunto}</Link>. Al publicarlo, quedará enlazado a ella.
            </p>
          )}
        </div>
      {!envio.url && <p className="muted">Este envío no tiene archivo.</p>}
      {envio.estado !== 'pendiente' ? (
        <p className="alert">Este envío ya está {envio.estado}.{envio.motivoRechazo ? ` Motivo: ${envio.motivoRechazo}` : ''}</p>
      ) : (
        <FormAccion accion={resolverEnvio} className="card stack" style={{ gap: 16 }}>
          <input type="hidden" name="id" value={envio.id} />
          <CamposRevision
            empresas={empresasFilas.filter((e) => e.activa == null || bool(e.activa)).map((e) => ({ id: String(e.id), nombre: String(e.razon_social) }))}
            documentos={documentosFilas.map((d) => ({ id: String(d.id), titulo: String(d.titulo), empresaId: String(d.empresa_id) }))}
            instalaciones={instalacionesFilas.filter((c) => !bool(c.archivada)).map((c) => ({ id: String(c.id), nombre: String(c.nombre), empresaId: String(c.empresa_id) }))}
            empresaInicial={empresaId}
            documentoInicial={relacionado && typeof relacionado === 'object' ? String(relacionado.id) : ''}
            titulo={envio.titulo}
            relacion={envio.relacion ?? 'Renovación'}
            caducidad={dia(envio.nuevaCaducidad)}
          />
          <div className="row">
            <button className="btn btn--primary" type="submit" name="decision" value="publicado">Publicar</button>
            <button className="btn btn--secondary" type="submit" name="decision" value="rechazado">Rechazar</button>
          </div>
        </FormAccion>
      )}
      </div>
      {envio.url && (
        <>
          <div className="revision__corte" aria-hidden="true" />
          <aside className="revision__archivo stack">
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <h2>Archivo</h2>
              <BotonDescarga className="btn btn--secondary btn--sm" url={envio.url} nombre={envio.filename}>Descargar</BotonDescarga>
            </div>
            <VisorArchivo url={envio.url} nombre={envio.filename ?? envio.titulo} mime={envio.mimeType} />
          </aside>
        </>
      )}
      </div>
    </>
  )
}
