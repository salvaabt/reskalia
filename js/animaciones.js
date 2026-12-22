/* Animaciones de Reskalia. Cada bloque funciona por separado. */

const pocoMovimiento = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esMovil = matchMedia("(max-width: 800px)");

/* 1. MOSAICOS
   Convierte cada .mosaico en una cuadrícula de azulejos con dos caras.
   Con la clase "girado", el azulejo enseña la cara de atrás. */
function crearMosaico(mosaico) {
  const columnas = esMovil.matches ? 12 : 20;
  const filas = esMovil.matches ? 9 : 10;
  const pared = document.createElement("div");
  pared.className = "pared";
  pared.style.setProperty("--columnas", columnas);
  pared.style.setProperty("--filas", filas);

  for (let f = 0; f < filas; f++) {
    for (let c = 0; c < columnas; c++) {
      const azulejo = document.createElement("i");
      azulejo.style.setProperty("--c", c);
      azulejo.style.setProperty("--f", f);
      pared.append(azulejo);
    }
  }
  mosaico.replaceChildren(pared);
  return { pared, columnas, filas, azulejos: [...pared.children] };
}

/* Gira los azulejos en ola, de derecha a izquierda, hasta la columna indicada */
function girarEnOla({ azulejos, columnas }, desdeColumna) {
  azulejos.forEach((azulejo, i) => {
    const c = i % columnas;
    if (c < desdeColumna) return;
    const espera = (columnas - 1 - c) * 70 + Math.random() * 260;
    setTimeout(() => azulejo.classList.add("girado"), pocoMovimiento ? 0 : espera);
  });
}

/* Le da la vuelta a un azulejo y, al rato, lo deja como estaba */
function girarUnRato(azulejo, tiempo = 1600) {
  if (!azulejo || azulejo.dataset.ocupado) return;
  azulejo.dataset.ocupado = "si";
  azulejo.classList.toggle("girado");
  setTimeout(() => {
    azulejo.classList.toggle("girado");
    delete azulejo.dataset.ocupado;
  }, tiempo);
}

/* Busca qué azulejo hay debajo del ratón o del dedo */
function azulejoEn({ pared, azulejos, columnas, filas }, x, y) {
  const caja = pared.getBoundingClientRect();
  const c = Math.floor(((x - caja.left) / caja.width) * columnas);
  const f = Math.floor(((y - caja.top) / caja.height) * filas);
  if (c < 0 || f < 0 || c >= columnas || f >= filas) return null;
  return azulejos[f * columnas + c];
}

/* Avisa una sola vez cuando un elemento entra en la pantalla */
function alVerlo(elemento, hacer, parte = 0.35) {
  const vigilante = new IntersectionObserver((entradas) => {
    if (!entradas[0].isIntersecting) return;
    vigilante.disconnect();
    hacer();
  }, { threshold: parte });
  vigilante.observe(elemento);
}

const portada = document.querySelector(".portada");
const cierre = document.querySelector(".cierre");
let mural, muralNoche;
let pausado = pocoMovimiento;

function montarMurales() {
  if (portada) {
    mural = crearMosaico(portada.querySelector(".mosaico"));
    // Las primeras columnas se quedan a bloques: así se compara el antes y el después
    setTimeout(girarEnOla, pocoMovimiento ? 0 : 500, mural, esMovil.matches ? 4 : 8);
  }
  if (cierre) {
    muralNoche = crearMosaico(cierre.querySelector(".mosaico"));
    alVerlo(cierre, () => girarEnOla(muralNoche, 0));
  }
}
montarMurales();
esMovil.addEventListener("change", montarMurales);

portada?.addEventListener("pointermove", (e) => girarUnRato(azulejoEn(mural, e.clientX, e.clientY)));
portada?.addEventListener("pointerdown", (e) => girarUnRato(azulejoEn(mural, e.clientX, e.clientY)));
cierre?.addEventListener("pointermove", (e) => girarUnRato(azulejoEn(muralNoche, e.clientX, e.clientY)));

/* Mientras se ve la portada, algún azulejo a bloques se gira solo */
let portadaVisible = false;
if (portada) {
  new IntersectionObserver((e) => { portadaVisible = e[0].isIntersecting; }).observe(portada);
  setInterval(() => {
    if (pausado || !portadaVisible || document.hidden) return;
    const quietos = mural.azulejos.filter((a) => !a.classList.contains("girado"));
    girarUnRato(quietos[Math.floor(Math.random() * quietos.length)], 2200);
  }, 700);
}

const botonPausa = document.querySelector(".pausa");
if (botonPausa && !pocoMovimiento) {
  botonPausa.hidden = false;
  botonPausa.addEventListener("click", () => {
    pausado = !pausado;
    botonPausa.textContent = pausado ? "Reanudar animación" : "Pausar animación";
  });
}

/* 2. DIBUJOS QUE SE RECONSTRUYEN
   Empiezan a bloques y se vuelven nítidos al llegar a ellos */
if (!pocoMovimiento) {
  document.querySelectorAll(".azulejo").forEach((dibujo) => {
    dibujo.classList.add("a-bloques");
    alVerlo(dibujo, () => dibujo.classList.remove("a-bloques"), 0.5);
  });
}

/* 3. PERSONAJES QUE AVANZAN CON LA PÁGINA
   --avance vale 0 cuando el elemento asoma por abajo y 1 cuando sale por arriba.
   El CSS usa ese número para mover al dragón, la liebre y el caracol */
if (!pocoMovimiento) {
  const viajeros = [
    { zona: document.querySelector(".modos h2"), mueve: document.querySelector(".dragon-vuela") },
    { zona: document.querySelector(".carrera"), mueve: document.querySelector(".carrera") },
  ];
  const avanzar = () => {
    viajeros.forEach(({ zona, mueve }) => {
      const caja = zona.getBoundingClientRect();
      const avance = (innerHeight - caja.top) / (innerHeight + caja.height);
      mueve.style.setProperty("--avance", Math.min(1, Math.max(0, avance)).toFixed(4));
    });
  };
  addEventListener("scroll", () => requestAnimationFrame(avanzar), { passive: true });
  avanzar();
}
