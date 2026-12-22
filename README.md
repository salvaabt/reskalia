# Reskalia

Startup ficticia que recomienda la configuración gráfica (DLSS) según la tarjeta y el juego de cada usuario.
Práctica 2 de Fundamentos de Ingeniería Informática, UFV. Grupo B2 1.

- **Web:** https://salvaabt.github.io/reskalia/
- **Repositorio:** https://github.com/salvaabt/reskalia

## Equipo y roles

| Integrante | Usuario de GitHub | Rol |
|---|---|---|
| Salvador Abt | salvaabt | CEO y COO |
| Pablo Cabezas | Pendiente | CPO y CFO |
| Pablo Oliveri | Pendiente | CTO |
| Ian San Frutos | Pendiente | CMO y UX/UI Lead |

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
_Pendiente (CPO)._

### 2. Criterios de asignación de roles
- **Salvador Abt, CEO y COO:** asume las decisiones importantes del proyecto y la organización del tiempo, las tareas y los problemas que surgen. Eligió este rol porque considera que son sus puntos fuertes.
- **Pablo Cabezas, CPO y CFO:** _pendiente._
- **Pablo Oliveri, CTO:** _pendiente._
- **Ian San Frutos, CMO y UX/UI Lead:** _pendiente._

### 3. Tecnologías utilizadas
- **HTML:** estructura y contenido de las páginas.
- **CSS:** diseño, en una hoja global compartida (`css/style.css`). La guía de estilo está en `docs/DISENO.md`.
- **Canva y Python:** las ilustraciones se generaron con IA en Canva. Con scripts de Python se dividieron en azulejos, se pixelaron y se animaron: el movimiento del mural se consigue deformando poco a poco la propia pintura (banderas, nubes, alas).
- **JavaScript:** `js/animaciones.js` pone en marcha los vídeos y los fundidos de la portada solo cuando se ven, y permite pausarlos. _Pendiente (CTO): calculadora y formulario._
- **Git, GitHub y GitHub Pages:** control de versiones y publicación.

### 4. Selección de socios
_Pendiente (CMO)._

### 5. Descripción del trabajo realizado
**Organización.** Repartimos los siete roles entre los cuatro integrantes. Cada uno se encarga de las páginas de su área, de su perfil y de su parte de este documento.

**Estructura.** `index.html` está en la raíz para que GitHub Pages lo muestre como portada. Las demás páginas están en `public/`, los estilos en `css/`, los scripts en `js/`, las imágenes en `images/` y la guía de estilo en `docs/`.

**Proceso.** Primero se crearon las carpetas y todas las páginas con el menú y un texto provisional, para que no hubiera enlaces rotos. Después se publicó la web, y cada integrante completa sus páginas sobre esa base.

**Tareas de cada integrante:**
- **Salvador Abt:** repositorio, estructura, portada, base del diseño visual, página de equipo con el organigrama, perfil personal, publicación en GitHub Pages y esquema del README. Usó Claude (IA) para generar y revisar el código y los textos.
- **Pablo Cabezas:** _pendiente._
- **Pablo Oliveri:** _pendiente._
- **Ian San Frutos:** _pendiente._

### 6. Problemas encontrados
- **GitHub rechazó la primera subida (error GH007).** Los commits llevaban un correo que la cuenta tenía protegido. Se solucionó desactivando en los ajustes de GitHub el bloqueo de subidas que muestran el correo.
- **El primer diseño parecía una plantilla** y no mostraba qué hace el producto. Se rehízo con un mural que pasa de bloques a nítido, como hace DLSS.
- **La web resultaba muy estática.** La primera solución (azulejos que giraban y personajes que cruzaban la página) quedaba forzada. Se sustituyó por un mural que se mueve por sí mismo y por fundidos suaves, con botón de pausa y respetando la opción de reducir el movimiento.
- _Pendiente: añadir los problemas de cada integrante._

### 7. Conclusiones
_Pendiente (todos)._
