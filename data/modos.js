/* Modos de DLSS en una pantalla 4K (datos de la Práctica 1).
   Para usarlos en una página, este archivo se carga antes que el script que los necesita:
   <script src="../data/modos.js" defer></script> */
const PANTALLA = { ancho: 3840, alto: 2160 };

const MODOS = [
  { id: "calidad", nombre: "Calidad", ancho: 2560, alto: 1440, porcentaje: 44.4 },
  { id: "equilibrado", nombre: "Equilibrado", ancho: 2227, alto: 1253, porcentaje: 33.6 },
  { id: "rendimiento", nombre: "Rendimiento", ancho: 1920, alto: 1080, porcentaje: 25 },
  { id: "ultra", nombre: "Ultra rendimiento", ancho: 1280, alto: 720, porcentaje: 11.1 },
];
