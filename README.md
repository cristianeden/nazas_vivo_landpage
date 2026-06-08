# Nazas Vivo — Sitio Web Principal

Sitio web institucional de **Nazas Vivo**, campaña de activismo ciudadano y ambiental impulsada por [Prodefensa del Nazas](https://www.prodenazas.org) para restaurar el flujo natural del Río Nazas en la Comarca Lagunera, México.

---

## Páginas

| Archivo | Descripción |
|---|---|
| `index.html` | Inicio — presentación de la campaña y secciones principales |
| `nosotros.html` | Semblanza organizacional — misión, timeline e historia del río |
| `donacion.html` | Donaciones — formulario con selección de monto |

---

## Tecnologías

- **HTML5 / CSS3** — sin frameworks
- **Vanilla JavaScript** — animaciones, scroll reveal, menú hamburguesa
- **Google Fonts** — Playfair Display + Montserrat
- Imágenes de [Unsplash](https://unsplash.com) (licencia libre)

---

## Estructura de archivos

```
main_page/
├── index.html
├── nosotros.html
├── donacion.html
├── css/
│   ├── style.css          # Estilos base globales
│   ├── typography.css     # Jerarquía tipográfica (Playfair + Montserrat)
│   ├── responsive.css     # Media queries + clases de animación CSS
│   ├── nosotros.css       # Estilos específicos de nosotros.html
│   └── donacion.css       # Estilos específicos de donacion.html
├── js/
│   └── main.js            # Hamburger, scroll reveal, contadores, parallax
└── img/
    ├── nazasvivologo.png
    ├── *.png / *.jpg       # Imágenes de secciones
    ├── *.svg               # Íconos redes sociales
    └── optimizado/         # Versiones .webp optimizadas
```

---

## Cómo visualizar

Abrir `index.html` directamente en el navegador. No requiere servidor ni instalación.

> Para evitar posibles restricciones de CORS con fuentes de Google, se recomienda usar un servidor local:
> ```
> npx serve .
> ```
> o la extensión **Live Server** en VS Code.

---

## Contacto

- **Web:** [prodenazas.org/nazasvivo](https://www.prodenazas.org/nazasvivo)
- **Correo:** contacto@nazasvivo.org
- **WhatsApp:** +52 871 278 3266
