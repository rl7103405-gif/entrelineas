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
- `GALERIA` — las fotos, con su pie y su descripción.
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

## Estado

Borrador para enseñar. Antes de publicarla hay que reemplazar las fotos y
resolver los huecos de `PENDIENTES.md` (local, fuera del repo).
