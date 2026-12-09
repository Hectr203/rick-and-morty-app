# Wubba lubba dub dub! — Rick and Morty Characters App

Aplicación web frontend desarrollada en **React 19 con JavaScript puro (JSX)** para la evaluación técnica Frontend de **Sngular**, consumiendo la API pública [RickAndMortyAPI](https://rickandmortyapi.com/api/character).

No requiere backend propio, base de datos, Docker ni herramientas globales adicionales: **basta con tener Node.js y npm instalados**.

---

## Requisitos Previos

Solo necesitas tener instalado en tu computadora:

- **Node.js** `>= 18.0.0` (probado en `v22`)
- **npm** `>= 9.0.0` (incluido con Node.js)

Puedes comprobar tus versiones abriendo una terminal y ejecutando:

```bash
node -v
npm -v
```

---

## Instalación y Ejecución Local (Paso a Paso)

### 1. Clonar el repositorio (o entrar a la carpeta del proyecto)

```bash
git clone <URL-DEL-REPOSITORIO>
cd rick-and-morty-app
```

### 2. Instalar dependencias

Instala únicamente las dependencias declaradas en `package.json`:

```bash
npm install
```

### 3. Configurar las variables de entorno (`.env`)

Crea el archivo `.env` a partir de la plantilla `.env.example`:

- **macOS / Linux:**
  ```bash
  cp .env.example .env
  ```
- **Windows (PowerShell):**
  ```powershell
  Copy-Item .env.example .env
  ```
- **Windows (CMD):**
  ```cmd
  copy .env.example .env
  ```

Contenido esperado de `.env`:

```env
VITE_API_BASE_URL=https://rickandmortyapi.com/api
```

> El archivo `.env` está ignorado en `.gitignore`. Nunca se hardcodean URLs dentro del cliente HTTP (`src/services/clienteApi.js`).

### 4. Levantar el servidor de desarrollo

```bash
npm run dev
```

Al iniciar, Vite mostrará la URL local en la terminal (por defecto):

```text
http://localhost:5173/
```

Abre esa dirección en tu navegador. Si el puerto `5173` estuviera ocupado, Vite seleccionará automáticamente el siguiente puerto libre o puedes indicar uno manualmente:

```bash
npm run dev -- --port 3000
```

---

## Scripts Disponibles

Todos los comandos se ejecutan desde la raíz de `rick-and-morty-app/`:

| Comando | Descripción |
| :--- | :--- |
| `npm run dev` | Levanta el servidor local de desarrollo con recarga en caliente (HMR). |
| `npm run build` | Genera la compilación optimizada de producción en la carpeta `dist/`. |
| `npm run preview` | Sirve localmente el build de producción generado en `dist/` para verificarlo antes de publicar. |
| `npm run test` | Ejecuta toda la suite de pruebas automatizadas (**8 archivos, 23 pruebas**). |
| `npm run test:unit` | Ejecuta únicamente las pruebas unitarias (`tests/unit/`). |
| `npm run test:integration` | Ejecuta únicamente las pruebas de integración (`tests/integration/`). |
| `npm run test:watch` | Ejecuta Vitest en modo interactivo (*watch*) durante el desarrollo. |

---

## Funcionalidades Implementadas

### Funcionalidades obligatorias
- **Consumo de RickAndMortyAPI:** peticiones mediante cliente HTTP global (`src/services/clienteApi.js`) configurado con `VITE_API_BASE_URL` y cancelación automática (`AbortController`).
- **Renderizado inicial de 20 personajes:** cuadrícula responsive con imágenes reales del endpoint `/character`, *skeletons* de carga y *fallback* visual si la API limita tasa (HTTP 429).
- **Modal de detalles:** accesible al hacer clic en cualquier tarjeta (en el catálogo o en Favoritos), con botón `CERRAR ✕`, cierre con clic fuera o tecla `Escape`, foto, nombre, badges de **Estado, Género y Especie**, tarjetas de **Origen, Ubicación, Episodios y Variante**, y botón de favoritos. En escritorio se muestra amplio (`768px`, cuadrícula 2×2) y en móvil como un **Bottom Sheet estilo Apple** con cierre por deslizamiento 1:1.
- **Gestión y sección de Favoritos:** estrella en cada tarjeta y botón en el modal para añadir/eliminar favoritos, vista dedicada **Mis favoritos** con persistencia en `localStorage`, apertura del mismo modal y eliminación con notificación **Sonner** + opción **Deshacer**.

### Requisitos deseables y extras de valor
- **Paginación completa:** navegación entre todas las páginas de la API y paginación automática en favoritos cuando superan 20 registros.
- **Buscador en tiempo real + contracción móvil:** filtrado por nombre con *debounce* (`250 ms`), atajo de teclado `/`, manejo de HTTP 404 como estado vacío y **contracción automática al hacer scroll hacia abajo en móvil** (dejando visible solo el buscador y una flecha para desplegar controles).
- **Filtros por estado y sincronización con la URL:** filtros rápidos (`Todos`, `Vivo`, `Muerto`, `Desconocido`) y sincronización con query params (`?vista=favoritos&q=...&status=...&page=...`) vía `URLSearchParams`.
- **Navbar de preferencias en vivo:** cambio instantáneo de idioma (**Español / English**), **4 paletas de color** (Portal, Cosmos, Nebulosa, Solar) y **tema automático** (**Sistema / Claro / Oscuro**) que detecta `prefers-color-scheme` del dispositivo en tiempo real.
- **Arquitectura modular por dominio (100 % JavaScript / JSX + JSDoc):** estado global centralizado con `React Context API + useReducer` y entorno de pruebas dedicado en `tests/`.

---

## Stack Tecnológico

- **React 19** + **JavaScript / JSX** (contratos con JSDoc, cero TypeScript)
- **Vite 6** + **Tailwind CSS v4**
- **Lucide React** (iconografía)
- **Sonner** (notificaciones apilables con gesto *swipe-to-dismiss*) + **`clsx`**
- **Vitest** + **React Testing Library** + **`jsdom`**

---

## Estructura del Proyecto

```text
rick-and-morty-app/
├── .env.example                           # Plantilla de variables de entorno
├── index.html                             # Documento HTML raíz y fuentes
├── package.json                           # Dependencias y scripts npm
├── vite.config.js                         # Configuración de Vite, Vitest y alias (@, @tests)
├── src/                                   # 100 % código de producción (JS/JSX)
│   ├── app/
│   │   ├── App.jsx                        # Composición raíz
│   │   ├── preferenciasContext.jsx        # Idioma (ES/EN), paletas y tema (Sistema/Claro/Oscuro)
│   │   └── proveedores.jsx                # Providers globales
│   ├── components/
│   │   ├── layout/
│   │   │   └── Navbar.jsx                 # Barra superior de preferencias
│   │   └── ui/
│   │       └── Pagination.jsx             # Paginación genérica reutilizable
│   ├── modules/
│   │   └── personajes/                    # Módulo de dominio autocontenido
│   │       ├── components/
│   │       │   ├── BarraControles.jsx     # Buscador, contracción móvil, filtros y favoritos
│   │       │   ├── GridPersonajes.jsx     # Cuadrícula, skeletons, error y estados vacíos
│   │       │   ├── ModalDetallePersonaje.jsx # Modal amplio escritorio / Apple Sheet móvil
│   │       │   └── TarjetaPersonaje.jsx   # Tarjeta de personaje con imagen y estrella
│   │       ├── hooks/
│   │       │   └── usePersonajes.js       # Orquestación API, debounce, AbortController y favoritos
│   │       ├── services/
│   │       │   └── personajesApi.js       # Consultas a /character y manejo de HTTP 404
│   │       ├── store/
│   │       │   └── personajesContext.jsx  # Estado global (Context API + useReducer + URL + localStorage)
│   │       ├── types/
│   │       │   └── personaje.js           # Contratos JSDoc
│   │       └── index.jsx                  # Entrada pública del módulo (PantallaPersonajes)
│   ├── services/
│   │   └── clienteApi.js                  # Cliente HTTP global (fetch nativo + VITE_API_BASE_URL)
│   ├── utils/
│   │   └── traducciones.js                # Capa reutilizable bilingüe (ES / EN)
│   ├── index.css                          # Tailwind v4, tokens de tema/paleta y curvas de animación
│   └── index.jsx                          # Montaje de React
└── tests/                                 # Entorno de pruebas separado de src/
    ├── setup.js                           # Matchers jest-dom, cleanup y polyfills Pointer Events
    ├── fixtures/
    │   └── personajes.fixture.js          # Datos y factories reutilizables
    ├── unit/                              # Pruebas unitarias espejadas por módulo
    │   ├── app/preferenciasContext.test.jsx
    │   ├── components/ui/Pagination.test.jsx
    │   ├── modules/personajes/
    │   │   ├── components/BarraControles.test.jsx
    │   │   ├── components/ModalDetallePersonaje.test.jsx
    │   │   ├── services/personajesApi.test.js
    │   │   └── store/personajesContext.test.js
    │   └── utils/traducciones.test.js
    └── integration/                       # Pruebas de flujos completos de usuario
        └── modules/personajes/PantallaPersonajes.integration.test.jsx
```

---

## Solución Rápida de Problemas

- **Error `Falta configurar la variable de entorno VITE_API_BASE_URL en .env`:** asegúrate de haber ejecutado `cp .env.example .env` (o `Copy-Item .env.example .env` en Windows) y reinicia `npm run dev`.
- **La API pública no responde o algunas imágenes fallan temporalmente:** `rickandmortyapi.com` es un servicio público con límite de tasa; si alguna petición falla, la app muestra un botón **Reintentar** y las imágenes fallidas muestran un *fallback* limpio sin romper la interfaz.
- **Error al ejecutar `npm install`:** verifica que tu versión de Node.js sea `>= 18` con `node -v`.
