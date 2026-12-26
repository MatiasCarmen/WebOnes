import type { SubmitEvent } from 'react'
import { site } from '../data/site'

/**
 * El sitio no tiene servidor: al enviar un formulario se abre el correo
 * de la persona con el mensaje ya escrito para WebOnes.
 */
export function openMail(event: SubmitEvent<HTMLFormElement>, subject: string) {
  event.preventDefault()
  const fields = [...new FormData(event.currentTarget)]
  const body = fields.map(([name, value]) => `${name}: ${value}`).join('\n')
  window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
