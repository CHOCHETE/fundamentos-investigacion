/* ===== DATOS: aquí puedes agregar o editar lugares y hoteles ===== */
var lugares = [
  {n:"La Quebrada", foto:"fotos/la-quebrada.jpg", t:"cultura", d:"Los famosos clavadistas se lanzan desde más de 35 metros de altura. Un espectáculo único.", x:"Los saltos se hacen varias veces al día y de noche con antorchas. Llega con tiempo para tener buen lugar."},
  {n:"Playa Condesa", foto:"fotos/playa-condesa.jpg", t:"playa", d:"La playa más animada de la Costera, ideal para convivir, comer y divertirse.", x:"Cerca de restaurantes, bares y de la zona hotelera. Perfecta para ver el ambiente acapulqueño."},
  {n:"Caleta y Caletilla", foto:"fotos/caleta-y-caletilla.jpg", t:"playa", d:"Playas tranquilas y familiares con aguas suaves, rodeadas de tradición.", x:"Desde aquí salen lanchas hacia la isla La Roqueta. Ideal para ir con niños."},
  {n:"Fuerte de San Diego", foto:"fotos/fuerte-de-san-diego.jpg", t:"cultura", d:"Fortaleza histórica del siglo XVII que hoy es un museo de historia.", x:"Cuenta la historia del puerto, el comercio con Asia y la época virreinal."},
  {n:"Isla La Roqueta", foto:"fotos/isla-la-roqueta.jpg", t:"aventura", d:"Snorkel, buceo y paseos en lancha con fondo de cristal.", x:"Aguas transparentes y vida marina. Es una excursión corta desde Caleta."},
  {n:"Parque Papagayo", foto:"fotos/parque-papagayo.jpg", t:"aventura", d:"Un gran parque frente al mar con tirolesa, áreas verdes y diversión.", x:"Espacio para pasear, hacer ejercicio y disfrutar en familia en pleno centro turístico."},
  {n:"Puerto Marqués", foto:"fotos/puerto-marques.jpg", t:"playa", d:"Bahía protegida para deportes acuáticos, comida de mar y relax.", x:"Puedes practicar esquí acuático, paseos en banana y comer frente al mar."},
  {n:"Zócalo y Catedral", foto:"fotos/zocalo-y-catedral.jpg", t:"cultura", d:"El corazón del puerto: plaza, cafés, comercio y mucha vida local.", x:"Excelente para probar antojitos, caminar y conocer la cultura de Acapulco."}
];

var hoteles = [
  {id:"las-brisas", n:"Las Brisas Acapulco", a:"5255 Carretera Escénica, Fraccionamiento Las Brisas, 39867 Acapulco, Guerrero, México", foto:"fotos/las-brisas-acapulco.jpg", d:"Famoso por sus habitaciones con alberca privada y vistas espectaculares sobre la bahía.", x:"Icono del glamour acapulqueño, rodeado de naturaleza y miradores."},
  {id:"banyan-tree", n:"Banyan Tree Cabo Marqués", a:"Blvrd Cabo Marqués Lote 1, Punta Diamante, 39907 Acapulco de Juárez, Guerrero, México", foto:"fotos/banyan-tree-cabo-marques.jpg", d:"Villas de lujo con spa, vistas al Pacífico y mucha privacidad.", x:"Ideal para parejas y escapadas de descanso total."},
  {id:"fairmont-princess", n:"Fairmont Acapulco Princess", a:"Costera de las Palmas, Colonia Granjas del Marqués, 39890 Acapulco, Guerrero, México", foto:"fotos/fairmont-acapulco-princess.jpg", d:"Resort frente al mar con albercas, jardines y amplias áreas para toda la familia.", x:"Perfecto si quieres todo en un solo lugar: playa, alberca y restaurantes."},
  {id:"hotel-encanto", n:"Hotel Encanto", a:"Jacques Cousteau 51, Brisas del Marqués, 39887 Acapulco de Juárez, Guerrero, México", foto:"fotos/hotel-encanto.jpg", d:"Hotel boutique con ambiente íntimo, diseño elegante y vista a la bahía.", x:"Para quienes buscan un trato personalizado y tranquilidad."}
];

