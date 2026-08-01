# `_shared/` — componentes canónicos del curso

Estos archivos son la **fuente de verdad** del sistema de diseño y de los componentes
interactivos de *Epidemiología del Cuidado Paliativo* (37542002).

---

## La regla que explica esta carpeta

Por la regla de portabilidad de [`CLAUDE.md`](../CLAUDE.md), **cada HTML del curso es un
archivo autocontenido que debe abrir con doble clic, sin servidor y sin conexión.** Un
portátil sin wifi en un aula de la UAN tiene que poder abrir la estación y trabajarla.

Eso prohíbe lo que sería natural en cualquier otro proyecto:

```html
<!-- ✗ NUNCA: se rompe en cuanto el archivo se descarga o se mueve -->
<link rel="stylesheet" href="../_shared/base.css">
<script src="../_shared/deck.js"></script>
```

En su lugar, **el contenido de estos archivos se copia en línea** dentro del `<style>` y
del `<script>` de cada clase. `_shared/` no se sirve: se consulta.

**Consecuencia que hay que asumir:** corregir un componente no propaga la corrección. Si
arreglas algo aquí, hay que llevarlo a mano a los archivos que ya lo incluyen. Por eso
conviene mantener los componentes pequeños y estables.

---

## Qué hay aquí

| Archivo | Qué es | Dónde nació |
|---|---|---|
| `tokens.css` | Paleta, sombras, radios y tipografía. **No cambiar los hex.** | Sesión 7 |
| `base.css` | Layout, diapositivas, tarjetas, acordeón, quiz, barra de navegación e impresión | Sesión 7 |
| `deck.js` | Navegación de diapositivas por teclado y acordeón de pasos | Sesión 7 |
| `quiz.js` | Autoevaluación con retroalimentación pedagógica | Estación A, Sesión 7 |
| `calculadora-medidas.js` | Medidas de frecuencia, asociación e impacto sobre tabla 2×2 | Sesión 4 |
| `telemetria.js` | Envío al tablero en vivo vía Google Apps Script | Estaciones de la Sesión 7 |
| `plantilla-clase.html` | Plantilla completa que ya incluye todo lo anterior en línea | — |

**Para empezar una sesión nueva, copia `plantilla-clase.html`.** Ya trae los seis
componentes integrados y probados; no hay que ensamblarlos a mano.

---

## Contrato de cada componente

### `deck.js`
Espera `<section class="slide" data-title="…">` dentro de `<main class="deck">`, y una
barra `<nav class="nav">` con los ids `progreso`, `nav-titulo`, `btn-prev`, `cuenta`,
`btn-next`. Teclado: `←` `→`, `PageUp`/`PageDown`, espacio, `Home`/`End`, `F` pantalla
completa y `1`–`9` para salto directo. Expone `Deck.mostrar(i)`, `Deck.actual()`,
`Deck.total()` y `Deck.alCambiar(fn)`.

### `quiz.js`
Espera `<div class="quiz" data-quiz data-correcta="b">` con radios y bloques
`data-fb-ok` / `data-fb-no`. Se puede añadir `data-fb-para="a"` por distractor para que
cada error reciba la explicación de *su* error. Emite `quiz:respuesta`.

> **Regla pedagógica:** la retroalimentación explica *por qué*. Un acierto sin
> explicación no enseña nada, y un «incorrecto» a secas, menos.

### `calculadora-medidas.js`
`Calculadora.medidas(a, b, c, d, diseno)` es una función pura; `Calculadora.conectar()`
la enchufa al marcado de la plantilla. Calcula R1, R0, Rt, RR, OR, RD, NNT, las
fracciones y sus IC 95 % (OR por Woolf, RR por Katz).

Dos decisiones que no son cosméticas y conviene no revertir:

1. **FAE ≠ FAP.** La fracción atribuible *en expuestos* y la *poblacional* responden
   preguntas distintas; la segunda depende además de cuán frecuente sea la exposición.
   Confundirlas sobreestima el impacto poblacional de un factor poco prevalente.
2. **El diseño decide qué medida es legítima.** Con `diseno: 'caso-control'` la
   calculadora **deja de mostrar** RR, RD, fracciones y NNT, porque el investigador fija
   cuántos casos y cuántos controles hay y los riesgos no son estimables. Solo el OR se
   interpreta. Calcular el resto y presentarlo como válido es un error frecuente.

Además, cuando RR < 1 la fracción atribuible se volvería negativa (un `−266 %` que no
significa nada), así que la calculadora reporta **fracción prevenida** y cambia el rótulo.

### `telemetria.js`
`Telemetria.iniciar({ sesion, version, endpoint, token, paso })`. Se engancha solo a los
eventos de `quiz.js` y `calculadora-medidas.js`.

- Se envía con `Content-Type: text/plain` **a propósito**: Apps Script no atiende el
  preflight de CORS que dispara `application/json`, y el envío fallaría.
- Con `endpoint: ''` la telemetría queda desactivada en silencio y todo lo demás sigue
  funcionando. Es el modo correcto para un archivo publicado sin tablero.
- Un fallo de red **nunca** rompe la clase: todo va con `.catch()`.
- Token por sesión con la convención `UAN_SES{n}_2026_{DDMMM}`.

> **Datos:** solo equipo o iniciales. Nunca datos identificables de pacientes reales —
> los estudiantes trabajan con casos anonimizados.

---

## Al modificar un componente

1. Cámbialo aquí primero.
2. Comprueba que sigue abriendo **descargado y sin conexión**.
3. Propágalo a los HTML que lo incluyen en línea y anótalo en el commit.
4. Si tocas `calculadora-medidas.js`, comprueba antes los casos conocidos:

   | a,b,c,d | diseño | RR | OR | RD | FAE | FAP | NNT |
   |---|---|---|---|---|---|---|---|
   | 40,60,20,80 | cohorte | 2,00 | 2,67 | 20,0 pp | 50,0 % | 33,3 % | 5 |
   | 50,50,50,50 | cohorte | 1,00 | 1,00 | 0,0 pp | 0,0 % | 0,0 % | n/a |
   | 15,85,55,45 | cohorte | 0,27 | 0,14 | −40,0 pp | 72,7 % *prevenida* | 36,4 % *prevenida* | 3 |
   | 40,60,20,80 | caso-control | n/a | 2,67 | n/a | n/a | n/a | n/a |

   Con una celda en cero el resultado debe ser `valido: false`, no `Infinity`.
