# Epidemiología del Cuidado Paliativo

[![Universidad Antonio Nariño](https://img.shields.io/badge/UAN-Maestr%C3%ADa%20en%20Cuidados%20Paliativos-B85C3C)](https://www.uan.edu.co)
[![Código](https://img.shields.io/badge/C%C3%B3digo-37542002-7A8B6F)](#)
[![Semestre](https://img.shields.io/badge/Semestre-2026--1-D4A547)](#)
[![Encuentros](https://img.shields.io/badge/Encuentros-8-8B7B5C)](#)

Material docente del curso **Epidemiología del Cuidado Paliativo** (37542002), Maestría en
Cuidados Paliativos, Facultad de Enfermería, Universidad Antonio Nariño.

**🔗 Sitio publicado: <https://jboglop.github.io/Epidemiologia-en-CP/>**

---

## La pregunta que sostiene el semestre

> **¿Qué dice —y qué calla— el panorama epidemiológico sobre las personas que necesitan
> cuidados paliativos?**

Cada sesión declara su propia refracción de esta pregunta. En la Sesión 7, por ejemplo,
fue *«¿qué dice y qué calla el diseño analítico?»*. La segunda mitad de la pregunta —lo
que un enfoque **no** deja ver— es tan parte del contenido como la primera.

---

## Cómo está organizado

```
├── index.html              Portada del curso: las 8 sesiones y su estado
├── sesiones/
│   ├── s06-descriptivos/   Epidemiología descriptiva
│   ├── s07-analiticos/     Epidemiología analítica · 4 estaciones
│   └── s08-experimentales/ Epidemiología experimental y cierre
├── _shared/                Componentes canónicos (ver su propio README)
├── recursos/originales/    Material heredado sin convertir
├── docs/                   Contenido programático y programador institucionales
└── *.html                  Stubs de redirección de las rutas antiguas
```

Dentro de cada sesión: `clase.html` (presentación docente), `estudiante.html` o
`estacion-*.html` (trabajo del estudiante), `dashboard.html` (tablero en vivo, si hay),
`README.md` y `docs/guia-docente.docx`.

---

## Cómo se usa el material

**Se abre y ya.** Cada archivo HTML es autocontenido: funciona con doble clic, sin
servidor, sin instalar nada y **sin conexión a internet**. Se puede descargar antes de
clase y trabajar sin wifi, que es la condición real de varias aulas.

Solo dos cosas requieren red, y ambas fallan en silencio sin romper nada: el renderizado
de fórmulas con MathJax y el envío de respuestas al tablero en vivo.

**En las presentaciones:** `←` `→` para navegar, `F` para pantalla completa, `1`–`9` para
saltar a una diapositiva.

---

## Las 8 sesiones

| # | Fecha | Unidad | Tema | Estado |
|---|---|---|---|---|
| 1 | 6 feb | 1 | Modelos epidemiológicos y componentes causales | por publicar |
| 2 | 20 feb | 1 | Panorama epidemiológico de los cuidados paliativos | por publicar |
| 3 | 6 mar | 1 | Determinantes sociales, APS y enfoque de riesgo | por publicar |
| 4 | 20 mar | 2 | Medidas de frecuencia, asociación e impacto | por publicar |
| 5 | 10 abr | 2 | Indicadores en salud y variables de confusión | por publicar |
| 6 | 24 abr | 3 | [Epidemiología descriptiva](sesiones/s06-descriptivos/) | ✅ publicada |
| 7 | 8 may | 3 | [Epidemiología analítica](sesiones/s07-analiticos/) | ✅ publicada |
| 8 | 29 may | 3 y 4 | [Epidemiología experimental y cierre](sesiones/s08-experimentales/) | ✅ publicada |

Las sesiones 1 a 5 **se dictaron** y su material existe; lo que falta es migrarlo y
homologarlo al estándar del curso. Ver [`INVENTARIO.md`](INVENTARIO.md).

> **Sobre la Unidad 4.** El programador institucional preveía un noveno encuentro para
> herramientas de análisis (SPSS, Jamovi, Epi Info, R). El semestre se cerró en 8
> sesiones y esa unidad se cubrió en el encuentro final del 29 de mayo. El programador
> asignaba la Sesión 8 al 22 de mayo; la fecha efectiva fue el 29. Se documenta lo que
> ocurrió, no lo que estaba previsto.

---

## Cómo está construido

Sin build, sin dependencias, sin framework. La decisión no es minimalismo estético: es
que el material sobreviva a un aula sin conexión y a un semestre sin mantenimiento.

| | |
|---|---|
| Formato | HTML5 de un solo archivo, autocontenido |
| CSS | Custom properties, copiadas en línea desde `_shared/tokens.css` |
| JS | Vanilla, copiado en línea desde `_shared/*.js` |
| Gráficos | SVG en línea, sin librerías |
| Estado local | `sessionStorage` con prefijo `uan_sesNN_` |
| Backend | Google Apps Script (opcional, degrada en silencio) |
| Única dependencia externa | MathJax 3.2.2 |

Los componentes de [`_shared/`](_shared/) son la fuente canónica: **se copian en línea, no
se enlazan por ruta relativa**, porque un enlace relativo rompe el archivo en cuanto se
descarga. El detalle está en [`_shared/README.md`](_shared/README.md).

---

## Principios que gobiernan el contenido

No son preferencias de estilo: son la identidad del curso.

1. **Personas vulnerabilizadas, nunca «vulnerables».** La vulnerabilidad se produce
   estructuralmente; no es un atributo de quien la padece.
2. **Dos anclajes narrativos.** *María Luisa* (Tolima, cáncer de cérvix, muerta en casa
   sin cuidados paliativos, ausente de RIPS) y *Don Aurelio* (wayúu, La Guajira, EPOC
   GOLD IV, sin servicios en su departamento) reaparecen en cada sesión de forma
   sustantiva.
3. **La cascada de necesidad paliativa.** Carga de enfermedad → necesidad estimada →
   cobertura → brecha de acceso → calidad del morir. Cada sesión declara qué eslabón
   ilumina **y cuál deja en penumbra**.
4. **Honestidad de datos.** Cifras ilustrativas rotuladas `didáctico`; cifras no
   confirmadas contra fuente primaria, `[DATO POR VERIFICAR]`. Nunca una cifra inventada
   presentada como estadística oficial de Colombia.
5. **Aprendizaje activo.** Exposición docente ≤ 30 % del tiempo.

---

## Enlaces antiguos

El repositorio se reorganizó por sesiones en julio de 2026. **Ninguna URL compartida con
estudiantes dejó de funcionar:** cada ruta antigua conserva un stub que redirige a la
nueva. Los enlaces del tipo `…/EstacionA.html` siguen llevando al material correcto.

---

## Datos y privacidad

Este repositorio **no contiene trabajos de estudiantes, calificaciones ni datos
personales**, y no debe contenerlos: es público e indexable, y lo que entra en el
historial de git no sale con un borrado posterior. El material de los estudiantes se
conserva fuera del repositorio.

Los formularios de las estaciones piden equipo o iniciales, nada más. Los casos que se
analizan en clase son anonimizados.

---

## Referencias

El curso se apoya en material de acceso abierto y en textos de referencia que **no se
redistribuyen aquí**: se citan en APA 7 con su DOI o enlace al editor.

**Textos guía (acceso abierto)**

- Bonita, R., Beaglehole, R., & Kjellström, T. (2006). *Basic epidemiology* (2.ª ed.). Organización Mundial de la Salud.
- Bovbjerg, M. (2020). *Foundations of epidemiology*. Oregon State University.
- Baker, C. (2023). *Epidemiology*. Virginia Tech Libraries. https://doi.org/10.21061/epidemiology

**Referencia metodológica**

- Rothman, K. J., Greenland, S., & Lash, T. L. (2008). *Modern epidemiology* (3.ª ed.). Lippincott Williams & Wilkins.
- Woodward, M. (2014). *Epidemiology: Study design and data analysis* (3.ª ed.). Chapman & Hall/CRC.

**Panorama y acceso**

- Knaul, F. M., Farmer, P. E., Krakauer, E. L., et al. (2018). Alleviating the access abyss in palliative care and pain relief. *The Lancet, 391*(10128), 1391–1454.
- Pastrana, T., De Lima, L., Sánchez-Cárdenas, M., Van Steijn, D., & Garralda, E. (2021). *Atlas of palliative care in Latin America*. IAHPC Press.
- Rodríguez-Gómez, M., et al. (2024). Age- and gender-based social inequalities in palliative care access and use. *Frontiers in Public Health, 12*, 1421940.

Cada sesión añade sus propias fuentes en su `README.md`.

---

## Créditos

**Jorge Wilhelm Bogoya López** — diseño del curso y del material.
Contenido programático actualizado en enero de 2026 por Astrid Catalina Flórez B.

Material docente de acceso abierto para uso académico, con atribución.
