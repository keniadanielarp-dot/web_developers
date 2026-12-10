# Web Developers

Sitio del equipo Web Developers, formado por tres estudiantes de Ingeniería en Sistemas Computacionales del ITESI. La página principal presenta al equipo y lleva al portafolio de cada integrante, que conserva su propio diseño.

🔗 **Sitio publicado:** https://TU-DOMINIO/

## Integrantes

| Integrante | Especialidad | Portafolio |
|---|---|---|
| Víctor Fabián Ramírez Gómez | Redes, hardware e IoT | `/victor/` |
| Elías Rafael González Almazán | Redes y ciberseguridad | `/elias/` |
| Kenia Daniela Ramírez Peña | Desarrollo full stack | `/kenia/` |

## Estructura

```
web-developers/
├── index.html        Presentación del equipo
├── css/equipo.css
├── js/equipo.js
├── assets/img/       Ícono del sitio
├── victor/           Portafolio de Víctor
├── elias/            Portafolio de Elías
└── kenia/            Portafolio de Kenia
```

Cada portafolio tiene un botón fijo "Volver al equipo Web Developers" que regresa a la página principal.

## Tecnologías

HTML5 semántico, CSS3 (Grid, Flexbox, variables, media queries) y JavaScript sin librerías. El diagrama de red de la portada es un SVG animado con `animateMotion`, y las animaciones se desactivan si el dispositivo pide reducir el movimiento.

## Ver en local

Abre la carpeta en VS Code y usa la extensión Live Server, o abre `index.html` en el navegador.
