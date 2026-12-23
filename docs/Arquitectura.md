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

## Hardening de la v0.3.1

El 23 de diciembre de 2026 se verificó la base 35e99e7. El registro ofrecía Astro 7.5.3 y SVGO 4.1.0. SVGO aún pedía css-select 6 y css-what 7. La rama limita dos overrides a SVGO para usar css-select 7.0.0 y css-what 8.1.0. La resolución bloqueada utiliza domutils 4.1.2. Los cinco avisos originales son de compilación. La auditoría del nuevo lockfile devolvió cero avisos en esa fecha.

Las versiones mayores quedan fuera de los rangos declarados por SVGO. Una instalación limpia con scripts deshabilitados generó el mismo dist de la v0.3.0 byte por byte. La prueba de SVG verifica la aplicación de estilos con un selector compuesto. Mantener la revisión de SVG y CSS de entrada. Al cambiar Astro o SVGO, comprobar si ya admiten la cadena corregida, retirar los overrides en una copia y repetir npm ci, npm audit, npm ls, npm run licenses, npm run check, npm run build y npm test antes de adoptar el cambio.

El inventario de licencias contiene 343 entradas, incluidas variantes opcionales. El sitio distribuye Montserrat con su licencia OFL. El entorno de compilación contiene componentes con obligaciones LGPL y MPL. Revisar dichas obligaciones si se redistribuyen binarios o herramientas fuera del build estático.
