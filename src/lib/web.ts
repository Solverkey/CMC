import type { Media, Servicio, Trabajo } from '@/datos/tipos'
import { bool, filas, uno } from '@/lib/db'
import { urlDe } from '@/lib/ficheros'

export const AREAS = [
  { value: 'medio-ambiente', label: 'Medio ambiente', titulo: 'Que el proyecto sea viable, y que lo siga siendo', texto: 'Preparamos el expediente ambiental de parques eólicos, plantas fotovoltaicas y líneas eléctricas, y damos continuidad al compromiso durante la obra y la explotación.' },
  { value: 'calidad', label: 'Calidad', titulo: 'Sistemas que sirven para gestionar', texto: 'Implantamos sistemas dimensionados a la organización real. El certificado llega como consecuencia, no como objetivo único.' },
  { value: 'gestion', label: 'Ingeniería', titulo: 'Del proyecto a la instalación en servicio', texto: 'Tramitamos líneas eléctricas, legalizamos instalaciones y asesoramos al titular en sus obligaciones de seguridad industrial.' },
] as const

export type Area = (typeof AREAS)[number]['value']

export const areaDe = (v?: string | null) => AREAS.find((a) => a.value === v) ?? AREAS[0]

export type Sede = { ciudad: string; direccion: string; codigoPostal: string; telefono: string }

export type DatosWeb = {
  portada: { antetitulo: string; titulo: string; subtitulo: string; imagen?: Media; videos: string[] }
  presentacion: string
  profesionales: { titulo: string; texto: string }[]
  sedes: Sede[]
  email: string
  descripcion: string
  legal: { titular: string; cif?: string; domicilio: string; registro?: string }
  textosLegales: { avisoLegal?: string; privacidad?: string; cookies?: string }
  emailsConsultas: string[]
}

export const WEB_POR_DEFECTO: DatosWeb = {
  portada: {
    antetitulo: 'Logroño · Desde 2000',
    titulo: 'Calidad, medio ambiente e ingeniería al servicio de sus proyectos',
    subtitulo: 'Soluciones integrales de consultoría, ingeniería y asesoramiento técnico.',
    videos: [],
  },
  presentacion:
    'CMC, Consultoría de Calidad y Medio Ambiente, nace en el año 2000 con el objetivo de ofrecer servicios especializados de consultoría y asesoramiento técnico a empresas, promotores y administraciones públicas.\n\nDesde nuestros inicios hemos desarrollado nuestra actividad en los sistemas de gestión de calidad y medio ambiente, ampliando progresivamente nuestros servicios hacia la ingeniería, la tramitación de infraestructuras energéticas y el asesoramiento en instalaciones industriales.\n\nNuestro equipo multidisciplinar permite abordar proyectos de forma integral, ofreciendo soluciones adaptadas a las necesidades de cada cliente. La experiencia, el conocimiento de la normativa y la coordinación entre áreas nos permiten ofrecer un servicio cercano, riguroso y eficiente.',
  profesionales: [
    { titulo: 'Licenciados en Biología · Medio ambiente', texto: 'Estudios de impacto ambiental, ejecución de programas de vigilancia ambiental y estudios específicos sobre flora y fauna. Integración ambiental de parques eólicos, líneas eléctricas, plantas solares fotovoltaicas, concentraciones parcelarias, canteras y depuradoras de aguas residuales.' },
    { titulo: 'Ingeniero técnico industrial · Calidad y excelencia', texto: 'Máster en Ingeniería y Tecnología del Medio Ambiente por el Colegio Oficial de Ingenieros Industriales de La Rioja. Formación en modelo EFQM y evaluador del modelo EFQM de nivel acreditado por el Club de Excelencia en Gestión, perteneciente al Club de Evaluadores EFQM de La Rioja. Auditor jefe de sistemas de gestión de la calidad ISO 9001, registro IRCA A17024.' },
    { titulo: 'Ingeniero técnico industrial · Ingeniería', texto: 'Tramitaciones y legalización de proyectos integrados en la seguridad industrial. Formación específica en energías renovables, experiencia en proyectos de instalaciones fotovoltaicas, aerotermia y biomasa.' },
    { titulo: 'Grado en Ingeniería Eléctrica · Asesoría en instalaciones', texto: 'Más de 20 años inspeccionando instalaciones reglamentarias en organismos de control y con experiencia laboral en el Servicio de Industria del Gobierno de La Rioja, a cargo de las inscripciones y autorizaciones de baja y alta tensión y frío industrial. Conoce el proceso desde los tres lados: quién tramita, quién inspecciona y quién resuelve.' },
    { titulo: 'Personal administrativo · Gestión de expedientes', texto: 'Gestión y tramitación de líneas eléctricas, trabajando como proveedores contratistas para Iberdrola Distribución desde 2007.' },
  ],
  sedes: [
    { ciudad: 'Logroño', direccion: 'C/ Vara de Rey, 48, Entreplanta Dcha.', codigoPostal: '26002 Logroño', telefono: '941 28 71 08' },
  ],
  email: 'info@consultoracmc.es',
  descripcion: 'Consultora CMC Sistemas de Mejora, en Logroño: medio ambiente, calidad, ingeniería y asesoría técnica para empresas, promotores y administraciones.',
  legal: { titular: 'Consultora CMC Sistemas de Mejora', domicilio: 'C/ Vara de Rey, 48, Entreplanta Dcha., 26002 Logroño (La Rioja)' },
  textosLegales: {},
  emailsConsultas: [],
}

