# Arquitectura y procedencia

Astro genera rutas para portada, servicios, tres fichas de servicio, soluciones, proyectos, nosotros, contacto y 404. TypeScript estricto valida los componentes. Los tokens y reglas adaptables residen en src/styles. Los datos de servicios y soluciones se mantienen en src/data/site.ts. El sitio carece de backend, base de datos y scripts de seguimiento.

Las ilustraciones se generan con SVG y CSS propios. La configuración de Vercel deshabilita el despliegue automático por Git. El repositorio entrega pruebas locales sin flujos automáticos en esta rama. No se incluyen credenciales ni se necesitan variables secretas.

## Dependencias directas

| Paquete | Versión | Licencia declarada |
|---|---|---|
| astro | 7.5.3 | MIT |
| @astrojs/check | 0.9.12 | MIT |
| typescript | 5.9.3 | Apache-2.0 |
| @fontsource-variable/montserrat | 5.3.1 | OFL-1.1 |

El archivo public/Montserrat-LICENSE.txt acompaña a la fuente servida localmente. El comando npm run licenses reconstruye licencias.tsv a partir del lockfile y exige integridad, registro npm y licencia declarada. La lista incluye dependencias opcionales para distintas plataformas. No distribuir node_modules. Las licencias de los paquetes no conceden derechos sobre las marcas ni sobre el resto del proyecto.

## Validación

Comprobar navegación, menú móvil nativo, estado de encendido, teclado, movimiento reducido y página 404. La cabecera tiene un slot vacío para una posible integración futura de portal; no se publica un enlace. `npm test` valida HTML, metadatos por ruta, la ausencia de formularios y los presupuestos de 30 KiB de JavaScript y 40 KiB de CSS con gzip. `npm run qa` valida acciones y errores de Chrome en loopback. Las medidas de laboratorio sobre loopback no equivalen a datos de campo ni a conformidad WCAG.
