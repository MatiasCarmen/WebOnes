import { work } from './shared'

const images = '/assets/images/webones'

export const banner = {
  image: `${images}/cabecera-1.svg`,
  title: 'Ponemos la ingeniería al servicio del negocio',
  description: 'Somos una consultora de ingeniería de sistemas y desarrollo de software.',
  page: 'Nosotros',
}

export const about = {
  image: `${images}/fondo-corrientes.svg`,
  title: 'Empezamos por escuchar a quienes usan las herramientas a diario',
  description:
    'Buscamos entender dónde se pierde tiempo o información. Antes de desarrollar, acordamos qué debe cambiar, cómo probarlo y quién se hará cargo del sistema.',
}

export const whatWeDo = { title: 'Servicios', work, subtitle: '', description: '' }

export const method = {
  title: 'Cómo trabajamos',
  steps: [
    {
      day: '01',
      month: 'Criterio',
      group: 'Trabajo',
      title: 'Entender',
      description: 'Entender el proceso antes de proponer una herramienta.',
    },
    {
      day: '01',
      month: 'Paso',
      group: 'Cotización',
      title: 'Preparar',
      description: 'Describe el proceso, sus usuarios y el cambio esperado.',
    },
    {
      day: '02',
      month: 'Criterio',
      group: 'Trabajo',
      title: 'Acordar',
      description: 'Acordar el alcance y cómo revisar el resultado.',
    },
    {
      day: '02',
      month: 'Paso',
      group: 'Cotización',
      title: 'Revisar',
      description: 'El equipo revisa el alcance y las condiciones del trabajo.',
    },
    {
      day: '03',
      month: 'Criterio',
      group: 'Trabajo',
      title: 'Documentar',
      description: 'Documentar el uso y la responsabilidad sobre el sistema.',
    },
    {
      day: '03',
      month: 'Paso',
      group: 'Cotización',
      title: 'Proponer',
      description: 'Tras confirmar el alcance, se comparte una propuesta.',
    },
  ],
}

export const solutions = {
  title: 'Soluciones',
  title2: 'Procesos',
  items: [
    { image: `${images}/solucion-1-3.svg`, name: 'Gestión de pedidos', role: 'Solicitud · Validación · Entrega' },
    { image: `${images}/solucion-2-2.svg`, name: 'Aprobación de compras', role: 'Requisición · Aprobación · Orden de compra' },
    { image: `${images}/solucion-3-1.svg`, name: 'Reportes de gestión', role: 'Fuentes · Consolidación · Panel de control' },
  ],
}

const notes = [
  ['Desarrollo de software', ['Alcance', 'Acordamos usuarios y tareas.'], ['Diseño', 'Probamos el recorrido principal.'], ['Entrega', 'Entregamos sistema y documentación.']],
  ['Automatización', ['Entrada', 'Identificamos datos de entrada.'], ['Regla', 'Aplicamos reglas acordadas.'], ['Excepción', 'Guardamos casos para revisión.']],
  ['Consultoría', ['Diagnóstico', 'Revisamos sistemas y dependencias.'], ['Prioridad', 'Ordenamos riesgos e impacto.'], ['Plan', 'Definimos siguientes pasos.']],
] as const

export const workSteps = {
  title: 'Pasos de trabajo',
  items: notes.flatMap(([service, ...steps], i) =>
    steps.map(([name, text]) => ({ image: `${images}/icono-${i + 1}.svg`, role: service, name, text })),
  ),
}
