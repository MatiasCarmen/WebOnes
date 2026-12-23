# Validación v0.3.1

El flujo en ci/validacion.yml.disabled es una plantilla fuera de .github/workflows. Requiere decisión expresa antes de habilitarlo. Su único evento es workflow_dispatch. Usa permisos de lectura y no contiene pasos de despliegue. Los avisos altos y críticos de npm audit impiden que la comprobación final quede en verde.

## Laboratorio comparable

La comparación toma como referencia el commit 35e99e7 y la versión refinada de la misma rama. Compilar cada versión por separado con Node 24.23.0 y npm ci. Servir copias estáticas locales con la misma compresión gzip. Con Lighthouse 13.8.0 ejecutar cinco navegaciones de portada por versión y por perfil, alternando móvil predeterminado y escritorio con --preset=desktop. Usar procesos de Chrome independientes y esperar a que termine cada corrida. Comparar la mediana de cada métrica individual y conservar las muestras completas.

La v0.3.1 reserva la proporción del gráfico antes de cargarlo. Comprobar también la estabilidad con fuente retardada y el paso entre escenas mediante npm run qa. El modo de movimiento reducido debe conservar todos los controles.

El CLS excluye los eventos con entrada reciente. Cada ventana debe tener pausas inferiores a 1.000 ms y duración inferior a 5.000 ms desde el primer desplazamiento. Se toma el máximo acumulado entre ventanas. Ver [definición](https://web.dev/articles/cls) e [implementación de referencia](https://github.com/GoogleChrome/web-vitals/blob/main/src/lib/LayoutShiftManager.ts). Los casos frontera se prueban con npm test.

## Revisión y publicación

Evaluar las dos configuraciones de Lighthouse por separado. La directiva noindex es intencional. Comprobar también la navegación completa mediante teclado, lectores de pantalla y dispositivos físicos antes de aprobar accesibilidad. La aprobación de diseño y la revisión de seguridad son independientes de la etiqueta Git. No se publican capturas, datos de diagnóstico locales ni imágenes de marca restringidas en el repositorio.

## Revalidación de dependencias

Node 24.23.0 y npm 11.21.3 reproducen el lockfile con npm ci. El proyecto fija Astro 7.5.3. Sharp 0.35.6 queda resuelto por el lockfile y esbuild sale del árbol. Para repetir la auditoría completa, usar npm audit --json y comprobar también el código de salida de npm audit --audit-level=high. La resolución corregida y las condiciones para retirar los overrides están en [Arquitectura](Arquitectura.md).

La edición pública conserva el icono provisional y la fuente Montserrat con su licencia OFL. Las ilustraciones, identificadores visuales y animaciones del código se generaron para el proyecto. Los originales corporativos y las evidencias del equipo se mantienen fuera de GitHub. La plantilla de CI sigue en docs/ci.

El menú móvil usa details y summary nativos. Con JavaScript desactivado se abre mediante teclado. Con JavaScript activo Escape devuelve el foco al control. Verificar el signo del menú en colores forzados claros y oscuros, el orden de lectura de Automatización, el foco visible y la expansión de los diagramas con teclado.
