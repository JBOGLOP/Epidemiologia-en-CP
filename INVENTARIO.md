# INVENTARIO — auditoría de la carpeta local

> Tarea 0.1 del backlog de `Handoff.md` §9.
> Fecha de la auditoría: **31 de julio de 2026**.
> Alcance: `G:\Mi unidad\1. UNIVERSIDADES\2026 Maestría\2. EPIDEMIOLOGIA EN CP`
> Archivos escaneados: **231** (más `CLAUDE.md`, `Handoff.md` y `plantilla-clase.html`, creados hoy en la raíz).
> Volumen total: **≈ 464 MB**.

---

## 0. Resumen ejecutivo — lo que cambia respecto de `Handoff.md`

La auditoría contradice el inventario que `Handoff.md` §2 daba por cierto. Cinco hallazgos cambian el plan de trabajo:

1. **Las sesiones 1 a 5 no están "pendientes".** `Handoff.md` §2.2 concluye que no existen porque no están *en el repositorio*. Localmente **sí existen**, y las sesiones 2, 3, 4 y 5 tienen material HTML dictado en clase. Solo la Sesión 1 carece de HTML (únicamente PPTX y PDF).

2. **La Sesión 9 no existe en ninguna forma.** No hay carpeta `CLASE 9`, ni HTML, ni guía docente, ni entregas. Es la única sesión verdaderamente vacía.

3. **El semestre ya terminó.** `Calificaciones_DEFINITIVAS_Epidemiologia_2026I.xlsx` está fechado el 14/07/2026. El trabajo no es preparar clases: es **consolidar y publicar un semestre ya dictado**. Esto reencuadra varias decisiones de §11 (ver §6 de este documento).

4. **La arquitectura de estaciones nació en la Sesión 5, no en la 7.** `Handoff.md` §4 sitúa el salto en la Sesión 7 (8 de mayo). La evidencia local lo desmiente: la Sesión 5 (`Clase V3`, 9-10 de abril) ya tenía 4 estaciones rotativas, kit, fichas A3 y paquete de estudiante; la Sesión 6 (`files/`, 17 de abril) también tenía 4 estaciones. **Consecuencia práctica: las sesiones 5 y 6 no se construyen desde cero, se homologan.** El esfuerzo del Hito 3 baja sustancialmente.

5. **Hay dos bloqueadores de publicación que `Handoff.md` no contempla:** trabajos de estudiantes con nombre propio y calificaciones (§4), y ~250 MB de fotografías de páginas de libro con derechos de autor (§5). **Ninguno de los dos puede subirse a un repositorio público.**

### Estado real por sesión

| # | Carpeta local | HTML | Guía docente | Estado real | Estado en `Handoff.md` |
|---|---|---|---|---|---|
| 1 | `CLASE 1 EPI CP` | ✗ | ✗ | ⬜ solo PPTX + PDF | ⬜ pendiente ✔ |
| 2 | `CLASE 2 EPI CP` | ✅ 5 | 🟡 DOCX de contenido | ✅ dictada, con dashboards | ⬜ pendiente ✘ |
| 3 | `CLASE 3 EPI CP` | ✅ 3 | ✅ | ✅ dictada | ⬜ pendiente ✘ |
| 4 | `CLASE 4 EPI CP…` | ✅ 1 final + 6 versiones | ✅ | ✅ dictada | ⬜ pendiente ✘ |
| 5 | `CLASE 5 EPI CP…` | ✅ 12 (4 estaciones) | ✅ ×4 versiones | ✅ dictada, arquitectura de estaciones | 🟡 parcial ✘ |
| 6 | `CLASE 6 EPI - DESCRIPTIVA` | ✅ 11 (4 estaciones + v2) | ✅ ×2 | ✅ dictada, más rica que el repo | ✅ construido ✔ |
| 7 | `CLASE 7 EPI - CYC COHORTES` | ✅ 6 | ✅ **presente** | ✅ dictada | ✅ construido ✔ |
| 8 | `CLASE 8 EPI - EXPERIMENTAL` | ✅ 4 | ✅ | ✅ dictada | ✅ construido ✔ |
| 9 | — | ✗ | ✗ | ⬜ **inexistente** | ⬜ pendiente ✔ |

> **Nota:** `Guia_Docente_Sesion7.docx` **sí existe** localmente (40 KB, 01/05/2026). Esto cierra la tarea 4.2 del backlog, que la daba por ausente.

---

## 1. Convención de disposición

