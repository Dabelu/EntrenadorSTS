<p align="center"><img src="desktop/build/icon.png" width="96" alt=""></p>

# Entrenador STS

Entrenador sin conexión para el examen teórico STS de drones de AESA (escenarios estándar STS-01 y STS-02). Practicas por materias con la explicación de cada respuesta, repasas tus fallos y haces simulacros con el formato del examen.

*Offline trainer, in Spanish, for the Spanish STS drone theory exam (EU standard scenarios STS-01 and STS-02).*

![Pantalla de inicio: ocho drones, uno por materia, a la altura de las preguntas dominadas](docs/captura.png)

> **No es una app oficial ni usa preguntas de AESA.** Las preguntas son originales, escritas a partir del temario y del reglamento, y pueden tener errores. Si algo no cuadra, manda el texto legal.

## Descargar

En [Releases](https://github.com/Dabelu/EntrenadorSTS/releases/latest):

- **Cualquier sistema:** `EntrenadorSTS.html`. Ábrelo con el navegador; no necesita conexión ni instalación.
- **Windows:** `EntrenadorSTS-Windows.zip`. Descomprime y abre el `.exe`, no se instala. No está firmado: si SmartScreen avisa, «Más información» y «Ejecutar de todas formas».
- **Linux:** el `.AppImage`. Dale permiso de ejecución y ábrelo.

El progreso se guarda en tu navegador o en tu equipo. No se envía a ningún sitio.

## Qué incluye

- **202 preguntas en 8 materias**, con explicación y referencia. De ellas, 16 son de cálculo y cambian de números cada vez.
- **Simulacros:** 40 preguntas en 40 minutos (con A1/A3) o 30 en 30 (si además tienes A2). Se aprueba con el 75 %.
- **Repaso de fallos:** una pregunta fallada vuelve hasta que la aciertas dos veces seguidas.
- **Teclado:** `A`-`D` o `1`-`4` para responder, flechas para moverte.

## Sin confirmar

- AESA no publica cómo reparte las preguntas entre materias. Aquí se reparten por igual.
- Tampoco aclara si los fallos restan en el STS. Aquí no restan.
- Falta una pregunta sobre la duración de la declaración operacional (UAS.SPEC.085), porque no se pudo contrastar.

## Fuentes

- [AESA, examen de conocimientos teóricos STS](https://www.seguridadaerea.gob.es/es/node/2869)
- [AESA, temario STS](https://www.seguridadaerea.gob.es/sites/default/files/Temario.examen.conocimientos.teoricos.Syllabus.pdf)
- [EASA, Apéndice 1: escenarios estándar](https://www.easa.europa.eu/et/downloads/105852/en)
- Reglamentos (UE) 2019/947 y 2019/945

## Corregir o añadir preguntas

Están en `src/bank1.js` (materias 1 a 4) y `src/bank2.js` (5 a 8), una por línea. Las de cálculo están en `src/app.js`. No cambies el `id` de una pregunta existente: el progreso guardado depende de él.

```sh
npm install
npm test                    # genera EntrenadorSTS.html y lo prueba (necesita Chrome)
cd desktop && npm install
npm run dist                # programas de Windows y Linux en dist-desktop/
```

## Licencia

Código y preguntas: © 2026 Dabelu, [todos los derechos reservados](LICENSE). Puedes descargar la app y usarla gratis para uso personal. Tipografía B612: [SIL Open Font License 1.1](fonts/OFL.txt).