/* Agrega aquí los eventos recurrentes de Acapulco. */
var eventos = [
  {n:"Toni Fest", fecha:"Fecha variable; consulta el anuncio de cada edición", icono:"🎶", foto:"fotos/toni-fest-acapulco.png", d:"Festival de música y entretenimiento en Acapulco. Las fechas, sede y artistas cambian en cada edición; consulta su anuncio oficial para conocer la programación."},
  {n:"Acamoto", fecha:"Fecha variable; consulta la convocatoria de cada edición", icono:"🏍️", foto:"fotos/acamoto-acapulco.png", d:"Encuentro mototurístico que reúne a motociclistas en Acapulco, con recorridos, exhibiciones y actividades de convivencia. Las rutas, sedes y el programa cambian cada edición; confirma los avisos de los organizadores y las autoridades locales."},
  {n:"Fuegos artificiales de Año Nuevo", fecha:"Noche del 31 de diciembre", icono:"🎆", foto:"fotos/fuegos-artificiales-acapulco.png", d:"La bahía se llena de luces para recibir el año nuevo. La realización y los horarios dependen de la programación de cada año."}
];

var gridL = document.getElementById("lugaresGrid");
var gridH = document.getElementById("hotelesGrid");
var gridE = document.getElementById("eventosGrid");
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
      var palabra = document.createElement("span");
      palabra.className = "palabra";
      Array.from(nodo.textContent).forEach(function(letra) {
        var span = document.createElement("span");
        span.className = "char" + (letra === " " ? " espacio" : "");
        span.style.setProperty("--letra", indice++);
        span.setAttribute("aria-hidden", "true");
        span.textContent = letra === " " ? "\u00a0" : letra;
        if (letra === " ") {
          if (palabra.childNodes.length) fragmento.appendChild(palabra);
          fragmento.appendChild(span);
          palabra = document.createElement("span");
          palabra.className = "palabra";
        } else {
          palabra.appendChild(span);
        }
      });
      if (palabra.childNodes.length) fragmento.appendChild(palabra);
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

function prepararFoto(tarjeta) {
  var foto = tarjeta.querySelector(".foto");
  var imagen = foto.querySelector("img");
  imagen.addEventListener("error", function() {
    imagen.style.display = "none";
    foto.classList.remove("cargada");
  });
  imagen.addEventListener("load", function() {
    foto.classList.add("cargada");
  });
  if (imagen.complete && imagen.naturalWidth > 0) {
    foto.classList.add("cargada");
  }
}

function dibujarLugares(filtro) {
  gridL.innerHTML = "";
  lugares.forEach(function(l) {
    if (filtro !== "todos" && l.t !== filtro) return;
    var c = document.createElement("div");
    c.className = "tarjeta";
    c.innerHTML = '<div class="foto"><img src="' + l.foto + '" alt="Foto de ' + l.n + '" loading="lazy"><span class="foto-placeholder" aria-hidden="true">Agrega la foto<br><small>' + l.foto + '</small></span></div><div class="cuerpo"><span class="etiqueta">' + l.t + '</span><h3>' + l.n + '</h3><p>' + l.d + '</p><div class="extra">' + l.x + '</div><button class="link" aria-expanded="false">Ver más +</button></div>';
    prepararFoto(c);
    var cuerpo = c.querySelector(".cuerpo");
    var botonVerMas = c.querySelector(".link");
    botonVerMas.onclick = function() {
      c.classList.toggle("abierta");
      this.setAttribute("aria-expanded", c.classList.contains("abierta"));
      this.textContent = c.classList.contains("abierta") ? "Ver menos −" : "Ver más +";
    };

    var acciones = document.createElement("div");
    acciones.className = "acciones-contacto";
    acciones.appendChild(botonVerMas);

    var mapa = document.createElement("a");
    mapa.className = "btn out";
    mapa.href = "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(l.n + ", Acapulco, Guerrero");
    mapa.target = "_blank";
    mapa.rel = "noopener noreferrer";
    mapa.textContent = "Ver ubicación en Google Maps";
    mapa.setAttribute("aria-label", "Ver " + l.n + " en Google Maps");
    acciones.appendChild(mapa);
    cuerpo.appendChild(acciones);
    gridL.appendChild(c);
  });
  revelarTarjetas();
}

