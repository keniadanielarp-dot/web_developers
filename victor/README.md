# Portafolio personal | Víctor Fabián Ramírez Gómez

Portafolio web profesional de un estudiante de Ingeniería en Sistemas del Instituto Tecnológico Superior de Irapuato (ITESI). Funciona como carta de presentación técnica: muestra mis proyectos de redes, hardware e IoT y desarrollo web, mis habilidades, mi formación y cómo contactarme.

**Sitio publicado:** _(agrega aquí el enlace de GitHub Pages)_

## Secciones

- **Portada (hero):** nombre, título, propuesta de valor y botones para descargar el CV en PDF y contactarme.
- **Sobre mí:** presentación personal y metas.
- **Proyectos:** monitoreo de plantas, monitor de nivel de tinaco y página web de ventas, cada uno con imagen, descripción, tecnologías (etiquetas). El proyecto de monitoreo de plantas tiene una **ventana modal** con la arquitectura del sistema, los retos técnicos superados y los resultados.
- **Habilidades y tecnologías:** clasificadas por área, sin barras de porcentaje.
- **Formación académica:** Ingeniería en Sistemas en el ITESI y proyectos académicos.
- **Mis valores** y **Pasatiempos.**
- **Contacto:** enlace a mi correo y un formulario con validación en JavaScript.

## Tecnologías

- HTML5 semántico (`header`, `nav`, `main`, `section`, `article`, `figure`, `dialog`, `footer`)
- CSS3 mobile-first (variables, grid, flexbox, animaciones, modo oscuro automático)
- JavaScript sin librerías (animaciones al hacer scroll, menú activo, ventana modal y validación del formulario)
- Tipografías Sora y Figtree (Google Fonts)
- Imágenes optimizadas en formato WebP y esquemas en SVG

## Características

- Diseño responsivo, sin desbordamientos en celular, tableta y escritorio.
- Accesibilidad: atributos `alt` en las imágenes, navegación con teclado, mensajes de error con `role="alert"` y animaciones que se desactivan si el dispositivo pide reducir el movimiento.
- Formulario con validación del lado del cliente (nombre, correo y mensaje). Al enviarlo abre la aplicación de correo con el mensaje listo.

## Estructura del proyecto

```
.
├── index.html
├── README.md
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   └── img/          imágenes WebP y esquemas SVG
└── docs/
    ├── CV-Victor-Fabian-Ramirez-Gomez.pdf
    └── captura-panel-plantas.webp
```

## Capturas

Panel web del proyecto de monitoreo de plantas (pestaña Ambiente, vista de demostración con datos simulados):

![Panel de monitoreo de plantas](docs/captura-panel-plantas.webp)

## Cómo verlo en tu computadora

1. Descarga o clona este repositorio.
2. Abre `index.html` en tu navegador.

## Cómo publicarlo en GitHub Pages

1. Sube el proyecto a un repositorio público.
2. Ve a **Settings > Pages**.
3. En **Source** elige la rama `main` y la carpeta `/ (root)`.
4. Guarda y espera un par de minutos para ver tu sitio publicado.

## Créditos

- Póster de _Avengers: Doomsday_: arte de fans de @AGTDesign.
- Portadas de álbumes, arte de videojuegos y demás imágenes de entretenimiento pertenecen a sus respectivos autores y se usan con fines personales y académicos.

## Contacto

fabian_gomez2@live.com.mx
