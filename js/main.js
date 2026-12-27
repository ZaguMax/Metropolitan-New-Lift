// Año actual en el pie de página
document.getElementById("anio").textContent = new Date().getFullYear();

// Las secciones aparecen a medida que se baja por la página
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");

  var observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visible");
        observador.unobserve(entrada.target);
      }
    });
  });

  document.querySelectorAll(".ver").forEach(function (elemento) {
    observador.observe(elemento);
  });
}

// Menú hamburguesa para celular
var boton = document.querySelector(".hamburguesa");
var menu = document.getElementById("menu");
document.documentElement.classList.add("menu-js");

function abrirMenu(abrir) {
  menu.classList.toggle("abierto", abrir);
  boton.setAttribute("aria-expanded", abrir);
  boton.setAttribute("aria-label", abrir ? "Cerrar menú" : "Abrir menú");
}

boton.addEventListener("click", function () {
  abrirMenu(!menu.classList.contains("abierto"));
});

// Se cierra al elegir una opción, al tocar afuera o con la tecla Escape
document.addEventListener("click", function (evento) {
  if (!boton.contains(evento.target)) {
    abrirMenu(false);
  }
});

document.addEventListener("keydown", function (evento) {
  if (evento.key === "Escape") {
    abrirMenu(false);
  }
});

// "Tin" del ascensor cuando se abren las puertas del inicio
var puertas = document.getElementById("intro");
var Audio = window.AudioContext || window.webkitAudioContext;

if (puertas && Audio && getComputedStyle(puertas).display !== "none") {
  var audio = new Audio();

  // La campanita se genera con dos tonos, sin archivo de sonido
  function sonarTin() {
    [1318, 2637].forEach(function (frecuencia, i) {
      var tono = audio.createOscillator();
      var volumen = audio.createGain();
      var ahora = audio.currentTime;

      tono.frequency.value = frecuencia;
      volumen.gain.setValueAtTime(0.0001, ahora);
      volumen.gain.exponentialRampToValueAtTime(i === 0 ? 0.25 : 0.08, ahora + 0.01);
      volumen.gain.exponentialRampToValueAtTime(0.0001, ahora + 1.4);

      tono.connect(volumen);
      volumen.connect(audio.destination);
      tono.start(ahora);
      tono.stop(ahora + 1.5);
    });
  }

  // Casi todos los navegadores bloquean el sonido hasta que el usuario toca algo
  function sonarAlTocar() {
    document.removeEventListener("click", sonarAlTocar, true);
    document.removeEventListener("keydown", sonarAlTocar, true);
    audio.resume().then(sonarTin);
  }

  setTimeout(function () {
    if (audio.state === "running") {
      sonarTin();
    } else {
      document.addEventListener("click", sonarAlTocar, true);
      document.addEventListener("keydown", sonarAlTocar, true);
    }
  }, 150);
}
