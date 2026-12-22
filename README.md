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
| Pablo Oliveri | pabloliveri | CTO |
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
- **Canva y Python:** las ilustraciones se generaron con IA en Canva. Con un script de Python se dividieron en azulejos y se hizo la versión a bloques.
- **JavaScript:** `js/comparador.js` mueve la barra de la portada, que compara el mural a bloques con el nítido. _Pendiente (CTO): calculadora y formulario._
- **Git, GitHub y GitHub Pages:** control de versiones y publicación.

### 4. Selección de socios
_Pendiente (CMO)._

### 5. Descripción del trabajo realizado
**Organización.** Repartimos los siete roles entre los cuatro integrantes. Cada uno se encarga de las páginas de su área, de su perfil y de su parte de este documento.

**Estructura.** `index.html` está en la raíz para que GitHub Pages lo muestre como portada. Las demás páginas están en `public/`, los estilos en `css/`, los scripts en `js/`, las imágenes en `images/`, los datos de los modos de DLSS en `data/` y la guía de estilo en `docs/`. `404.html` es la página que aparece cuando un enlace no existe.

**Proceso.** Primero se crearon las carpetas y todas las páginas con el menú y un texto provisional, para que no hubiera enlaces rotos. Después se publicó la web, y cada integrante completa sus páginas sobre esa base.

**Tareas de cada integrante:**
- **Salvador Abt:** repositorio, estructura, portada, base del diseño visual, página de equipo con el organigrama, perfil personal, publicación en GitHub Pages y esquema del README. Usó Claude (IA) para generar y revisar el código y los textos.
- **Pablo Cabezas:** _pendiente._
- **Pablo Oliveri:** _pendiente._
- **Ian San Frutos:** _pendiente._

### 6. Problemas encontrados
- **GitHub rechazó la primera subida (error GH007).** Los commits llevaban un correo que la cuenta tenía protegido. Se solucionó desactivando en los ajustes de GitHub el bloqueo de subidas que muestran el correo.
- **El primer diseño parecía una plantilla** y no mostraba qué hace el producto. Se rehízo con un mural que pasa de bloques a nítido, como hace DLSS.
- **La web resultaba muy estática.** Se probaron dos versiones con animaciones (azulejos que giraban y un mural en movimiento), pero quedaban forzadas. Al final se optó por partes que controla el visitante y que explican el producto: el comparador, el esquema de modos a escala y el mapa de la web.
- _Pendiente: añadir los problemas de cada integrante._

### 7. Conclusiones
- **Salvador Abt:** he aprendido a organizar y repartir el trabajo de un grupo: quién hace cada página, en qué orden y para qué día. Lo más difícil fue entender Git y sus errores, como el GH007, que bloqueó la primera subida por la privacidad del correo. La próxima vez haría un boceto antes de programar, porque el diseño cambió varias veces y un dibujo previo habría ahorrado parte de ese trabajo.
- **Pablo Cabezas:** _pendiente._
- **Pablo Oliveri:** _pendiente._
- **Ian San Frutos:** _pendiente._
