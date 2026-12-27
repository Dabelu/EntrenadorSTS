// Compila el HTML y lo copia dentro del envoltorio.
import { copyFileSync, mkdirSync } from 'node:fs';
await import('../../build.mjs');
const r = (p) => new URL(p, import.meta.url);
mkdirSync(r('../app'), { recursive: true });
copyFileSync(r('../../EntrenadorSTS.html'), r('../app/index.html'));
