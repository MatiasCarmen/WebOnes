# WebOnes Apocalipsis v0.2.1

Sitio corporativo estático de WebOnes. Visual Evolution incorpora el símbolo de encendido con filamentos, tres escenas manuales, gestos táctiles, navegación fija y entradas progresivas.

## Desarrollo local

Entorno de referencia con Node.js 24.23.0 y npm 11.21.3. Desde la raíz del proyecto, ejecutar en orden

```sh
export ASTRO_TELEMETRY_DISABLED=1
npm ci
npm run check
npm run build
npm test
npm run licenses
npm run preview
```

Abrir http://127.0.0.1:4322/. Para editar, detener la vista previa y usar `npm run dev`. El portal empresarial aparece como enlace externo. Contacto permite copiar una guía sin recopilar datos.

## Pruebas opcionales

Con la vista previa activa, ejecutar `npm run qa` y `node tests/lab.mjs` desde otra terminal. Requieren Playwright y Chrome externos. Configurar PLAYWRIGHT_PATH con la ruta absoluta al módulo index.mjs y CHROME_PATH con el ejecutable. La prueba de copia usa el portapapeles del navegador de prueba. Las evidencias se generan localmente y no se versionan.

## Alcance de esta edición

La marca aparece como texto y el icono es provisional. Las piezas corporativas de distribución restringida y las imágenes sociales se mantienen fuera del repositorio. La vista previa conserva noindex. No hay flujo de publicación. No habilitar despliegues sin revisión independiente.

[Arquitectura y licencias](docs/Arquitectura.md) · [Registro de dependencias](docs/licencias.tsv)

[Validación de CLS, perfiles y CI inactiva](docs/Validacion.md)
