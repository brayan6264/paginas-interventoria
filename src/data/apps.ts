export const SITE = {
  title: 'Portal de aplicaciones',
  subtitle: 'Tableros, plataformas y herramientas de la interventoría.',
}

export const CATEGORIES = [
  { id: 'tableros', label: 'Tableros' },
  { id: 'plataformas', label: 'Plataformas' },
  { id: 'herramientas', label: 'Herramientas' },
] as const

export type CategoryId = (typeof CATEGORIES)[number]['id']

export interface AppEntry {
  id: string
  name: string
  description: string
  url: string
  category: CategoryId
  /** Rutas dentro de /public. El logo de la propia aplicación o de sus entidades. */
  logos: string[]
  keywords?: string[]
}

export const APPS: AppEntry[] = [
  {
    id: 'fondo-mujer',
    name: 'Fondo Mujer',
    description: 'Avance de los micronegocios de la Ruta, hito por hito, y los aspectos que requieren atención.',
    url: 'https://tablero-fondo-mujer.vercel.app/',
    category: 'tableros',
    logos: ['/logos/fondo-mujer.png'],
    keywords: ['micronegocios', 'ruta', 'seguimiento', 'hitos', 'cohorte'],
  },
  {
    id: 'udea-sena',
    name: 'UdeA–SENA',
    description: 'Reporte general de los convenios: beneficiarios, visitas, formación y desembolsos.',
    url: 'https://tablero-udea-sena.vercel.app',
    category: 'tableros',
    logos: ['/logos/udea.png', '/logos/sena.png'],
    keywords: ['interventoria', 'sena', 'universidad de antioquia', 'convenios', 'beneficiarios', 'desembolsos'],
  },
  {
    id: 'sodalis',
    name: 'Sodalis',
    description: 'Proyectos, unidades y revisiones de la interventoría, con verificación asistida por IA.',
    url: 'https://5-189-132-4.sslip.io',
    category: 'plataformas',
    logos: ['/logos/sodalis.svg'],
    keywords: ['interventoria', 'revision', 'entregables', 'checklist'],
  },
  {
    id: 'actualizador-fondo-mujer',
    name: 'Actualizador Fondo Mujer',
    description: 'Seleccione un hito y cargue la matriz del día para actualizar las carpetas y cartas en Drive.',
    url: 'https://script.google.com/a/macros/udea.edu.co/s/AKfycbxYI3K_BNg4q4qx56Quz0GGVzdO818kvPZTe3mCZHLchzIfbYQ1cdUMe6TCL38mYGgT/exec',
    category: 'herramientas',
    logos: ['/logos/fondo-mujer.png'],
    keywords: ['matriz', 'xlsx', 'excel', 'carpetas', 'cartas', 'drive', 'corporacion enlace', 'cmmc', 'micronegocios'],
  },
]
