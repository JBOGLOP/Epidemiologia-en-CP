# Handoff — Epidemiología del Cuidado Paliativo (37542002)

> **Documento de traspaso técnico-pedagógico.**
> Destinatario: Claude Code trabajando en VS Code sobre la carpeta local del curso.
> Objetivo: reconstruir, completar y publicar en GitHub Pages el ecosistema didáctico de las **9 sesiones** del semestre 2026-1, con **todas las presentaciones en HTML autocontenido**.
> Última actualización: 31 de julio de 2026.

---

## 0. Cómo usar este documento

Este archivo es la fuente de verdad para el agente. Léelo completo antes de tocar un archivo.

1. **Sección 1–2** te dice qué asignatura es y qué existe hoy.
2. **Sección 3** es la cronología clase por clase: es el índice maestro del trabajo.
3. **Secciones 4–6** explican cómo evolucionó la metodología y el código, y por qué el estándar actual es el de la Sesión 7–8. Todo lo nuevo se construye a ese nivel o mejor, nunca por debajo.
4. **Sección 7** define la estructura destino del repositorio y las convenciones de nombres. No improvises rutas.
5. **Sección 8** es el plan de migración en git.
6. **Sección 9** es el backlog priorizado: por dónde empezar.
7. **Sección 11** lista las discrepancias que requieren decisión humana. **No las resuelvas solo: pregunta.**

Reglas de código y de diseño: ver `CLAUDE.md` en la raíz del repositorio.

---

## 1. Identificación de la asignatura

| Campo | Valor |
|---|---|
| Programa | Maestría en Cuidados Paliativos |
| Facultad | Enfermería · Universidad Antonio Nariño (UAN) |
| Asignatura | Epidemiología del Cuidado Paliativo |
| Código | 37542002 |
| Plan de estudios | 2377 |
| Créditos | 2 |
| Horas totales | 96 semestrales (32 presenciales + 64 trabajo independiente) |
| Modalidad | Presencial / alternancia · sesiones quincenales de 2 h (10:00–12:00) |
| Número de encuentros | 9 |
| Docente | Jorge Wilhelm Bogoya López |
| Actualización del contenido programático | 26/01/2026 (Astrid Catalina Flórez B.) |
| Plataforma institucional | Moodle |
| Repositorio | `github.com/JBOGLOP/Epidemiologia-en-CP` |
| Publicación | `https://jboglop.github.io/Epidemiologia-en-CP/` |

### Pregunta vertebral del curso

> **¿Qué dice —y qué calla— el panorama epidemiológico sobre las personas que necesitan cuidados paliativos?**

Esta pregunta se refina en cada sesión (en la 7 fue *"¿qué dice y qué calla el diseño analítico?"*). **Toda sesión nueva debe declarar su propia refracción de la pregunta vertebral en la diapositiva de apertura.** Es el hilo conductor del semestre y el criterio de coherencia del material.

### Principio pedagógico transversal

**Personas vulnerabilizadas, no vulnerables.** La vulnerabilidad es estructuralmente producida, no una característica inherente. Este principio gobierna el lenguaje de todo el material: nunca "pacientes vulnerables", siempre "personas vulnerabilizadas" o "población vulnerabilizada".

### Anclajes narrativos del semestre

Dos personajes anónimos atraviesan el curso y deben reaparecer en cada sesión nueva:

- **María Luisa** — mujer rural del Tolima, cáncer de cérvix en estadio avanzado, fallecida en casa sin contacto formal con el sistema de cuidados paliativos; su muerte no quedó registrada en RIPS.
- **Don Aurelio** — hombre wayúu de La Guajira, EPOC GOLD IV, sin acceso a programas de cuidados paliativos en su departamento (cero servicios disponibles).

### Cascada de necesidad paliativa no satisfecha

Modelo conceptual que organiza el semestre. Cada diseño epidemiológico ilumina un eslabón distinto:

```
[1] Carga de        [2] Necesidad      [3] Cobertura    [4] Brecha de    [5] Calidad
    enfermedad   →      estimada    →     del sistema →     acceso     →    del morir
```

---

## 2. Estado actual — inventario verificado

### 2.1 Lo que está publicado en GitHub (verificado el 31/07/2026)

**Raíz del repositorio (estructura plana, sin organizar):**

| Archivo | Sesión | Tipo | Rol |
|---|---|---|---|
| `README.md` | 7 | Markdown | README del repo, pero escrito **solo para la Sesión 7** |
| `05-_diseño_investigacion.pdf` | 5 (probable) | PDF | Material heredado, sin HTML equivalente |
| `06_DESSCRIPTIVOS.pdf` | 6 | PDF | Material heredado (nótese el typo `DESSCRIPTIVOS`) |
| `Presentacion_Sesion_6.html` | 6 | HTML | Presentación docente |
| `Paquete_Estudiante_Sesion_6.html` | 6 | HTML | Paquete de trabajo del estudiante |
| `Presentacion_Maestra_Sesion7.html` | 7 | HTML | Presentación docente (8 diapositivas) |
| `EstacionA.html` | 7 | HTML | Estación casos y controles |
| `EstacionB_Cohorte.html` | 7 | HTML | Estación cohorte prospectiva |
| `EstacionC_CohorteHistorica.html` | 7 | HTML | Estación cohorte histórica |
| `EstacionD_NestedCC.html` | 7 | HTML | Estación casos-controles anidados |
| `Dashboard_Vivo.html` | 7 | HTML | Dashboard de respuestas en tiempo real |
| `Experimentales/` | 8 | Carpeta | Paquete completo de la Sesión 8 (sitio Jekyll) |

**`Experimentales/` (Sesión 8):**

| Componente | Tipo | Rol |
|---|---|---|
| Portada de sesión | HTML (Jekyll) | Índice y contexto de la sesión |
| Presentación | HTML | 12 diapositivas |
| Formulario PICO+S | HTML | Actividad grupal de diseño de protocolo (10 campos) |
| Dashboard | HTML | Visualización en vivo de entregas grupales |
| Guía docente | DOCX | Guion de la sesión |

### 2.2 Lo que falta

- **Sesiones 1 a 5:** sin material HTML en el repositorio. Solo existe un PDF probablemente asociado a la Sesión 5.
- **Sesión 9:** sin material.
- **No hay** `index.html` de navegación en la raíz: quien entra a GitHub Pages aterriza en el material de la Sesión 7 sin contexto.
- **No hay** hoja de estilos ni JS compartidos: cada archivo duplica ~1.900 líneas de CSS.
- **No hay** guía docente para las sesiones 6 y 7 en el repositorio (la de la 7 se referencia como `Guia_Docente_Sesion7.docx` pero no está subida).
- **No hay** `CLAUDE.md`, `.gitignore`, ni workflow de GitHub Pages.

### 2.3 Primera tarea del agente: auditar la carpeta local

Antes de mover nada, ejecuta un inventario de la carpeta local del curso y contrástalo contra la tabla 2.1. Genera `INVENTARIO.md` con:

```bash
# Desde la raíz de la carpeta local del curso
find . -type f \( -name "*.html" -o -name "*.pdf" -o -name "*.docx" -o -name "*.pptx" \
  -o -name "*.md" -o -name "*.xlsx" -o -name "*.gs" -o -name "*.js" \) \
  -not -path "./.git/*" -printf "%TY-%Tm-%Td\t%10s\t%p\n" | sort
```

Para cada archivo local anota: **sesión a la que pertenece · tipo · si ya está en el repo · si debe migrarse, archivarse o descartarse.** Los materiales de sesiones 1–5 que aparezcan (PPTX, PDF, Word) son el insumo para reconstruirlos en HTML: **no los borres, archívalos en `recursos/originales/`.**

---

## 3. Cronología del semestre — sesión por sesión

