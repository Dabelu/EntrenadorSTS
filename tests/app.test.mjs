// Recorre la app en Chrome con la red cortada.
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
const URL_APP = new URL('../EntrenadorSTS.html', import.meta.url).href;
let nav;
before(async () => { nav = await chromium.launch({ channel: 'chrome', args: ['--no-sandbox'] }); });
after(() => nav?.close());
const abre = async (ancho = 1200, alto = 860) => {
  const c = await nav.newContext({ viewport: { width: ancho, height: alto }, offline: true });
  const p = await c.newPage(); p.fallos = [];
  p.on('pageerror', (e) => p.fallos.push(e.message));
  p.on('request', (r) => { if (!/^(file|data|blob):/.test(r.url())) p.fallos.push(`red: ${r.url()}`); });
  await p.goto(URL_APP); return p;
};
const correcta = (p) => p.evaluate(() => { const s = JSON.parse(localStorage['sts-entrenador-sesion']); return s.items[s.i].ok; });

test('las preguntas de cálculo nunca repiten opciones ni dan números rotos', async () => {
  const p = await abre();
  const malas = await p.evaluate(() => { const o = []; for (const q of __sts.BANCO) for (let i = 0; i < 1000 && (i < 1 || q.id % 100 > 30); i++) { const s = __sts.saca(q); if (new Set(s.ops).size !== 4 || s.ok < 0 || /NaN|undefined/.test(s.q + s.ops + s.exp)) o.push([q.id, s.q, s.ops]); } return o; });
  assert.deepEqual(malas, []); assert.deepEqual(p.fallos, []);
});
test('práctica: explica, guarda y manda los fallos a repaso', async () => {
  const p = await abre(); await p.click('#mats [data-t="8"]');
  for (let i = 0; i < 20; i++) {
    const k = await correcta(p); await p.keyboard.press('abcd'[i % 4 === 3 ? (k + 1) % 4 : k]);
    assert.ok(await p.isVisible('#p-exp'));
    if (i === 5) { await p.reload(); assert.equal(await p.textContent('#p-num'), 'Pregunta 6 de 20'); }
    await p.click('#b-sig');
  }
  assert.equal(await p.textContent('#r-tit'), '15 de 20 aciertos');
  await p.click('#v-res [data-ir]'); assert.equal(await p.textContent('#b-fallos'), 'Repasar fallos (5)');
  assert.deepEqual(p.fallos, []);
});
test('simulacro: 5 por materia, 40 minutos y aprobado en 30', async () => {
  const p = await abre();
  for (const [aciertos, nota] of [[30, 'Apto: 30 de 40'], [29, 'No apto: 29 de 40']]) {
    await p.click('#b-sim'); await p.click('#b-arranca');
    const n = await p.evaluate(() => { const s = JSON.parse(localStorage['sts-entrenador-sesion']), t = {}; s.items.forEach((x) => { t[x.t] = (t[x.t] || 0) + 1; }); return [Object.values(t), new Set(s.items.map((x) => x.id)).size, Math.round((s.fin - Date.now()) / 6e4)]; });
    assert.deepEqual(n, [Array(8).fill(5), 40, 40]);
    for (let i = 0; i < 40; i++) { const k = await correcta(p); await p.keyboard.press(String((i < aciertos ? k : (k + 1) % 4) + 1)); if (i < 39) await p.keyboard.press('ArrowRight'); }
    await p.click('#b-entrega'); await p.click('#d-si');
    assert.equal(await p.textContent('#r-tit'), nota); await p.click('#v-res [data-ir]');
  }
  assert.deepEqual(p.fallos, []);
});
test('al acabarse el tiempo se entrega solo', async () => {
  const p = await abre(); await p.click('#b-sim'); await p.check('#perfil-a2'); await p.click('#b-arranca');
  await p.keyboard.press(String(await correcta(p) + 1));
  await p.evaluate(() => { const s = JSON.parse(localStorage['sts-entrenador-sesion']); s.fin = Date.now() - 5; localStorage['sts-entrenador-sesion'] = JSON.stringify(s); });
  await p.reload(); assert.equal(await p.textContent('#r-tit'), 'No apto: 1 de 30'); assert.match(await p.textContent('#r-txt'), /Se acabó el tiempo/);
});
test('cabe en un móvil de 360 px', async () => {
  const p = await abre(360, 740); const ancho = () => p.evaluate(() => document.documentElement.scrollWidth);
  assert.equal(await ancho(), 360); await p.click('#b-todo'); await p.keyboard.press('a'); assert.equal(await ancho(), 360);
});
