# Entre Líneas — página de pedidos

Página de una sola pantalla para **Entre Líneas** (@entrelineas.myg), el taller
de Gaby y Marcela en Puebla: cuadros con figuras LEGO, arte en piedras, cajas de
regalo, servilletas y etiquetas.

**Qué resuelve.** Hoy los pedidos entran por Instagram, se pasan a WhatsApp y
cada pieza se pide distinto, así que la información llega revuelta. Esta página
recibe al cliente, le enseña qué se hace, y lo lleva a un formulario que arma un
mensaje de WhatsApp ordenado, con folio y con un bloque de datos que la futura
app de pedidos podrá leer.

```
entrelineas/
├── index.html              ← todo el sitio: HTML, CSS y JS adentro
├── assets/galeria/         ← las fotos (hoy provisionales)
├── extraer-defectos.mjs    ← genera los textos de fábrica para el editor
├── PENDIENTES.md           ← lo que falta preguntarle a Gaby
├── MENSAJE-PARA-GABY.txt   ← el texto para mandarle por WhatsApp
└── README.md
```

Sin frameworks, sin npm, sin build: se abre con doble clic y se publica gratis
en GitHub Pages.

## Lo que hay que tocar para cambiar algo

Todo lo configurable vive al inicio del `<script>`, al final del archivo:

- `CONFIG.whatsapp` — el número, en formato `52` + lada + número.
- `CONFIG.margen` — los umbrales del semáforo de fechas (**provisionales**, ver
  `PENDIENTES.md` (local, fuera del repo)).
- `GALERIA` — las fotos, con su pie y su descripción. Cada entrada lleva `url`
  (una ruta dentro de `assets/`), `pie`, `alt` y las medidas `w` y `h`.
- `OCASIONES` y `CINTA` — los textos que desfilan y los botones de ocasión.
- `CAMPOS_POR_PIEZA` — qué campos del formulario aparecen según la pieza.

Los colores y las dos tipografías están en `:root`, hasta arriba del `<style>`.
Cambiar la identidad completa del sitio son diez líneas ahí — pero los rosas
están calibrados para contraste accesible y no se deben cambiar sin volver a
medir; el porqué está en `PENDIENTES.md` (local, fuera del repo).

El tono del diseño es deliberado: nada de negro puro, esquinas amplias,
botones de pastilla en minúsculas y un trazo dibujado a mano bajo cada título.
La primera versión salió con mayúsculas espaciadas y negros duros, y se leía
como despacho de abogados, no como un taller de regalos.

## El formulario

Captura nombre, tipo de pieza, ocasión, número de personas o cantidad (según la
pieza), la frase que va impresa, la fecha en que la necesita, si recoge en Puebla
o va por paquetería, y detalles libres.

Al elegir fecha calcula los días hábiles que faltan y muestra un aviso —tiempo
cómodo, ajustado o muy justo— sin bloquear nunca el envío. El mensaje se puede
revisar en la caja de resumen antes de mandarlo, y hay un botón de **Copiar
mensaje** por si el navegador bloquea la ventana de WhatsApp.

Nada se manda a un servidor y nada se guarda en el navegador: los datos viajan
sólo dentro del mensaje de WhatsApp.

## Gaby puede cambiar la página sin tocar código

Desde la app de gestión, en la pestaña **mi página**, Gaby y Marcela cambian los
textos y las fotos del sitio y le dan a **publicar**. No hace falta editar el
HTML ni pedírselo a nadie. Elita, que tiene rol de apoyo, no entra ahí: captura
pedidos, no cambia lo que el mundo lee del negocio.

**El HTML sigue siendo la verdad.** Los textos de fábrica están escritos aquí, no
duplicados en un archivo de configuración. Firestore guarda **solo las claves que
alguien cambió**. Eso tiene tres consecuencias que valen más que la comodidad:
la página funciona completa sin JavaScript, Google la lee igual que antes, y si
Firestore falla o el CDN de Firebase no carga, el visitante ve el sitio original
en vez de una pantalla en blanco. El formulario de pedidos —lo único que produce
dinero— no depende de Firebase para nada.

Lo editable se marca en el HTML con `data-ed="clave"` para textos y
`data-ed-img="clave"` para las siete imágenes fijas. Después de cambiar
cualquiera de esos textos hay que correr:

```
node extraer-defectos.mjs
```

que regenera `../gestion/contenido-defecto.js`. Ese archivo es lo que le permite
al editor enseñar el texto original y ofrecer el botón de **restaurar**. Está
generado a propósito: si se copiara a mano, tarde o temprano diría algo distinto
de lo que muestra la página.

Se trabaja sobre un **borrador privado** y solo el botón de publicar lo pasa al
documento público. Nadie ve una errata a media edición. Publicar reemplaza el
documento completo, no lo mezcla: una clave que se quitó del borrador tiene que
desaparecer de la página.

Las fotos se guardan en Firestore como bytes, hasta veinte, con un tope de 280 KB
cada una. La app las achica sola antes de subirlas, así que Gaby manda la foto
tal como sale del celular. No se usó Firebase Storage porque desde febrero de
2026 exige plan de pago.

**Lo que el editor no cambia:** el título de la pestaña del navegador y lo que
aparece al compartir el enlace en Facebook o WhatsApp. Eso vive en las etiquetas
`meta` del `<head>` y las redes no ejecutan JavaScript al leer un enlace, así que
cambiarlo desde el navegador no serviría de nada. Se toca en el código.

## Estado

Borrador para enseñar. Antes de publicarla hay que reemplazar las fotos y
resolver los huecos de `PENDIENTES.md` (local, fuera del repo).