Las 9 sesiones en orden, con temas oficiales del programador, actividad propuesta, evaluación asociada, fuentes y estado del material.

> **Convención de estado:** `✅ construido` · `🟡 parcial` · `⬜ pendiente`

---

### Sesión 1 · 6 de febrero de 2026 · ⬜ pendiente

**Unidad 1 — Epidemiología de los Cuidados Paliativos · Tema 1**

| Campo | Contenido |
|---|---|
| Temas | Introducción a la asignatura · **Modelos epidemiológicos actuales (componentes causales)** |
| Refracción de la pregunta vertebral | *¿Qué modelo causal está implícito cuando decimos que alguien "necesita" cuidados paliativos?* |
| Eslabón de la cascada | [1] Carga de enfermedad |
| Conceptos clave | Tríada ecológica · historia natural de la enfermedad · red de causalidad · **modelo de componentes causales de Rothman (causa suficiente / causa componente / causa necesaria)** · criterios de Bradford Hill · determinación social vs. determinantes |
| Actividad propuesta | Constructor interactivo de "pastel causal": el estudiante arma las causas componentes de la muerte con dolor no controlado de María Luisa y descubre que ninguna sola es suficiente |
| Entregable del estudiante | Presentación del caso propio → **"Tu María Luisa"** (caso que acompañará todo el semestre) |
| Evaluación | Primer corte (35 %) — aula invertida |
| Fuentes | Rothman, Greenland & Lash (2008) *Modern Epidemiology* 3.ª ed., cap. 2 (Causation and Causal Inference) · Bonita, Beaglehole & Kjellström, *Epidemiología Básica* 2.ª ed. (OMS), cap. 1 y 5 · Bovbjerg (2020) *Foundations of Epidemiology*, cap. 1 |
| Archivos existentes | ninguno |
| A construir | `index.html` · `clase.html` · `estudiante.html` · `README.md` · `docs/guia-docente.docx` |

---

### Sesión 2 · 20 de febrero de 2026 · ⬜ pendiente

**Unidad 1 · Temas 2 y 3**

| Campo | Contenido |
|---|---|
| Temas | **Panorama epidemiológico de los cuidados paliativos** · **Factores que contribuyen a la aparición y reemergencia de enfermedades transmisibles y no transmisibles que requieren cuidados paliativos** |
| Refracción | *¿Qué dice —y qué calla— el panorama epidemiológico global y colombiano?* (formulación literal de la pregunta vertebral) |
| Eslabón | [1] Carga de enfermedad → [2] Necesidad estimada |
| Conceptos clave | Transición epidemiológica y demográfica · carga global de necesidad paliativa (≈ 56,8 millones de personas/año, Knaul et al.) · SHS (*serious health-related suffering*) · el "abismo de acceso" al alivio del dolor · consumo de opioides como proxy · cifras Colombia (OCCP, DANE, INCB) · enfermedades no oncológicas como necesidad invisibilizada |
| Actividad propuesta | Mapa comparativo interactivo: el estudiante estima "cuántas personas creen que necesitan CP en Colombia" y contrasta con la cifra modelada; visualización del abismo de opioides (mg equivalentes de morfina per cápita) |
| Entregable | Ficha de contexto: ¿en qué punto del panorama se ubica "Tu María Luisa"? |
| Evaluación | Primer corte (35 %) |
| Fuentes | Knaul et al. (2018) *Lancet Commission on Global Access to Palliative Care and Pain Relief*, Lancet 391(10128):1391-1454 · Pastrana, De Lima, Sánchez-Cárdenas et al. (2021) *Atlas of Palliative Care in Latin America*, IAHPC Press · Reportes del **Observatorio Colombiano de Cuidados Paliativos (OCCP)**, Universidad de La Sabana · WHPCA *Global Atlas of Palliative Care* · INCB · DANE Estadísticas Vitales · Getie et al. (2025) BMJ Support Palliat Care, meta-análisis global de utilización de CP en cáncer |
| A construir | paquete completo |

---

### Sesión 3 · 6 de marzo de 2026 · ⬜ pendiente

> ⚠️ El programador dice "06/03/**2025**". Es un error de digitación: la fecha correcta es **2026**. Ver §11.

**Unidad 1 · Temas 4 y 5**

| Campo | Contenido |
|---|---|
| Temas | **Determinantes sociales y Atención Primaria en Salud desde la perspectiva de los cuidados paliativos** · **Enfoque de riesgo** |
| Refracción | *¿Qué determina quién muere acompañado y quién muere solo?* |
| Eslabón | [4] Brecha de acceso |
| Conceptos clave | Modelo de Dahlgren-Whitehead · comisión OMS de determinantes sociales · gradiente social · equidad vs. igualdad · APS renovada y CP comunitarios · **enfoque de riesgo**: factor de riesgo, marcador de riesgo, factor protector, riesgo absoluto vs. relativo, población de alto riesgo vs. estrategia poblacional (Rose) |
| Actividad propuesta | Simulador de gradiente: el estudiante modifica ruralidad, régimen de afiliación, etnia y nivel educativo, y observa cómo cambia la probabilidad modelada de acceso a CP para María Luisa y Don Aurelio |
| Entregable | Identificación de tres determinantes sociales operando en "Tu María Luisa" |
| Evaluación | Primer corte (35 %) |
| Fuentes | Rodríguez-Gómez et al. (2024) *Age- and gender-based social inequalities in palliative care access and use: a systematic review*, Front Public Health 12:1421940 · OMS, Comisión sobre Determinantes Sociales de la Salud · Bonita et al., *Epidemiología Básica*, cap. 9-10 · Benítez del Rosario & Salinas Martín, *Cuidados paliativos en enfermedades no oncológicas*, Aten Primaria |
| A construir | paquete completo |

---

### Sesión 4 · 20 de marzo de 2026 · ⬜ pendiente

**Unidad 2 — Análisis de medidas epidemiológicas · Tema 1**

| Campo | Contenido |
|---|---|
| Temas | **Análisis e interpretación de la medición en epidemiología: medidas de frecuencia, de asociación y de impacto** |
| Refracción | *¿Qué cuenta como "medida" cuando lo que se quiere medir es sufrimiento?* |
| Eslabón | transversal a toda la cascada |
| Conceptos clave | **Frecuencia:** prevalencia (puntual y de período), incidencia acumulada, densidad de incidencia, persona-tiempo · **Asociación:** RR, OR, RDI/razón de tasas, diferencia de riesgos · **Impacto:** riesgo atribuible, fracción atribuible poblacional, NNT · elección de la medida según diseño |
| Actividad propuesta | **Calculadora maestra de medidas** (componente reutilizable en las sesiones 6, 7 y 8): tabla 2×2 editable con presets, cálculo automático de RR/OR/RD/RA/FAP, IC 95 % por Woolf y explicación textual generada de cada resultado |
| Entregable | Taller de cálculo con datos del OCCP |
| Evaluación | **Segundo corte (35 %) — Taller** |
| Fuentes | Woodward (2014) *Epidemiology: Study Design and Data Analysis* 3.ª ed., **cap. 3 "Assessing risk factors"** (3.1 risk and relative risk, 3.2 odds ratio, 3.4 prevalence studies, 3.7 attributable risk, 3.8 rate and relative rate) · Rothman et al. (2008) caps. 3-4 · Suárez-Álvarez et al. (2023) *Epidemiological measures: application and interpretation*, SciELO Colombia · Cummings (2009) *Methods for estimating adjusted risk ratios*, Stata J 9(2):175-196 |
| A construir | paquete completo + **`_shared/calculadora-medidas.js` reutilizable** |

> 🔑 **Esta sesión es la pieza de infraestructura más rentable del semestre.** La calculadora que se construya aquí debe extraerse a `_shared/` y ser la misma que consumen las estaciones de las sesiones 6, 7 y 8. Construirla bien evita triplicar código.