| Marca | Significado |
|---|---|
| **MIGRAR** | Va al repositorio público, renombrado según §7 de `Handoff.md` |
| **ORIGINAL** | Material fuente sin convertir → `recursos/originales/` (público, si no hay problema de derechos) |
| **PRIVADO** | Se conserva localmente pero **nunca se publica** (datos de estudiantes, calificaciones) |
| **DERECHOS** | No publicable por derechos de autor → se conserva local o se sustituye por la cita |
| **DESCARTAR** | Versión superada o duplicado exacto; se archiva en `_papelera-local/`, no se sube |

---

## 2. Inventario por sesión

### Sesión 1 → `sesiones/s01-modelos-causales/`

| Archivo | Tamaño | Fecha | Disposición |
|---|---|---|---|
| `CLASE1.pdf` | 5,0 MB | 05/02 | **ORIGINAL** → `recursos/originales/01-modelos-causales.pdf` |
| `INTROD_MODELOSEPI_CP.pptx` | 11,4 MB | 05/02 | **ORIGINAL** — insumo para reconstruir en HTML |

**Es la única sesión que hay que construir realmente desde cero** (junto con la 9). El PPTX de 11,4 MB es el guion a convertir.

---

### Sesión 2 → `sesiones/s02-panorama-epidemiologico/`

| Archivo | Tamaño | Fecha | Disposición |
|---|---|---|---|
| `Clase2_Panorama_Epidemiologico_CP.html` | 49 KB | 16/02 | **MIGRAR** → `clase.html` |
| `Clase2_ParteIV_Actividad_Participativa.html` | 40 KB | 19/02 | **MIGRAR** → `estudiante.html` |
| `Dashboard_Enfermedades_CP_2022.html` | 55 KB | 17/02 | **MIGRAR** → `dashboard-enfermedades.html` |
| `Dashboard_Servicios_CP_2023.html` | 26 KB | 18/02 | **MIGRAR** → `dashboard-servicios.html` |
| `Clase2_Santander_Respuestas_Analisis.html` | 36 KB | 19/02 | **PRIVADO** — respuestas de un grupo identificable |
| `Clase_2_v2.pptx` | 7,1 MB | 19/02 | **ORIGINAL** (versión final del PPTX) |
| `CLASE2_EPI_.pptx` | 1,2 MB | 13/02 | **DESCARTAR** — superado por `Clase_2_v2` |
| `Presentación Azul Blanca 2024.pptx` | 6,9 MB | 18/02 | **DESCARTAR** — plantilla genérica, sin contenido propio |
| `Clase2_Panorama_Epidemiologico_CP.docx` | 18 KB | 16/02 | **ORIGINAL** — guion; base para `docs/guia-docente.docx` |
| `clase2_epidemiologia_CP.docx` | 27 KB | 13/02 | **DESCARTAR** — borrador anterior |
| `CP_plan2022-2026.pdf` | 13,5 MB | 16/02 | **DERECHOS** — Plan Nacional de CP (documento oficial: verificar licencia; probablemente citable y enlazable, no rehospedable) |
| `mapa_colombia_cp.pdf` | 76 KB | 16/02 | **MIGRAR** → `assets/` |
| `652f07b1c4206dc0632ac68f_Enfermedades-cuidados-paliativos-2022.xlsx` | 142 KB | 17/02 | **MIGRAR** → `recursos/datos/` (datos agregados, sin PII) |
| `TAREA CLASE 1/` (6 archivos) | 4,4 MB | 19/02 | **PRIVADO** — ver §4 |

> Los dos dashboards de la Sesión 2 son un hallazgo relevante: son visualizaciones de datos reales de Colombia (enfermedades 2022, servicios por departamento 2023) que **ya cumplen la función que `Handoff.md` §3 propone construir** para la Sesión 2 ("mapa comparativo interactivo", "abismo de opioides"). Revisar antes de construir nada nuevo.

---

### Sesión 3 → `sesiones/s03-determinantes-riesgo/`

