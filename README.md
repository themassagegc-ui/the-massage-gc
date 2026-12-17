# THE MASSAGE GC

Web de THE MASSAGE GC (Arguineguín, Gran Canaria): Astro 7 + Tailwind CSS 4.
Inglés por defecto en `/` y versiones en `/es/`, `/de/`, `/it/`, `/no/` y `/sv/`.

## Comandos

```sh
pnpm install
pnpm dev      # servidor local en http://localhost:4321
pnpm build    # genera dist/
pnpm preview  # previsualiza el build
```

## Despliegue en Cloudflare Pages

- Build command: `pnpm build`
- Build output directory: `dist`
- Node: el indicado en `.node-version` (`22.23.4`, mínimo de Astro 7)
- Variable de entorno `SITE_URL`: URL pública final (ej. `https://themassagc.com`).
  Se usa en canonical, hreflang, sitemap.xml, robots.txt, Open Graph y JSON-LD.
  Si no se define, se usa `https://the-massage-gc.pages.dev` como valor por defecto.

## SEO y rendimiento

- `src/pages/sitemap.xml.ts` y `src/pages/robots.txt.ts` generan sitemap con
  alternates hreflang (en, es, de, it, nb, sv + x-default) y robots.txt.
- `src/layouts/Layout.astro`: title/description por idioma, canonical,
  hreflang, Open Graph + Twitter Card (`public/og-image.jpg`), robots,
  preload de fuentes y JSON-LD (`HealthAndBeautyBusiness` con horario,
  reseñas individuales y catálogo de packs con precios). Sin `aggregateRating`
  ni recuento de reseñas hasta que se quiera publicar una cifra estable: un
  `AggregateRating` sin `reviewCount`/`ratingCount` no es válido para Google.
- `public/_headers`: caché inmutable para `/_astro/*` y cabeceras de seguridad
  (Cloudflare Pages las aplica automáticamente).
- Fuentes autoalojadas con `@fontsource` (sin peticiones a Google Fonts).
- Imágenes optimizadas con `astro:assets` (`<Image>`): WebP responsive con
  `srcset`/`sizes`; la foto del hero con `priority`/`fetchpriority="high"`.
- Mapa: fachada ligera; Google Maps solo se carga al pulsar «Abrir mapa
  interactivo» (0 peticiones externas en la carga inicial).
- `404.html` con `noindex` incluida.

## Dónde se edita cada cosa

- **Packs de masaje, precios y duraciones** → `src/data/treatments.ts`. Es la única
  fuente para los packs: añade, quita o edita objetos del array y la web los
  ordena sola de mayor a menor precio. Los de precio más alto reciben
  automáticamente el estilo y la etiqueta «Premium» (si cambias el precio, el
  resaltado se mueve solo). Cada pack lleva sus textos en los 6 idiomas en
  `copy`.
- **Textos de la web por idioma** → `src/i18n/en.ts`, `es.ts`, `de.ts`, `it.ts`,
  `no.ts`, `sv.ts`. Todos siguen la estructura de `src/i18n/types.ts`.
- **Reseñas reales de Google** (traducidas) → `src/data/reviews.ts`.
- **Teléfono, dirección, reserva, mapa, valoración de Google** → `src/data/site.ts`.
- **Horario visible** → `location.hours` en cada archivo de `src/i18n/`; el
  horario para SEO/JSON-LD está en `openingHours` de `src/data/site.ts`.
- **Estilos y tokens** → `src/styles/global.css` (`@theme`) y clases de Tailwind
  en los componentes. El sistema de animaciones al hacer scroll está en
  `global.css` + el script de `src/layouts/Layout.astro` (`data-reveal`).

## Estructura

- `src/pages/index.astro` (inglés) y `src/pages/[lang].astro` (resto de idiomas).
- `src/components/HomePage.astro` monta todas las secciones.
- `src/components/`: `Nav` (menú móvil + selector de idioma), `Hero`, `About`,
  `Treatments` (packs dinámicos), `Experience`, `Gallery` (con lightbox),
  `Reviews`, `Location` (mapa Google), `Booking`, `Footer`, `WhatsAppFloat`,
  `Button`, `FramedPhoto`, `Stars`.
- `src/assets/`: las 5 fotos originales (las otras 2 de la galería reutilizan
  las de héroe y about).
