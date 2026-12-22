
// Seleccionamos el formulario
const formulario = document.getElementById("formulario-contacto");

// Cuando el usuario pulsa el botón Enviar
formulario.addEventListener("submit", function(event) {

  // Evitamos que la página se recargue
  event.preventDefault();

  // Recogemos los valores de los campos
  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const motivo = document.getElementById("motivo").value;
  const mensaje = document.getElementById("mensaje").value.trim();

  // Indicamos si hay algún error
  let hayErrores = false;

  // Limpiamos los errores anteriores
  document.getElementById("error-nombre").textContent = "";
  document.getElementById("error-correo").textContent = "";
  document.getElementById("error-motivo").textContent = "";
  document.getElementById("error-mensaje").textContent = "";
  document.getElementById("resultado-formulario").textContent = "";

  // Comprobamos el nombre
  if (nombre === "") {
    document.getElementById("error-nombre").textContent =
      "Escribe tu nombre.";
    hayErrores = true;
  }

  // Comprobamos el correo
  const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (correo === "") {
    document.getElementById("error-correo").textContent =
      "Escribe tu correo electrónico.";
    hayErrores = true;
  } else if (!formatoCorreo.test(correo)) {
    document.getElementById("error-correo").textContent =
      "Introduce un correo válido.";
    hayErrores = true;
  }

  // Comprobamos el motivo
  if (motivo === "") {
    document.getElementById("error-motivo").textContent =
      "Selecciona un motivo.";
    hayErrores = true;
  }

  // Comprobamos el mensaje
  if (mensaje === "") {
    document.getElementById("error-mensaje").textContent =
      "Escribe un mensaje.";
    hayErrores = true;
  }

  // Si no hay errores, mostramos la confirmación
  if (!hayErrores) {
    document.getElementById("resultado-formulario").textContent =
      "Formulario completado correctamente. Esta práctica no envía ni guarda tus datos.";

    formulario.reset();
  }

});