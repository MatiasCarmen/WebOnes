export const banner = {
  image: '/assets/images/webones/cabecera-2.svg',
  title: 'Blog',
  description: 'Automatización, chatbots y tecnología para empresas: lo que publicamos en LinkedIn.',
  page: 'Blog',
}

const post = (id: string, day: string, month: string, image: string, title: string) => ({
  url: `https://www.linkedin.com/feed/update/urn:li:activity:${id}/`,
  image: `/assets/images/blog/linkedin/${image}.jpg`,
  day,
  month,
  year: '2026',
  author: 'Web-OnesCorp',
  title,
})

/** Publicaciones de LinkedIn, de la más nueva a la más antigua. */
export const posts = [
  post('7542212568413573120', '25', 'Dic', 'navidad', 'Que esta Navidad nos encuentre unidos por lo más valioso'),
  post('7538588893177184256', '15', 'Dic', 'tareas-manuales', '¿Cuánto tiempo pierde tu equipo en tareas que un software podría hacer?'),
  post('7538226354140418048', '14', 'Dic', 'facturas', '¿Cuántas facturas digita tu equipo cada mes?'),
  post('7537139153575063554', '11', 'Dic', 'automatizacion-areas', 'La automatización ya no es exclusiva de las grandes industrias'),
  post('7536776739717562368', '10', 'Dic', 'robotica-articulo', 'Automatizar no es reemplazar personas'),
  post('7535689810733232128', '07', 'Dic', 'chatbots-carrusel', '¿Tu equipo está resolviendo problemas o respondiendo las mismas preguntas de siempre?'),
  post('7534240246033678336', '03', 'Dic', 'chatbots-24-7', '¿Tu empresa responde cuando los clientes lo necesitan?'),
  post('7533877652450050048', '02', 'Dic', 'chatbots-articulo', 'Un chatbot no reemplaza a tu equipo'),
  post('7530982347832246272', '24', 'Nov', 'blockchain', '¿Qué es realmente blockchain y cuándo vale la pena usarlo en una empresa?'),
]
