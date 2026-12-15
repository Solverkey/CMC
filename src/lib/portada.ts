import { ListObjectsV2Command, S3Client } from '@aws-sdk/client-s3'
import fs from 'fs'
import path from 'path'
import postgres from 'postgres'
import { urlPostgres } from '@/lib/baseDatos'
import { configS3, s3Activo } from '@/lib/ficheros'

const PUBLICOS = 'https://adfunvjmuqjkscarwvlu.supabase.co/storage/v1/object/public/portada/'
const CUBO = 'portada'
let cache: { en: number; urls: string[] } | null = null

/** `v` cambia cuando se sustituye el archivo: si no, el navegador sigue sirviendo el mp4 grande. */
const urlPublica = (nombre: string) => `${PUBLICOS}${nombre.split('/').map(encodeURIComponent).join('/')}?v=2`

/** Vídeos del bucket público `portada`. Si la base no responde, se listan por el almacenamiento. */
export async function videosRemotos(): Promise<string[]> {
  if (cache && Date.now() - cache.en < 30_000) return cache.urls
  const porSql = await listarPorSql()
  const urls = porSql.length ? porSql : await listarPorS3()
  if (urls.length) cache = { en: Date.now(), urls }
  return urls.length ? urls : cache?.urls ?? []
}

async function listarPorSql(): Promise<string[]> {
  const url = process.env.SUPABASE_DB_URL ? urlPostgres(process.env.SUPABASE_DB_URL) : ''
  if (!url.startsWith('postgres')) return []
  const opciones = {
    prepare: false,
    fetch_types: false,
    max: 1,
    max_pipeline: 0,
    ssl: 'require' as const,
    connect_timeout: 3,
    connection: { statement_timeout: 2500 },
  }
  const sql = postgres(url, opciones)
  let agotado = false
  const consulta = sql<{ name: string }[]>`select name from storage.objects where bucket_id = 'portada' and name ~* '\\.(mp4|webm)$' order by name`
  const tope = new Promise<never>((_, reject) => setTimeout(() => {
    agotado = true
    reject(new Error('tiempo'))
  }, 3000))
  try {
    const rows = await Promise.race([consulta, tope])
    return rows.map((r) => urlPublica(r.name))
  } catch {
    if (agotado) consulta.catch(() => undefined)
    return []
  } finally {
    await sql.end({ timeout: 0 }).catch(() => undefined)
  }
}

async function listarPorS3(): Promise<string[]> {
  if (!s3Activo()) return []
  try {
    const cliente = new S3Client(configS3())
    const salida = await cliente.send(new ListObjectsV2Command({ Bucket: CUBO }))
    return (salida.Contents ?? [])
      .map((objeto) => objeto.Key ?? '')
      .filter((nombre) => /\.(mp4|webm)$/i.test(nombre))
      .sort((a, b) => a.localeCompare(b, 'es'))
      .map(urlPublica)
  } catch {
    return []
  }
}

/** Mp4 o WebM dejados en public/portada, además de los de la web. */
export function videosSueltos(): string[] {
  const dir = path.join(process.cwd(), 'public', 'portada')
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir)
    .filter((f) => /\.(mp4|webm)$/i.test(f))
    .sort()
    .map((f) => `/portada/${encodeURIComponent(f)}`)
}
