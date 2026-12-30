# MOCHERITO — Taberna Criolla

Sitio web **multipágina** de Mocherito. Cada sección es una página independiente con su propia
carpeta y su propia ruta, manteniendo una identidad visual única (paleta corporativa, tipografía
Omiwa, patrón de ajíes, sistema de botones y animaciones).

> Stack: HTML + CSS + JavaScript vanilla (sin framework ni bundler). Se conserva el diseño, las
> animaciones y el efecto de apertura originales, ahora organizados de forma modular.

---

## Cómo ejecutar

Como el sitio usa rutas por carpeta (`/nosotros/`, `/carta/`…) y componentes inyectados por
JavaScript, **se recomienda servirlo con un servidor local** (abrir `index.html` con doble clic
puede romper la navegación entre carpetas).

Con Python (ya instalado en la mayoría de equipos):

```powershell
cd e:\mocherito
python -m http.server 5173
```

Luego abre <http://localhost:5173/>.

Con Node.js (alternativa):

```powershell
npx serve . -l 5173
```

---

## Rutas del sitio

| Página          | URL               | Archivo                        |
| --------------- | ----------------- | ------------------------------ |
| Inicio          | `/`               | `index.html`                   |
| Nosotros        | `/nosotros/`      | `nosotros/index.html`          |
| Carta           | `/carta/`         | `carta/index.html`             |
| Especialidades  | `/especialidades/`| `especialidades/index.html`    |
| Galería         | `/galeria/`       | `galeria/index.html`           |
| Experiencia     | `/experiencia/`   | `experiencia/index.html`       |
| Reservaciones   | `/reservaciones/` | `reservaciones/index.html`     |
| Contacto        | `/contacto/`      | `contacto/index.html`          |
| No encontrada   | —                 | `404.html`                     |

Todas comparten el mismo **Header** y **Footer**, que se generan una sola vez desde
`js/partials.js` (no se duplican en cada página).

---

## Estructura

```text
mocherito/
├── index.html                 portada (Inicio) + efecto de apertura
├── 404.html                   página no encontrada
├── _redirects                 fallback 404 para hosting estático
│
├── nosotros/index.html
├── carta/index.html
├── especialidades/index.html
├── galeria/index.html
├── experiencia/index.html
├── reservaciones/index.html
├── contacto/index.html
│
├── assets/
│   ├── brand/logo.png         logotipo oficial
│   ├── fonts/Omiwa.otf        tipografía de marca
│   └── moche logo.png         archivo fuente original
│
├── styles/                    CSS modular
│   ├── variables.css          paleta, tipografía, patrón de ajíes
│   ├── typography.css
│   ├── base.css               reset, botones, reveals, transiciones
│   ├── header.css             cabecera, wordmark, menú móvil
│   ├── intro.css              escena de apertura + portada
│   ├── sections.css           secciones y componentes compartidos
│   ├── pages.css              estilos específicos de páginas internas
│   └── responsive.css         breakpoints y reduced-motion
│
└── js/
    ├── data/
    │   ├── business.js        DATOS DEL NEGOCIO (configurables)
    │   └── menu.js            CARTA (categorías y platos)
    ├── partials.js            Header + Footer compartidos
    ├── core.js                sonido, navegación, reveals, transiciones
    ├── intro.js               efecto de apertura (solo portada)
    ├── carta.js               render + filtros de la carta
    ├── galeria.js             filtros + visor (lightbox)
    ├── reservaciones.js       validación + envío por WhatsApp/correo
    └── business-info.js       rellena teléfono, dirección, horarios, mapa, redes
```

---

## Configuración de datos (sin tocar el diseño)

- **Datos del negocio** → `js/data/business.js`
  Dirección, teléfono, correo, WhatsApp, horarios, mapa y redes sociales.
  Déjalos con tus datos reales. Si `whatsapp` queda vacío, el formulario de reservas
  envía por **correo** y los enlaces de WhatsApp se ocultan automáticamente.

- **Carta** → `js/data/menu.js`
  Categorías y platos (`name`, `note`, `price`, `available`). Editar este archivo
  actualiza la página de carta sin cambiar el HTML.

---

## Reservaciones

El formulario (`/reservaciones/`) valida los campos y arma un resumen que envía por:

1. **WhatsApp** (`https://wa.me/…`) si `business.whatsapp` está configurado.
2. **Correo** (`mailto:`) si no hay WhatsApp pero sí `business.email`.

La reserva **nunca** se marca como confirmada: queda *pendiente de validación por la taberna*.

---

## Publicar en hosting estático

Las rutas por carpeta (`/nosotros/index.html`) funcionan al recargar de forma nativa en la
mayoría de hostings. Para que una URL inexistente muestre la página 404:

- **Netlify / Cloudflare Pages**: ya está incluido el archivo `_redirects` con la regla
  `/* /404.html 404`.
- **GitHub Pages**: usa `404.html` en la raíz; se sirve automáticamente en rutas inexistentes.

---

## Notas

- La **animación de apertura** aparece solo en la portada (`/`) la primera vez, no en cada
  cambio de página.
- El **menú Header/Footer** se mantiene visible al navegar; los enlaces usan rutas reales y
  marcan la página activa con `aria-current="page"`.
- Los datos actuales (dirección, teléfonos, precios, fotografías) son **provisionales** y deben
  reemplazarse por los reales del establecimiento.