---

### Sesión 5 · 10 de abril de 2026 · 🟡 parcial

**Unidad 2 · Temas 2 y 3**

| Campo | Contenido |
|---|---|
| Temas | **Interpretación y análisis de los indicadores en salud** · **Variables de confusión** |
| Refracción | *¿Qué indicador puede capturar una buena muerte?* |
| Eslabón | [3] Cobertura · [5] Calidad del morir |
| Conceptos clave | Indicador: numerador, denominador, fuente, periodicidad, validez · indicadores de CP (cobertura, oportunidad de remisión, días en CP antes de morir, lugar de fallecimiento, consumo de opioides, % con dolor controlado) · **confusión**: criterios de una variable de confusión, diferencia con mediación y con modificación de efecto · control: restricción, apareamiento, estratificación, estandarización, ajuste multivariado · paradoja de Simpson |
| Actividad propuesta | Simulador de confusión: el estudiante ve cómo el OR crudo cambia al estratificar por edad; demostración interactiva de la paradoja de Simpson con datos paliativos |
| Entregable | Construcción de una ficha técnica de indicador para "Tu María Luisa" |
| Evaluación | Segundo corte (35 %) |
| Fuentes | Woodward (2014) **cap. 4 "Confounding and interaction"** · Rothman et al. (2008) caps. 9 y 15 · Bonita et al., *Epidemiología Básica*, cap. 3 · Reportes de indicadores del OCCP |
| Archivos existentes | `05-_diseño_investigacion.pdf` (por confirmar pertenencia) |
| A construir | paquete HTML completo; el PDF pasa a `recursos/originales/` |

---

### Sesión 6 · 24 de abril de 2026 · ✅ construido (migrar y homologar)

**Unidad 3 — Análisis crítico de estudios epidemiológicos · Tema 1**

| Campo | Contenido |
|---|---|
| Temas | **Epidemiología descriptiva en cuidados paliativos**: estudio de caso y serie de casos · estudios transversales o de prevalencia · estudios ecológicos |
| Eslabón | [1] Carga · [2] Necesidad estimada |
| Conceptos clave | Reporte de caso y su valor en CP · serie de casos · transversal analítico vs. descriptivo · prevalencia de punto · **falacia ecológica** · sesgo de prevalencia-incidencia (Neyman) |
| Actividad | Paquete de trabajo del estudiante con análisis guiado |
| Evaluación | Segundo corte (35 %) — Taller |
| Fuentes | ⚠️ **No citar Woodward cap. 2 para diseños descriptivos** (ver §11 y el documento de verificación bibliográfica del proyecto). Citar: Woodward (2014) **cap. 1, §§1.7–1.8** (tipos de estudio, datos ecológicos) y **§3.4 "Prevalence studies"** · Rothman et al. (2008) **cap. 6 "Types of Epidemiologic Studies"**, pp. 87-99, y **cap. 25 "Ecologic Studies"** · Uzar, Karadoğan & Çakır (2024) *Descriptive epidemiology*, J Uludag Univ Med Fac 50(2):339-346 · Barnett (2023) *Cross-sectional studies and causal inference — it's complicated*, Am J Epidemiol 192(4):517-519 · Muñoz et al. (2025) *Prevalencia de pacientes ingresados en cuidados paliativos con diagnósticos dermatológicos*, Piel 40(5):256-260 |
| Archivos existentes | `Presentacion_Sesion_6.html` · `Paquete_Estudiante_Sesion_6.html` · `06_DESSCRIPTIVOS.pdf` |
| Trabajo pendiente | Migrar a `sesiones/s06-descriptivos/` · crear `index.html` de sesión y `README.md` · **homologar al sistema de diseño y a la arquitectura de la Sesión 7** (tokens, telemetría, autoevaluación) · corregir el typo del PDF · verificar y corregir las citas de Woodward |

---

### Sesión 7 · 8 de mayo de 2026 · ✅ construido (referencia de calidad)

**Unidad 3 · Tema 2**

| Campo | Contenido |
|---|---|
| Temas | **Epidemiología analítica en cuidados paliativos**: casos y controles · cohortes prospectivas · cohortes retrospectivas o históricas · casos y controles anidados en una cohorte |
| Refracción | *¿Qué dice —y qué calla— el diseño analítico sobre las personas que necesitan cuidados paliativos?* |
| Metáfora rectora | Cada diseño es una linterna: alumbra una zona de la cascada y deja otras en penumbra |
| Estructura | 120 min · aprendizaje activo · *instructor talk* ≤ 30 % — Apertura y caso disparador (0-20) → 4 estaciones rotativas de 15 min (20-80) → plenaria de integración (85-110) → cierre (110-120) |
| Actividad | **Cuatro estaciones** autocontenidas, cada una con paso a paso, calculadora editable, autoevaluación con retroalimentación y registro automático en Google Sheets |
| Evaluación | Segundo corte (35 %) · asignación post-sesión **"Tu María Luisa metodológica"**: elegir uno de los cuatro diseños para el caso propio, 200-300 palabras, APA 7, entrega antes del 22/05/2026 |
| Archivos existentes | `Presentacion_Maestra_Sesion7.html` (8 diapositivas) · `EstacionA.html` · `EstacionB_Cohorte.html` · `EstacionC_CohorteHistorica.html` · `EstacionD_NestedCC.html` · `Dashboard_Vivo.html` |

**Las cuatro estaciones:**

| Estación | Diseño | Color | Pregunta | Eslabón | Anclaje | Interactivo |
|---|---|---|---|---|---|---|
| **A · El caso que no fue** | Casos y controles clásico | terracota | ¿Qué factores se asocian con admisión tardía a CP en cáncer, Bogotá? | [4] Brecha | María Luisa (como ausencia) | Tabla 2×2 con 4 presets, OR + IC95 Woolf, 4 sesgos (Berkson, Neyman, memoria, causalidad inversa) |
| **B · El tiempo que sigue** | Cohorte prospectiva | salvia | ¿Supervivencia tras inicio de CP domiciliarios en EPOC GOLD IV, La Guajira? | [5] Calidad del morir | Don Aurelio (contrafáctico) | Incidencia acumulada, densidad de incidencia, RR, RDI, HR conceptual; comparador animado RR vs RDI; carta a Don Aurelio |
| **C · El pasado reconstruido** | Cohorte histórica | arena | ¿Qué proporción de EPOC avanzada en Boyacá 2019-2024 accedió a opioides en su último año? | [3] Cobertura | María Luisa reconstruida | Cruce de RIPS + DANE + INCB + BDUA, calculadora de cobertura cruda, iceberg del subregistro con análisis de sensibilidad; defensa ante comité de ética |
| **D · Lo mejor de dos mundos** | Casos-controles anidado | ámbar | ¿Qué predice muerte con dolor no controlado en CP, Colombia 2023-2025? | [2] Necesidad estimada | Ambos, integrados | Comparador de 3 alternativas de diseño, simulador de muestreo por densidad de incidencia con potencia, costo y ahorro relativo |

> **Nota metodológica deliberada:** el eslabón [1] carga de enfermedad no tiene estación porque requiere diseños transversales poblacionales fuera del alcance analítico. La ausencia es honestidad metodológica, no descuido, y así debe explicarse en clase.

**Fuentes de la sesión:** Woodward (2014) caps. 5 (Cohort studies), 6 (Case–control studies) · Rothman et al. (2008) cap. 6 · Pérez-Guerrero et al. (2024) *Methodological and statistical considerations for cross-sectional, case–control and cohort studies*, J Clin Med 13(14):4005 · Conejero & Alonso-García (2023) *Estudios epidemiológicos o cómo tenemos que diseñar nuestra investigación*, Angiología 75(5) · Yepes-Núñez (2025) *How to present and evaluate an observational study: cohorts*, Rev Colomb Gastroenterol 40(1):52-56 · Adiwinoto (2024) *Comparative analysis of observational study designs in public health* · Canizal-Oñate et al. (2024) *Incidence of advanced chronic disease, need for palliative care and in-hospital mortality* · Cummings (2009).

