/** Datos generales del sitio: cambia aquí el correo, las redes y la ubicación. */
export const site = {
  name: 'WebOnes',
  company: 'WEBONES CONSULTORES EN SISTEMA Y SOFTWARE S.A.C.',
  email: 'web.onescorp@gmail.com',
  location: 'Perú',
  about: 'Somos una consultora de ingeniería de sistemas y desarrollo de software.',
  copyright: '© 2026 WEBONES CONSULTORES EN SISTEMA Y SOFTWARE S.A.C. · Perú',
  /** Mapa de Contacto: una dirección o "latitud,longitud", y el nivel de zoom. */
  map: { query: 'Perú', zoom: 5 },
}

/** Redes sociales, en el orden en que se muestran. */
export const networks = [
  { icon: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/company/web-onescorp-s-a-c/' },
  // PENDIENTE: poner aquí los enlaces de las páginas de WebOnes.
  { icon: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/' },
  { icon: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/' },
]

export const navigation = [
  { to: '/', label: 'Inicio' },
  { to: '/about', label: 'Nosotros' },
  { to: '/services', label: 'Servicios' },
  { to: '/blog', label: 'Blog' },
  { to: '/faq', label: 'Preguntas' },
  { to: '/contact', label: 'Contacto' },
]
