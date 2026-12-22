# Diseño de Reskalia

**Idea:** un mural de azulejos que pasa de bloques a nítido, igual que DLSS reconstruye la imagen.

## Colores
Están en `:root`, al principio de `css/style.css`.

| Nombre | Color | Uso |
|---|---|---|
| `--cobalto` | `#133f8f` | Títulos, enlaces y fondos fuertes |
| `--cobalto-hondo` | `#0d2c66` | Texto y pie |
| `--esmalte` | `#fafbf8` | Fondo de la página |
| `--celeste` | `#dbe7f4` | Fondos suaves |
| `--amarillo` | `#f5bd3d` | Botones y cierre |

## Tipografías
- **Yeseva One:** títulos.
- **Alegreya Sans:** todo lo demás.

## Clases para las páginas
- `.bloque`: una sección. La primera lleva encima el friso de azulejos.
- `.boton`: botón principal, uno por sección.
- `.perfil`, `.rol` y `.cv`: páginas personales.

## Imágenes
Pintadas como azulejos: línea azul cobalto sobre blanco, con toques de amarillo y verde. Texto para pedir más en Canva:

> Ilustración de azulejo pintado a mano, línea azul cobalto sobre esmalte blanco, aguadas celestes y pequeños toques de amarillo y verde. [Qué aparece]. Centrado, sin fondo, sin marco y sin texto.

## Partes que se pulsan
Nada se mueve solo: la web responde a lo que hace el visitante.

- **Comparador (portada):** es un `<input type="range">` transparente. `js/comparador.js` pasa su valor al CSS en `--valor`.
- **Esquema de modos:** son botones de opción (`radio`). Al elegir uno, el CSS cambia `--ancho` con `:has()`. No usa JavaScript.
- **Placas (`.puesto`):** las del organigrama y el mapa. Dentro de `.areas` se unen con líneas; dentro de `.rama` van una debajo de otra. Sirven para pasos, socios o cualquier lista que lleve a otra página.

## Por hacer (Pablo Oliveri)
- Ilustraciones para `startup.html`, `blog.html` y `socios.html`.
- Icono de la pestaña e imagen para compartir el enlace.
- Ajustar los colores y proponer mejoras.