**Trabajo pendiente:** migrar a `sesiones/s07-analiticos/`, subir `Guia_Docente_Sesion7.docx` (hoy referenciada pero ausente), extraer CSS/JS compartido a `_shared/`, dejar stubs de redirección en las rutas viejas.

---

### Sesión 8 · 22 o 29 de mayo de 2026 · ✅ construido

> ⚠️ **Conflicto de fecha.** El programador asigna la Sesión 8 al **22/05/2026**; el material publicado en `Experimentales/` dice **29 de mayo de 2026**, que es la fecha que el programador asigna a la Sesión 9. Ver §11.

**Unidad 3 · Tema 3**

| Campo | Contenido |
|---|---|
| Temas | **Epidemiología experimental en cuidados paliativos**: estudios cuasi-experimentales y ensayos clínicos · estructura adecuada del diseño · validez de los instrumentos · tipos de muestreo · errores, sesgos y su control · presentación de los hallazgos |
| Caso modelo | **ADAPT trial** — Bekelman et al., JAMA 2024 |
| Marcos normativos | **CONSORT 2025** · **SPIRIT 2025** · **MORECare_Capacity 2020** · Colombia: **Resolución 8430/93**, **Ley 1733/2014** (Ley Consuelo Devis Saavedra), **Resolución 0813/2026** |
| Actividad | Trabajo en grupos: diseño de un protocolo de ensayo clínico paliativo hipotético mediante **formulario PICO+S de 10 campos**, con envío a dashboard en vivo |
| Evaluación | **Tercer corte (30 %) — Ensayo** |
| Archivos existentes | `Experimentales/` — portada Jekyll · presentación de 12 diapositivas · formulario PICO+S · dashboard en tiempo real · guía docente DOCX |
| Fuentes adicionales | Woodward (2014) cap. 7 "Intervention studies" y cap. 8 "Sample size determination" · `07_experimental_intervencion.pdf` (en los archivos del proyecto) |
| Trabajo pendiente | Migrar a `sesiones/s08-experimentales/` conservando la estructura interna; resolver la fecha; homologar tokens con `_shared/` |

---

### Sesión 9 · 29 de mayo de 2026 · ⬜ pendiente

**Unidad 4 — Programs used in epidemiological studies** *(unidad dictada en inglés — competencia institucional de comunicación en inglés)*

| Campo | Contenido |
|---|---|
| Temas | **Tema 1: Technological advances for data analysis** · **Tema 2: SPSS** · Cierre del curso |
| Refracción | *What does the software let us see — and what does it hide?* |
| Conceptos clave | Flujo de análisis: pregunta → variables → base → limpieza → análisis → interpretación · SPSS (vista de variables vs. vista de datos, niveles de medida, tablas de contingencia, *Crosstabs* con riesgo relativo/OR, regresión logística básica, Kaplan-Meier) · alternativas libres: **Epi Info, Jamovi, R + IA, OpenWHO/OPS, scite.ai, BioRender** (recursos sugeridos explícitamente en el contenido programático 2026) · reproducibilidad y sintaxis · uso responsable de IA en análisis epidemiológico |
| Actividad propuesta | Simulador de interfaz SPSS en HTML: el estudiante define variables, pega un set de datos paliativos de ejemplo, ejecuta un *crosstab* simulado y debe interpretar la salida; comparación lado a lado de la misma tabla en SPSS / Jamovi / R |
| Entregable | **Ensayo final** (tercer corte, 30 %): interpretación de resultados y propuesta de acciones de intervención |
| Fuentes | Morden, DeCarlo, Jhangiani, Cuttler & Leighton (2024) *Quantitative Research Methods for the Applied Human Sciences*, Concordia University Library · Baker (2023) *Epidemiology*, Virginia Tech, DOI 10.21061/epidemiology · documentación de Jamovi y Epi Info |
| A construir | paquete completo, **con textos en inglés** |

---

### Tabla resumen de la cronología

| # | Fecha | Unidad | Tema central | Corte | Estado |
|---|---|---|---|---|---|
| 1 | 06/02/2026 | 1 | Modelos epidemiológicos y componentes causales | 1.º (35 %) | ⬜ |
| 2 | 20/02/2026 | 1 | Panorama epidemiológico · factores de aparición y reemergencia | 1.º | ⬜ |
| 3 | 06/03/2026 | 1 | Determinantes sociales, APS y enfoque de riesgo | 1.º | ⬜ |
| 4 | 20/03/2026 | 2 | Medidas de frecuencia, asociación e impacto | 2.º (35 %) | ⬜ |
| 5 | 10/04/2026 | 2 | Indicadores en salud · variables de confusión | 2.º | 🟡 |
| 6 | 24/04/2026 | 3 | Epidemiología descriptiva | 2.º | ✅ |
| 7 | 08/05/2026 | 3 | Epidemiología analítica | 2.º | ✅ |
| 8 | 22 o 29/05/2026 | 3 | Epidemiología experimental | 3.º (30 %) | ✅ |
| 9 | 29/05/2026 | 4 | Programs used in epidemiological studies · SPSS | 3.º | ⬜ |

---

## 4. Evolución metodológica del curso

El material no se construyó de una vez: hay cuatro fases claramente distinguibles. **Conocerlas importa porque el objetivo del repositorio es llevar todo al nivel de la Fase 3.**

### Fase 0 — Material heredado (sesiones 1 a 5)
Clase magistral apoyada en diapositivas exportadas a PDF. Evidencia: `05-_diseño_investigacion.pdf`, `06_DESSCRIPTIVOS.pdf`. Sin interactividad, sin registro de participación, sin versionado. El estudiante recibe; no produce durante la clase.

### Fase 1 — Primer par HTML (Sesión 6, 24 de abril)
Aparece el patrón que define todo lo posterior: **dos artefactos por sesión, uno para el docente y uno para el estudiante** (`Presentacion_Sesion_6.html` + `Paquete_Estudiante_Sesion_6.html`). HTML autocontenido, sin backend, sin dependencias. El estudiante trabaja sobre su propio archivo pero nada regresa al docente.

### Fase 2 — Arquitectura de estaciones y telemetría (Sesión 7, 8 de mayo)
Salto cualitativo. Aparecen simultáneamente:

- **Aprendizaje activo con rotación:** el tiempo de exposición docente baja a ≤ 30 %; cuatro estaciones de 15 minutos.
- **Anclajes narrativos persistentes:** María Luisa y Don Aurelio dejan de ser ejemplos y se vuelven estructura.
- **Modelo conceptual explícito:** la cascada de necesidad paliativa da a cada estación un lugar y hace visible lo que ninguna ilumina.
- **Bucle de retroalimentación en tiempo real:** las respuestas de los estudiantes viajan a Google Sheets vía Apps Script y regresan proyectadas en `Dashboard_Vivo.html`. La clase se ve a sí misma pensando.
- **Autoevaluación con retroalimentación pedagógica**, no solo corrección.
- **Honestidad epistémica como recurso didáctico:** los datos didácticos se rotulan `didáctico`; los inciertos, `[DATO POR VERIFICAR]`.

### Fase 3 — Ecosistema empaquetado (Sesión 8, mayo)
El material deja de ser un conjunto de archivos sueltos y se vuelve **un sitio**: subcarpeta propia con portada Jekyll, presentación, formulario estructurado (PICO+S), dashboard y **guía docente en Word**. Primera vez que el paquete incluye documentación para quien dicta la clase. También la primera vez que la sesión ancla en un ensayo real publicado (ADAPT, JAMA 2024) y en marcos normativos vigentes (CONSORT/SPIRIT 2025, normativa colombiana).

