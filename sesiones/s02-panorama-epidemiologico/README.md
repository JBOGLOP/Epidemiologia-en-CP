# Sesión 2 · Panorama epidemiológico de los cuidados paliativos

**20 de febrero de 2026** · Unidad 1 · Primer corte (35 %) · 120 minutos

> **Refracción de la pregunta vertebral**
> ¿Qué dice —y qué calla— el panorama epidemiológico sobre las personas que necesitan
> cuidados paliativos?
>
> Es la única sesión que formula la pregunta del curso **en su versión literal**.

| | |
|---|---|
| [`index.html`](index.html) | Portada de la sesión |
| [`clase.html`](clase.html) | Presentación docente |
| [`estudiante.html`](estudiante.html) | Actividad participativa · Parte IV |
| [`dashboard-enfermedades.html`](dashboard-enfermedades.html) | Tablero · enfermedades que requieren CP, Colombia 2022 |
| [`dashboard-servicios.html`](dashboard-servicios.html) | Tablero · servicios de CP por departamento, 2023 |
| [`docs/guia-docente.docx`](docs/guia-docente.docx) | Guía docente |
| [`assets/mapa-colombia-cp.pdf`](assets/mapa-colombia-cp.pdf) | Mapa de servicios |

---

## Temas

Según el contenido programático: *panorama epidemiológico de los cuidados paliativos* y
*factores que contribuyen a la aparición y reemergencia de enfermedades transmisibles y no
transmisibles que requieren cuidados paliativos.*

- Transición epidemiológica y demográfica.
- Carga global de necesidad paliativa y sufrimiento grave relacionado con la salud (SHS).
- El abismo de acceso al alivio del dolor; consumo de opioides como *proxy*.
- El mapa colombiano: concentración de servicios, departamentos sin oferta.
- Enfermedades no oncológicas como necesidad invisibilizada.
- Convergencia de transmisibles y no transmisibles en los mismos territorios.

---

## Eslabón de la cascada

**Ilumina los eslabones 1 y 2**: cuánta enfermedad hay y cuánta necesidad paliativa se
estima a partir de ella.

**Qué deja en penumbra.** Todo lo que viene después. El panorama dice cuántas personas
*deberían* recibir cuidados paliativos, no cuántas los reciben ni con qué calidad. Y sobre
todo no ve a quien nunca entró en el registro.

---

## Estructura

| Tiempo | Bloque |
|---|---|
| 0–15 | Apertura · Don Aurelio y la pregunta detonante |
| 15–45 | Parte II · el panorama, de lo global a lo local |
| 45–75 | Parte III · factores y determinantes |
| 75–105 | Parte IV · el caso que los indicadores no capturan (Nariño) |
| 105–120 | Plenaria y cierre |

---

## La tesis de la sesión

**Un indicador alto no es acceso: es capacidad instalada.**

La sesión se apoya en una tensión real de los datos. Según el Informe Técnico OCCP 2024,
La Guajira tiene la ratio de servicios de cuidados paliativos más alta del país —4,64 por
cada 100.000 habitantes—. Y Don Aurelio, que vive allí, no ha visto uno nunca: un servicio
habilitado a seis horas de camino, sin transporte, sin intérprete wayuunaiki y sin oferta
domiciliaria cuenta para el indicador y no cuenta para él.

Esa distancia entre lo que el dato mide y lo que la persona vive es el objeto real de la
sesión, y el motivo por el que la pregunta vertebral tiene dos mitades.

---

## Anclajes narrativos

**Don Aurelio** sostiene la sesión completa: aparece en la apertura, en la cascada de
necesidad no satisfecha y en el cierre. Es aquí donde se introduce como personaje del
curso.

**María Luisa** aparece en el cierre, y con una función precisa: mientras Don Aurelio es
*el que el panorama cuenta mal*, ella es *la que el panorama no cuenta*. Murió sin contacto
formal con el sistema y su muerte no quedó registrada como necesidad paliativa no
satisfecha, de modo que no engrosó ninguna cifra de las que se ven en clase.

> Un dato ausente no es un dato neutro: es una decisión sobre quién merece ser contado.

---

## Decisiones editoriales

