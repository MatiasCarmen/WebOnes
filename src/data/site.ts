/** Datos generales del sitio: cambia aquí el correo, los teléfonos y las direcciones. */
export const site = {
  name: 'WebOnes',
  email: 'web.onescorp@gmail.com',
  header: {
    phone: '(075) 123-7654',
    address: '201 Liverpool Street, Suite 721, London',
  },
  contactPage: {
    phone: '(123) 456-78910',
    address: '09, Martin Street B190 Polo Alto, San Francisco',
  },
  footer: {
    about:
      '7X Theme is a html template for interior and architecture purpose. Today we can tell you, thanks to your passion.',
    address: '756 Livingston Street, Brooklyn, NY 11201, United State',
    phones: ['(+298) 012-3456-789', '(+298) 146-6543-480'],
    copyright: '© 2022 Your Company. Designed By 7xtheme.',
  },
  /** Punto del mapa de Contacto: "latitud,longitud" o una dirección. */
  mapQuery: '37.421995,-122.084092',
}

export const navigation = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About us' },
  { to: '/services', label: 'Services' },
  { to: '/blog', label: 'Blog' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact us' },
]
