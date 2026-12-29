# Reskalia

Startup ficticia que recomienda la configuración gráfica (DLSS) según la tarjeta y el juego de cada usuario.
Práctica 2 de Fundamentos de Ingeniería Informática, UFV. Grupo B2 1.

- **Web:** https://salvaabt.github.io/reskalia/
- **Repositorio:** https://github.com/salvaabt/reskalia

## Equipo y roles

| Integrante | Usuario de GitHub | Rol |
|---|---|---|
| Salvador Abt | salvaabt | CEO y COO |
| Pablo Cabezas | PabloCabezas1004 | CPO y CFO |
| Pablo Oliveri | pabloliveri | CTO |
| Ian San Frutos | iansanfrutos | CMO y UX/UI Lead |

## Mapa de navegación (sitemap)

```mermaid
graph TD
  A[index.html] --> B[producto]
  A --> C[calculadora]
  A --> D[startup]
  A --> E[equipo]
  A --> F[blog]
  A --> G[socios]
  A --> H[faq-legal]
  A --> I[contacto]
  E --> J[4 páginas personales]
```

## Documento de Diseño Detallado (DDD)

### 1. Diseño del producto
Elegimos este producto porque en la Práctica 1 investigamos los gráficos acelerados con IA y vimos que no todas las tarjetas admiten las mismas funciones. El problema es que muchos jugadores activan los ajustes a ciegas y a veces el juego empeora: por ejemplo, Frame Generation con solo 30 FPS de base añade retardo. Necesitan saber qué pueden activar y por qué, sin ser expertos. Esa es la propuesta de valor de Reskalia: una recomendación clara para su equipo y su juego.

Reskalia es un asistente web que traduce las tecnologías de renderizado neuronal de NVIDIA DLSS en recomendaciones claras según la tarjeta gráfica GeForce RTX, la resolución de pantalla (1080p, 1440p QHD o 4K) y el tipo de juego de cada usuario.

El producto se articula en cuatro funciones principales basadas en nuestro estudio técnico sobre gráficos acelerados por IA:
- **Comprobación de compatibilidad por arquitectura RTX:** identifica qué tecnologías soporta cada GPU (Ray Reconstruction en todas las GeForce RTX, Frame Generation en las series RTX 40 y 50, Multi Frame Generation en exclusiva para la serie RTX 50 y renderizado neuronal generativo de DLSS 5 a partir de una GPU equivalente a la RTX 4070).
- **Selección de modos de Super Resolution o DLAA:** recomienda el equilibrio entre nitidez y rendimiento en 4K según los píxeles renderizados de forma nativa en cada modo —Calidad (2560 × 1440, 44,4 %), Equilibrado (2227 × 1253, 33,64 %), Rendimiento (1920 × 1080, 25 %) y Ultra rendimiento (1280 × 720, 11,11 %)— o activa DLAA (suavizado mediante red neuronal de tipo transformer a resolución nativa) cuando sobra potencia gráfica.
- **Control de FPS base y latencia (`input lag`):** comprueba que el equipo alcance entre 60 y 90 FPS base antes de recomendar Frame Generation para evitar artefactos visuales y retardo, y desactiva DLSS 5 en juegos competitivos por su caída aproximada del 50 % de FPS y el incremento de 8–9 ms de latencia en 4K.
- **Modelo de planes ficticios (CFO):** estructura el acceso en tres niveles adaptados a distintos perfiles de usuario: **Plan Jugador** (0 €/mes), **Plan Pro** (4,99 €/mes) y **Plan Estudio** (19,99 €/mes).

### 2. Criterios de asignación de roles
- **Salvador Abt, CEO y COO:** asume las decisiones importantes del proyecto y la organización del tiempo, las tareas y los problemas que surgen. Eligió este rol porque considera que son sus puntos fuertes.
- **Pablo Cabezas, CPO y CFO:** como CPO define las funcionalidades del asistente de configuración gráfica para que resuelvan dudas reales de los jugadores sobre compatibilidad, nitidez y latencia. Como CFO estructura los tres planes de precios y analiza la viabilidad del producto. Asumió ambos roles por su interés en conectar el análisis técnico con las necesidades del usuario y el modelo de negocio.
- **Pablo Oliveri, CTO:** se encarga de la parte técnica, del desarrollo de las funcionalidades y de comprobar que la web funciona correctamente. Eligió este rol porque le interesa la parte tecnológica del proyecto y quería responsabilizarse del desarrollo y funcionamiento de las funcionalidades de la página web.
- **Ian San Frutos, CMO y UX/UI Lead:** como CMO se encarga de presentar la empresa, con las páginas de startup, blog y socios. Como UX/UI Lead cuida que sus páginas sigan el diseño común y se lean bien. El rol le tocó en el reparto del grupo.