const texto = (v: unknown, d: string) => (typeof v === 'string' && v.trim() ? v : d)

/** Contenido editable de la web, con los valores por defecto para lo que no se haya guardado. */
export async function leerWeb(): Promise<DatosWeb> {
  try {
    return await leerWebGuardada()
  } catch (error) {
    console.error('La web pública no ha podido leer la base de datos.', error instanceof Error ? error.message : error)
    return WEB_POR_DEFECTO
  }
}

async function leerWebGuardada(): Promise<DatosWeb> {
  const g = await uno<Record<string, unknown>>('SELECT * FROM web ORDER BY id LIMIT 1')
  const d = WEB_POR_DEFECTO
  if (!g) return d
  const id = Number(g.id)
  const [profesionales, sedes, emails, videos] = await Promise.all([
    filas<{ titulo: string; texto: string }>('SELECT titulo, texto FROM web_profesionales WHERE _parent_id = $1 ORDER BY _order', [id]),
    filas<{ ciudad: string; telefono: string; direccion: string; codigo_postal: string }>('SELECT ciudad, telefono, direccion, codigo_postal FROM web_sedes WHERE _parent_id = $1 ORDER BY _order', [id]),
    filas<{ email: string }>('SELECT email FROM web_emails_consultas WHERE _parent_id = $1 ORDER BY _order', [id]),
    filas<{ url: string | null; filename: string | null }>('SELECT v.url, v.filename FROM web_rels r JOIN videos v ON v.id = r.videos_id WHERE r.parent_id = $1 AND r.path = $2 ORDER BY r."order"', [id, 'portada.videos']),
  ])
  let imagen: Media | undefined
  if (g.portada_imagen_id) {
    const media = await uno<Record<string, unknown>>('SELECT * FROM media WHERE id = $1', [Number(g.portada_imagen_id)])
    if (media?.filename) {
      imagen = {
        id: Number(media.id),
        alt: String(media.alt ?? ''),
        url: await urlDe('media', String(media.filename)),
        filename: String(media.filename),
        updatedAt: String(media.updated_at ?? ''),
        createdAt: String(media.created_at ?? ''),
      }
    }
  }
  return {
    portada: {
      antetitulo: texto(g.portada_antetitulo, d.portada.antetitulo),
      titulo: texto(g.portada_titulo, d.portada.titulo),
      subtitulo: texto(g.portada_subtitulo, d.portada.subtitulo),
      imagen,
      videos: (await Promise.all(videos.map(async (v) => (v.filename ? urlDe('videos', v.filename) : v.url ?? '')))).filter(Boolean),
    },
    presentacion: texto(g.presentacion, d.presentacion),
    profesionales: profesionales.length ? profesionales : d.profesionales,
    sedes: sedes.length ? sedes.map((s) => ({ ciudad: s.ciudad, direccion: s.direccion, codigoPostal: s.codigo_postal, telefono: s.telefono })) : d.sedes,
    email: texto(g.email, d.email),
    descripcion: texto(g.descripcion, d.descripcion),
    legal: { titular: texto(g.legal_titular, d.legal.titular), cif: (g.legal_cif as string) || undefined, domicilio: texto(g.legal_domicilio, d.legal.domicilio), registro: (g.legal_registro as string) || undefined },
    textosLegales: { avisoLegal: (g.aviso_legal as string) || undefined, privacidad: (g.privacidad as string) || undefined, cookies: (g.cookies as string) || undefined },
    emailsConsultas: emails.map((e) => e.email).filter(Boolean),
  }
}

