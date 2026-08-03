# CLAUDE.md — Convenciones del repositorio

Repositorio: **Epidemiología del Cuidado Paliativo (37542002)** · Maestría en Cuidados Paliativos · Universidad Antonio Nariño.
Publicación: `https://jboglop.github.io/Epidemiologia-en-CP/`

> **Lee `Handoff.md` antes de trabajar.** Este archivo son las reglas; `Handoff.md` es el contexto, la cronología y el backlog.

---

## Idioma

- Todo el material, los comentarios de código, los commits y los README van **en español**.
- **Excepción:** la Sesión 9 (Unidad 4, "Programs used in epidemiological studies") se construye con textos **en inglés**, por requisito de la competencia institucional de comunicación en inglés. Su README sí va en español.

---

## Regla número uno: portabilidad

Cada archivo HTML es **un solo archivo autocontenido** que debe abrir con doble clic, sin servidor, sin build y **sin conexión a internet**.

- CSS embebido en `<style>`. JS embebido en `<script>`. SVG en línea.
- **No** enlazar `../_shared/base.css` por ruta relativa: el archivo se rompe al descargarlo. Los componentes de `_shared/` son **la fuente canónica que se copia en línea** al construir cada clase.
- Se permiten exactamente dos cosas que degradan sin conexión, y ambas deben degradar en silencio:
  1. **MathJax 3.2.2** desde cdnjs — `https://cdnjs.cloudflare.com/ajax/libs/mathjax/3.2.2/es5/tex-mml-chtml.js`
  2. **Telemetría** hacia Google Apps Script.

### Gráficos: SVG en línea, y una excepción acotada

La regla es **SVG en línea, sin librerías de charting**. Se aplica siempre que el gráfico
sea estático (ver la Sesión 4, cuyos cinco gráficos son SVG generados a mano).

**Excepción:** los tableros con filtros, reordenación y cambio de orientación —Sesiones 2,
6 y 7— usan **Chart.js 4.4.1 (MIT) incrustada en línea dentro del HTML**, nunca enlazada
desde un CDN. Reescribirlos en SVG habría supuesto rehacer una librería de gráficos sobre
material que ya funcionaba en clase.

Incrustar no viola la regla de portabilidad: la cumple. El archivo pesa ~200 KB más y a
cambio abre descargado y sin conexión, que es lo que la regla protege. Lo que está
prohibido es el **enlace** a un CDN, no la librería.

Para actualizar la versión: descargar el nuevo `chart.umd.min.js` y volver a incrustarlo
en los archivos marcados con el comentario `Chart.js 4.4.1 · MIT`.
- Sin npm, sin bundler, sin transpilación, sin frameworks. **Vanilla JS y CSS moderno.**
- Prohibidos `localStorage` y `localStorage`-like para datos de trabajo: usar `sessionStorage` con prefijo `uan_sesNN_`.

Si el archivo no funciona descargado en un portátil sin wifi, no está terminado.

---

## Estructura y nombres

```
sesiones/sNN-slug-corto/
├── index.html          # portada de la sesión
├── clase.html          # presentación docente
├── estudiante.html     # paquete del estudiante (o estacion-a.html … estacion-d.html)
├── dashboard.html      # solo si hay telemetría
├── README.md
├── assets/
├── backend/Codigo.gs
└── docs/guia-docente.docx
```

- Carpetas: `sNN-slug-en-kebab-case`, con cero a la izquierda (`s04-`, no `s4-`).
- Archivos: **minúsculas, kebab-case, sin tildes, sin espacios, sin camelCase**. `estacion-a.html`, nunca `EstacionA.html`.
- Nunca crear archivos en la raíz salvo: `index.html`, `README.md`, `CLAUDE.md`, `Handoff.md`, `INVENTARIO.md`, configuración y stubs de redirección.
- **Nunca romper una URL publicada.** Al mover un archivo, dejar un stub de redirección en la ruta antigua (patrón en `Handoff.md` §8.3).

---

## Sistema de diseño

Los tokens de `_shared/tokens.css` son el estándar del curso, extraídos de la Sesión 7. **No inventes colores nuevos ni cambies los hex.**

