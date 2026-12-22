
// Seleccionamos el menú de modos y el espacio de resultados
const selector = document.getElementById("modo-dlss");
const resultado = document.getElementById("resultado-calculadora");

// Guardamos los datos de cada modo DLSS
const modos = {
  calidad: {
    resolucion: "2560 x 1440",
    porcentaje: "44,4 %"
  },

  equilibrado: {
    resolucion: "2227 x 1253",
    porcentaje: "33,6 %"
  },

  rendimiento: {
    resolucion: "1920 x 1080",
    porcentaje: "25 %"
  },

  ultra: {
    resolucion: "1280 x 720",
    porcentaje: "11,1 %"
  }
};

// Detectamos cuando el usuario cambia el modo
selector.addEventListener("change", function() {

  // Obtenemos el modo seleccionado
  const modoSeleccionado = selector.value;

  // Si no ha elegido ningún modo, mostramos un aviso
  if (modoSeleccionado === "") {
    resultado.innerHTML = `
      <h2>Resultados</h2>
      <p>Selecciona un modo para ver los resultados.</p>
    `;
  } else {

    // Buscamos los datos del modo elegido
    const datos = modos[modoSeleccionado];

    // Mostramos la resolución y el porcentaje
    resultado.innerHTML = `
      <h2>Resultados</h2>
      <p><strong>Resolución interna:</strong> ${datos.resolucion}</p>
      <p><strong>Porcentaje de píxeles en 4K:</strong> ${datos.porcentaje}</p>
    `;
  }

});