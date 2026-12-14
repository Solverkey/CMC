import type { IconName } from '@/components/Icon'

export type Pieza = { titulo: string; texto?: string }

export type AreaDossier = {
  id: string
  label: string
  icono: IconName
  titulo: string
  texto: string
  servicios?: Pieza[]
  pasos?: Pieza[]
  notas?: string[]
  cierre?: string
  bloques?: { titulo: string; texto: string; servicios?: Pieza[]; pasos?: Pieza[]; notas?: string[] }[]
  personas?: Pieza[]
  instalaciones?: string[]
  alcance?: string
}

/** Texto público del dossier. La web de presentación sale de aquí, no del catálogo antiguo. */
export const OFERTA: AreaDossier[] = [
  {
    id: 'medio-ambiente',
    label: 'Medio ambiente',
    icono: 'leaf',
    titulo: 'Que el proyecto sea viable, y que lo siga siendo',
    texto: 'La tramitación ambiental decide el calendario de un parque eólico, de una planta fotovoltaica o de una línea eléctrica. Preparamos el expediente ambiental con criterio técnico y damos continuidad al compromiso adquirido durante la obra y la explotación.',
    servicios: [
      { titulo: 'Revisiones medioambientales iniciales', texto: 'Diagnóstico del punto de partida: aspectos ambientales, requisitos legales aplicables y prioridades reales antes de invertir en el sistema.' },
      { titulo: 'Estudios de impacto ambiental', texto: 'Redacción del documento ambiental del proyecto, con la caracterización del medio, la evaluación de efectos y las medidas preventivas, correctoras y compensatorias.' },
      { titulo: 'Estudios específicos de flora y fauna', texto: 'Trabajo de campo y evaluación de la afección sobre especies y hábitats en parques eólicos, líneas eléctricas, plantas fotovoltaicas, concentraciones parcelarias, canteras y depuradoras.' },
      { titulo: 'Programas de vigilancia ambiental', texto: 'Ejecución del seguimiento durante obra y explotación, con los informes periódicos que exige la declaración de impacto ambiental.' },
      { titulo: 'Proyectos de restauración de espacios degradados', texto: 'Diseño de la restauración e integración paisajística de las superficies afectadas.' },
      { titulo: 'Auditorías internas medioambientales', texto: 'Auditoría previa a la de certificación, orientada a cerrar hallazgos antes de que los abra el organismo certificador.' },
    ],
    cierre: 'Un expediente ambiental que la Administración puede resolver sin requerimientos evitables y un programa de vigilancia que se ejecuta y se documenta.',
  },
  {
    id: 'calidad',
    label: 'Sistemas de gestión',
    icono: 'shield',
    titulo: 'Sistemas que sirven para gestionar',
    texto: 'Implantamos sistemas dimensionados a la organización real: la documentación imprescindible, los indicadores evaluables y los registros que demuestran lo que se hace. El certificado llega como consecuencia, no como objetivo único.',
    servicios: [
      { titulo: 'Implantación de sistemas de gestión de la calidad', texto: 'Basada en la norma UNE-EN ISO 9001, desde el diagnóstico inicial hasta el acompañamiento en la auditoría de certificación.' },
      { titulo: 'Auditorías de sistemas de gestión de la calidad', texto: 'Ejecutadas por auditor jefe registrado IRCA (A17024), con informe de hallazgos priorizado y plan de acción asociado.' },
    ],
    notas: [
      'Control de recepción y montaje: la calidad se demuestra en obra, no en la estantería.',
      'La implantación de un sistema de gestión de la calidad conforme a la ISO 9001 contribuye a la mejora continua de la empresa, favoreciendo una gestión más eficiente, organizada y orientada a la excelencia.',
    ],
  },
  {
    id: 'ingenieria',
    label: 'Ingeniería',
    icono: 'file',
    titulo: 'Del proyecto a la instalación en servicio',
    texto: 'Líneas eléctricas e infraestructuras, y la legalización de instalaciones. El cliente recibe la instalación en servicio y con la documentación cerrada, sin tener que perseguir a tres interlocutores distintos.',
    bloques: [
      {
        titulo: 'Líneas eléctricas e infraestructuras',
        texto: 'Del proyecto a la ocupación. Partimos del proyecto de la línea y de la relación de bienes y derechos.',
        pasos: [
          { titulo: 'Permisos de mutuo acuerdo', texto: 'Antes del trámite de expropiación. Gestionamos en campo las acciones dirigidas a que el propietario firme el mutuo acuerdo, evitando llegar a la incoación del expediente expropiatorio.' },
          { titulo: 'Actas previas a la ocupación', texto: 'Si no se llega al acuerdo, se realiza el levantamiento de actas previas a la ocupación.' },
          { titulo: 'Hojas de aprecio', texto: 'Para la valoración del jurado de expropiación.' },
          { titulo: 'Pagos del jurado', texto: 'Gestión de pagos de las resoluciones del Jurado.' },
        ],
        notas: ['Instalaciones de evacuación: la tramitación condiciona el calendario de puesta en servicio.'],
      },
      {
        titulo: 'Seguridad industrial',
        texto: 'Redactamos el proyecto, lo tramitamos y lo legalizamos.',
        servicios: [
          { titulo: 'Redacción de proyectos', texto: 'Instalaciones fotovoltaicas, aerotermia, biomasa y otras instalaciones de energías renovables, así como de baja tensión, con emisión del certificado de fin de obra.' },
          { titulo: 'Subvenciones y ayudas', texto: 'Tramitación de subvenciones y gestión de ayudas asociadas a la inversión.' },
          { titulo: 'Permisos administrativos', texto: 'Ante los organismos que intervienen en cada instalación.' },
          { titulo: 'Legalización', texto: 'De la instalación ante los diferentes organismos competentes.' },
          { titulo: 'Acceso y conexión', texto: 'Permisos de acceso y conexión ante la empresa distribuidora.' },
          { titulo: 'Integración del expediente', texto: 'Cuando el proyecto requiere además evaluación ambiental o gestión de terrenos.' },
        ],
        notas: [
          'Generación y evacuación: dos expedientes que conviene llevar coordinados.',
          'Muchas instalaciones se retrasan por el permiso de acceso y conexión o por una legalización incompleta, no por la tecnología. Trabajamos ese tramo con detalle porque es el que determina cuándo empieza a producir la instalación.',
        ],
      },
    ],
  },
  {
    id: 'asesoria',
    label: 'Asesoría técnica',
    icono: 'building',
    titulo: 'Control, cumplimiento normativo y tranquilidad',
    texto: 'Asesoramiento especializado en seguridad industrial para facilitar a los titulares el cumplimiento de sus obligaciones reglamentarias. Analizamos la situación administrativa y documental de las instalaciones e identificamos necesidades de regularización e inspección periódica.',
    pasos: [
      { titulo: 'Preinforme', texto: 'Consulta de las instalaciones registradas ante la Administración y análisis inicial.' },
      { titulo: 'Diagnóstico completo', texto: 'Revisión documental y comprobación de instalaciones existentes.' },
      { titulo: 'Regularización', texto: 'Gestión de trámites para actualizar, modificar o legalizar instalaciones.' },
      { titulo: 'Seguimiento opcional', texto: 'Control de plazos de inspección y mantenimiento mediante plataforma web y asesoramiento continuado.' },
    ],
    notas: ['Complementamos la labor de los organismos de control mediante gestión documental y seguimiento de las obligaciones reglamentarias.'],
    personas: [
      { titulo: 'Empresas', texto: 'Industrias, talleres, bodegas y establecimientos comerciales.' },
      { titulo: 'Administraciones públicas', texto: 'Ayuntamientos y otros organismos públicos.' },
      { titulo: 'Administradores de fincas', texto: 'Comunidades de propietarios, garajes y zonas comunes.' },
      { titulo: 'Mantenedoras e instaladoras', texto: 'Empresas de instalación y mantenimiento de equipos.' },
    ],
    instalaciones: [
      'Baja tensión',
      'Alta y media tensión',
      'Líneas eléctricas',
      'Protección contra incendios',
      'Equipos a presión',
      'Aparatos elevadores',
      'Almacenamiento de productos químicos',
      'Instalaciones petrolíferas',
      'Instalaciones térmicas',
    ],
    alcance: 'Incluye revisión de instalaciones y registros, trámites de actualización, orientación técnica y avisos de inspecciones. Las inspecciones de OCA, tasas administrativas, proyectos y reparaciones se contratan por separado cuando proceda.',
  },
]

export const titulosDeLaOferta = () =>
  OFERTA.flatMap((area) => [
    ...(area.servicios ?? []).map((s) => s.titulo),
    ...(area.pasos ?? []).map((s) => s.titulo),
    ...(area.bloques ?? []).flatMap((b) => [...(b.servicios ?? []).map((s) => s.titulo), ...(b.pasos ?? []).map((s) => s.titulo)]),
  ])
