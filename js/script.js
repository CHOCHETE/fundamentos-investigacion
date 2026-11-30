/* ===== DATOS: aquí puedes agregar o editar lugares y hoteles ===== */
var lugares = [
  {n:"La Quebrada", e:"🌊", t:"cultura", d:"Los famosos clavadistas se lanzan desde más de 35 metros de altura. Un espectáculo único.", x:"Los saltos se hacen varias veces al día y de noche con antorchas. Llega con tiempo para tener buen lugar."},
  {n:"Playa Condesa", e:"🏖️", t:"playa", d:"La playa más animada de la Costera, ideal para convivir, comer y divertirse.", x:"Cerca de restaurantes, bares y de la zona hotelera. Perfecta para ver el ambiente acapulqueño."},
  {n:"Caleta y Caletilla", e:"🐠", t:"playa", d:"Playas tranquilas y familiares con aguas suaves, rodeadas de tradición.", x:"Desde aquí salen lanchas hacia la isla La Roqueta. Ideal para ir con niños."},
  {n:"Fuerte de San Diego", e:"🏰", t:"cultura", d:"Fortaleza histórica del siglo XVII que hoy es un museo de historia.", x:"Cuenta la historia del puerto, el comercio con Asia y la época virreinal."},
  {n:"Isla La Roqueta", e:"🤿", t:"aventura", d:"Snorkel, buceo y paseos en lancha con fondo de cristal.", x:"Aguas transparentes y vida marina. Es una excursión corta desde Caleta."},
  {n:"Parque Papagayo", e:"🌴", t:"aventura", d:"Un gran parque frente al mar con tirolesa, áreas verdes y diversión.", x:"Espacio para pasear, hacer ejercicio y disfrutar en familia en pleno centro turístico."},
  {n:"Puerto Marqués", e:"⛵", t:"playa", d:"Bahía protegida para deportes acuáticos, comida de mar y relax.", x:"Puedes practicar esquí acuático, paseos en banana y comer frente al mar."},
  {n:"Zócalo y Catedral", e:"⛪", t:"cultura", d:"El corazón del puerto: plaza, cafés, comercio y mucha vida local.", x:"Excelente para probar antojitos, caminar y conocer la cultura de Acapulco."}
];

var hoteles = [
  {n:"Las Brisas Acapulco", e:"🏨", d:"Famoso por sus habitaciones con alberca privada y vistas espectaculares sobre la bahía.", x:"Icono del glamour acapulqueño, rodeado de naturaleza y miradores."},
  {n:"Banyan Tree Cabo Marqués", e:"🌿", d:"Villas de lujo con spa, vistas al Pacífico y mucha privacidad.", x:"Ideal para parejas y escapadas de descanso total."},
  {n:"Fairmont Acapulco Princess", e:"🌺", d:"Resort frente al mar con albercas, jardines y amplias áreas para toda la familia.", x:"Perfecto si quieres todo en un solo lugar: playa, alberca y restaurantes."},
  {n:"Hotel Encanto", e:"✨", d:"Hotel boutique con ambiente íntimo, diseño elegante y vista a la bahía.", x:"Para quienes buscan un trato personalizado y tranquilidad."}
];

var gridL = document.getElementById("lugaresGrid");
var gridH = document.getElementById("hotelesGrid");
var fondo = document.getElementById("fondo");
var modal = document.getElementById("modal");
var hoy = new Date().toISOString().slice(0, 10);

