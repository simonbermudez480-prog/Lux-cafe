# Lux Café · Sitio web

Landing page moderna para **Lux Café**, cafetería de especialidad en Bello Monte, Caracas (Venezuela). Construida con Next.js 16, TypeScript, Tailwind CSS 4 y Framer Motion. Lista para desplegar en Vercel.

---

## Stack

- **Framework**: Next.js 16 (App Router) + TypeScript 5
- **Estilos**: Tailwind CSS 4 + variables CSS de marca
- **UI**: shadcn/ui + Lucide icons
- **Animaciones**: Framer Motion + IntersectionObserver reveal-on-scroll
- **Fuentes**: Playfair Display (display), Inter (body), Cormorant Garamond (script)
- **Sin base de datos**: sitio 100% estático, ideal para Vercel

## Identidad de marca

| Token | Valor | Uso |
|-------|-------|-----|
| Espresso | `oklch(0.22 0.02 50)` — `#2B1B14` aprox. | Fondo oscuro, textos primarios |
| Caramelo / Oro | `oklch(0.78 0.13 75)` — `#D4A537` aprox. | Acentos, CTAs, bordes |
| Crema | `oklch(0.97 0.012 80)` — `#FAF6F0` aprox. | Fondos claros |

## Secciones

1. **Hero** — fullscreen con imagen, marca, tagline y CTAs (ver carta / cómo llegar)
2. **Historia** — presentación del café + 3 pilares (granos, hecho al momento, Bello Monte)
3. **Carta** — menú interactivo con 3 categorías (Café de autor / Desayunos / Para acompañar)
4. **Galería** — grid masonry con 6 imágenes del café, comida y barista
5. **Experiencia** — 6 servicios (especialidad, desayunos, dine-in, para llevar, delivery, drive-through) + métodos de pago
6. **Visítanos** — Google Maps embed + horarios de la semana (con highlight "Hoy") + contacto (teléfono, WhatsApp, cómo llegar)
7. **Opiniones** — 3 reseñas reales (Google + GuiaPana) con rating global 4.7
8. **Instagram CTA** — strip de 5 fotos + botón seguir a `@luxcafe_ccs`
9. **Footer** — marca, navegación, contacto, horario, copyright

## Datos del café

```text
Lux Café
Calle Baldo, esquina Av. Casanova, Bello Monte
Caracas 1010, Distrito Capital, Venezuela
+58 412-3157130

Horario:
  Lun–Vie:  6:30 am – 8:00 pm
  Sábado:   7:00 am – 7:00 pm
  Domingo:  8:00 am – 5:00 pm

Instagram:  @luxcafe_ccs
Rating:     4.7 ★ (Google Maps)
```

## Estructura del proyecto

```text
src/
├── app/
│   ├── globals.css          # Tailwind + paleta de marca + utilidades (.bg-paper, .bg-espresso, .lux-glass, .reveal, animaciones)
│   ├── layout.tsx           # Fuentes (Playfair + Inter + Cormorant) + metadata SEO + noscript fallback
│   └── page.tsx             # Página única que ensambla todas las secciones
├── components/
│   ├── site/
│   │   ├── navbar.tsx           # Sticky header con scroll state + menú móvil
│   │   ├── hero.tsx             # Hero fullscreen + marquee de productos
│   │   ├── about.tsx            # Historia + 3 pilares + collage de imágenes
│   │   ├── menu-section.tsx     # Carta con tabs interactivos
│   │   ├── gallery.tsx          # Grid masonry responsive
│   │   ├── experience.tsx       # Servicios + métodos de pago
│   │   ├── visit.tsx            # Mapa + horarios + contacto
│   │   ├── testimonials.tsx     # Reseñas + rating global
│   │   ├── instagram-cta.tsx    # Strip de fotos + CTA Instagram
│   │   ├── footer.tsx           # Footer completo
│   │   └── reveal.tsx           # Wrapper reveal-on-scroll
│   └── ui/                  # shadcn/ui components
├── hooks/
│   └── use-reveal.ts        # Hook IntersectionObserver (sin hydration mismatch)
└── lib/
    └── cafe-data.ts         # Fuente única de contenido (CAFE, HOURS, MENU, SERVICES, TESTIMONIALS, GALLERY)

public/
└── favicon.svg              # Favicon con la "L" de Lux
```

## Cómo editar el contenido

Toda la información del café vive en **`src/lib/cafe-data.ts`**. Para actualizar precios, horarios, reseñas o imágenes, edita ese archivo. No necesitas tocar los componentes.

## Despliegue en Vercel

### Opción A — Git (recomendado)

1. Sube este proyecto a un repositorio de GitHub / GitLab / Bitbucket.
2. Entra a [vercel.com/new](https://vercel.com/new) e importa el repo.
3. Vercel detecta Next.js automáticamente. No hace falta configurar nada.
4. Pulsa **Deploy**. En ~1 minuto tendrás una URL `https://lux-cafe.vercel.app`.

### Opción B — Vercel CLI

```bash
npm i -g vercel
cd lux-cafe
vercel          # preview
vercel --prod   # producción
```

### Variables de entorno

No se requiere ninguna variable de entorno. El sitio es 100% estático.

## Desarrollo local

```bash
bun install
bun run dev      # http://localhost:3000
bun run lint     # ESLint
```

## Notas

- Las imágenes se cargan desde un CDN externo (`sfile.chatglm.cn`). Para producción convendría reemplazarlas con fotos reales del café alojadas en Vercel Blob o similar.
- El iframe de Google Maps usa `output=embed` (sin API key). Funciona sin coste.
- Los precios en la carta son indicativos (`$` / `$$`) y se pueden ajustar en `cafe-data.ts`.

---

Hecho con café en Caracas.