if (gridL) {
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
}

if (gridE) {
  eventos.forEach(function(evento) {
    var tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta";
    var icono = document.createElement("div");
    icono.className = evento.foto ? "evento-icono evento-imagen" : "evento-icono";
    icono.setAttribute("aria-hidden", "true");
    if (evento.foto) {
      var imagenEvento = document.createElement("img");
      imagenEvento.src = evento.foto;
      imagenEvento.alt = "";
      icono.appendChild(imagenEvento);
    } else {
      icono.textContent = evento.icono;
    }

    var cuerpo = document.createElement("div");
    cuerpo.className = "cuerpo";
    var fecha = document.createElement("span");
    fecha.className = "evento-fecha";
    fecha.textContent = evento.fecha;
    var titulo = document.createElement("h3");
    titulo.textContent = evento.n;
    var descripcion = document.createElement("p");
    descripcion.textContent = evento.d;

    cuerpo.appendChild(fecha);
    cuerpo.appendChild(titulo);
    cuerpo.appendChild(descripcion);
    tarjeta.appendChild(icono);
    tarjeta.appendChild(cuerpo);
    gridE.appendChild(tarjeta);
  });
  revelarTarjetas();
}

function dibujarResenas(tarjeta, resenas) {
  var lista = tarjeta.querySelector(".lista-resenas");
  var boton = tarjeta.querySelector(".resenas-toggle");
  lista.textContent = "";
  boton.textContent = "Reseñas (" + resenas.length + ") · Escribir";

  if (resenas.length === 0) {
    var vacia = document.createElement("li");
    vacia.className = "sin-resenas";
    vacia.textContent = "Todavía no hay reseñas. ¡Sé el primero en comentar!";
    lista.appendChild(vacia);
    return;
  }

  resenas.slice().reverse().forEach(function(resena) {
    var elemento = document.createElement("li");
    elemento.className = "resena";
    var encabezado = document.createElement("div");
    encabezado.className = "resena-encabezado";
    var autor = document.createElement("strong");
    autor.textContent = resena.nombre;
    var calificacion = document.createElement("span");
    calificacion.className = "estrellas-resena";
    calificacion.setAttribute("aria-label", resena.calificacion + " de 5 estrellas");
    calificacion.textContent = "★".repeat(resena.calificacion);
    encabezado.appendChild(autor);
    encabezado.appendChild(calificacion);

    var comentario = document.createElement("p");
    comentario.textContent = resena.comentario;
    var fecha = document.createElement("small");
    fecha.textContent = resena.fecha;
    elemento.appendChild(encabezado);
    elemento.appendChild(comentario);
    elemento.appendChild(fecha);
    lista.appendChild(elemento);
  });
}

function prepararResenas(tarjeta, hotel) {
  var boton = tarjeta.querySelector(".resenas-toggle");
  var panel = tarjeta.querySelector(".resenas-panel");
  var formulario = tarjeta.querySelector(".resenas-form");
  var mensaje = tarjeta.querySelector(".resenas-mensaje");
  var resenas = [];
  var clave = "acapulco-resenas-" + hotel.id;

  try {
    var guardadas = window.localStorage.getItem(clave);
    resenas = guardadas ? JSON.parse(guardadas) : [];
    if (!Array.isArray(resenas)) throw new TypeError("El contenido guardado no es una lista.");
  } catch (error) {
    console.error("No se pudieron cargar las reseñas de " + hotel.n + ".", error);
    mensaje.classList.add("error");
    mensaje.textContent = "No se pudieron cargar las reseñas guardadas en este navegador.";
    formulario.querySelector("button").disabled = true;
  }

  dibujarResenas(tarjeta, resenas);
  boton.onclick = function() {
    panel.hidden = !panel.hidden;
    boton.setAttribute("aria-expanded", String(!panel.hidden));
  };

  formulario.onsubmit = function(evento) {
    evento.preventDefault();
    var nombre = formulario.querySelector(".resena-nombre").value.trim();
    var calificacion = Number(formulario.querySelector(".resena-calificacion").value);
    var comentario = formulario.querySelector(".resena-comentario").value.trim();
    if (nombre.length < 2 || comentario.length < 3) {
      mensaje.classList.add("error");
      mensaje.textContent = "Escribe tu nombre y un comentario de al menos 3 caracteres.";
      return;
    }

    var resena = {
      nombre: nombre,
      calificacion: calificacion,
      comentario: comentario,
      fecha: new Date().toLocaleDateString("es-MX")
    };
    try {
      resenas.push(resena);
      window.localStorage.setItem(clave, JSON.stringify(resenas));
    } catch (error) {
      resenas.pop();
      console.error("No se pudo guardar la reseña de " + hotel.n + ".", error);
      mensaje.classList.add("error");
      mensaje.textContent = "No se pudo guardar la reseña en este navegador.";
      return;
    }

    dibujarResenas(tarjeta, resenas);
    formulario.reset();
    mensaje.classList.remove("error");
    mensaje.textContent = "¡Gracias! Tu reseña quedó guardada para este hotel.";
  };
}