### Fase 4 — Objetivo de este handoff
Llevar las nueve sesiones al estándar de la Fase 3, sobre una arquitectura común:

| Dimensión | Hoy | Objetivo |
|---|---|---|
| Cobertura | 3 de 9 sesiones | 9 de 9 |
| Organización | plana, con una excepción | una carpeta por sesión |
| Navegación | ninguna | hub `index.html` + README por sesión |
| Estilos | ~1.900 líneas duplicadas por archivo | `_shared/tokens.css` + `_shared/base.css` |
| Componentes | reescritos en cada archivo | `_shared/*.js` versionado |
| Guía docente | solo Sesión 8 | las 9 |
| Telemetría | tokens ad hoc por sesión | convención `UAN_SES{n}_2026` documentada |

### Alineación con el contenido programático 2026

La actualización de enero de 2026 (Astrid Catalina Flórez B.) incorporó explícitamente dos cosas que este material ya materializa y que conviene nombrar en la documentación de cada sesión:

1. **Aula invertida** como estrategia metodológica: revisión autónoma previa de artículos y documentos OMS → seminario de discusión avanzada, análisis de casos epidemiológicos reales y trabajo colaborativo presencial → ensayo de reflexión de consolidación.
2. **Integración de herramientas de IA** para fortalecer razonamiento epidemiológico y enfoque ético-humanístico **sin sustituir el juicio profesional**, con recursos sugeridos: Epi Info, Jamovi, R+IA, OpenWHO/OPS, scite.ai y BioRender.

---

## 5. Evolución de la programación

### 5.1 Stack actual (verificado leyendo el código publicado)

| Capa | Decisión | Notas |
|---|---|---|
| Formato | **HTML5 de un solo archivo, autocontenido** | CSS y JS embebidos; debe funcionar descargado y sin conexión |
| Build | **ninguno** | sin npm, sin bundler, sin transpilación. Se abre el archivo y funciona |
| CSS | Custom properties en `:root` | ~1.900 líneas por archivo en la Sesión 7 |
| Tipografía | **fuentes del sistema**, no Google Fonts | `-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif`; `'Courier New', monospace` para pistas de teclado; `Georgia, serif` para citas |
| JS | **vanilla, sin framework** | ~500 líneas por archivo |
| Única dependencia externa | **MathJax 3.2.2** vía cdnjs | `https://cdnjs.cloudflare.com/ajax/libs/mathjax/3.2.2/es5/tex-mml-chtml.js` |
| Gráficos | **SVG en línea** | sin librerías de charting |
| Estado local | `sessionStorage` | claves con prefijo de sesión: `uan_ses7_team` |
| Backend | **Google Apps Script Web App** | ver 5.3 |
| Publicación | **GitHub Pages** · Jekyll en `Experimentales/` | |

### 5.2 Sistema de diseño (extraído de `Presentacion_Maestra_Sesion7.html`)

Es el estándar del curso. **Va a `_shared/tokens.css` sin modificaciones.**

```css
:root {
  /* Terracota — casos y controles, brecha de acceso */
  --terracota:      #B85C3C;
  --terracota-dark: #9C4830;
  --terracota-soft: #EFD5C8;
  /* Salvia — cohorte prospectiva, calidad del morir */
  --salvia:         #7A8B6F;
  --salvia-dark:    #5C6E54;
  --salvia-soft:    #D9E0D2;
  /* Arena — cohorte histórica, cobertura */
  --arena:          #C4A876;
  --arena-dark:     #8B7B5C;
  --arena-deep:     #6B5B40;
  --arena-soft:     #F5EEDD;
  /* Ámbar — anidado, necesidad estimada */
  --ambar:          #D4A547;
  --ambar-dark:     #A07930;
  --ambar-deep:     #6B4F0F;
  --ambar-soft:     #F4E4BC;
  /* Neutros */
  --charcoal:       #2D2D2D;
  --gris:           #595959;
  --gris-claro:     #A6A6A6;
  --blanco:         #FFFFFF;
  --crema:          #FAF6EF;
  /* Elevación y forma */
  --shadow-soft:    0 2px 8px  rgba(45,45,45,0.08);
  --shadow-medium:  0 6px 20px rgba(45,45,45,0.12);
  --shadow-strong:  0 12px 40px rgba(45,45,45,0.18);
  --radius:         12px;
  --radius-sm:      8px;
}
```

**Asignación cromática por unidad (propuesta para las sesiones nuevas, para que el color signifique algo):**

| Unidad | Sesiones | Color dominante |
|---|---|---|
| 1 · Epidemiología en CP | 1-3 | salvia |
| 2 · Medidas epidemiológicas | 4-5 | ámbar |
| 3 · Estudios epidemiológicos | 6-8 | terracota |
| 4 · Programas de análisis | 9 | arena |

### 5.3 Arquitectura del backend

**Patrón de envío (estaciones → Sheets):**

```js
// Apps Script no admite preflight CORS con application/json.
// Se usa text/plain y el servidor parsea el body como JSON.
fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'text/plain;charset=utf-8' },
  body: JSON.stringify({ equipo, paso, tipo, payload, htmlVersion, userAgent })
});
```

**Patrón de lectura (dashboard ← Sheets):**

```
GET  {ENDPOINT}?accion=dashboard_vivo&token={TOKEN}
→ { resumen[], quiz[], trayectoria[], timestamp }
```

- Refresco: `setInterval(fetchDashboard, 20_000)` — **20 segundos**.
- Token de la Sesión 7: `UAN_SES7_2026_8MAY`. **Convención a mantener: `UAN_SES{n}_2026_{DDMMM}`.**
- Vistas del dashboard: Comparativa · Distribución del quiz · Reflexivas · Trayectoria.
- Indicador de estado en vivo (verde/rojo) y marca de tiempo en zona horaria de Bogotá.

> ⚠️ **Seguridad:** los IDs de despliegue de Apps Script están hardcodeados en HTML público. No es un secreto criptográfico y es aceptable para el uso didáctico, pero **el Apps Script debe validar el token y limitar el tamaño del payload**. Nunca poner datos identificables de pacientes reales en estos formularios. Documentar el `Codigo.gs` de cada sesión en `sesiones/sNN-*/backend/Codigo.gs`.

### 5.4 Patrones de interacción ya probados (reutilizar, no reinventar)

| Componente | Dónde nació | Comportamiento |
|---|---|---|
| Navegación de diapositivas | Sesión 7 | `<section class="slide" data-title="...">` + clase `.active`; teclado `←/→`, `PageUp/PageDown`, `Home/End`, `F` pantalla completa, `1–9` salto directo; barra inferior fija con `backdrop-filter: blur(8px)`, título, progreso y botones |
| Tabla 2×2 editable | Estación A | celdas editables, 4 presets (base, asociación nula, fuerte, inversa), OR = (a·d)/(b·c), IC 95 % por Woolf |
| Tarjetas expandibles de sesgo | Estación A | clic para revelar explicación |
| Autoevaluación | Estación A | opción múltiple con retroalimentación revelada tras verificar; una pregunta con selección en doble columna |
| Acordeón de pasos | Estación A | secciones colapsables con transición de `max-height` |
| Zonas de reflexión libre | Estación A | `textarea` "qué dice / qué calla", enviadas al dashboard |
| Inyección de síntesis | Estación A, paso 7 | las contribuciones del grupo se autocompletan en una tarjeta final |
| Comparador animado | Estación B | RR vs. RDI lado a lado |
| Iceberg del subregistro | Estación C | SVG interactivo con análisis de sensibilidad |
| Simulador de muestreo | Estación D | densidad de incidencia con cálculo de potencia, costo y ahorro |
| Formulario estructurado | Sesión 8 | PICO+S de 10 campos con envío grupal |

