# Structure · Museo Digital — Handoff (2026-11-10)

Experiencia inmersiva tipo museo digital con las 85 fotos de la galería. **No publicada** (sin push). Página `noindex`, no enlazada en el menú ni el sitemap.

## Qué es
`museo-structure.html` — recorrido cinematográfico que se despliega al hacer scroll:
- **Portada** oscura con grano de película, título serif "Museo Digital" y pista de scroll.
- **5 salas** (una por categoría), cada una con: fondo de galería, número + título + **texto curatorial didáctico**, y las fotos como **obras enmarcadas** (paspartú crema, sombra) que aparecen con movimiento al entrar en pantalla.
  1. El local · 2. La gente · 3. El oficio · 4. El detalle · 5. El ritual y el resultado.
- **Cierre** con CTA a reservar.
- **Movimiento:** reveals al hacer scroll (IntersectionObserver), parallax suave en los fondos, barra de progreso, hover con elevación, **lightbox** con zoom y navegación por teclado (←/→/Esc). Respeta `prefers-reduced-motion`.

## Fondos (Higgsfield)
7 fondos de sala de museo generados con **Soul Location** (Higgsfield) — hall de entrada, 5 salas temáticas y cierre. Coste: ~1 crédito c/u (de 193 disponibles).

**Importante:** los fondos se cargan **directamente desde el CDN de Higgsfield** (`d8j0ntlcm91z4.cloudfront.net/...`). No pude autoalojarlos: el sandbox tiene el CDN fuera de su allowlist de red, así que ni `curl` ni `web_fetch` pudieron bajar los PNG. Consecuencias:
- En tu navegador y en el sitio desplegado **cargan sin problema**.
- Cada sala tiene un **degradado oscuro de respaldo**, así que si un fondo fallara, el diseño se mantiene.
- Para autoalojarlos (recomendado a futuro): descarga los 7 PNG desde esas URLs y los sustituimos por `galeria/museo-bg/*.webp`. Si me pasas los archivos, lo dejo autoalojado y optimizado.

## Cómo verlo
El panel de preview no carga web, así que ahí los fondos salen como degradado. Para la experiencia real:
- Servidor local desde esta carpeta: `python -m http.server 8080` → `http://localhost:8080/museo-structure.html`
- O preview de Vercel.

Link (tras desplegar): `https://www.structuremenstudio.com/museo-structure.html`

## Pendiente / decisiones tuyas
- ¿Publicarla? (hoy es `noindex` y oculta). Puede ser un link especial o enlazarse desde la web.
- Autoalojar los 7 fondos (ver arriba).
- Borrar temporal `_museo_qa.html` (el sandbox no me dejó por permisos).

## Reutiliza
Las mismas 85 fotos ya optimizadas en `galeria/img/` y el catálogo `galeria/catalog.json` (compartidos con la galería de curaduría `galeria-curaduria-s4t9x.html`).
