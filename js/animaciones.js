/* Animaciones de Reskalia. Los movimientos están en css/style.css:
   este archivo solo decide cuándo empiezan y cuándo se paran. */

const pocoMovimiento = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Avisa una sola vez cuando un elemento entra en la pantalla */
function alVerlo(elemento, hacer) {
  const vigilante = new IntersectionObserver((entradas) => {
    if (!entradas[0].isIntersecting) return;
    vigilante.disconnect();
    hacer();
  }, { threshold: 0.4 });
  vigilante.observe(elemento);
}

/* 1. DIBUJOS: empiezan a bloques y se vuelven nítidos al llegar a ellos */
if (!pocoMovimiento) {
  document.querySelectorAll(".azulejo").forEach((dibujo) => {
    dibujo.classList.add("a-bloques");
    alVerlo(dibujo, () => dibujo.classList.remove("a-bloques"));
  });
}

/* 2. NOCHE: la clase "vista" hace aparecer el mural nocturno */
const noche = document.querySelector(".noche");
if (noche) alVerlo(noche, () => noche.classList.add("vista"));

/* 3. VÍDEOS: solo se mueven mientras están en pantalla y nadie los ha pausado */
const videos = document.querySelectorAll(".mural video");
const botones = document.querySelectorAll(".pausa");
const enPantalla = new Set();
let pausado = pocoMovimiento;

function actualizarVideos() {
  videos.forEach((video) => {
    if (enPantalla.has(video) && !pausado) {
      video.play().catch(() => {}); // si el navegador no deja, se queda la imagen fija
    } else {
      video.pause();
    }
  });
}

const vigilante = new IntersectionObserver((entradas) => {
  entradas.forEach(({ target, isIntersecting }) => {
    if (isIntersecting) enPantalla.add(target);
    else enPantalla.delete(target);
  });
  actualizarVideos();
});
videos.forEach((video) => vigilante.observe(video));

botones.forEach((boton) => {
  boton.hidden = pocoMovimiento;
  boton.addEventListener("click", () => {
    pausado = !pausado;
    botones.forEach((b) => { b.textContent = pausado ? "Reanudar animación" : "Pausar animación"; });
    actualizarVideos();
  });
});