```css
:root {
  --terracota: #B85C3C;  --terracota-dark: #9C4830;  --terracota-soft: #EFD5C8;
  --salvia:    #7A8B6F;  --salvia-dark:    #5C6E54;  --salvia-soft:    #D9E0D2;
  --arena:     #C4A876;  --arena-dark:     #8B7B5C;  --arena-deep: #6B5B40; --arena-soft: #F5EEDD;
  --ambar:     #D4A547;  --ambar-dark:     #A07930;  --ambar-deep: #6B4F0F; --ambar-soft: #F4E4BC;
  --charcoal:  #2D2D2D;  --gris: #595959;  --gris-claro: #A6A6A6;
  --blanco:    #FFFFFF;  --crema: #FAF6EF;
  --shadow-soft:   0 2px 8px  rgba(45,45,45,0.08);
  --shadow-medium: 0 6px 20px rgba(45,45,45,0.12);
  --shadow-strong: 0 12px 40px rgba(45,45,45,0.18);
  --radius: 12px;  --radius-sm: 8px;
}
```

**Color dominante por unidad** (para que el color signifique algo):

| Unidad | Sesiones | Color |
|---|---|---|
| 1 · Epidemiología en CP | 1-3 | salvia |
| 2 · Medidas epidemiológicas | 4-5 | ámbar |
| 3 · Estudios epidemiológicos | 6-8 | terracota |
| 4 · Programas de análisis | 9 | arena |

**Tipografía — fuentes del sistema, no Google Fonts** (por la regla de portabilidad):

```css
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;
/* pistas de teclado y datos */ 'Courier New', monospace
/* citas y epígrafes */         Georgia, serif
```

Nada de gradientes chillones, sombras duras ni emojis decorativos en el cuerpo del contenido. La paleta es cálida y sobria: la asignatura habla de personas que mueren.

---

## Patrones de componente (reutilizar, no reinventar)

Ya existen y funcionan en la Sesión 7. Cópialos desde `_shared/` o desde `sesiones/s07-analiticos/`.

### Navegación de diapositivas (`deck.js`)
```html
<section class="slide active" data-title="Apertura">…</section>
```
- Teclado: `←` `→`, `PageUp` `PageDown`, `Home` `End`, `F` pantalla completa, `1`–`9` salto directo.
- Barra inferior fija con `backdrop-filter: blur(8px)`: título de la diapositiva, barra de progreso, botones anterior/siguiente, pista de teclado.
- Cambio de diapositiva por clase `.active` con `opacity` y `pointer-events`.

### Autoevaluación (`quiz.js`)
Opción múltiple con **retroalimentación pedagógica revelada al verificar**: explica *por qué* la respuesta correcta lo es y por qué los distractores fallan. Nunca solo "correcto / incorrecto".

### Calculadora de medidas (`calculadora-medidas.js`)
Tabla 2×2 editable con presets (base, asociación nula, asociación fuerte, asociación inversa). Calcula RR, OR = (a·d)/(b·c), diferencia de riesgos, riesgo atribuible, FAP e IC 95 % por el método de Woolf, y **genera una frase de interpretación en lenguaje natural** junto al número.

### Otros patrones disponibles
Acordeón de pasos con transición de `max-height` · tarjetas expandibles de sesgo · zonas de reflexión libre "qué dice / qué calla" · inyección de síntesis al final de la estación · comparadores animados · SVG interactivo con análisis de sensibilidad.

---

## Telemetría (Google Apps Script)

**Envío** — Apps Script no admite preflight CORS con `application/json`; se usa `text/plain` y el servidor parsea el body como JSON:

```js
fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'text/plain;charset=utf-8' },
  body: JSON.stringify({ equipo, paso, tipo, payload, htmlVersion, userAgent })
}).catch(() => {});   // el fallo de red nunca debe romper la clase
```

**Lectura (dashboard)**

```
GET {ENDPOINT}?accion=dashboard_vivo&token={TOKEN}
→ { resumen[], quiz[], trayectoria[], timestamp }
```

- Refresco cada **20 s** (`setInterval`).
- Token por sesión: **`UAN_SESNN_2026_DDMMM`** (ej. `UAN_SES7_2026_8MAY`).
- Indicador de estado en vivo (verde conectado / rojo error) y hora en zona horaria de Bogotá.
- El `Codigo.gs` de cada sesión se versiona en `sesiones/sNN-*/backend/`.

