var claveEmergencias = "acapulco-contactos-emergencia";
var formularioEmergencia = document.getElementById("formularioEmergencia");
var listaEmergencias = document.getElementById("listaEmergencias");
var estadoEmergencias = document.getElementById("estadoEmergencias");
var contactosEmergencia = [];

function mostrarEstadoEmergencias(mensaje, esError) {
  estadoEmergencias.textContent = mensaje;
  estadoEmergencias.classList.toggle("error", Boolean(esError));
}

function telefonoValido(telefono) {
  var digitos = telefono.replace(/\D/g, "");
  return /^\+?[0-9 ()-]+$/.test(telefono) && digitos.length >= 7 && digitos.length <= 15;
}

function agregarDetalleEmergencia(contenedor, etiqueta, valor, esTelefono) {
  var grupo = document.createElement("div");
  var termino = document.createElement("dt");
  termino.textContent = etiqueta;
  var descripcion = document.createElement("dd");
  if (esTelefono) {
    var enlaceTelefono = document.createElement("a");
    enlaceTelefono.href = "tel:" + valor.replace(/[^\d+]/g, "");
    enlaceTelefono.textContent = valor;
    descripcion.appendChild(enlaceTelefono);
  } else {
    descripcion.textContent = valor;
  }
  grupo.appendChild(termino);
  grupo.appendChild(descripcion);
  contenedor.appendChild(grupo);
}

function dibujarContactosEmergencia() {
  listaEmergencias.textContent = "";
  if (contactosEmergencia.length === 0) {
    var vacio = document.createElement("p");
    vacio.className = "evento-vacio";
    vacio.textContent = "Todavía no hay hospitales o servicios registrados.";
    listaEmergencias.appendChild(vacio);
    return;
  }

  contactosEmergencia.forEach(function(contacto) {
    var tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta evento-guardado";
    var cuerpo = document.createElement("div");
    cuerpo.className = "cuerpo";
    var tipo = document.createElement("span");
    tipo.className = "etiqueta";
    tipo.textContent = contacto.tipo;
    var titulo = document.createElement("h3");
    titulo.textContent = contacto.nombre;
    var detalles = document.createElement("dl");
    detalles.className = "detalles-evento";
    agregarDetalleEmergencia(detalles, "Teléfono principal", contacto.telefono, true);
    if (contacto.telefonoUrgencias) {
      agregarDetalleEmergencia(detalles, "Teléfono de emergencias", contacto.telefonoUrgencias, true);
    }
    agregarDetalleEmergencia(detalles, "Dirección", contacto.direccion, false);

    var mapa = document.createElement("a");
    mapa.className = "btn out";
    mapa.href = "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(contacto.nombre + " " + contacto.direccion);
    mapa.target = "_blank";
    mapa.rel = "noopener noreferrer";
    mapa.textContent = "Ver en Google Maps";

    var acciones = document.createElement("div");
    acciones.className = "acciones-contacto";
    var eliminar = document.createElement("button");
    eliminar.className = "btn";
    eliminar.type = "button";
    eliminar.textContent = "Eliminar";
    eliminar.setAttribute("aria-label", "Eliminar " + contacto.nombre);
    eliminar.addEventListener("click", function() {
      eliminarContactoEmergencia(contacto.id);
    });

    cuerpo.appendChild(tipo);
    cuerpo.appendChild(titulo);
    cuerpo.appendChild(detalles);
    acciones.appendChild(mapa);
    acciones.appendChild(eliminar);
    cuerpo.appendChild(acciones);
    tarjeta.appendChild(cuerpo);
    listaEmergencias.appendChild(tarjeta);
  });
}

function guardarContactosEmergencia() {
  window.localStorage.setItem(claveEmergencias, JSON.stringify(contactosEmergencia));
}

function eliminarContactoEmergencia(id) {
  var anteriores = contactosEmergencia;
  contactosEmergencia = contactosEmergencia.filter(function(contacto) {
    return contacto.id !== id;
  });
  try {
    guardarContactosEmergencia();
  } catch (error) {
    contactosEmergencia = anteriores;
    console.error("No se pudo eliminar el contacto de emergencia.", error);
    mostrarEstadoEmergencias("No se pudo eliminar el contacto guardado en este navegador.", true);
    return;
  }
  dibujarContactosEmergencia();
  mostrarEstadoEmergencias("Contacto eliminado.");
}

try {
  var almacenadosEmergencia = window.localStorage.getItem(claveEmergencias);
  if (almacenadosEmergencia) {
    contactosEmergencia = JSON.parse(almacenadosEmergencia);
    if (!Array.isArray(contactosEmergencia)) {
      throw new TypeError("Los contactos guardados no tienen el formato esperado.");
    }
  }
  dibujarContactosEmergencia();
} catch (error) {
  console.error("No se pudieron cargar los contactos de emergencia.", error);
  mostrarEstadoEmergencias("No se pudieron cargar los contactos guardados en este navegador.", true);
  formularioEmergencia.querySelector("button[type='submit']").disabled = true;
}

formularioEmergencia.addEventListener("submit", function(evento) {
  evento.preventDefault();
  if (!formularioEmergencia.reportValidity()) return;

  var telefono = formularioEmergencia.elements.telefono.value.trim();
  var telefonoUrgencias = formularioEmergencia.elements.telefonoUrgencias.value.trim();
  if (!telefonoValido(telefono) || (telefonoUrgencias && !telefonoValido(telefonoUrgencias))) {
    mostrarEstadoEmergencias("Revisa los teléfonos: deben tener entre 7 y 15 dígitos.", true);
    return;
  }

  var contacto = {
    id: String(Date.now()) + "-" + String(Math.random()).slice(2),
    nombre: formularioEmergencia.elements.nombre.value.trim(),
    tipo: formularioEmergencia.elements.tipo.value,
    telefono: telefono,
    telefonoUrgencias: telefonoUrgencias,
    direccion: formularioEmergencia.elements.direccion.value.trim()
  };
  contactosEmergencia.push(contacto);
  try {
    guardarContactosEmergencia();
  } catch (error) {
    contactosEmergencia.pop();
    console.error("No se pudo guardar el contacto de emergencia.", error);
    mostrarEstadoEmergencias("No se pudo guardar el contacto en este navegador.", true);
    return;
  }

  formularioEmergencia.reset();
  dibujarContactosEmergencia();
  mostrarEstadoEmergencias("Contacto guardado correctamente.");
});
