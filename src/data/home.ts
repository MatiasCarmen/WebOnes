import { scope, work } from './shared'

const images = '/assets/images/webones'

export const about = {
  title: 'Nosotros',
  subtitle: 'WebOnes, desde Perú',
  description:
    'Somos una consultora de ingeniería de sistemas y desarrollo de software. Trabajamos con quienes usan las herramientas a diario para entender dónde se pierde tiempo o información.',
  images: ['arte-1', 'arte-2', 'arte-3', 'arte-4'].map((name) => `${images}/${name}.svg`),
}

export const whatWeDo = {
  title: 'Servicios',
  work,
  subtitle: 'Primero entendemos el proceso.',
  description:
    'Antes de desarrollar, acordamos qué debe cambiar, cómo probarlo y quién se hará cargo del sistema.',
}

export const stats = {
  title: 'En cifras',
  items: [
    { count: 2026, title: 'Año de fundación' },
    { count: 3, title: 'Áreas de servicio' },
    { count: 3, title: 'Soluciones de ejemplo' },
    { count: 3, title: 'Pasos para cotizar' },
  ],
}

export const principles = {
  title: 'Criterios',
  items: [
    {
      image: `${images}/icono-1.svg`,
      name: 'Entender',
      role: 'Criterio 01',
      quote: 'Entender el proceso antes de proponer una herramienta.',
    },
    {
      image: `${images}/icono-2.svg`,
      name: 'Acordar',
      role: 'Criterio 02',
      quote: 'Acordar el alcance y cómo revisar el resultado.',
    },
    {
      image: `${images}/icono-3.svg`,
      name: 'Documentar',
      role: 'Criterio 03',
      quote: 'Documentar el uso y la responsabilidad sobre el sistema.',
    },
  ],
}

export const services = {
  title: 'Qué hacemos',
  title2: 'Servicios',
  services: [
    {
      serial: '01',
      icon: 'fa fa-code',
      title: 'Desarrollo de software',
      description: 'Aplicaciones web y sistemas a medida para gestionar las operaciones de tu empresa.',
    },
    {
      serial: '02',
      icon: 'fa fa-cogs',
      title: 'Automatización',
      description: 'Conectamos tus herramientas para evitar registros duplicados y tareas manuales.',
    },
    {
      serial: '03',
      icon: 'fa fa-compass',
      title: 'Consultoría tecnológica',
      description: 'Evaluamos tus sistemas y te ayudamos a decidir qué mejorar, integrar o reemplazar.',
    },
    {
      serial: '04',
      icon: 'fa fa-shopping-basket',
      title: 'Gestión de pedidos',
      description: 'Reúne ventas y operaciones en un solo flujo, con responsable, estado y fecha de entrega.',
    },
    {
      serial: '05',
      icon: 'fa fa-check-square-o',
      title: 'Aprobación de compras',
      description: 'Define quién autoriza cada compra según el importe y consulta el motivo de cada decisión.',
    },
    {
      serial: '06',
      icon: 'fa fa-bar-chart',
      title: 'Reportes de gestión',
      description: 'Consolida datos de distintas áreas y revisa los indicadores sin preparar un archivo cada semana.',
    },
  ],
}

const solutions = [
  { id: 'pedidos', name: 'Gestión de pedidos', steps: ['Solicitud', 'Validación', 'Entrega'] },
  { id: 'compras', name: 'Aprobación de compras', steps: ['Requisición', 'Aprobación', 'Orden de compra'] },
  { id: 'reportes', name: 'Reportes de gestión', steps: ['Fuentes', 'Consolidación', 'Panel de control'] },
]

export const projects = {
  title: 'Soluciones',
  filters: [{ id: 'all', label: 'Todas' }, ...solutions.map(({ id, name }) => ({ id, label: name }))],
  projects: solutions.flatMap((solution, s) =>
    solution.steps.map((step, p) => ({
      category: solution.id,
      title: step,
      place: `${solution.name} · Paso ${p + 1}`,
      image: `${images}/solucion-${s + 1}-${p + 1}.svg`,
    })),
  ),
}

export const included = { title: 'Qué incluye', title2: 'Alcance', items: scope }

export const steps = {
  title: 'Cómo cotizamos',
  items: [
    {
      image: `${images}/servicio-vertical-1.svg`,
      name: 'Preparar',
      role: 'Describe el proceso, sus usuarios y el cambio esperado.',
    },
    {
      image: `${images}/servicio-vertical-3.svg`,
      name: 'Revisar',
      role: 'El equipo revisa el alcance y las condiciones del trabajo.',
    },
    {
      image: `${images}/servicio-vertical-2.svg`,
      name: 'Proponer',
      role: 'Tras confirmar el alcance, se comparte una propuesta.',
    },
  ],
}
