# Sesión 4 · Medidas de frecuencia, asociación e impacto

**20 de marzo de 2026** · Unidad 2 · Segundo corte (35 %) · 120 minutos

> **Refracción de la pregunta vertebral**
> ¿Qué cuenta como «medida» cuando lo que se quiere medir es sufrimiento?

| | |
|---|---|
| [`index.html`](index.html) | Portada de la sesión |
| [`clase.html`](clase.html) | Documento de clase, con calculadora y taller |
| [`clase.html#actividad`](clase.html#actividad) | Taller PBL directamente |
| [`docs/guia-docente.docx`](docs/guia-docente.docx) | Guía docente |

---

## Temas

Según el contenido programático: *análisis e interpretación de la medición en
epidemiología — medidas de frecuencia, de asociación y de impacto.*

**Frecuencia** · prevalencia puntual y de período · incidencia acumulada · densidad de
incidencia · persona-tiempo · mortalidad y letalidad.

**Asociación** · riesgo relativo · *odds ratio* = (a·d)/(b·c) · razón de tasas ·
diferencia de riesgos · suertes frente a proporciones.

**Impacto** · reducción absoluta del riesgo · reducción relativa del riesgo · número
necesario a tratar · fracción atribuible.

**Elección de la medida según el diseño** · por qué en casos y controles no se estima
incidencia · cuándo el OR aproxima al RR y cuándo deja de hacerlo.

---

## Eslabón de la cascada

Es la **única sesión transversal a los cinco eslabones**: las medidas se usan en todos.
Y precisamente por eso no ilumina ninguno en particular.

**Qué deja en penumbra.** Una medida dice *cuánto*, nunca *por qué* ni *para quién*. La
razón por la que María Luisa no llegó a cuidados paliativos no aparece en ninguna tabla
2×2. Eso lo trabajan la Sesión 3 (determinantes sociales) y la Sesión 5 (confusión).

---

## Estructura

| Tiempo | Bloque |
|---|---|
| 0–15 | Apertura · cuando medir es hacer visible |
| 15–40 | Prevalencia e incidencia · qué cuenta cada una |
| 40–55 | Mortalidad y letalidad |
| 55–75 | Medidas de asociación · calculadora 2×2 |
| 75–95 | Medidas de impacto · RAR, RRR y NNT |
| 95–110 | Taller PBL · el fármaco que prometía aliviar |
| 110–120 | Cierre · medir bien es un acto de justicia |

---

## El caso central: la falacia de la enfermedad común

El material demuestra en vivo por qué el *odds ratio* solo aproxima al riesgo relativo
cuando el desenlace es poco frecuente. Al subir la prevalencia en el grupo control por
encima del 10 %, la calculadora avisa y cuantifica la divergencia entre ambas medidas.

Importa en cuidados paliativos porque aquí **los desenlaces no son raros**: mortalidad,
dolor no controlado y hospitalización en el último mes son frecuentes. Interpretar un OR
como si fuera un RR sobreestima el efecto de forma sistemática.

La curva de suertes frente a proporciones lo muestra gráficamente: por debajo de 0,5 ambas
van casi juntas; por encima, las suertes se disparan.

---

## Taller PBL · el ensayo Magpie

Ensayo aleatorizado con más de 10.000 mujeres con preeclampsia, sulfato de magnesio frente
a placebo. Sirve para practicar la lectura de un *forest plot* real y distinguir un
desenlace con efecto de uno sin él:

| Desenlace | RR | IC 95 % | Lectura |
|---|---|---|---|
| Eclampsia | 0,42 | 0,29–0,61 | El intervalo no cruza el 1: efecto |
| Muerte materna | 0,55 | 0,26–1,14 | Cruza el 1: no concluyente |
| Muerte neonatal | 1,02 | 0,92–1,14 | Sin efecto |
| Mortinato | 0,96 | 0,84–1,10 | Sin efecto |
| Muerte o morbilidad grave a 2 años | 0,84 | 0,60–1,18 | Cruza el 1 |

La lección: **un ensayo puede ser positivo en un desenlace y neutro en los demás.**
Reducir eso a «el sulfato de magnesio funciona» pierde la mitad de la información.

---

## Estado técnico

Homologada al sistema de diseño del curso en julio de 2026:

- Google Fonts y Chart.js **eliminados**. Los cinco gráficos son ahora SVG en línea y el
  archivo no tiene ninguna dependencia externa: funciona descargado y sin conexión.
- Paleta propia mapeada a los tokens de [`_shared/tokens.css`](../../_shared/tokens.css),
  con acento ámbar (Unidad 2). Se conservaron los nombres de variables antiguos para no
  reescribir ~1.900 líneas de reglas.
- Cifras ilustrativas rotuladas `didáctico`; las no contrastadas contra fuente primaria,
  `dato por verificar`.

**Pendiente**

- La calculadora del documento es la original de la sesión y **aún no consume**
  [`_shared/calculadora-medidas.js`](../../_shared/calculadora-medidas.js). Unificarlas
  exige revisar el marcado del taller.
- Telemetría **desactivada**: esta sesión no tenía tablero en vivo.
- Sin autoevaluación tipo `quiz.js`.

---

## Fuentes

- Woodward, M. (2014). *Epidemiology: Study design and data analysis* (3.ª ed.), cap. 3
  «Assessing risk factors». Chapman & Hall/CRC.
- Rothman, K. J., Greenland, S., & Lash, T. L. (2008). *Modern epidemiology* (3.ª ed.),
  caps. 3–4. Lippincott Williams & Wilkins.
- Suárez-Álvarez, Ó., et al. (2023). Medidas epidemiológicas: aplicación e interpretación.
  SciELO Colombia.
- Cummings, P. (2009). Methods for estimating adjusted risk ratios. *The Stata Journal,
  9*(2), 175–196. https://doi.org/10.1177/1536867X0900900201
- The Magpie Trial Collaborative Group. (2002). Do women with pre-eclampsia benefit from
  magnesium sulphate? *The Lancet, 359*(9321), 1877–1890.
- Sánchez-Cárdenas, M., et al. (2024). Servicios de cuidados paliativos en Colombia.
  <span title="pendiente de contrastar">[referencia por completar]</span>

> Los textos de referencia no se redistribuyen en este repositorio: se citan con su DOI o
> enlace al editor. Ver [`README.md`](../../README.md) del curso.