| Archivo | Tamaño | Fecha | Disposición |
|---|---|---|---|
| `Clase3_DS_v2.html` | 38 KB | 08/03 | **MIGRAR** → `clase.html` (versión final) |
| `Clase3_DS_.html` | 44 KB | 05/03 | **DESCARTAR** — superado por `_v2` |
| `Clase3_Fragmentos_Anonimos_Maria_Luisas (1).html` | 36 KB | 28/02 | **MIGRAR** → `estudiante.html` — anclaje narrativo, ya anonimizado |
| `Guia_Primer_Corte_Epidemiologia_CP.html` | 58 KB | 08/03 | **MIGRAR** → material de evaluación del primer corte |
| `Clase3_Guia_Docente_Determinantes_APS_Riesgo (1).docx` | 33 KB | 28/02 | **MIGRAR** → `docs/guia-docente.docx` |
| `papelera/` (3 archivos) | 107 KB | 28/02 | **DESCARTAR** — versiones previas idénticas o superadas |
| `Tareas/` (5 archivos) | 2,9 MB | 05-10/03 | **PRIVADO** — ver §4 |

> El sufijo `(1)` de los dos archivos migrables indica descarga duplicada desde Drive, no una versión distinta: el original está en `papelera/` con el mismo tamaño. Al migrar se renombra sin el `(1)`.

---

### Sesión 4 → `sesiones/s04-medidas-epidemiologicas/`

| Archivo | Tamaño | Fecha | Disposición |
|---|---|---|---|
| `Medidas de frecuencia, asociación e impacto… — 20 de marzo de 2026.html` | 122 KB | 19/03 | **MIGRAR** → `clase.html` — **versión canónica** |
| `GUIA_DOCENTE_SESION4_20MARZO_MEDIDAS_FRECUENCIA.docx` | 21 KB | 11/03 | **MIGRAR** → `docs/guia-docente.docx` |
| `papelera/SESION4_…_INTERACTIVA (3).html` | 122 KB | 19/03 | **DESCARTAR** — idéntico en tamaño al canónico; es la misma versión |
| `papelera/SESION4_…_INTERACTIVA (2).html` | 118 KB | 19/03 | **DESCARTAR** |
| `papelera/SESION4_…_INTERACTIVA (1).html` | 103 KB | 19/03 | **DESCARTAR** |
| `papelera/SESION4_…_INTERACTIVA.html` | 69 KB | 19/03 | **DESCARTAR** |
| `papelera/PRESENTACION_HTML_SESION4_… (1).html` | 46 KB | 19/03 | **DESCARTAR** |
| `papelera/PRESENTACION_HTML_SESION4_….html` | 38 KB | 11/03 | **DESCARTAR** |
| `Referencias/Epidemiolog_medidasfrecuencia.pdf` | 9,2 MB | 19/03 | **DERECHOS** — capítulo de libro escaneado |
| `Referencias/BJOG 2006 — Magpie Trial.pdf` | 169 KB | 19/03 | **DERECHOS** — artículo; enlazar por DOI |
| `Referencias/TAXONOMIA-DE-BLOOM-PDF.pdf` | 3,0 MB | 19/03 | **DERECHOS** — material docente de terceros |
| `Entregas/` (4 archivos) | 6,3 MB | 19/03 | **PRIVADO** — ver §4 |

> La progresión de tamaños (38 → 46 → 69 → 103 → 118 → 122 KB) documenta seis iteraciones del mismo archivo en ocho días. La versión con nombre descriptivo y fecha es la que se dictó.
>
> 🔑 **Esta sesión contiene la calculadora de medidas** que `Handoff.md` §9 (tarea 1.1) marca como la pieza de infraestructura más rentable del semestre. **Ya está escrita** dentro de este HTML de 122 KB: la tarea 1.1 es extraerla, no construirla.

---

### Sesión 5 → `sesiones/s05-indicadores-confusion/`

Tres generaciones coexisten (`Clase_V1`, `Clase_V2.zip`, `Clase V3`). **`Clase V3` es la dictada.**

**Versión canónica — `Clase V3/`:**

| Archivo | Tamaño | Disposición |
|---|---|---|
| `Sesion5_Indicadores_y_Confusion_Presentacion.html` | 54 KB | **MIGRAR** → `clase.html` |
| `sesion5_estudiantes.html` | 91 KB | **MIGRAR** → `estudiante.html` |
| `Sesion5_Estacion1_IndicadorRoto_R.html` | 73 KB | **MIGRAR** → `estacion-a.html` |
| `Sesion5_Estacion2_VariableEscondida_R.html` | 63 KB | **MIGRAR** → `estacion-b.html` |
| `Sesion5_Estacion3_ParadojaEnVivo_INTERACTIVA_1.html` | 85 KB | **MIGRAR** → `estacion-c.html` |
| `Sesion5_Estacion4_DiseñaIndicador.html` | 17 KB | **MIGRAR** → `estacion-d.html` ⚠️ ver nota |
| `Sesion5_Fichas_A3_Estaciones.html` | 41 KB | **MIGRAR** → `fichas-a3.html` (imprimible) |
| `Sesion5_Kit_CORREGIDO.html` | 30 KB | **MIGRAR** → `kit.html` |
| `Sesion5_Estacion{1,2,3}…html` (sin `_R`) | 15-17 KB | **DESCARTAR** — fichas breves superadas por las `_R` |
| `Sesion5_Estacion3_ParadojaEnVivo_INTERACTIVA.html` | 79 KB | **DESCARTAR** — superada por `_1` |

