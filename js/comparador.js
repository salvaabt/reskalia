/* Comparador de la portada: al mover la barra, el CSS recibe la posición en --valor (de 0 a 1) */
const comparador = document.querySelector(".comparador");
const control = comparador.querySelector("input");

function moverBarra() {
  comparador.style.setProperty("--valor", control.value / 100);
}

control.addEventListener("input", moverBarra);
moverBarra(); // por si el navegador recuerda la posición anterior
