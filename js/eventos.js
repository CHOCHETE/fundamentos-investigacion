var claveEventos = "acapulco-eventos-guardados";
var formularioEvento = document.getElementById("formularioEvento");
var listaEventos = document.getElementById("listaEventos");
var estadoEventos = document.getElementById("estadoEventos");
var eventosGuardados = [];

function mostrarEstado(mensaje, esError) {
  estadoEventos.textContent = mensaje;
  estadoEventos.classList.toggle("error", Boolean(esError));
}

function agregarDetalle(contenedor, etiqueta, valor) {
  if (!valor) return;
  var grupo = document.createElement("div");
  var termino = document.createElement("dt");
  termino.textContent = etiqueta;
  var descripcion = document.createElement("dd");
  descripcion.textContent = valor;
  grupo.appendChild(termino);
  grupo.appendChild(descripcion);
  contenedor.appendChild(grupo);
}

function agregarTelefono(contenedor, telefono) {
  if (!telefono) return;
  var grupo = document.createElement("div");
  var termino = document.createElement("dt");
  termino.textContent = "Teléfono de contacto";
  var descripcion = document.createElement("dd");
  var enlace = document.createElement("a");
  enlace.href = "tel:" + telefono.replace(/[^\d+]/g, "");
  enlace.textContent = telefono;
  descripcion.appendChild(enlace);
  grupo.appendChild(termino);
  grupo.appendChild(descripcion);
  contenedor.appendChild(grupo);
}

function dibujarEventos() {
  listaEventos.textContent = "";
  if (eventosGuardados.length === 0) {
    var vacio = document.createElement("p");
    vacio.className = "evento-vacio";
    vacio.textContent = "Todavía no hay eventos registrados. Agrega el primero con el formulario.";
    listaEventos.appendChild(vacio);
    return;
  }

  eventosGuardados.forEach(function(evento) {
    var tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta evento-guardado";
    var cuerpo = document.createElement("div");
    cuerpo.className = "cuerpo";
    var tipo = document.createElement("span");
    tipo.className = "etiqueta";
    tipo.textContent = evento.tipoTurismo;
    var titulo = document.createElement("h3");
    titulo.textContent = evento.nombre;
    var detalles = document.createElement("dl");
    detalles.className = "detalles-evento";
    agregarDetalle(detalles, "Fecha o temporada", evento.fecha);
    agregarDetalle(detalles, "Lugar", evento.lugar);
    agregarDetalle(detalles, "Dirección", evento.direccion);
    agregarTelefono(detalles, evento.telefono);
    agregarDetalle(detalles, "Actividades o rutina", evento.actividades);

    var eliminar = document.createElement("button");
    eliminar.className = "btn out";
    eliminar.type = "button";
    eliminar.textContent = "Eliminar";
    eliminar.setAttribute("aria-label", "Eliminar evento " + evento.nombre);
    eliminar.addEventListener("click", function() {
      eliminarEvento(evento.id);
    });

    cuerpo.appendChild(tipo);
    cuerpo.appendChild(titulo);
    cuerpo.appendChild(detalles);
    cuerpo.appendChild(eliminar);
    tarjeta.appendChild(cuerpo);
    listaEventos.appendChild(tarjeta);
  });
}

function guardarEventos() {
  window.localStorage.setItem(claveEventos, JSON.stringify(eventosGuardados));
}

function eliminarEvento(id) {
  var anteriores = eventosGuardados;
  eventosGuardados = eventosGuardados.filter(function(evento) {
    return evento.id !== id;
  });
  try {
    guardarEventos();
  } catch (error) {
    eventosGuardados = anteriores;
    console.error("No se pudo eliminar el evento.", error);
    mostrarEstado("No se pudo eliminar el evento guardado en este navegador.", true);
    return;
  }
  dibujarEventos();
  mostrarEstado("Evento eliminado.");
}

try {
  var almacenados = window.localStorage.getItem(claveEventos);
  if (almacenados) {
    eventosGuardados = JSON.parse(almacenados);
    if (!Array.isArray(eventosGuardados)) {
      throw new TypeError("Los eventos guardados no tienen el formato esperado.");
    }
  }
  dibujarEventos();
} catch (error) {
  console.error("No se pudieron cargar los eventos guardados.", error);
  mostrarEstado("No se pudieron cargar los eventos guardados en este navegador.", true);
  formularioEvento.querySelector("button[type='submit']").disabled = true;
}

formularioEvento.addEventListener("submit", function(evento) {
  evento.preventDefault();
  if (!formularioEvento.reportValidity()) return;

  var telefono = formularioEvento.elements.telefono.value.trim();
  if (telefono) {
    var digitosTelefono = telefono.replace(/\D/g, "");
    if (!/^\+?[0-9 ()-]+$/.test(telefono) || digitosTelefono.length < 7 || digitosTelefono.length > 15) {
      mostrarEstado("Escribe un teléfono válido con entre 7 y 15 dígitos.", true);
      formularioEvento.elements.telefono.focus();
      return;
    }
  }

  var nuevoEvento = {
    id: String(Date.now()) + "-" + String(Math.random()).slice(2),
    nombre: formularioEvento.elements.nombre.value.trim(),
    fecha: formularioEvento.elements.fecha.value.trim(),
    lugar: formularioEvento.elements.lugar.value.trim(),
    tipoTurismo: formularioEvento.elements.tipoTurismo.value,
    direccion: formularioEvento.elements.direccion.value.trim(),
    telefono: telefono,
    actividades: formularioEvento.elements.actividades.value.trim()
  };

  eventosGuardados.push(nuevoEvento);
  try {
    guardarEventos();
  } catch (error) {
    eventosGuardados.pop();
    console.error("No se pudo guardar el evento.", error);
    mostrarEstado("No se pudo guardar el evento en este navegador.", true);
    return;
  }

  formularioEvento.reset();
  dibujarEventos();
  mostrarEstado("Evento guardado correctamente.");
});