> ⚠️ **Asimetría a resolver:** las estaciones 1, 2 y 3 tienen versión desarrollada (63-85 KB, con tokens del sistema de diseño); **la estación 4 solo existe en versión breve de 17 KB, sin desarrollar.** Al homologar la sesión hay que construir `estacion-d.html` al nivel de las otras tres. Es la única brecha real de contenido de la Sesión 5.

**Raíz de la carpeta:**

| Archivo | Tamaño | Disposición |
|---|---|---|
| `Sesion5_GuiaDocente_CORREGIDA.docx` | 39 KB | **MIGRAR** → `docs/guia-docente.docx` |
| `sesion_variables_confusion_clase.html` | 72 KB | **MIGRAR** → material complementario |
| `confundimiento_interaccion_guia_interactiva.html` | 45 KB | **MIGRAR** → guía interactiva |
| `capitulo4_confundimiento_interaccion_COMPLETO.html` | 236 KB | **DERECHOS** ⚠️ — es la traducción íntegra del cap. 4 de Woodward. Ver §5 |
| `woodwar_epidemiology.pdf` | 1,2 MB | **DERECHOS** |
| `Referencias/Epidemiolog_MUESTREO.pdf` | 9,3 MB | **DERECHOS** |

**Versiones superadas y material no publicable:**

| Ruta | Contenido | Disposición |
|---|---|---|
| `Clase_V1/` | 7 archivos (borradores de marzo, incl. `PROMPT_SESION5_v2_AprendizajeActivo.md`) | **DESCARTAR** — salvo el `.md`, que documenta el método y conviene archivar |
| `Clase_V2.zip` | 4 archivos | **DESCARTAR** — ya extraídos, salvo `Sesion5_Actividad_Practica_Departamental.html` (27 KB), que **no existe fuera del zip**: extraer y evaluar |
| `Libro/` | **95 JPG, ≈ 390 MB** | **DERECHOS** — ver §5. **Nunca al repositorio** |

---

### Sesión 6 → `sesiones/s06-descriptivos/`

Localmente hay **mucho más** que en el repositorio (que solo tiene 2 HTML + PDF).

| Archivo | Tamaño | Disposición |
|---|---|---|
| `Presentacion_Sesion_6.html` | 68 KB | **MIGRAR** → `clase.html` (18/04, la dictada) |
| `Paquete_Estudiante_Sesion_6.html` | 53 KB | **MIGRAR** → `estudiante.html` |
| `files/Estacion_1_Del_caso_a_la_cohorte.html` | 28 KB | **MIGRAR** → `estacion-a.html` |
| `files/Estacion_2_Tu_reporte_de_caso.html` | 34 KB | **MIGRAR** → `estacion-b.html` |
| `files/Estacion_3_Fotografia_angulos_muertos.html` | 39 KB | **MIGRAR** → `estacion-c.html` |
| `files_v2/Estacion_3_v2_NECPAL.html` | 49 KB | **MIGRAR** → `estacion-c.html` ⚠️ decidir cuál de las dos |
| `files/Estacion_4_Falacia_ecologica.html` | 45 KB | **MIGRAR** → `estacion-d.html` |
| `care_checklist_herramienta.html` | 46 KB | **MIGRAR** → `herramienta-care.html` |
| `files_v2/Presentacion_Ruta_3_Sesiones.html` | 32 KB | **MIGRAR** → material transversal (ruta pedagógica de 3 sesiones) |
| `Guia_Docente_Sesion_6.docx` | 36 KB | **MIGRAR** → `docs/guia-docente.docx` (18/04, la última) |
| `Guia_Docente_Sesion6_Epidemiologia_Descriptiva.docx` | 67 KB | **DESCARTAR** — versión del 16/04 |
| `Guion_Docente_Sesion6_poster_A3.pdf` | 74 KB | **MIGRAR** → `docs/` |
| `files_v2/Documento_Integrador_Pedagogico_Tema1.docx` | 29 KB | **MIGRAR** → `docs/` |
| `compass_artifact_…markdown.md` | 11 KB | **DESCARTAR** — salida intermedia de investigación |
| `files/Presentacion_Sesion6.html` (70 KB) · `files_v2/Presentacion_Sesion6.html` (71 KB) | | **DESCARTAR** — superadas por la del 18/04 |
| `files.zip` · `files_v2.zip` | 193 KB | **DESCARTAR** — ya extraídos, sin contenido exclusivo |
| `desarrollo grupos 1 2 3/` (3 HTML) | 57 KB | **PRIVADO** — trabajo de grupos identificables; ver §4 |
| `compromisos/` (11 archivos) | 1,0 MB | **PRIVADO** — ver §4 |