**Reglas de datos:** el Apps Script valida token y limita el tamaño del payload. **Nunca** se capturan datos identificables de pacientes reales — los estudiantes trabajan con casos anonimizados. Los formularios piden equipo e iniciales, nada más.

---

## Reglas de contenido pedagógico

Estas no son de estilo: son la identidad del curso.

1. **Pregunta vertebral.** Toda sesión abre declarando su refracción de *"¿Qué dice —y qué calla— … sobre las personas que necesitan cuidados paliativos?"*.
2. **Personas vulnerabilizadas, nunca "vulnerables".** La vulnerabilidad es estructuralmente producida. Revisa el lenguaje en cada archivo.
3. **Anclajes narrativos.** María Luisa (Tolima, cáncer de cérvix, muerta en casa sin CP, ausente de RIPS) y Don Aurelio (wayúu, La Guajira, EPOC GOLD IV, sin servicios en su departamento) aparecen en cada sesión de forma sustantiva, no decorativa.
4. **Cascada de necesidad paliativa.** Declara qué eslabón ilumina la sesión — y **qué deja en penumbra**. Nombrar la ausencia es parte del contenido.
5. **Honestidad de datos.** Cifras ilustrativas → rótulo `didáctico`. Cifras no confirmadas contra fuente primaria → rótulo `[DATO POR VERIFICAR]`. Nunca presentar un dato inventado como estadística oficial de Colombia.
6. **Aprendizaje activo.** *Instructor talk* ≤ 30 % del tiempo. Si una sesión es solo diapositivas, está incompleta.
7. **Citas correctas.** APA 7. Verifica capítulo y edición antes de citar: **Woodward cap. 2 es estadística básica, no diseños descriptivos** (ver `Handoff.md` §11, D3). Si no puedes verificar una referencia, márcala en vez de afirmarla.

---

## Git

- Rama de trabajo por hito: `hito-0-fundaciones`, `sesion-04-medidas`, etc. Nunca commitear directo a `main` en migraciones grandes.
- Usar `git mv` al mover archivos, para preservar el historial.
- Commits en español, imperativo, con ámbito:
  ```
  sesion-07: migrar estaciones a sesiones/s07-analiticos/
  shared: extraer tokens.css desde la presentacion maestra
  docs: corregir citas de Woodward en la sesion 6
  ```
- No commitear `.docx` temporales de Word (`~$*.docx`), `.DS_Store` ni exportaciones intermedias.

---

## Antes de dar una sesión por terminada

- [ ] Abre descargada y sin conexión.
- [ ] Funciona en móvil (los estudiantes usan su celular en las estaciones).
- [ ] Navegación por teclado completa y foco visible.
- [ ] Contraste suficiente; respeta `prefers-reduced-motion`.
- [ ] MathJax renderiza todas las fórmulas.
- [ ] La telemetría envía y aparece en el dashboard (o está desactivada y documentada).
- [ ] Cero errores en la consola del navegador.
- [ ] `README.md` de la sesión con temas, minutado, fuentes en APA 7 y enlaces vivos.
- [ ] Guía docente en `docs/`.
- [ ] Enlazada desde el hub `index.html` de la raíz.
- [ ] Checklist completo de `Handoff.md` §10.

---

## Qué NO hacer

- No introducir dependencias nuevas de CDN (MathJax es la única). Si hace falta una
  librería, se **incrusta en línea**; nunca se enlaza. Ver la excepción de Chart.js arriba.
- No enlazar Google Fonts. Las fuentes son las del sistema, y no por estética: una fuente
  remota no carga en un aula sin wifi.
- No usar Tailwind, React, Vue, Bootstrap ni ningún framework.
- No mover archivos publicados sin dejar stub de redirección.
- No cambiar los hex del sistema de diseño.
- No resolver las discrepancias de `Handoff.md` §11 por tu cuenta: pregunta al docente.
- No inventar cifras epidemiológicas sobre Colombia. Si no hay fuente, va rotulado.
- No usar "paciente vulnerable".