**Componentes a extraer a `_shared/` en este orden de prioridad:** `tokens.css` → `deck.js` (navegación) → `quiz.js` (autoevaluación) → `calculadora-medidas.js` → `telemetria.js` → `base.css`.

---

## 6. Tipos de archivo del curso y para qué sirve cada uno

| Extensión | Uso | Dónde vive | Regla |
|---|---|---|---|
| `.html` | Presentaciones, estaciones, formularios, dashboards, portadas | `sesiones/sNN-*/` | **Un solo archivo autocontenido. Debe abrir sin servidor y sin conexión** (salvo MathJax y telemetría) |
| `.css` | Tokens y base compartidos | `_shared/` | Solo para el hub y como referencia; las clases embeben su CSS |
| `.js` | Componentes compartidos | `_shared/` | Se copian en línea al construir cada clase (no se enlazan por ruta relativa, para preservar la portabilidad offline) |
| `.md` | README por sesión, este handoff, `CLAUDE.md` | raíz y `sesiones/sNN-*/` | Todo en español salvo la Sesión 9 |
| `.docx` | Guía docente con guion minuto a minuto | `sesiones/sNN-*/docs/` | Una por sesión |
| `.pdf` | Material heredado y lecturas | `recursos/originales/` y `recursos/lecturas/` | No se borran; se archivan |
| `.gs` | Backend Apps Script | `sesiones/sNN-*/backend/` | Versionado aunque se despliegue manualmente |
| `.svg` | Diagramas | **en línea dentro del HTML** | No como archivos sueltos, para no romper la portabilidad |
| `.xlsx` | Plantillas de datos y libros de respuestas | `recursos/datos/` | Sin datos de pacientes reales |

---

## 7. Estructura destino del repositorio

```
Epidemiologia-en-CP/
├── index.html                      # Hub del curso: las 9 sesiones, estado y enlaces
├── README.md                       # README del CURSO (hoy es el de la Sesión 7)
├── CLAUDE.md                       # Convenciones para el agente
├── Handoff.md                      # Este documento
├── INVENTARIO.md                   # Generado en la auditoría inicial
├── .gitignore
├── .nojekyll                       # Salvo que se decida usar Jekyll en todo el sitio
│
├── _shared/
│   ├── tokens.css                  # Sistema de diseño (§5.2)
│   ├── base.css                    # Tipografía, layout, componentes base
│   ├── deck.js                     # Navegación de diapositivas
│   ├── quiz.js                     # Autoevaluación con retroalimentación
│   ├── calculadora-medidas.js      # RR/OR/RD/RA/FAP + IC95 (nace en la Sesión 4)
│   ├── telemetria.js               # Envío a Apps Script
│   └── plantilla-clase.html        # Plantilla base de una clase
│
├── sesiones/
│   ├── s01-modelos-causales/
│   │   ├── index.html              # Portada de la sesión
│   │   ├── clase.html              # Presentación docente
│   │   ├── estudiante.html         # Paquete del estudiante
│   │   ├── README.md
│   │   ├── assets/
│   │   ├── backend/Codigo.gs
│   │   └── docs/guia-docente.docx
│   ├── s02-panorama-epidemiologico/
│   ├── s03-determinantes-riesgo/
│   ├── s04-medidas-epidemiologicas/
│   ├── s05-indicadores-confusion/
│   ├── s06-descriptivos/
│   ├── s07-analiticos/
│   │   ├── index.html
│   │   ├── clase.html              # ← Presentacion_Maestra_Sesion7.html
│   │   ├── estacion-a.html         # ← EstacionA.html
│   │   ├── estacion-b.html
│   │   ├── estacion-c.html
│   │   ├── estacion-d.html
│   │   ├── dashboard.html          # ← Dashboard_Vivo.html
│   │   ├── README.md               # ← README.md actual de la raíz
│   │   └── docs/guia-docente.docx
│   ├── s08-experimentales/         # ← Experimentales/
│   └── s09-programas-analisis/
│
├── recursos/
│   ├── originales/                 # PDF/PPTX heredados sin convertir
│   ├── lecturas/                   # Bibliografía descargable
│   └── datos/                      # Plantillas y sets didácticos
│
├── _redirects/                     # Stubs HTML en las rutas viejas (§8.3)
└── .github/workflows/pages.yml
```

### Convenciones de nombres — no negociables

- Carpetas de sesión: `sNN-slug-corto-en-kebab-case`, `NN` con cero a la izquierda.
- Archivos: **minúsculas, kebab-case, sin tildes, sin espacios, sin mayúsculas camel**. `estacion-a.html`, nunca `EstacionA.html`.
- `index.html` = portada de la sesión. `clase.html` = presentación docente. `estudiante.html` = paquete del estudiante. `dashboard.html` = tablero en vivo.
- Claves de `sessionStorage`: `uan_sesNN_*`.
- Tokens de telemetría: `UAN_SESNN_2026_DDMMM`.

---

## 8. Plan de migración

> **Regla de oro:** los enlaces a `EstacionA.html` y compañía ya se compartieron con estudiantes. **Ninguna URL existente puede morir.**

### 8.1 Preparación

```bash
git checkout -b reorganizacion-repo
git tag pre-reorganizacion            # punto de retorno
```

### 8.2 Movimientos (usar `git mv`, para conservar el historial)

```bash
mkdir -p sesiones/s07-analiticos/docs _shared recursos/originales _redirects

git mv Presentacion_Maestra_Sesion7.html sesiones/s07-analiticos/clase.html
git mv EstacionA.html                    sesiones/s07-analiticos/estacion-a.html
git mv EstacionB_Cohorte.html            sesiones/s07-analiticos/estacion-b.html
git mv EstacionC_CohorteHistorica.html   sesiones/s07-analiticos/estacion-c.html
git mv EstacionD_NestedCC.html           sesiones/s07-analiticos/estacion-d.html
git mv Dashboard_Vivo.html               sesiones/s07-analiticos/dashboard.html
git mv README.md                         sesiones/s07-analiticos/README.md

mkdir -p sesiones/s06-descriptivos
git mv Presentacion_Sesion_6.html        sesiones/s06-descriptivos/clase.html
git mv Paquete_Estudiante_Sesion_6.html  sesiones/s06-descriptivos/estudiante.html
git mv 06_DESSCRIPTIVOS.pdf              recursos/originales/06-descriptivos.pdf
git mv 05-_diseño_investigacion.pdf      recursos/originales/05-diseno-investigacion.pdf

git mv Experimentales sesiones/s08-experimentales
```

Después: escribir el nuevo `README.md` del curso en la raíz y corregir **todos** los enlaces internos de los archivos movidos (el README de la Sesión 7 apunta a rutas absolutas de GitHub Pages que cambian).

### 8.3 Stubs de redirección

GitHub Pages no soporta reglas de redirección. Se crea, en cada ruta antigua, un HTML mínimo:

```html
<!doctype html>
<html lang="es"><head><meta charset="utf-8">
<link rel="canonical" href="https://jboglop.github.io/Epidemiologia-en-CP/sesiones/s07-analiticos/estacion-a.html">
<meta http-equiv="refresh" content="0; url=sesiones/s07-analiticos/estacion-a.html">
<title>Redirigiendo…</title></head>
<body><p>Este material se movió. <a href="sesiones/s07-analiticos/estacion-a.html">Continuar</a>.</p></body></html>
```

Uno por cada archivo de la tabla 2.1 que haya cambiado de ruta.

### 8.4 Verificación antes de fusionar