### 3. Tecnologías utilizadas
- **contacto.js:** Gestiona el formulario de contacto y comprueba que los campos obligatorios estén correctamente rellenados, mostrando mensajes de error o confirmación.
- **calculadora.js:** Muestra la resolución interna de DLSS en una pantalla 4K y el porcentaje de píxeles que dibuja la tarjeta, según el modo de escalado seleccionado (Calidad, Equilibrado, Rendimiento o Ultra rendimiento).
- **HTML:** estructura y contenido de las páginas.
- **CSS:** diseño, en una hoja global compartida (`css/style.css`). La guía de estilo está en `docs/DISENO.md`.
- **Canva y Python:** las ilustraciones se generaron con IA en Canva. Con un script de Python se dividieron en azulejos y se hizo la versión a bloques.
- **JavaScript:** `js/comparador.js` mueve la barra de la portada, que compara el mural a bloques con el nítido. 
- **Git, GitHub y GitHub Pages:** control de versiones y publicación.

**Qué aprendimos al usarlas.** Con HTML, a repetir la misma estructura en todas las páginas. Con CSS, a compartir una sola hoja de estilos para que la web sea coherente. Con JavaScript, a conectar cada script con su página y a validar un formulario. Con GitHub Pages, que las rutas y las extensiones de las imágenes tienen que coincidir exactamente. Y con Git, a hacer `git pull` antes de cada `git push`.

### 4. Selección de socios
Elegimos cuatro empresas reales que cubren partes distintas del proyecto: NVIDIA (la tecnología), Epic Games (la creación de juegos con Unreal Engine), Valve (la tienda de juegos Steam) y PcComponentes (la venta de tarjetas gráficas). La más importante es NVIDIA, porque creó DLSS y todas nuestras recomendaciones tratan sobre su tecnología. No hay ningún acuerdo con ellas: son empresas con las que nos gustaría colaborar, y la página lo indica.

### 5. Descripción del trabajo realizado
**Organización.** Repartimos los siete roles entre los cuatro integrantes. Cada uno se encarga de las páginas de su área, de su perfil y de su parte de este documento.

**Estructura.** `index.html` está en la raíz para que GitHub Pages lo muestre como portada. Las demás páginas están en `public/`, los estilos en `css/`, los scripts en `js/`, las imágenes en `images/`, los datos de los modos de DLSS en `data/` y la guía de estilo en `docs/`. `404.html` es la página que aparece cuando un enlace no existe.

**Proceso.** Primero se crearon las carpetas y todas las páginas con el menú y un texto provisional, para que no hubiera enlaces rotos. Después se publicó la web, y cada integrante completa sus páginas sobre esa base.

**Tareas de cada integrante:**
- **Salvador Abt:** repositorio, estructura, portada, base del diseño visual, página de equipo con el organigrama, perfil personal, publicación en GitHub Pages y esquema del README. Usó Claude (Opus 5.6, de Anthropic) para generar y revisar el código, redactar textos y guiarse con Git paso a paso. Lo eligió porque lo usa como un tutor personal: puede preguntarle cada duda hasta comprenderla. Como toda IA, comete errores y necesita supervisión: su primer diseño parecía una plantilla, propuso animaciones que quedaban forzadas y hubo que descartar, y tampoco conoce el enunciado ni al equipo si no se le explican. Por eso eligió él el estilo visual, descartó lo que no le convencía y revisó el resultado en la web publicada, donde detectó fallos que hubo que corregir. Su conclusión es que la IA ayuda a aprender más si se usa para comprender, y no solo para obtener el resultado.
- **Pablo Cabezas:** desarrollo completo de la página de producto (`public/producto.html`) con los datos técnicos de DLSS y la tabla comparativa de planes, redacción de la página de ayuda y textos legales (`public/faq-legal.html`), creación de su ficha personal (`public/pablo-cabezas.html`) con su fotografía (`images/pablo-cabezas.jpg`) y redacción del apartado de diseño del producto y su seguimiento en el README. Usó Gemini (versión web gratuita) como apoyo para estructurar el código HTML, adaptar los datos técnicos del trabajo sobre DLSS y revisar los textos. Lo eligió por su rapidez para ajustar el contenido a las plantillas compartidas del grupo y por explicar paso a paso cada etiqueta y comando de Git. Como límites observó que no tiene acceso directo al repositorio ni a los archivos locales —por lo que hubo que pasarle las plantillas exactas del equipo para no alterar estilos ni inventar datos— y que requiere revisión manual de rutas, extensiones de archivo (`.jpeg` frente a `.jpg`) y bloques largos que podían quedar cortados al copiarlos.
- **Pablo Oliveri:** Desarrollo de la página personal, creación del formulario de contacto con validación en JavaScript, desarrollo de la calculadora DLSS con sus cuatro modos de funcionamiento, comprobación de las funcionalidades y subida de las contribuciones al repositorio mediante Git y GitHub.
Uso de ChatGPT (GPT-6) como apoyo para generar, revisar y comprender el código. Se utilizó principalmente para resolver dudas de programación, detectar errores y proponer soluciones. Entre sus limitaciones, algunas respuestas no se adaptaban completamente a la estructura del proyecto o contenían errores, por lo que fue necesario revisar, probar y modificar el código antes de utilizarlo.
- **Ian San Frutos:** páginas de startup, blog y socios, perfil personal con su fotografía y sus apartados de este documento. Usó Claude (Opus 5.6, de Anthropic) para generar el código HTML, redactar los textos y guiarse con Git paso a paso. Lo eligió porque ya lo usaba para estudiar y le ayuda a entender el código. Como límite, la IA también se equivoca: en la página de startup dejó las fechas pegadas al texto y hubo que separarlas en otra sección. Por eso comprobó cada página en el navegador antes de subirla.

