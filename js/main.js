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
