// ═══════════════════════════════════════════════════════════════
//  Extrae los textos "de fábrica" de index.html
// ═══════════════════════════════════════════════════════════════
//  La página NO duplica sus textos en ningún lado: el HTML es la
//  fuente de verdad, y por eso sigue viéndose completa sin JavaScript
//  y Google la lee igual que antes.
//
//  Pero el editor de la app de gestión sí necesita saber cuál era el
//  texto original, para poder mostrar "restaurar". Este script lo
//  DERIVA del HTML en vez de que alguien lo copie a mano: así nunca
//  se desincronizan.
//
//  Correr después de tocar cualquier texto marcado con data-ed:
//     node extraer-defectos.mjs
//
//  Escribe ../gestion/contenido-defecto.js
// ═══════════════════════════════════════════════════════════════
import { readFileSync, writeFileSync } from 'node:fs';

const ORIGEN  = new URL('./index.html', import.meta.url);
const DESTINO = new URL('../gestion/contenido-defecto.js', import.meta.url);

const html = readFileSync(ORIGEN, 'utf8');

// HTML → la marca sencilla que escribe Gaby (la misma de WhatsApp).
// Es la inversa exacta de aHTML() en index.html; si una cambia, la otra también.
function aMarca(frag) {
  return frag
    .replace(/<strong>(.*?)<\/strong>/gis, '*$1*')
    .replace(/<b>(.*?)<\/b>/gis,           '*$1*')
    .replace(/<em>(.*?)<\/em>/gis,         '_$1_')
    .replace(/<i>(.*?)<\/i>/gis,           '_$1_')
    .replace(/<br\s*\/?>/gi,               '\n')
    .replace(/<[^>]+>/g,                   '')   // cualquier otra etiqueta se cae
    .replace(/&amp;/g,  '&')
    .replace(/&lt;/g,   '<')
    .replace(/&gt;/g,   '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g,  "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .replace(/ *\n */g, '\n')
    .trim();
}

// Recorre el HTML como texto: no hay DOM en Node y no vamos a meter una
// dependencia para leer 74 atributos.
function extraer() {
  const textos = {}, imagenes = {};
  const errores = [];

  // ── textos: <tag ... data-ed="clave" ...> ... </tag> ──────────
  const re = /<([a-z0-9]+)([^>]*\bdata-ed="([^"]+)"[^>]*)>/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    const etiqueta = m[1].toLowerCase();
    const clave    = m[3];
    if (clave in textos) { errores.push('clave repetida: ' + clave); continue; }

    // Cierre de la etiqueta contando anidamiento, porque hay <p> con <strong> dentro.
    const abre  = new RegExp('<' + etiqueta + '\\b', 'gi');
    const cierra = new RegExp('</' + etiqueta + '\\s*>', 'gi');
    let i = re.lastIndex, nivel = 1, fin = -1;
    while (nivel > 0) {
      abre.lastIndex = i; cierra.lastIndex = i;
      const a = abre.exec(html), c = cierra.exec(html);
      if (!c) break;
      if (a && a.index < c.index) { nivel++; i = a.index + 1; }
      else { nivel--; i = c.index + 1; fin = c.index; }
    }
    if (fin < 0) { errores.push('no encontré el cierre de ' + clave); continue; }
    textos[clave] = aMarca(html.slice(re.lastIndex, fin));
  }

  // ── imágenes: <img ... data-ed-img="clave" ...> ───────────────
  const reImg = /<img([^>]*\bdata-ed-img="([^"]+)"[^>]*)>/gi;
  while ((m = reImg.exec(html)) !== null) {
    const atributos = m[1], clave = m[2];
    const src = /\bsrc="([^"]*)"/i.exec(atributos);
    const alt = /\balt="([^"]*)"/i.exec(atributos);
    if (!src) { errores.push('la imagen ' + clave + ' no tiene src'); continue; }
    imagenes[clave] = { url: src[1], alt: alt ? aMarca(alt[1]) : '' };
  }

  // ── galería: el arreglo GALERIA del <script> ──────────────────
  const bloque = /const GALERIA = \[([\s\S]*?)\n\];/.exec(html)
              || /let GALERIA = \[([\s\S]*?)\n\];/.exec(html);
  const galeria = [];
  if (bloque) {
    for (const linea of bloque[1].split('\n')) {
      const url = /url\s*:\s*'([^']+)'/.exec(linea);
      const pie = /pie\s*:\s*'([^']*)'/.exec(linea);
      const alt = /alt\s*:\s*'([^']*)'/.exec(linea);
      const w   = /\bw\s*:\s*(\d+)/.exec(linea);
      const h   = /\bh\s*:\s*(\d+)/.exec(linea);
      if (url) galeria.push({
        url: url[1], pie: pie ? pie[1] : '', alt: alt ? alt[1] : '',
        w: w ? +w[1] : 0, h: h ? +h[1] : 0
      });
    }
  } else {
    errores.push('no encontré el arreglo GALERIA');
  }

  return { textos, imagenes, galeria, errores };
}

const { textos, imagenes, galeria, errores } = extraer();

if (errores.length) {
  console.error('FALLÓ:\n  ' + errores.join('\n  '));
  process.exit(1);
}

const cabecera = `// ═══════════════════════════════════════════════════════════════
//  GENERADO — no editar a mano
// ═══════════════════════════════════════════════════════════════
//  Sale de pagina-web/index.html con:  node extraer-defectos.mjs
//  Es lo que la página muestra cuando NADIE ha editado esa clave.
//  Sirve para que el editor pueda enseñar el texto original y para el
//  botón de "restaurar". Si lo editas aquí, la próxima corrida lo pisa.
//
//  ${Object.keys(textos).length} textos · ${Object.keys(imagenes).length} imágenes · ${galeria.length} fotos de galería
// ═══════════════════════════════════════════════════════════════
`;

const cuerpo =
  'export const TEXTOS_DEFECTO = ' + JSON.stringify(textos, null, 2) + ';\n\n' +
  'export const IMAGENES_DEFECTO = ' + JSON.stringify(imagenes, null, 2) + ';\n\n' +
  'export const GALERIA_DEFECTO = ' + JSON.stringify(galeria, null, 2) + ';\n';

writeFileSync(DESTINO, cabecera + '\n' + cuerpo, 'utf8');
console.log(
  'Escrito ../gestion/contenido-defecto.js — ' +
  Object.keys(textos).length + ' textos, ' +
  Object.keys(imagenes).length + ' imágenes, ' +
  galeria.length + ' fotos.'
);