- [ ] Cada URL antigua redirige correctamente.
- [ ] `index.html` de la raíz lista las 9 sesiones y todos los enlaces responden.
- [ ] Las estaciones siguen enviando al Apps Script (probar con un equipo de prueba y ver el dashboard).
- [ ] MathJax renderiza en las cuatro estaciones.
- [ ] Cada archivo HTML abre correctamente **descargado y sin conexión** (con la degradación esperada de MathJax y telemetría).
- [ ] Prueba en móvil: las estaciones se usan desde el celular de los estudiantes.

---

## 9. Backlog priorizado

### Hito 0 — Fundaciones (bloquea todo lo demás)

| # | Tarea | Depende de | Esfuerzo |
|---|---|---|---|
| 0.1 | Auditar la carpeta local y generar `INVENTARIO.md` | — | S |
| 0.2 | Crear rama, tag de retorno y estructura de carpetas | 0.1 | S |
| 0.3 | Extraer `_shared/tokens.css` desde la Sesión 7 | 0.2 | S |
| 0.4 | Extraer `_shared/deck.js` y `_shared/quiz.js` | 0.3 | M |
| 0.5 | Escribir `_shared/plantilla-clase.html` | 0.4 | M |
| 0.6 | Migrar sesiones 6, 7 y 8 + stubs de redirección | 0.2 | M |
| 0.7 | `index.html` hub + `README.md` del curso | 0.6 | M |
| 0.8 | `.github/workflows/pages.yml`, `.gitignore`, `.nojekyll` | 0.2 | S |

### Hito 1 — Infraestructura de cálculo

| # | Tarea | Depende de | Esfuerzo |
|---|---|---|---|
| 1.1 | **Sesión 4** completa, con `calculadora-medidas.js` extraída a `_shared/` | 0.5 | L |
| 1.2 | Refactorizar las estaciones de la Sesión 7 para consumir la calculadora compartida | 1.1 | M |

> La Sesión 4 va primero entre las pendientes porque su componente central se reutiliza en las sesiones 5, 6, 7 y 8.

### Hito 2 — Unidad 1 (sesiones 1 a 3)

| # | Tarea | Depende de | Esfuerzo |
|---|---|---|---|
| 2.1 | Sesión 1 — modelos causales + constructor de pastel causal | 0.5 | L |
| 2.2 | Sesión 2 — panorama epidemiológico + visualización del abismo de opioides | 0.5 | L |
| 2.3 | Sesión 3 — determinantes sociales + simulador de gradiente | 0.5 | L |

### Hito 3 — Cierre de contenidos

| # | Tarea | Depende de | Esfuerzo |
|---|---|---|---|
| 3.1 | Sesión 5 — indicadores y confusión + simulador de Simpson | 1.1 | L |
| 3.2 | Sesión 9 — programas de análisis, en inglés | 0.5 | L |
| 3.3 | Homologar la Sesión 6 al estándar de la Fase 3 (telemetría, autoevaluación, tokens) | 1.2 | M |
| 3.4 | Corregir las citas de Woodward en la Sesión 6 (ver §11) | — | S |

### Hito 4 — Documentación y calidad

| # | Tarea | Depende de | Esfuerzo |
|---|---|---|---|
| 4.1 | Guía docente DOCX para las sesiones sin ella (1-7 y 9) | por sesión | L |
| 4.2 | Subir `Guia_Docente_Sesion7.docx` (referenciada pero ausente) | — | S |
| 4.3 | Versionar los `Codigo.gs` de cada Apps Script | — | M |
| 4.4 | Página de créditos, licencia y política de datos didácticos | 0.7 | S |
| 4.5 | Revisión de accesibilidad (contraste, navegación por teclado, `prefers-reduced-motion`) | todo | M |

**Esfuerzo:** S = menos de 1 h · M = 1 a 3 h · L = media jornada o más.

**Orden sugerido de ejecución:** 0.1 → 0.2 → 0.3 → 0.4 → 0.5 → 0.6 → 0.7 → 0.8 → 1.1 → 1.2 → 2.1 → 2.2 → 2.3 → 3.1 → 3.2 → 3.3 → 4.x.

---

## 10. Definición de "terminado" por sesión

Una sesión se considera completa cuando cumple todo lo siguiente:

- [ ] `index.html` con portada: título, fecha, unidad, temas, duración, enlaces a los demás artefactos.
- [ ] `clase.html`: presentación docente autocontenida, con navegación por teclado y refracción explícita de la pregunta vertebral en la apertura.
- [ ] `estudiante.html` (o estaciones): al menos un componente interactivo con retroalimentación, no solo lectura.
- [ ] Al menos un anclaje narrativo (María Luisa y/o Don Aurelio) integrado en el contenido, no decorativo.
- [ ] Eslabón de la cascada declarado explícitamente, incluyendo qué **no** ilumina el enfoque de la sesión.
- [ ] Autoevaluación con retroalimentación pedagógica (explica por qué, no solo si acertó).
- [ ] Telemetría configurada con el token de la sesión, o desactivada de forma explícita y documentada.
- [ ] `README.md` de la sesión con temas, estructura minuto a minuto, fuentes en APA 7 y enlaces vivos.
- [ ] `docs/guia-docente.docx` con guion, tiempos, preguntas de discusión y plan B sin conexión.
- [ ] Datos ilustrativos rotulados `didáctico`; cifras no confirmadas rotuladas `[DATO POR VERIFICAR]`.
- [ ] Lenguaje revisado: "personas vulnerabilizadas", nunca "vulnerables".
- [ ] Abre correctamente descargado y sin conexión.
- [ ] Usable desde móvil.
- [ ] Enlazada desde el hub `index.html`.

---

## 11. Discrepancias y decisiones pendientes

**Requieren confirmación del docente. No las resuelvas por tu cuenta.**

| # | Asunto | Detalle | Propuesta |
|---|---|---|---|
| D1 | **Fecha de la Sesión 8** | El programador la fija el **22/05/2026**; el material publicado dice **29 de mayo de 2026**, fecha que el programador asigna a la Sesión 9. Además, la asignación de la Sesión 7 vence "antes del 22 de mayo (Sesión 8)", lo que respalda el 22. | Confirmar con el docente y corregir en el material o en el programador, no en ambos sentidos |
| D2 | **Años erróneos en el programador** | Sesión 3 dice "06/03/**2025**" y Sesión 9 dice "29/05/**2025**". Todo el semestre es 2026. | Tratar como errores de digitación: usar 2026 |
| D3 | **Citas de Woodward en material descriptivo** | El documento de verificación bibliográfica del proyecto confirma que **Woodward cap. 2 es "Basic analytical procedures" (estadística básica), NO diseños descriptivos**. Citarlo así sería un error factual. | Sustituir por Woodward cap. 1 §§1.7-1.8 y §3.4, y/o Rothman cap. 6. Revisar `clase.html` de la Sesión 6 |
| D4 | **Discrepancia Unidad 2** | El contenido programático desglosa la Unidad 2 en 5 temas (frecuencia / asociación / impacto / indicadores / confusión); el programador los comprime en 2 sesiones agrupando frecuencia+asociación+impacto en la Sesión 4. | Mantener el agrupamiento del programador, que es el calendario real |
| D5 | **Idioma de la Unidad 4** | El contenido programático la titula en inglés ("Programs used in epidemiological studies") en línea con la competencia institucional de comunicación en inglés. | Construir la Sesión 9 con textos en inglés y glosario de apoyo en español |
| D6 | **Uso de Jekyll** | `Experimentales/` usa Jekyll; el resto del sitio no. Coexistir genera comportamientos inconsistentes. | Decidir: o Jekyll en todo el sitio, o `.nojekyll` y HTML plano en todo (recomendado, es más portable) |
| D7 | **Pertenencia de `05-_diseño_investigacion.pdf`** | Se infiere de la Sesión 5 por el prefijo, pero el tema "diseño de investigación" encaja mejor con la Unidad 3. | Confirmar en la auditoría de la carpeta local |
| D8 | **Rotulación de datos** | Varias cifras del material están marcadas `didáctico` o `[DATO POR VERIFICAR]`. | Antes de cerrar el semestre, verificar contra OCCP, DANE e INCB o mantener el rótulo visible |

