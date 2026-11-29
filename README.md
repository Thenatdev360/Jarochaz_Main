# JAROCHAZ

Sitio web informativo del proyecto escolar **JAROCHAZ**, una propuesta de emprendimiento dedicada al desarrollo de botanas elaboradas con papa y otros vegetales.

> El sabor de Veracruz que se atreve a innovar.

## Descripción

La página presenta la introducción del proyecto JAROCHAZ y una galería fotográfica del proceso inicial de preparación de los vegetales. Su diseño utiliza una paleta de colores cálidos inspirada en la identidad de la marca y se adapta a computadoras y dispositivos móviles.

El sitio está desarrollado únicamente con **HTML, CSS y JavaScript puro**. No utiliza frameworks, gestores de paquetes, bases de datos ni servicios externos.

## Funcionalidades actuales

- Encabezado fijo con el logotipo y nombre de JAROCHAZ.
- Menú hamburguesa desplegable.
- Navegación interna hacia las secciones **Introducción** y **Sobre nosotros**.
- Desplazamiento suave entre secciones.
- Carrusel infinito con tres imágenes.
- Cambio automático de imagen cada 6 segundos.
- Botones para avanzar o retroceder manualmente.
- Pausa automática del carrusel al colocar el cursor encima.
- Pausa cuando la pestaña del navegador queda en segundo plano.
- Reajuste del carrusel al cambiar el tamaño de la ventana.
- Pie de página con accesos a Instagram, TikTok, Facebook y WhatsApp.
- Diseño adaptable para pantallas de hasta 600 px de ancho.

## Tecnologías utilizadas

- **HTML5:** estructura y contenido del sitio.
- **CSS3:** diseño, colores, adaptación móvil y efectos visuales.
- **JavaScript:** menú hamburguesa y funcionamiento del carrusel.

## Estructura del proyecto

```text
Jarochaz/
├── index.html
├── README.md
├── css/
│   └── style_sheet.css
├── js/
│   └── functions.js
└── sources/
    ├── logo_01.png
    ├── imagen1.jpeg
    ├── imagen2.jpeg
    ├── imagen3.jpeg
    ├── instagram_logo.png
    ├── tiktok_logo.png
    ├── facebook_logo.png
    └── whatsapp_logo.png
```

### Archivos principales

| Archivo | Función |
| --- | --- |
| `index.html` | Contiene la estructura, los textos, el carrusel y el pie de página. |
| `css/style_sheet.css` | Define la identidad visual, el menú, el carrusel, el pie y la adaptación móvil. |
| `js/functions.js` | Controla el menú desplegable y el carrusel infinito. |
| `sources/` | Almacena el logotipo, las fotografías y los iconos de redes sociales. |

## Cómo ejecutar el sitio

El proyecto no requiere instalación ni compilación.

1. Descarga o clona el repositorio.
2. Conserva la estructura original de carpetas.
3. Abre `index.html` en un navegador moderno.

También puede ejecutarse mediante un servidor local. Por ejemplo, con la extensión **Live Server** de Visual Studio Code:

1. Abre la carpeta `Jarochaz` en Visual Studio Code.
2. Instala la extensión **Live Server**.
3. Haz clic derecho sobre `index.html`.
4. Selecciona **Open with Live Server**.

## Funcionamiento del carrusel

El carrusel toma los elementos con la clase `.slide`, clona dos imágenes al inicio y dos al final y desplaza la pista `.slider-track` mediante transformaciones CSS. Esta técnica permite simular un recorrido continuo en ambas direcciones.

La imagen central recibe la clase `.active`, que aumenta su escala, brillo y profundidad visual. El avance automático utiliza un intervalo de 6 segundos y se reinicia después de usar cualquiera de los botones de navegación.

## Personalización

### Cambiar las imágenes

Sustituye los archivos `imagen1.jpeg`, `imagen2.jpeg` e `imagen3.jpeg` dentro de `sources/`, o modifica sus rutas en `index.html`.

Si agregas o eliminas diapositivas, conserva esta estructura:

```html
<li class="slide">
    <img src="sources/nueva-imagen.jpeg" alt="Descripción de la imagen">
</li>
```

### Cambiar el tiempo automático

Edita la constante `autoPlayDelay` en `js/functions.js`. El valor está expresado en milisegundos:

```javascript
const autoPlayDelay = 6000;
```

### Cambiar los enlaces sociales

En `index.html`, reemplaza las direcciones genéricas de `window.open(...)` con las cuentas oficiales de JAROCHAZ.

## Estado actual

La página se encuentra en desarrollo. La versión entregada ya incluye la introducción, el carrusel, el menú adaptable y el pie de página. Permanecen pendientes:

- Agregar la información de los integrantes en **Sobre nosotros**.
- Reemplazar los enlaces generales de las plataformas por perfiles oficiales.
- Mejorar los textos alternativos de las fotografías del carrusel.
- Incorporar nuevas secciones conforme avance el proyecto.

## Colaboración documentada en el código

- Menú y estructura inicial: Natanael y Freddy.
- Carrusel: Duan.
- Sección **Sobre nosotros** y estilos del pie: Christian.

## Consideraciones del proyecto

JAROCHAZ contempla la elaboración de prototipos de chips de papa y otros vegetales, como camote, betabel o zanahoria. Toda preparación y degustación debe realizarse con supervisión docente, higiene adecuada e identificación de ingredientes y posibles alérgenos.

Antes de considerar la venta del producto será necesario revisar los requisitos sanitarios, de conservación y de etiquetado aplicables.

---

**JAROCHAZ - Botanas vegetales**
