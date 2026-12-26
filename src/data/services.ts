import { scope, work } from './shared'

const images = '/assets/images/webones'

export const banner = {
  image: `${images}/cabecera-2.svg`,
  title: 'Tecnología para el trabajo diario',
  description: 'Tres áreas de trabajo para entender tus procesos, diseñar una respuesta y acompañar su desarrollo.',
  page: 'Servicios',
}

export const whatWeDo = { title: 'Servicios', work, subtitle: '', description: '' }

export const services = {
  title: 'Alcance de trabajo',
  services: [
    {
      serial: '01',
      title: 'Del alcance al sistema',
      description: 'Definimos usuarios, permisos y tareas. Diseñamos las pantallas, desarrollamos el sistema y documentamos su uso.',
    },
    {
      serial: '02',
      title: 'Entradas, reglas y excepciones',
      description: 'Identificamos pasos repetitivos, definimos reglas y dejamos un registro de las excepciones para que tu equipo pueda revisarlas.',
    },
    {
      serial: '03',
      title: 'Diagnóstico y prioridades',
      description: 'Revisamos dependencias y riesgos. Entregamos un plan ordenado por impacto, esfuerzo y continuidad de la operación.',
    },
    {
      serial: '04',
      title: 'Gestión de pedidos',
      description: 'Reúne ventas y operaciones en un solo flujo. Cada pedido conserva su responsable, estado y fecha de entrega.',
    },
    {
      serial: '05',
      title: 'Aprobación de compras',
      description: 'Define quién autoriza cada compra según el importe. El equipo puede consultar el estado y el motivo de cada decisión.',
    },
    {
      serial: '06',
      title: 'Reportes de gestión',
      description: 'Consolida datos de distintas áreas y revisa los indicadores sin preparar un archivo nuevo cada semana.',
    },
  ],
}

/** Qué conviene preparar antes de conversar. */
export const prepare = [
  {
    image: `${images}/arte-cuadrado-1.svg`,
    serial: '01',
    icon: 'fa fa-cogs',
    title: 'El proceso',
    description: 'El proceso que se quiere mejorar.',
  },
  {
    image: `${images}/arte-cuadrado-2.svg`,
    serial: '02',
    icon: 'fa fa-users',
    title: 'Las personas',
    description: 'Quién lo utiliza y qué herramientas usa hoy.',
  },
  {
    image: `${images}/arte-cuadrado-3.svg`,
    serial: '03',
    icon: 'fa fa-flag-checkered',
    title: 'El resultado',
    description: 'El resultado que se espera y para cuándo.',
  },
]

export const included = scope
