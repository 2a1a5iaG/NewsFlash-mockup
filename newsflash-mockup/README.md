# NewsFlash — Mockup de Interfaz

**Grupo:** HPMB01-G11  
**Materia:** Herramientas de Programación Móvil I  
**Institución:** Politécnico Grancolombiano  
**Entrega:** 1 — Semana 3

---

## Descripción

Mockup interactivo de la aplicación Android **NewsFlash**, una revista digital de noticias. Simula la interfaz de dos fragmentos requerida por la guía del proyecto.

---

## Estructura del proyecto

```
newsflash-mockup/
├── index.html          ← Archivo principal (abrir en navegador)
├── css/
│   └── styles.css      ← Todos los estilos
├── js/
│   └── app.js          ← Lógica interactiva
├── assets/             ← (vacío — para imágenes futuras)
└── README.md           ← Este archivo
```

---

## Cómo abrirlo

### Opción 1 — Directo en el navegador
1. Descarga o clona el repositorio
2. Abre `index.html` con doble clic (Chrome o Edge recomendado)

### Opción 2 — VS Code + Live Server
1. Abre la carpeta en VS Code
2. Instala la extensión **Live Server** (ritwickdey.LiveServer)
3. Clic derecho en `index.html` → *Open with Live Server*

### Opción 3 — GitHub Pages
1. Sube el proyecto a un repositorio público en GitHub
2. Ve a *Settings → Pages → Branch: main*
3. Accede a la URL generada (ej. `https://tunombre.github.io/newsflash-mockup/`)

---

## Funcionalidades del mockup

| Pantalla | Funcionalidad simulada |
|---|---|
| **Perfil** | Muestra datos del periodista/usuario con scroll |
| **Fotos** | Lista de noticias; al tocar una muestra su descripción |
| **Video** | Reproductor con play/pausa, avance, retroceso y barra de progreso |
| **Web** | Campo de URL; al presionar IR simula la carga de la página dentro del WebView |
| **Botones** | Titulares de noticias que muestran un toast al ser presionados |

---

## Tecnologías

- HTML5
- CSS3 (sin frameworks)
- JavaScript vanilla (sin librerías externas)

---

## Arquitectura Android planificada

- **Layout principal:** `LinearLayout` horizontal con dos `FragmentContainerView`
- **Fragmentos:** `MenuFragment`, `ProfileFragment`, `PhotosFragment`, `VideoFragment`, `WebFragment`, `ButtonsFragment`
- **Comunicación:** interfaz `OnOptionClickListener` en `MenuFragment` → `MainActivity`
- **Lenguaje:** Kotlin
- **IDE:** Android Studio
- **API mínima:** Android 21 (Lollipop)
