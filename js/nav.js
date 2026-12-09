var nav = document.querySelector("nav");
var navToggle = document.getElementById("navToggle");

if (nav && navToggle) {
  navToggle.addEventListener("click", function() {
    var abierto = nav.classList.toggle("nav-abierto");
    navToggle.setAttribute("aria-expanded", abierto);
    navToggle.setAttribute("aria-label", abierto ? "Cerrar navegación" : "Abrir navegación");
  });

  nav.querySelectorAll("a").forEach(function(enlace) {
    enlace.addEventListener("click", function() {
      nav.classList.remove("nav-abierto");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Abrir navegación");
    });
  });
}
