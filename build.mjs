// Une src/ y fonts/ en un único HTML que funciona sin conexión.
import { readFileSync, writeFileSync } from 'node:fs';
const lee = (r, c = 'utf8') => readFileSync(new URL(r, import.meta.url), c);
const fuentes = [400, 700].map((p) => `@font-face{font-family:B612;font-weight:${p};font-display:swap;src:url(data:font/woff2;base64,${lee(`fonts/b612-latin-${p}-normal.woff2`, 'base64')}) format('woff2')}`).join('\n');
const html = lee('src/index.html')
  .replace('/*FONTS*/', () => fuentes)
  .replace('/*BANK*/', () => lee('src/bank1.js') + lee('src/bank2.js'))
  .replace('/*APP*/', () => lee('src/app.js'));
writeFileSync(new URL('EntrenadorSTS.html', import.meta.url), html);
console.log(`EntrenadorSTS.html: ${Math.round(html.length / 1024)} KB`);