> ⚠️ **Decisión pendiente:** existen dos estaciones 3 (`Fotografia_angulos_muertos` de `files/` y `v2_NECPAL` de `files_v2/`). Son enfoques distintos del mismo bloque, no versiones de lo mismo. Hay que confirmar cuál se dictó.
>
> 🔑 **Tarea 3.4 del backlog (citas de Woodward):** verificar en `clase.html` antes de migrar. Ver `Handoff.md` §11 D3.

---

### Sesión 7 → `sesiones/s07-analiticos/`

| Archivo | Tamaño | Disposición |
|---|---|---|
| `Presentacion_Maestra_Sesion7.html` | 46 KB | **MIGRAR** → `clase.html` |
| `EstacionA.html` | 92 KB | **MIGRAR** → `estacion-a.html` (14/07, la más reciente) |
| `EstacionB_Cohorte.html` | 91 KB | **MIGRAR** → `estacion-b.html` |
| `EstacionC_CohorteHistorica.html` | 89 KB | **MIGRAR** → `estacion-c.html` |
| `EstacionD_NestedCC.html` | 92 KB | **MIGRAR** → `estacion-d.html` |
| `Dashboard_Vivo.html` | 49 KB | **MIGRAR** → `dashboard.html` |
| `Guia_Docente_Sesion7.docx` | 40 KB | **MIGRAR** → `docs/guia-docente.docx` ✅ **cierra la tarea 4.2** |
| `Material_Preparacion_Estadistica_Sesion7.docx` | 30 KB | **MIGRAR** → `docs/` — material de preparación previa (aula invertida) |
| `Papelera/EstacionA_v2.html` | 68 KB | **DESCARTAR** |
| `Actividad EPI ANALITICS/actividad_analitics.gsheet` | 184 B | **PRIVADO** — atajo a la hoja de respuestas |
| `entregas/` (5 archivos) | 1,3 MB | **PRIVADO** — ver §4 |

> Esta es la sesión de referencia de calidad. Sus 6 HTML son la fuente canónica para extraer `_shared/tokens.css`, `deck.js` y `quiz.js` (tareas 0.3 y 0.4).

---

### Sesión 8 → `sesiones/s08-experimentales/`

| Archivo | Tamaño | Disposición |
|---|---|---|
| `sesion8_epidemiologia_experimental.html` | 68 KB | **MIGRAR** → `clase.html` (29/05, la final) |
| `sesion8_epidemiologia_experimental_v2.html` | 65 KB | **DESCARTAR** — 28/05, anterior pese al sufijo `v2` |
| `ficha_picos_sesion8.html` | 65 KB | **MIGRAR** → `estudiante.html` (formulario PICO+S) |
| `dashboard_picos_sesion8.html` | 26 KB | **MIGRAR** → `dashboard.html` |
| `guia_docente_sesion8.docx` | 30 KB | **MIGRAR** → `docs/guia-docente.docx` |
| `compass_artifact_…markdown.md` | 35 KB | **DESCARTAR** — salida intermedia de investigación |
| `Experimental.gsheet` | 184 B | **PRIVADO** — atajo a la hoja de respuestas |

> ⚠️ El sufijo `_v2` **no** indica la versión más reciente aquí: el archivo sin sufijo es del 29/05 y el `_v2` del 28/05. No confiar en el nombre.
>
> La carpeta `Experimentales/` del repositorio corresponde a estos archivos. Al migrar hay que conciliar ambas versiones.

---

### Sesión 9 — sin material

