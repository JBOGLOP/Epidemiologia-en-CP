# Sesión 1 · Modelos epidemiológicos y componentes causales

**6 de febrero de 2026** · Unidad 1 · Primer corte (35 %) · 120 minutos

> **Refracción de la pregunta vertebral**
> ¿Qué modelo causal está implícito cuando decimos que alguien «necesita» cuidados
> paliativos?

| | |
|---|---|
| [`index.html`](index.html) | Portada de la sesión |
| [`clase.html`](clase.html) | Presentación docente · 12 diapositivas |
| [`estudiante.html`](estudiante.html) | Constructor de red multicausal, taller de preguntas y entregable |

---

## Temas

Según el contenido programático: *introducción a la asignatura · modelos epidemiológicos
actuales (componentes causales).*

- Qué es la epidemiología y para qué sirve en cuidados paliativos.
- La transición epidemiológica y el surgimiento de las necesidades paliativas.
- **Modelo 0 · tríada epidemiológica** y por qué resulta insuficiente para las
  enfermedades crónicas.
- **Modelo 1 · red multicausal**, en cuatro capas: biológicos, comportamentales y
  culturales, del sistema de salud, sociales y estructurales.
- **Modelo 2 · determinantes sociales**, con el contraste entre Carlos y María Luisa.
- **Modelo 3 · ecosocial**: cuándo, no solo dónde. La biografía se incorpora al cuerpo.
- Criterios de causalidad de Bradford Hill.
- Taxonomía de preguntas de investigación: descriptivas, analíticas, comprensivas y
  evaluativas.

---

## Eslabón de la cascada

**Ilumina el eslabón 1, carga de enfermedad.** Antes de contar cuántas personas necesitan
cuidados paliativos hay que decidir qué produce esa necesidad, y eso es una decisión de
modelo, no de dato.

**Qué deja en penumbra.** Un modelo causal no mide nada: no dice cuántas María Luisas hay
ni qué proporción accede a cuidados paliativos. Eso llega en las sesiones 2 y 4. Aquí solo
se decide dónde mirar — y, con ello, qué queda fuera del campo de visión.

---

## Estructura

| Tiempo | Bloque |
|---|---|
| 0–20 | María Luisa: conocerla como persona, no como caso |
| 20–35 | Qué preguntas epidemiológicas surgen de su historia |
| 35–50 | Qué es la epidemiología · la tríada y sus límites |
| 50–75 | La red multicausal · constructor en parejas |
| 75–90 | Determinantes sociales · el contraste con Carlos |
| 90–100 | Modelo ecosocial · cuándo, no solo dónde |
| 100–110 | Criterios de Bradford Hill |
| 110–120 | Cierre y asignación «Tu María Luisa» |

---

## La pieza interactiva

El **constructor de red multicausal** presenta los dieciséis factores que aparecieron en la
historia de María Luisa y pide clasificarlos en las cuatro capas. Cada respuesta recibe
explicación, acierte o no: por qué ese factor pertenece a esa capa y qué se pierde al
situarlo en otra.

Solo entran en la red los factores **bien clasificados**, de modo que lo que queda
construido es la red correcta y no la que el estudiante creyó. El error enseña sin
consolidarse.

Después viene el **contrafáctico**: retirar una capa entera y ver qué habría pasado. Es el
momento donde la sesión aterriza —

> ninguna capa sola bastaba, pero la del sistema de salud era la única enteramente en
> nuestras manos. No podíamos evitar el tumor. Sí podíamos poner morfina en su municipio.

---

## Anclajes narrativos

**María Luisa** es el centro de toda la sesión: aquí es donde nace como personaje del
curso. **Don Aurelio no aparece**, y es deliberado: se introduce en la Sesión 2, cuando el
foco pasa del caso individual al panorama poblacional.

**Carlos** —68 años, empresario jubilado, cáncer de próstata, seguro privado, muerto en
casa sin dolor— es un recurso **propio de esta sesión**. No es un anclaje del curso y no
reaparece después. Su función es el contraste que hace visible la inequidad: dos cánceres
avanzados, dos muertes distintas, y la diferencia no está en las personas.

---

## Dos decisiones editoriales

**1 · María Luisa se armonizó al canon del curso.** En el material original de febrero era
una mujer de Boyacá con cáncer de ovario, fallecida en 2021 tras la pandemia. El personaje
se reformuló durante el semestre y desde la Sesión 6 es una mujer del Tolima con cáncer de
cérvix, ausente de RIPS. Esta publicación adopta la versión canónica porque un anclaje
narrativo solo funciona si es el mismo en las ocho sesiones. **La estructura del relato, los
diálogos y los dieciséis factores causales son los que se dictaron**; cambian el
departamento y el tumor.

**2 · El modelo causal es el que se dictó, no el que proponía el plan.** El documento de
trabajo del repositorio proponía un constructor de «pastel causal» de Rothman (causa
suficiente, componente y necesaria). Ese modelo **no se dictó**: la clase del 6 de febrero
usó la red multicausal en cuatro capas. Se construyó lo que ocurrió en el aula.

---

## Estado técnico

- Construida desde `INTROD_MODELOSEPI_CP.pptx` (49 diapositivas), el material realmente
  dictado. El PPTX se conserva en la carpeta del curso.
- Sin dependencias externas salvo MathJax, que degrada en silencio. Abre descargada y sin
  conexión.
- Tokens de [`_shared/tokens.css`](../../_shared/tokens.css) con acento **salvia**
  (Unidad 1).
- Autoevaluación con retroalimentación por distractor: cada error recibe la explicación de
  *ese* error.
- El trabajo del estudiante se guarda en `sessionStorage` con prefijo `uan_ses01_` y se
  exporta a un archivo de texto.

**Pendiente**

- **Sin guía docente**: no existe en la carpeta del curso. Es la única sesión de la Unidad 1
  sin ella.
- Telemetría **desactivada**: esta sesión no tuvo tablero en vivo.
- Verificar las dos cifras rotuladas `dato por verificar` (242.000 personas con necesidad
  paliativa al año; 10 % de acceso) contra OCCP y DANE.

---

## Fuentes

- Bonita, R., Beaglehole, R., & Kjellström, T. (2006). *Basic epidemiology* (2.ª ed.),
  caps. 1 y 5. Organización Mundial de la Salud.
- Rothman, K. J., Greenland, S., & Lash, T. L. (2008). *Modern epidemiology* (3.ª ed.),
  cap. 2: Causation and causal inference. Lippincott Williams & Wilkins.
- Bovbjerg, M. (2020). *Foundations of epidemiology*, cap. 1. Oregon State University.
- Hill, A. B. (1965). The environment and disease: Association or causation?
  *Proceedings of the Royal Society of Medicine, 58*(5), 295–300.
- Krieger, N. (2001). Theories for social epidemiology in the 21st century: An ecosocial
  perspective. *International Journal of Epidemiology, 30*(4), 668–677.

> Los textos de referencia no se redistribuyen en este repositorio: se citan con su DOI o
> enlace al editor. Ver [`README.md`](../../README.md) del curso.