if (gridH) {
  hoteles.forEach(function(h, i) {
    var c = document.createElement("div");
    c.className = "tarjeta";
    c.innerHTML = '<div class="foto"><img src="' + h.foto + '" alt="Foto de ' + h.n + '" loading="eager"><span class="foto-placeholder" aria-hidden="true">Agrega la foto<br><small>' + h.foto + '</small></span></div><div class="cuerpo"><div class="estrellas" aria-label="5 estrellas">★★★★★</div><h3>' + h.n + '</h3><p>' + h.d + '</p><div class="extra" style="display:block">' + h.x + '</div><button class="btn">Reservar</button><section class="resenas" aria-labelledby="titulo-resenas-' + h.id + '"><h4 id="titulo-resenas-' + h.id + '">Reseñas de ' + h.n + '</h4><button class="resenas-toggle" type="button" aria-expanded="false">Reseñas (0) · Escribir</button><div class="resenas-panel" hidden><form class="resenas-form"><label for="nombre-' + h.id + '">Tu nombre</label><input class="resena-nombre" id="nombre-' + h.id + '" maxlength="60" required><label for="calificacion-' + h.id + '">Calificación</label><select class="resena-calificacion" id="calificacion-' + h.id + '"><option value="5">5 estrellas</option><option value="4">4 estrellas</option><option value="3">3 estrellas</option><option value="2">2 estrellas</option><option value="1">1 estrella</option></select><label for="comentario-' + h.id + '">Tu comentario</label><textarea class="resena-comentario" id="comentario-' + h.id + '" maxlength="500" rows="3" required></textarea><button class="btn" type="submit">Publicar reseña</button></form><p class="resenas-mensaje" role="status" aria-live="polite"></p><ul class="lista-resenas" aria-label="Reseñas de ' + h.n + '"></ul></div></section></div>';
    var direccionHotel = document.createElement("dl");
    direccionHotel.className = "detalles-evento hotel-direccion";
    var filaDireccion = document.createElement("div");
    var etiquetaDireccion = document.createElement("dt");
    etiquetaDireccion.textContent = "Dirección";
    var textoDireccion = document.createElement("dd");
    textoDireccion.textContent = h.a;
    filaDireccion.appendChild(etiquetaDireccion);
    filaDireccion.appendChild(textoDireccion);
    direccionHotel.appendChild(filaDireccion);

    var enlaceMapa = document.createElement("a");
    enlaceMapa.className = "btn hotel-maps-link";
    enlaceMapa.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(h.n + ", " + h.a);
    enlaceMapa.target = "_blank";
    enlaceMapa.rel = "noopener noreferrer";
    enlaceMapa.textContent = "Ver ubicación en Google Maps";

    var cuerpoHotel = c.querySelector(".cuerpo");
    var botonReserva = c.querySelector("button.btn");
    cuerpoHotel.insertBefore(direccionHotel, botonReserva);
    cuerpoHotel.insertBefore(enlaceMapa, botonReserva);
    prepararFoto(c);
    prepararResenas(c, h);
    botonReserva.onclick = function() { abrirReserva(i); };
    gridH.appendChild(c);
  });
  revelarTarjetas();
}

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

if (fondo) {
  fondo.onclick = function(e) {
    if (e.target === fondo) cerrar();
  };

  document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") cerrar();
  });
}
