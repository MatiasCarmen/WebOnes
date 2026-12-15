export const portal = 'https://app.webones.dev/login'
export const company = 'WEBONES CONSULTORES EN SISTEMA Y SOFTWARE S.A.C.'
export const nav = [['inicio','Inicio'],['servicios','Servicios'],['soluciones','Soluciones'],['nosotros','Nosotros'],['contacto','Contacto']] as const
export const services = [
 ['Desarrollo de software','Aplicaciones web y sistemas a medida para gestionar las operaciones de tu empresa.','Definimos usuarios, permisos y tareas. Diseñamos las pantallas, desarrollamos el sistema y documentamos su uso.'],
 ['Automatización de procesos','Conectamos tus herramientas para evitar registros duplicados y tareas manuales.','Identificamos pasos repetitivos, definimos reglas y dejamos un registro de las excepciones para que tu equipo pueda revisarlas.'],
 ['Consultoría tecnológica','Evaluamos tus sistemas y te ayudamos a decidir qué mejorar, integrar o reemplazar.','Revisamos dependencias y riesgos. Entregamos un plan ordenado por impacto, esfuerzo y continuidad de la operación.']
] as const
export const solutions = [
 ['Gestión de pedidos','Reúne ventas y operaciones en un solo flujo. Cada pedido conserva su responsable, estado y fecha de entrega.',['Solicitud','Validación','Entrega']],
 ['Aprobación de compras','Define quién autoriza cada compra según el importe. El equipo puede consultar el estado y el motivo de cada decisión.',['Requisición','Aprobación','Orden de compra']],
 ['Reportes de gestión','Consolida datos de distintas áreas y revisa los indicadores sin preparar un archivo nuevo cada semana.',['Fuentes','Consolidación','Panel de control']]
] as const
// Publicar únicamente fichas autorizadas, con fuente y resultados comprobables.
export type Project = {title:string; scope:string; permissionRef:string; evidence:string}
export type Case = Project & {baseline:string; result:string; period:string}
export const portfolio: Project[] = []
export const cases: Case[] = []
