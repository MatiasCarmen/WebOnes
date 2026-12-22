# Validación v0.2.1

El flujo en ci/validacion.yml.disabled es una plantilla fuera de .github/workflows. Requiere decisión expresa antes de habilitarlo. Su único evento es workflow_dispatch. Usa permisos de lectura y no contiene pasos de despliegue. Los avisos altos y críticos de npm audit impiden que la comprobación final quede en verde.

## Laboratorio comparable

Usar compilaciones estáticas con el mismo servidor y las mismas piezas de marca en ambas versiones. Para repetir la medición en la edición pública, compilar por separado las etiquetas y servirlas en dos puertos de loopback. Es necesario disponer de Chrome y Playwright en el equipo de pruebas. Con PLAYWRIGHT_PATH y CHROME_PATH configurados según README, desde v0.2.1 ejecutar

```sh
PORT=4520 COMPARE_PORT=4521 node tests/lab.mjs
```

El primer puerto corresponde a v0.2.0 y el segundo a v0.2.1. Omitir COMPARE_PORT para una única versión. Se abren contextos nuevos, caché desactivada, cinco repeticiones por perfil y orden alternado. El perfil móvil usa un viewport de 390 × 844, CPU 4×, latencia de 150 ms y 1.600/750 kbps. Escritorio usa 1440 × 960 sin limitación. Se espera la carga de las fuentes y se observan 5,5 segundos más. La salida local evidencias/laboratorio.json conserva cada desplazamiento y el último candidato a LCP. Las muestras de loopback no sustituyen a mediciones de campo.

El CLS excluye los eventos con entrada reciente. Cada ventana debe tener pausas inferiores a 1.000 ms y duración inferior a 5.000 ms desde el primer desplazamiento. Se toma el máximo acumulado entre ventanas. Ver [definición](https://web.dev/articles/cls) e [implementación de referencia](https://github.com/GoogleChrome/web-vitals/blob/main/src/lib/LayoutShiftManager.ts). Los casos frontera se prueban con npm test.

## Revisión y publicación

Evaluar las dos configuraciones de Lighthouse por separado. La directiva noindex es intencional. Comprobar también la navegación completa mediante teclado, lectores de pantalla y dispositivos físicos antes de aprobar accesibilidad. La aprobación de diseño y la revisión de seguridad son independientes de la etiqueta Git. No se publican capturas, datos de diagnóstico locales ni imágenes de marca restringidas en el repositorio.

## Revalidación de dependencias

Node 24.23.0 y npm 11.21.3 reproducen el lockfile con npm ci. El proyecto fija Astro 7.5.3. Sharp 0.35.6 queda resuelto por el lockfile y esbuild sale del árbol. Para repetir la auditoría completa, usar npm audit --json y comprobar también el código de salida de npm audit --audit-level=high. Los avisos moderados de css-what siguen presentes a través de SVGO y css-select. La versión corregida de css-what queda fuera del rango de las versiones instaladas, de modo que la adopción se difiere hasta disponer de una cadena compatible y probada.

La edición pública conserva el icono provisional y la fuente Montserrat con su licencia OFL. Las ilustraciones, identificadores visuales y animaciones del código se generaron para el proyecto. Los originales corporativos y las evidencias del equipo se mantienen fuera de GitHub. La plantilla de CI sigue en docs/ci.

El menú móvil adopta su estado inicial antes de dibujar la cabecera. Con JavaScript desactivado los enlaces permanecen visibles. Esta comprobación se incluye en npm run qa. La corrección responde a un desplazamiento observado del elemento main cuando la cabecera pasaba de 162 a 71 px.
