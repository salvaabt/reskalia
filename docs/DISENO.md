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

## Animaciones
La web se mueve despacio y dentro de la propia pintura. Nada cruza la pantalla ni rebota.

- **Murales:** `images/mural.mp4` y `images/mural-noche.mp4` son bucles de 12 segundos sin sonido. Si no se pueden reproducir, queda la imagen fija.
- **Dibujos:** para que uno pase de bloques a nítido, se mete en `<div class="azulejo">` y se define su copia pequeña en `--mini` (ver `.llave` en el CSS).
- **Dónde están:** los movimientos, en `css/style.css`; cuándo empiezan y se paran, en `js/animaciones.js`. Las páginas interiores no cargan ese archivo. Si hace falta, se añade `<script src="../js/animaciones.js" defer></script>` en el `<head>`.
- Pocas y con motivo: solo fundidos lentos, de entre 2 y 3 segundos.

## Por hacer (Ian)
- Ilustraciones para `startup.html`, `blog.html` y `socios.html`.
- Icono de la pestaña e imagen para compartir el enlace.
- Ajustar los colores y proponer mejoras.