export async function serviciosPublicados() {
  try {
    return await serviciosGuardados()
  } catch (error) {
    console.error('La web pública no ha podido leer los servicios.', error instanceof Error ? error.message : error)
    return []
  }
}

async function serviciosGuardados() {
  const rows = await filas<Record<string, unknown>>('SELECT * FROM servicios WHERE publicado IS NULL OR publicado IS NOT FALSE ORDER BY orden LIMIT 200')
  const puntos = rows.length
    ? await filas<{ parent: number; texto: string; id: string }>('SELECT _parent_id AS parent, texto, id FROM servicios_puntos ORDER BY _order')
    : []
  return rows.map((r) => ({
    id: Number(r.id),
    titulo: String(r.titulo),
    slug: (r.slug as string) ?? null,
    area: (r.area as Servicio['area']) ?? 'calidad',
    resumen: String(r.resumen ?? ''),
    enlace: (r.enlace as string) ?? null,
    textoEnlace: (r.texto_enlace as string) ?? null,
    destacado: bool(r.destacado),
    orden: r.orden == null ? null : Number(r.orden),
    publicado: bool(r.publicado),
    puntos: puntos.filter((p) => p.parent === Number(r.id)).map((p) => ({ texto: p.texto, id: p.id })),
  })) satisfies Servicio[]
}

export async function trabajosPublicados(limite = 200) {
  try {
    return await trabajosGuardados(limite)
  } catch (error) {
    console.error('La web pública no ha podido leer los trabajos.', error instanceof Error ? error.message : error)
    return []
  }
}

async function trabajosGuardados(limite: number) {
  const rows = await filas<Record<string, unknown>>('SELECT * FROM trabajos WHERE publicado IS NULL OR publicado IS NOT FALSE ORDER BY orden LIMIT $1', [limite])
  return rows.map((r) => ({
    id: Number(r.id),
    titulo: String(r.titulo),
    descripcion: (r.descripcion as string) ?? null,
    cliente: (r.cliente as string) ?? null,
    lugar: (r.lugar as string) ?? null,
    anio: r.anio == null ? null : Number(r.anio),
    area: (r.area as Trabajo['area']) ?? 'calidad',
    orden: r.orden == null ? null : Number(r.orden),
    publicado: bool(r.publicado),
  }))
}

/** Clientes únicos a partir de los trabajos, en orden de aparición. */
export const clientesDe = (trabajos: Trabajo[]) => [...new Set(trabajos.map((t) => t.cliente?.trim()).filter((c): c is string => Boolean(c)))]

export const telefonoHref = (t: string) => `tel:+34${t.replace(/\D/g, '')}`
/** La entreplanta no es una coordenada: el pin va a la calle y el número. */
const consultaMapa = (direccion: string, codigoPostal: string) =>
  `${direccion.split(',').slice(0, 2).join(',').trim()}, ${codigoPostal}`

export const mapaHref = (direccion: string, codigoPostal: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(consultaMapa(direccion, codigoPostal))}`

export const mapaIncrustado = (direccion: string, codigoPostal: string) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(consultaMapa(direccion, codigoPostal))}&hl=es&z=17&output=embed`