**Don Aurelio se armonizó al canon del curso.** En el material dictado en febrero era un
hombre de 74 años de una vereda de **Boyacá con cáncer gástrico**, con las cifras de ese
departamento (4 servicios, ratio 1,02/100.000, 1,57 mg de opioides per cápita). Desde la
Sesión 7 el personaje es **wayúu de La Guajira con EPOC GOLD IV**. Se adoptó la versión
canónica por la misma razón que en la Sesión 1: un anclaje solo funciona si es el mismo en
todas las sesiones.

Al trasladarlo cambió también el argumento, y para mejor. En Boyacá la historia era «pocos
servicios, poco acceso», que es casi tautológica. En La Guajira es «la ratio más alta del
país y ningún acceso», que obliga a preguntarse qué mide realmente el indicador.

**María Luisa se incorporó al cierre**, donde antes no aparecía.

---

## ⚠️ Contradicción abierta

`[DATO POR VERIFICAR]` — El Informe Técnico OCCP 2024, citado en esta sesión, sitúa a
**La Guajira con la ratio de servicios más alta del país (4,64/100.000)**. La descripción
canónica de Don Aurelio en [`CLAUDE.md`](../../CLAUDE.md) parte de que en su departamento
**no hay servicios disponibles**. Ambas afirmaciones no pueden ser ciertas a la vez.

Hipótesis a contrastar contra la fuente primaria:

1. La ratio cuenta servicios *habilitados*, y la ausencia se refiere a servicios
   *domiciliarios* o *especializados*, que en La Guajira sí podrían ser cero.
2. La cifra de 4,64 corresponde a otro departamento o a otro año.
3. La descripción del anclaje se escribió sin contrastar el dato.

Hasta resolverlo, el material **señala la tensión en vez de ocultarla** y la usa como
material didáctico. No se afirma ninguna de las dos versiones como cierta.

---

## Estado técnico

- **Chart.js incrustada en línea** (4.4.1, MIT) en los tres archivos que la usan, en lugar
  de enlazarla desde CDN. Los tableros son interactivos —filtros, reordenación, cambio de
  orientación— y sin conexión quedaban en blanco. Ahora funcionan descargados.
- **El iframe del GBD Compare se sustituyó** por una tarjeta con la consigna de trabajo y
  el enlace: un iframe deja la clase en blanco sin conexión.
- Paleta azul propia **remapeada a los tokens del curso**, con acento salvia (Unidad 1),
  incluidos los colores literales que Chart.js recibe desde JavaScript.
- Lenguaje corregido: «territorios vulnerabilizados», no «vulnerables».

**Pendiente**

- Google Fonts sigue enlazado en los cuatro archivos; se corrige en la rama de portabilidad
  que abarca todo el curso.
- Telemetría **desactivada**: esta sesión no tuvo tablero en vivo de respuestas.
- Sin autoevaluación tipo `quiz.js`.
- El análisis de respuestas del grupo de Santander **no se publica**: contiene trabajo de
  estudiantes identificables. Permanece en la carpeta del curso.

---

## Fuentes

- Knaul, F. M., Farmer, P. E., Krakauer, E. L., et al. (2018). Alleviating the access abyss
  in palliative care and pain relief. *The Lancet, 391*(10128), 1391–1454.
- Observatorio Colombiano de Cuidados Paliativos. (2024). *Informe técnico 2024*.
  Universidad de La Sabana.
- Pastrana, T., De Lima, L., Sánchez-Cárdenas, M., Van Steijn, D., & Garralda, E. (2021).
  *Atlas of palliative care in Latin America*. IAHPC Press.
- Getie, A., Yilak, G., Ayenew, T., & Amlak, B. T. (2025). Palliative care utilisation
  globally by cancer patients. *BMJ Supportive & Palliative Care*.
- Institute for Health Metrics and Evaluation. *GBD Compare*.
  https://vizhub.healthdata.org/gbd-compare/
- Ministerio de Salud y Protección Social. *Plan Nacional de Cuidados Paliativos 2022-2026*.

> Los textos de referencia no se redistribuyen en este repositorio: se citan con su DOI o
> enlace al editor. Ver [`README.md`](../../README.md) del curso.