No existe carpeta ni archivo alguno. **Es la única sesión que debe construirse íntegramente**, en inglés (`Handoff.md` §11 D5). Ver la pregunta D9 en §6.

---

### Raíz de la carpeta

| Archivo | Disposición |
|---|---|
| `CONTENIDO PROGRAMATICO … .docx` (229 KB) | **MIGRAR** → `docs/` del curso — documento institucional de referencia |
| `PROGRAMADOR EPIDEMIOLOGIA … .docx` (27 KB) | **MIGRAR** → `docs/` del curso — calendario oficial |
| `Calificaciones_DEFINITIVAS_Epidemiologia_2026I.xlsx` | **PRIVADO** ⛔ |
| `Calificaciones_Epidemiologia_2026I.xlsx` | **PRIVADO** ⛔ |
| `CALIFICACIONES EPIDEMIOLOGIA.gsheet` | **PRIVADO** ⛔ |
| `CLAUDE.md` · `Handoff.md` · `plantilla-clase.html` | ya creados hoy — base del repositorio |

---

## 3. Recuento de disposiciones

| Disposición | Archivos | Volumen aprox. |
|---|---|---|
| **MIGRAR** (HTML, guías, assets) | 46 | 2,4 MB |
| **ORIGINAL** (PPTX/PDF fuente) | 5 | 35 MB |
| **PRIVADO** (PII de estudiantes) | 37 | 16 MB |
| **DERECHOS** (material de terceros) | 101 | 404 MB |
| **DESCARTAR** (duplicados y versiones) | 42 | 7 MB |

**Lo publicable pesa ≈ 2,4 MB de HTML.** El 87 % del volumen de la carpeta es material que no debe subirse.

---

## 4. ⛔ Bloqueador 1 — datos personales de estudiantes

`Handoff.md` planifica publicar en GitHub Pages, que es **público e indexable**. La carpeta contiene trabajos académicos con **nombre y apellido de los estudiantes**, además de sus calificaciones:

| Carpeta | Archivos | Contenido |
|---|---|---|
| `CLASE 2/TAREA CLASE 1/` | 6 | Casos clínicos y actividades con nombre completo en el archivo |
| `CLASE 3/Tareas/` | 5 | Actividades resueltas |
| `CLASE 4/Entregas/` | 4 | Entregas del primer corte |
| `CLASE 6/compromisos/` | 11 | Compromisos escritos, uno por estudiante, con nombre en el archivo |
| `CLASE 6/desarrollo grupos 1 2 3/` | 3 | Respuestas CASP por grupo |
| `CLASE 7/entregas/` | 5 | Asignación "Tu María Luisa metodológica" |
| `CLASE 2/Clase2_Santander_Respuestas_Analisis.html` | 1 | Respuestas de un grupo identificable |
| Raíz | 3 | **Calificaciones nominales, incluidas las definitivas** |

Además, varios de estos trabajos contienen **casos clínicos reales** descritos por los estudiantes (p. ej. `HISTORIA CLINICA EN CUIDADO PALIATIVO…docx`), lo que suma datos sensibles de salud de terceros.

**Recomendación:** excluir todas estas rutas del repositorio mediante `.gitignore` **antes del primer commit**, y mantenerlas solo en Drive. Un archivo publicado y luego borrado permanece en el historial de git y en las cachés de GitHub; el borrado posterior no repara la exposición.

Propuesta de `.gitignore`:

```gitignore
# Datos personales de estudiantes — NUNCA publicar
**/TAREA CLASE */
**/Tareas/
**/Entregas/
**/entregas/
**/compromisos/
**/desarrollo grupos*/
Calificaciones_*.xlsx
*.gsheet
Clase2_Santander_Respuestas_Analisis.html

# Material de terceros con derechos de autor
**/Libro/
**/Referencias/
woodwar_epidemiology.pdf
capitulo4_confundimiento_interaccion_COMPLETO.html
CP_plan2022-2026.pdf

# Versiones superadas
**/papelera/
**/Papelera/
_papelera-local/
*.zip

# Temporales
~$*.docx
.DS_Store
Thumbs.db
```

Si se quiere conservar el trabajo de los estudiantes como evidencia pedagógica, la vía es **anonimizarlo** (retirar nombres del contenido y del nombre de archivo) y publicarlo con autorización explícita. Eso es una decisión del docente, no del agente.

---

## 5. ⛔ Bloqueador 2 — material con derechos de autor

