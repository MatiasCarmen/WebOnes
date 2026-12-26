# WebOnes (React + Vite)

Versión en React de la web, portada desde el proyecto Angular de la rama `main`.

## Uso

Requiere Node 20.19+ o 22.12+.

```bash
npm install
npm run dev      # http://localhost:5173, se actualiza al guardar
npm run build    # genera dist/
npm run preview  # sirve dist/
npm run lint
```

## Dónde está cada cosa

- `src/data/`: textos, imágenes y enlaces. Es lo que hay que editar para cambiar el contenido. El correo y las redes están en `site.ts`; las publicaciones del blog, en `blog.ts`.
- `src/pages/`: Home, About, Services, Blog, Faq, Contact y la página 404.
- `src/sections/`: los bloques que forman las páginas.
- `src/components/`: encabezado, pie, carrusel, visor de imágenes, acordeón, etc.
- `src/styles/theme.css`: estilos originales de la plantilla.
- `src/styles/animations.css`: animaciones que antes hacían jQuery y sus plugins.
- `public/assets/images/webones/`: fondos y dibujos SVG de la marca.
- `public/assets/images/blog/linkedin/`: imágenes de las publicaciones de LinkedIn.

## A tener en cuenta

- Los formularios abren el programa de correo del visitante; no hay servidor que reciba los mensajes.
- Al publicar, el servidor debe devolver `index.html` en cualquier ruta (`/about`, `/blog`...).

## Marca

Los colores y la letra salen de `src/styles/brand.css`. Los logos son los SVG `webones-*` de `public/assets/images/`.

## Publicar una entrada en el blog

El blog no se conecta solo a LinkedIn. Para añadir una publicación, guarda su imagen en `public/assets/images/blog/linkedin/` y agrega una línea `post(...)` al principio de la lista de `src/data/blog.ts`, con el número que aparece en el enlace de la publicación (`urn:li:activity:NÚMERO`).