function animarTitulo() {
  var titulo = document.querySelector(".titulo-animado");
  if (!titulo) return;

  var indice = 0;
  function procesarNodo(nodo) {
    if (nodo.nodeType === Node.TEXT_NODE) {
      var fragmento = document.createDocumentFragment();
      Array.from(nodo.textContent).forEach(function(letra) {
        var span = document.createElement("span");
        span.className = "char" + (letra === " " ? " espacio" : "");
        span.style.setProperty("--letra", indice++);
        span.setAttribute("aria-hidden", "true");
        span.textContent = letra === " " ? "\u00a0" : letra;
        fragmento.appendChild(span);
      });
      nodo.replaceWith(fragmento);
    } else if (nodo.nodeType === Node.ELEMENT_NODE) {
      Array.from(nodo.childNodes).forEach(procesarNodo);
    }
  }

  Array.from(titulo.childNodes).forEach(procesarNodo);
  titulo.setAttribute("aria-label", "Tu próxima historia empieza en Acapulco");
  titulo.classList.add("animar");

  window.setInterval(function() {
    titulo.classList.remove("animar");
    window.requestAnimationFrame(function() {
      titulo.classList.add("animar");
    });
  }, 10000);
}

animarTitulo();

function observarApariciones() {
  var elementos = document.querySelectorAll(".razon, .titulo, .sub, .banner h2, .banner p, footer");
  elementos.forEach(function(elemento) {
    elemento.classList.add("revelar");
  });

  if (!("IntersectionObserver" in window)) {
    elementos.forEach(function(elemento) { elemento.classList.add("visible"); });
    return;
  }

  var observer = new IntersectionObserver(function(entradas) {
    entradas.forEach(function(entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visible");
        observer.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.12 });

  elementos.forEach(function(elemento) { observer.observe(elemento); });
}

observarApariciones();

function revelarTarjetas() {
  var tarjetas = document.querySelectorAll(".tarjeta:not(.observada)");
  tarjetas.forEach(function(tarjeta, i) {
    tarjeta.classList.add("revelar", "observada");
    tarjeta.style.setProperty("--retraso", (i % 4) * 90 + "ms");
  });

  if (!("IntersectionObserver" in window)) {
    tarjetas.forEach(function(tarjeta) { tarjeta.classList.add("visible"); });
    return;
  }

  var observer = new IntersectionObserver(function(entradas) {
    entradas.forEach(function(entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visible");
        observer.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.08 });

  tarjetas.forEach(function(tarjeta) { observer.observe(tarjeta); });
}

function dibujarLugares(filtro) {
  gridL.innerHTML = "";
  lugares.forEach(function(l) {
    if (filtro !== "todos" && l.t !== filtro) return;
    var c = document.createElement("div");
    c.className = "tarjeta";
    c.innerHTML = '<div class="foto"><span aria-hidden="true">' + l.e + '</span></div><div class="cuerpo"><span class="etiqueta">' + l.t + '</span><h3>' + l.n + '</h3><p>' + l.d + '</p><div class="extra">' + l.x + '</div><button class="link" aria-expanded="false">Ver más +</button></div>';
    c.querySelector(".link").onclick = function() {
      c.classList.toggle("abierta");
      this.setAttribute("aria-expanded", c.classList.contains("abierta"));
      this.textContent = c.classList.contains("abierta") ? "Ver menos −" : "Ver más +";
    };
    gridL.appendChild(c);
  });
  revelarTarjetas();
}

dibujarLugares("todos");
document.querySelectorAll(".filtro").forEach(function(b) {
  b.onclick = function() {
    document.querySelectorAll(".filtro").forEach(function(x) {
      x.classList.remove("activo");
      x.setAttribute("aria-pressed", "false");
    });
    b.classList.add("activo");
    b.setAttribute("aria-pressed", "true");
    dibujarLugares(b.dataset.f);
  };
});

hoteles.forEach(function(h, i) {
  var c = document.createElement("div");
  c.className = "tarjeta";
  c.innerHTML = '<div class="foto"><span aria-hidden="true">' + h.e + '</span></div><div class="cuerpo"><div class="estrellas" aria-label="5 estrellas">★★★★★</div><h3>' + h.n + '</h3><p>' + h.d + '</p><div class="extra" style="display:block">' + h.x + '</div><button class="btn">Reservar</button></div>';
  c.querySelector(".btn").onclick = function() { abrirReserva(i); };
  gridH.appendChild(c);
});
revelarTarjetas();

function abrirReserva(i) {
  var h = hoteles[i];
  modal.innerHTML =
    '<button class="cerrar" id="x" aria-label="Cerrar">×</button>' +
    '<h3 id="modalTitulo">Reservar en ' + h.n + '</h3><div class="estrellas">★★★★★</div>' +
    '<label for="nom">Nombre completo</label><input id="nom" autocomplete="name" placeholder="Tu nombre">' +
    '<label for="mail">Correo electrónico</label><input id="mail" type="email" autocomplete="email" placeholder="correo@ejemplo.com">' +
    '<div class="fila"><div><label for="ent">Llegada</label><input id="ent" type="date" min="' + hoy + '"></div>' +
    '<div><label for="sal">Salida</label><input id="sal" type="date" min="' + hoy + '"></div></div>' +
    '<div class="fila"><div><label for="hue">Huéspedes</label><select id="hue"><option>1</option><option selected>2</option><option>3</option><option>4</option><option>5</option><option>6</option></select></div>' +
    '<div><label for="hab">Habitación</label><select id="hab"><option>Estándar</option><option>Vista al mar</option><option>Suite</option></select></div></div>' +
    '<div class="total" id="noches">Elige tus fechas</div>' +
    '<div class="error" id="err" role="alert"></div>' +
    '<button class="btn" style="width:100%" id="enviar">Confirmar reservación</button>';
  fondo.classList.add("ver");
  document.getElementById("x").onclick = cerrar;
  document.getElementById("ent").onchange = calcular;
  document.getElementById("sal").onchange = calcular;
  document.getElementById("enviar").onclick = function() { enviar(h); };
  document.getElementById("nom").focus();
}

function calcular() {
  var a = document.getElementById("ent").value;
  var b = document.getElementById("sal").value;
  var t = document.getElementById("noches");
  if (!a || !b) {
    t.textContent = "Elige tus fechas";
    return 0;
  }
  var n = Math.round((new Date(b) - new Date(a)) / 86400000);
  t.textContent = n > 0 ? "Estancia: " + n + (n === 1 ? " noche" : " noches") : "La salida debe ser después de la llegada";
  return n;
}

function enviar(h) {
  var nom = document.getElementById("nom").value.trim();
  var mail = document.getElementById("mail").value.trim();
  var n = calcular();
  var err = document.getElementById("err");
  if (nom.length < 3) {
    err.textContent = "Escribe tu nombre completo.";
    return;
  }
  if (mail.indexOf("@") < 1 || mail.indexOf(".") < 0) {
    err.textContent = "Escribe un correo válido.";
    return;
  }
  if (n < 1) {
    err.textContent = "Revisa tus fechas de llegada y salida.";
    return;
  }
  var folio = "ACA-" + Math.floor(100000 + Math.random() * 900000);
  modal.innerHTML =
    '<div class="ok"><div class="check">✅</div><h3 id="modalTitulo">¡Reservación enviada!</h3>' +
    '<p style="margin:12px 0;color:var(--suave)">Gracias, <b style="color:var(--texto)">' + nom.replace(/</g, "&lt;") + '</b>. Tu solicitud para <b style="color:var(--verde)">' + h.n + '</b> (' + n + (n === 1 ? " noche" : " noches") + ') quedó registrada.</p>' +
    '<div class="total">Folio: ' + folio + '</div>' +
    '<p style="color:var(--suave);font-size:.85rem;margin-bottom:16px">Esta es una demostración escolar: no se envía a ningún hotel real.</p>' +
    '<button class="btn" id="fin">Cerrar</button></div>';
  document.getElementById("fin").onclick = cerrar;
  document.getElementById("fin").focus();
}

function cerrar() {
  fondo.classList.remove("ver");
}

fondo.onclick = function(e) {
  if (e.target === fondo) cerrar();
};

document.addEventListener("keydown", function(e) {
  if (e.key === "Escape") cerrar();
});