| Material | Volumen | Problema |
|---|---|---|
| `CLASE 5/Libro/` — 95 JPG | ≈ 390 MB | Fotografías de páginas de un libro completo. Es reproducción íntegra de obra protegida. Además, **cada imagen está duplicada** con sufijo `(1)`/`(2)`: ~50 % es redundante |
| `capitulo4_confundimiento_interaccion_COMPLETO.html` | 236 KB | Traducción íntegra del cap. 4 de Woodward al español, en HTML |
| `woodwar_epidemiology.pdf` | 1,2 MB | Libro de Woodward |
| `Epidemiolog_medidasfrecuencia.pdf` · `Epidemiolog_MUESTREO.pdf` | 18,5 MB | Capítulos escaneados |
| `TAXONOMIA-DE-BLOOM-PDF.pdf` | 3,0 MB | Material docente de terceros |
| `BJOG 2006 — Magpie Trial.pdf` | 169 KB | Artículo bajo suscripción |
| `CP_plan2022-2026.pdf` | 13,5 MB | Documento oficial; verificar licencia (posiblemente sí redistribuible) |

Publicar esto en un repositorio público expone al docente y a la universidad a una reclamación de derechos, y GitHub atiende avisos DMCA retirando contenido.

**Recomendación:** sustituir cada uno por su **referencia en APA 7 con DOI o enlace al editor**, que es además lo que `CLAUDE.md` §"Reglas de contenido pedagógico" punto 7 exige. El material queda en Drive para uso en aula, que es un uso educativo distinto del de la redistribución pública.

`recursos/lecturas/` en la estructura destino de `Handoff.md` §7 solo debería contener material de acceso abierto: Bonita (OMS/IRIS), Bovbjerg (Open Oregon), Baker (Virginia Tech), el *Atlas* de IAHPC y los artículos con licencia CC.

---

## 6. Discrepancias — actualización de `Handoff.md` §11

| # | Estado tras la auditoría |
|---|---|
| **D1** · fecha Sesión 8 | **Nueva evidencia.** El HTML final es del **29/05** y el `_v2` del 28/05; `CLASE 7/entregas/GUIA ASIGNACIÓN POST.docx` también es del 29/05. Todo apunta a que la sesión se dictó el **29 de mayo**. Como no existe carpeta de Sesión 9, la hipótesis más plausible es que **las sesiones 8 y 9 se fusionaron en un solo encuentro final el 29/05**. Requiere confirmación |
| **D2** · años erróneos | Sin cambio. Toda la evidencia local está fechada en 2026. Tratar como erratas |
| **D3** · citas de Woodward | Pendiente de verificar en el `clase.html` de la Sesión 6 (tarea 3.4). La auditoría confirma que hay material extenso de Woodward en la carpeta, lo que hace la verificación más necesaria |
| **D4** · Unidad 2 | Sin cambio. El agrupamiento del programador coincide con lo dictado: Sesión 4 = medidas, Sesión 5 = indicadores y confusión |
| **D5** · idioma Unidad 4 | Sin cambio |
| **D6** · Jekyll | Recomendación reforzada: **`.nojekyll` y HTML plano**. Ningún archivo local depende de Jekyll |
| **D7** · `05-_diseño_investigacion.pdf` | **No existe localmente** bajo ningún nombre parecido. Solo está en el repositorio. No se puede resolver desde la carpeta local |
| **D8** · rotulación de datos | Sin cambio. Pendiente de revisión archivo por archivo |

### Discrepancias nuevas que surgen de la auditoría

