//Primera Parte hecha por mi Natanael y Freddy
const botonMenu = document.getElementById("botonMenu");
const menu = document.getElementById("menu");

// Abre o cierra el menú hamburguesa
function alternarMenu() {
    menu.classList.toggle("activo");
}

botonMenu.addEventListener("click", alternarMenu);

// Cierra el menú después de seleccionar una sección
const enlacesMenu = document.querySelectorAll(".menu a");

enlacesMenu.forEach(function(enlace) {
    enlace.addEventListener("click", function() {
        menu.classList.remove("activo");
    });
});

/*
---------------------------------------------------
Sección del slider programado por Duan.
Debajo de aqui estara todo el codigo del slaider en javascript para despues adapartlo al
html y al css
---------------------------------------------------
*/
const track = document.querySelector('.slider-track');
const originalSlides = Array.from(document.querySelectorAll('.slide'));
const nextBtn = document.querySelector('.next-btn');
const prevBtn = document.querySelector('.prev-btn');
const sliderContainer = document.querySelector('.slider-container');

const clonesCount = 2;
const totalOriginals = originalSlides.length;

// 1. Clonar las últimas diapositivas al inicio
for (let i = 0; i < clonesCount; i++) {
  const indexToClone = (totalOriginals - 1 - i + totalOriginals) % totalOriginals;
  const clone = originalSlides[indexToClone].cloneNode(true);
  clone.classList.remove('active');
  track.insertBefore(clone, track.firstChild);
}

// 2. Clonar las primeras diapositivas al final
for (let i = 0; i < clonesCount; i++) {
  const indexToClone = i % totalOriginals;
  const clone = originalSlides[indexToClone].cloneNode(true);
  clone.classList.remove('active');
  track.appendChild(clone);
}

const allSlides = Array.from(document.querySelectorAll('.slide'));
let currentIndex = clonesCount;
let isTransitioning = false;
let safetyTimeout;

// Configuración del avance automático
let autoPlayInterval;
const autoPlayDelay = 6000; // Tiempo en milisegundos (3000 = 3 segundos)

function updateSlider(animate = true) {
  track.style.transition = animate ? 'transform 0.5s ease-in-out' : 'none';

  allSlides.forEach((slide, index) => {
    slide.style.transition = animate ? 'transform 0.5s ease, opacity 0.5s ease' : 'none';
    slide.classList.toggle('active', index === currentIndex);
  });

  if (!animate) {
    track.offsetHeight;
    isTransitioning = false;
  }

  const slide = allSlides[currentIndex];
  const slideStyle = window.getComputedStyle(slide);
  const marginLeft = parseFloat(slideStyle.marginLeft);
  const marginRight = parseFloat(slideStyle.marginRight);
  const slideFullWidth = slide.offsetWidth + marginLeft + marginRight;

  const containerCenter = sliderContainer.offsetWidth / 2;
  const slideCenter = slideFullWidth / 2;
  const offset = containerCenter - slideCenter - (currentIndex * slideFullWidth);

  track.style.transform = `translateX(${offset}px)`;
}

function moveSlide(direction) {
  if (isTransitioning) return;
  isTransitioning = true;
  currentIndex += direction;
  updateSlider(true);

  clearTimeout(safetyTimeout);
  safetyTimeout = setTimeout(() => {
    isTransitioning = false;
  }, 550);
}



// Funciones para controlar el avance automático
function startAutoPlay() {
  stopAutoPlay(); // Evita duplicar intervalos
  autoPlayInterval = setInterval(() => {
    moveSlide(1);
  }, autoPlayDelay);
}

function stopAutoPlay() {
  clearInterval(autoPlayInterval);
}

// Botones manuales (reinician el temporizador al hacer clic)
nextBtn.addEventListener('click', () => {
  moveSlide(1);
  startAutoPlay();
});

prevBtn.addEventListener('click', () => {
  moveSlide(-1);
  startAutoPlay();
});

// Pausar cuando el mouse está encima y reanudar al salir
sliderContainer.addEventListener('mouseenter', stopAutoPlay);
sliderContainer.addEventListener('mouseleave', startAutoPlay);

// Pausar si el usuario cambia de pestaña en el navegador (evita desajustes)
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    stopAutoPlay();
  } else {
    startAutoPlay();
  }
});

track.addEventListener('transitionend', (e) => {
  if (e.target !== track) return;
  clearTimeout(safetyTimeout);
  isTransitioning = false;

  if (currentIndex >= totalOriginals + clonesCount) {
    currentIndex = clonesCount;
    updateSlider(false);
  } else if (currentIndex < clonesCount) {
    currentIndex = totalOriginals + clonesCount - 1;
    updateSlider(false);
  }
});

window.addEventListener('resize', () => updateSlider(false));

// Inicializar posición e iniciar avance automático
updateSlider(false);
startAutoPlay();

/**
 * Sección de productos (codigo nuevo de nat)
 **/ 



document.addEventListener("DOMContentLoaded", function () {
    const modalProducto = document.getElementById("modalProducto");
    const fondoModal = document.getElementById("fondoModal");
    const cerrarModal = document.getElementById("cerrarModal");

    const nombreModal = document.getElementById(
        "nombreProductoModal"
    );

    const descripcionModal = document.getElementById(
        "descripcionProductoModal"
    );

    const botonesProductos = document.querySelectorAll(
        ".boton-producto"
    );

    let ultimoBotonSeleccionado = null;

    function abrirDetallesProducto(boton) {
        ultimoBotonSeleccionado = boton;

        nombreModal.textContent = boton.dataset.nombre;
        descripcionModal.textContent = boton.dataset.descripcion;

        modalProducto.classList.add("activo");
        modalProducto.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-abierto");

        cerrarModal.focus();
    }

    function cerrarDetallesProducto() {
        modalProducto.classList.remove("activo");
        modalProducto.setAttribute("aria-hidden", "true");
        document.body.classList.remove("modal-abierto");

        if (ultimoBotonSeleccionado) {
            ultimoBotonSeleccionado.focus();
        }
    }

    botonesProductos.forEach(function (boton) {
        boton.addEventListener("click", function () {
            abrirDetallesProducto(boton);
        });
    });

    cerrarModal.addEventListener(
        "click",
        cerrarDetallesProducto
    );

    fondoModal.addEventListener(
        "click",
        cerrarDetallesProducto
    );

    document.addEventListener("keydown", function (evento) {
        if (
            evento.key === "Escape" &&
            modalProducto.classList.contains("activo")
        ) {
            cerrarDetallesProducto();
        }
    });
});