### 6. Problemas encontrados
- **GitHub rechazó la primera subida (error GH007).** Los commits llevaban un correo que la cuenta tenía protegido. Se solucionó desactivando en los ajustes de GitHub el bloqueo de subidas que muestran el correo.
- **El primer diseño parecía una plantilla** y no mostraba qué hace el producto. Se rehízo con un mural que pasa de bloques a nítido, como hace DLSS.
- **La web resultaba muy estática.** Se probaron dos versiones con animaciones (azulejos que giraban y un mural en movimiento), pero quedaban forzadas. Al final se optó por partes que controla el visitante y que explican el producto: el comparador, el esquema de modos a escala y el mapa de la web.
- **Atribución de commits y rutas de imagen (Pablo Cabezas).** Al principio hubo que configurar el correo vinculado a GitHub en Git (`user.email`) para que los commits quedaran asociados correctamente a la cuenta, además de renombrar la fotografía de perfil de `.jpeg` a `.jpg` para que coincidiera exactamente con la ruta del HTML en GitHub Pages y hacer `git pull` antes de cada `git push` para sincronizar cambios con el resto del equipo.
- **Conflicto al actualizar el README con Git (Pablo Oliveri).** Uno de los problemas que encontré fue un conflicto de Git al actualizar el README, ya que había cambios realizados tanto en mi repositorio local como en el remoto. Para solucionarlo, utilicé `git pull --rebase`, revisé los cambios y resolví el conflicto antes de volver a subir los archivos con `git push`. Esto me ayudó a entender mejor cómo gestionar los cambios compartidos en un repositorio.
- **Empezar con Git y la terminal (Ian San Frutos).** Al principio no sabía usar Git ni la terminal. Lo resolvió siguiendo siempre la misma rutina: `git pull` antes de empezar, `git add` solo con sus archivos, `git commit` con un mensaje claro y `git push`. Así subió cada página por separado y sin conflictos.

### 7. Conclusiones
**Valoración del grupo.** La web presenta el producto completo, pero la calculadora solo muestra los cuatro modos de DLSS en 4K. El siguiente paso sería que también tuviera en cuenta la tarjeta y el juego. En la colaboración, repartir las páginas por personas funcionó bien: los conflictos aparecieron en el README, que era el archivo que editábamos todos. En lo técnico, usar solo HTML, CSS y JavaScript, sin librerías, hizo la web más fácil de entender y de publicar.

**Conclusión de cada integrante:**
- **Salvador Abt:** he aprendido a organizar y repartir el trabajo de un grupo: quién hace cada página, en qué orden y para qué día. Lo más difícil fue entender Git y sus errores, como el GH007, que bloqueó la primera subida por la privacidad del correo. La próxima vez haría un boceto antes de programar, porque el diseño cambió varias veces y un dibujo previo habría ahorrado parte de ese trabajo.
- **Pablo Cabezas:** he aprendido a trasladar un análisis técnico complejo sobre DLSS a una estructura web clara en HTML semántico manteniendo coherencia con la hoja de estilos compartida del equipo, así como a trabajar de forma coordinada en un mismo repositorio con Git (`add`, `commit`, `pull` y `push`). Lo más delicado fue cuidar los detalles de rutas, extensiones de archivo y sincronización antes de subir cambios para no pisar el trabajo de los demás.
- **Pablo Oliveri:** He aprendido a desarrollar funcionalidades web con HTML y JavaScript y a trabajar con Git y GitHub en un proyecto compartido. Lo más difícil fue conectar correctamente los archivos y solucionar errores durante el desarrollo. La próxima vez intentaría planificar mejor el código y probar cada funcionalidad desde el principio para evitar problemas al final.
- **Ian San Frutos:** he aprendido a usar Git, GitHub y Visual Studio Code, y cómo se organiza una página HTML. Lo más difícil fue entender el código HTML. La próxima vez aprendería Git antes de empezar.