| # | Asunto | Detalle |
|---|---|---|
| **D9** | **¿Se dictó la Sesión 9?** | No hay carpeta, HTML, guía ni entregas. O se fusionó con la 8 el 29/05, o no se dictó. Cambia por completo si el repositorio debe *documentar* la sesión o *construirla* |
| **D10** | **Estación 3 de la Sesión 6** | Existen dos enfoques distintos (`Fotografia_angulos_muertos` y `v2_NECPAL`), no dos versiones. ¿Cuál se dictó? |
| **D11** | **Estación 4 de la Sesión 5** | Es la única de las cuatro sin versión desarrollada (17 KB frente a 63-85 KB). ¿Se dictó así o quedó incompleta? |
| **D12** | **Publicación del trabajo de estudiantes** | ¿Excluir del todo, o anonimizar y publicar con autorización? Ver §4 |
| **D13** | **Dónde vive el repositorio** | Esta carpeta está en Google Drive File Stream y **no es un repositorio git**. Ejecutar git sobre Drive es propenso a corrupción del `.git` por la sincronización, y la auditoría fue notablemente lenta por la latencia de Drive. Recomiendo clonar `JBOGLOP/Epidemiologia-en-CP` en disco local (p. ej. `C:\repos\`) y trabajar allí, copiando desde Drive el material a migrar |

---

## 7. Impacto en el backlog de `Handoff.md` §9

La auditoría reordena el trabajo. Cambios principales:

| Tarea | Cambio |
|---|---|
| **1.1** Sesión 4 + calculadora | De **L a M**. La calculadora ya existe dentro del HTML de 122 KB: es extracción, no construcción |
| **2.1** Sesión 1 | Sin cambio (**L**). Es construcción real desde PPTX |
| **2.2** Sesión 2 | De **L a M**. Existen clase, actividad y dos dashboards de datos reales |
| **2.3** Sesión 3 | De **L a M**. Existen clase v2, fragmentos anónimos y guía docente |
| **3.1** Sesión 5 | De **L a M**. Existen 3 de 4 estaciones desarrolladas; falta construir la estación 4 |
| **3.2** Sesión 9 | Sin cambio (**L**) — o se elimina, según D9 |
| **3.3** Homologar Sesión 6 | Sin cambio (**M**), pero con más material del previsto |
| **4.1** Guías docentes | De **L a S**. Existen guías de las sesiones 3, 4, 5, 6, 7 y 8. Solo faltan las de la 1, la 2 y la 9 |
| **4.2** Subir guía Sesión 7 | ✅ **Resuelta** — el archivo existe |
| **nuevo 0.0** | **Definir `.gitignore` de PII y derechos antes del primer commit** — bloquea todo lo demás |
| **nuevo 0.9** | **Decidir la ubicación del repositorio** (D13) — bloquea el Hito 0 |

---

## 8. Recomendación de próximos pasos

1. **Responder D9, D12 y D13** — bloquean el inicio (§9 de este documento).
2. **Crear el `.gitignore` de §4 antes de inicializar git.** Es irreversible en el sentido correcto: más fácil añadir después que retirar del historial.
3. Clonar el repositorio en disco local fuera de Drive.
4. Continuar con el Hito 0 tal como está en `Handoff.md`, con las estimaciones corregidas de §7.

---

## 9. Decisiones del docente — 31/07/2026

Resueltas en consulta directa. Son vinculantes para todo el trabajo posterior.

| # | Decisión | Consecuencia operativa |
|---|---|---|
| **D12** · trabajo de estudiantes | **Excluir todo vía `.gitignore`** | El material se queda solo en Drive. El `.gitignore` de §4 se crea **antes del primer commit**. No se publica ninguna tarea, compromiso, entrega ni calificación |
| **D13** · ubicación del repositorio | **Clonar en disco local** | Repositorio de trabajo en `C:\repos\Epidemiologia-en-CP`. Drive queda como archivo maestro y fuente del material a migrar. No se ejecuta git sobre Drive |
| **D9** · Sesión 9 | **Se fusionó con la Sesión 8 el 29/05** | El curso se documenta como **8 encuentros efectivos**. No se construye paquete de Sesión 9; la Unidad 4 se documenta como cubierta en el cierre del 29/05. Se elimina la tarea 3.2 del backlog |
| **D1** · fecha Sesión 8 | **Resuelta por D9: 29 de mayo de 2026** | Se corrige el material y se anota la discrepancia con el programador (que la fijaba el 22/05) en el README del curso |
| **Derechos** (§5) | **Sustituir por referencias APA 7** | En el repositorio solo van cita, DOI y enlace al editor. `recursos/lecturas/` se limita a material de acceso abierto. Los ~404 MB de terceros permanecen en Drive para uso en aula |

### Pendientes menores (no bloquean)

- **D10** — Estación 3 de la Sesión 6: ¿`angulos_muertos` o `NECPAL`? Se migran ambas hasta confirmar.
- **D11** — Estación 4 de la Sesión 5: es la única sin desarrollar (17 KB frente a 63-85 KB).
- **D3** — Verificar las citas de Woodward en el `clase.html` de la Sesión 6.
- **D7** — `05-_diseño_investigacion.pdf` existe en el repositorio pero no localmente; su pertenencia sigue sin confirmar.
- **D8** — Revisión archivo por archivo de los rótulos `didáctico` / `[DATO POR VERIFICAR]`.
