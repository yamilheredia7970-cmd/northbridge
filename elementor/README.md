# Northbridge → Elementor

Genera archivos JSON importables en Elementor a partir del hero en React.
Usa solo **Contenedores Flexbox** y widgets de **Elementor gratis** (Título, Botón, Divisor, Imagen):
sin shortcodes, sin HTML embebido y sin addons. Así todo se puede editar desde el panel.

## Estructura

```
elementor/
├── build.mjs              ← registra secciones y páginas, valida y escribe dist/
├── src/
│   ├── tokens.mjs         ← colores, fuentes y ancho máximo (copia de src/index.css)
│   ├── helpers.mjs        ← fábricas de container / widget / tipografía / espaciados
│   └── sections/hero.mjs  ← árbol del hero
├── dist/
│   ├── sections/hero.json ← importar e insertar donde quieras
│   └── pages/home.json    ← la Home completa (por ahora: solo el hero)
├── assets/                ← imagen del hero optimizada (WebP 60 KB / JPG 124 KB)
└── css/northbridge-optional.css
```

Los textos salen de `src/content/heroContent.ts`, el mismo archivo que usa React:
si cambias un texto ahí y vuelves a generar, el JSON se actualiza.

## Generar

```bash
npm run elementor:build
```

Los IDs son deterministas, así que el diff del JSON entre builds muestra solo lo que cambió.

## Importar en tu WordPress local

1. Elementor → Ajustes → Funciones: comprueba que **Contenedor Flexbox** esté activo (viene activo en instalaciones nuevas).
2. Medios → Añadir: sube `elementor/assets/northbridge-hero-office.webp` y escribe su texto alternativo
   (está en `heroContent.ts` → `media.alt`).
3. Plantillas → Plantillas guardadas → **Importar plantillas** → `dist/sections/hero.json`
   (o `dist/pages/home.json` para la página entera).
4. En la página: Editar con Elementor → icono de carpeta → *Mis plantillas* → **Insertar**.
5. Haz clic en la imagen y elige la que subiste en el paso 2.
6. Opcional: pega `css/northbridge-optional.css` en Apariencia → Personalizar → CSS adicional
   (proporciones exactas de la imagen, `text-wrap: balance` y foco visible en botones).

Recomendado: tema **Hello Elementor** y la plantilla de página *Elementor Ancho completo*.

### La imagen

Elementor descarga las imágenes del JSON al importar, pero WordPress bloquea las descargas desde
`localhost`/IPs privadas, por eso el JSON va sin URL y eliges la imagen tras importar (paso 5).
Si la alojas en una URL pública, puedes incrustarla:

```bash
HERO_IMAGE_URL=https://tu-dominio.com/hero.webp npm run elementor:build
```

## Qué cambia respecto al React

| React | Elementor |
|---|---|
| Panel lateral (servicios / formulario) al pulsar los botones | Los botones enlazan a `/services/` y `/contact/`. Ese panel será la página de Servicios y la de Contacto (o un Popup si usas Elementor Pro). |
| `aspect-ratio` 4/5 y 4/3 en la imagen | Alturas fijas por dispositivo (680 / 480 / 300 px). El CSS opcional restaura la proporción exacta. |
| Breakpoints `md` 768 / `lg` 1024 | Tablet ≤ 1024, móvil ≤ 767 de Elementor (equivalentes). |

En el Navegador de Elementor cada bloque tiene nombre (Hero, Columna texto, Botones…) y clases
`nb-hero__*` para estilos propios.

## Añadir una sección nueva

1. Crea `src/sections/<nombre>.mjs` exportando `build<Nombre>()` con `container()` y `widget()`.
2. Regístrala en `sections` dentro de `build.mjs` y añádela a la página en `pages`.
3. `npm run elementor:build` → importa `dist/sections/<nombre>.json`.

Usa una clave única por elemento (`'servicios:titulo'`…): de ella sale el ID.

## Siguiente paso recomendado

Cuando haya 3–4 secciones, conviene pasar los colores y fuentes a los **Estilos globales** del Kit
de Elementor y que el JSON los referencie: así un cambio de marca se hace en un solo lugar del panel.