---

## 12. Bibliografía consolidada

### Textos guía (abiertos y descargables)

- Bonita R, Beaglehole R, Kjellström T; OMS. *Basic Epidemiology*. 2.ª ed. Ginebra: OMS. ISBN 9241547073. (IRIS WHO, PDF)
- Bovbjerg M. *Foundations of Epidemiology*. Corvallis, OR: Oregon State University; 2020. ISBN 978-1-955101-03-5. (Open Oregon State)
- Baker C. *Epidemiology*. Blacksburg: Virginia Tech Libraries; 2023. DOI 10.21061/epidemiology. ISBN 978-1-957213-65-1.

### Textos de referencia metodológica

- Rothman KJ, Greenland S, Lash TL. *Modern Epidemiology*. 3.ª ed. Lippincott Williams & Wilkins; 2008. ISBN 978-0-7817-5564-1. — cap. 6 "Types of Epidemiologic Studies" (pp. 87-99), cap. 25 "Ecologic Studies".
- Lash TL, VanderWeele TJ, Haneuse S, Rothman KJ. *Modern Epidemiology*. 4.ª ed. Wolters Kluwer; 2021. ISBN 978-1-4511-9328-2. — cap. 6 cambió de título a "Epidemiologic Study Design With Validity and Efficiency Considerations"; los ecológicos pasaron al cap. 30.
- Woodward M. *Epidemiology: Study Design and Data Analysis*. 3.ª ed. Chapman & Hall/CRC; 2014. ISBN 978-1-4398-3970-6. — caps. 1, 3, 4, 5, 6, 7, 8.
- Morden P, DeCarlo M, Jhangiani RS, Cuttler C, Leighton DC. *Quantitative Research Methods for the Applied Human Sciences*. Concordia University Library; 2024.

### Referencias del catálogo UAN-SINABI

- Malagón-Londoño G. *Salud pública*. Bogotá: Médica Panamericana; 2020.
- Kahl-Martin Colimon. *Fundamentos de epidemiología*. ECOE Ediciones; 2018. ISBN 9789588843759.

### Artículos por unidad

**Unidad 1 — panorama y determinantes**
- Knaul FM, Farmer PE, Krakauer EL, et al. Alleviating the access abyss in palliative care and pain relief. *The Lancet*. 2018;391(10128):1391-1454.
- Pastrana T, De Lima L, Sánchez-Cárdenas M, Van Steijn D, Garralda E. *Atlas of Palliative Care in Latin America*. IAHPC Press; 2021.
- Rodríguez-Gómez M, et al. Age- and gender-based social inequalities in palliative care access and use: a systematic review. *Front Public Health*. 2024;12:1421940.
- Getie A, Yilak G, Ayenew T, Amlak BT. Palliative care utilisation globally by cancer patients: systematic review and meta-analysis. *BMJ Support Palliat Care*. 2025;0:1-9.
- Benítez del Rosario MA, Salinas Martín A. Cuidados paliativos en enfermedades no oncológicas. *Aten Primaria*.
- Benítez del Rosario MA, Pascual L, Asensio Fraile A. Cuidados paliativos: la atención a los últimos días. *Aten Primaria*.

**Unidad 2 — medidas e indicadores**
- Suárez-Álvarez PA, et al. Epidemiological measures: application and interpretation. SciELO Colombia; 2023.
- Cummings P. Methods for estimating adjusted risk ratios. *Stata J*. 2009;9(2):175-196.

**Unidad 3 — diseños**
- Pérez-Guerrero EE, et al. Methodological and statistical considerations for cross-sectional, case–control, and cohort studies. *J Clin Med*. 2024;13(14):4005.
- Conejero AM, Alonso-García M. Estudios epidemiológicos o cómo tenemos que diseñar nuestra investigación (primera parte). *Angiología*. 2023;75(5).
- Yepes-Núñez JJ. Research and publish. Part 5. How to present and evaluate an observational study: cohorts. *Rev Colomb Gastroenterol*. 2025;40(1):52-56.
- Barnett TA. Invited commentary: cross-sectional studies and causal inference — it's complicated. *Am J Epidemiol*. 2023;192(4):517-519.
- Adiwinoto RP. Comparative analysis of observational study designs in public health. Preprint; 2024.
- Uzar H, Karadoğan E, Çakır B. Descriptive epidemiology. *J Uludag Univ Med Fac*. 2024;50(2):339-346.
- Muñoz MD, et al. Prevalencia de pacientes ingresados en cuidados paliativos con diagnósticos dermatológicos. *Piel*. 2025;40(5):256-260.
- Canizal-Oñate JL, et al. Incidence of advanced chronic disease, need for palliative care and in-hospital mortality. 2024.
- Bekelman DB, et al. ADAPT trial. *JAMA*. 2024. — caso modelo de la Sesión 8.

**Producción de la UAN**
- Reina Gamba N, et al. Health-Related Quality of Life in Primary Caregivers of People Receiving Palliative Home Care. *J Hosp Palliat Nurs*. 2022. DOI 10.1097/NJH.0000000000000832.
- Escobar Vargas J, et al. Palliative home care: health-related quality of life. *BMJ Support Palliat Care*. 2021. DOI 10.1136/bmjspcare-2021-003198.

**Fuentes de datos**
- DANE — Estadísticas Vitales (microdatos públicos).
- Observatorio Colombiano de Cuidados Paliativos (OCCP), Universidad de La Sabana — Sánchez-Cárdenas MA, Moreno-Olarte JC, Ortiz-Bonilla C, et al.
- International Narcotics Control Board (INCB).
- Worldwide Hospice Palliative Care Alliance (WHPCA).
- RIPS y BDUA (registros administrativos, Ministerio de Salud).

**Normativa**
- Resolución 8430/1993 (Colombia) — normas científicas y éticas para investigación en salud.
- Ley 1733/2014 (Ley Consuelo Devis Saavedra) — cuidados paliativos.
- Resolución 0813/2026 (Colombia).
- CONSORT 2025 · SPIRIT 2025 · MORECare_Capacity 2020.

---

## 13. Evaluación del curso — resumen

| Corte | Peso | Estrategia | Instrumento | Sesiones asociadas |
|---|---|---|---|---|
| Primer corte | 35 % | **Aula invertida** | Rúbrica de evaluación de aula invertida | 1-3 |
| Segundo corte | 35 % | **Taller** | Rúbrica de evaluación de taller | 4-7 |
| Tercer corte | 30 % | **Ensayo** | Rúbrica de evaluación de ensayo | 8-9 |

Las tres rúbricas deben quedar publicadas en `recursos/rubricas/` y enlazadas desde el hub.

---

## 14. Créditos

**Diseño pedagógico, contenido y dirección académica:** Prof. Jorge Wilhelm Bogoya López — Maestría en Cuidados Paliativos, Facultad de Enfermería, Universidad Antonio Nariño, Bogotá.

**Implementación técnica:** construida iterativamente con Anthropic Claude durante el primer semestre de 2026.

**Licencia:** material académico de uso educativo. Reutilizable en contextos académicos con atribución al profesor Bogoya López y a la Universidad Antonio Nariño. No autorizado el uso comercial, la modificación sin atribución ni la redistribución sin permiso explícito.

**Datos:** las cifras rotuladas `didáctico` son ilustrativas y no representan estadísticas oficiales sobre Colombia.

---

> *"Ningún diseño cuenta toda la historia. Por eso necesitamos varios. Y por eso necesitamos preguntar siempre qué silencia el que escogimos."*
> — Frase de cierre, Sesión 7
