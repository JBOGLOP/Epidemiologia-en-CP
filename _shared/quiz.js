/* ============================================================================
   quiz.js — Autoevaluación con retroalimentación pedagógica
   Epidemiología del Cuidado Paliativo (37542002) · UAN
   ----------------------------------------------------------------------------
   Origen: Estación A de la Sesión 7.

   ⚠️ FUENTE CANÓNICA, NO ENLACE. Se copia en línea en cada clase.

   REGLA PEDAGÓGICA (CLAUDE.md)
     La retroalimentación explica POR QUÉ la respuesta correcta lo es y qué
     confusión conceptual lleva a cada distractor. Nunca solo "correcto" o
     "incorrecto": un acierto sin explicación no enseña nada.

   MARCADO MÍNIMO
     <div class="quiz" data-quiz data-correcta="b">
       <p><strong>1.</strong> Enunciado…</p>
       <label class="quiz__opcion"><input type="radio" name="q1" value="a"> Opción A</label>
       <label class="quiz__opcion"><input type="radio" name="q1" value="b"> Opción B</label>
       <div class="btn-fila"><button class="btn btn--solido" data-verificar>Verificar</button></div>
       <div class="quiz__fb quiz__fb--ok" data-fb-ok>Correcto. Porque…</div>
       <div class="quiz__fb quiz__fb--no" data-fb-no>Aún no. La confusión está en…</div>
     </div>

   RETROALIMENTACIÓN POR DISTRACTOR (recomendado)
     Añade un bloque por opción y quiz.js mostrará el que corresponda en vez
     del genérico. Así cada error recibe la explicación de SU error:
       <div class="quiz__fb quiz__fb--no" data-fb-para="a">Elegiste A porque…</div>
       <div class="quiz__fb quiz__fb--no" data-fb-para="c">C confunde X con Y…</div>

   EVENTO
     Cada verificación emite 'quiz:respuesta' en document, con
     detail = { id, respuesta, correcta, intentos }. telemetria.js lo escucha.
   ============================================================================ */

document.querySelectorAll('[data-quiz]').forEach((q, indice) => {
  const boton = q.querySelector('[data-verificar]');
  if (!boton) return;

  const id       = q.dataset.quizId || ('q' + (indice + 1));
  const correcta = q.dataset.correcta;
  const fbOk     = q.querySelector('[data-fb-ok]');
  const fbNo     = q.querySelector('[data-fb-no]');
  let intentos   = 0;

  function ocultarTodo(){
    q.querySelectorAll('.quiz__fb').forEach(fb => fb.classList.remove('visible'));
  }

  // Al cambiar de opción se retira la retroalimentación anterior: dejarla
  // visible mientras se elige otra respuesta induce a error.
  q.querySelectorAll('input[type=radio]').forEach(r => {
    r.addEventListener('change', ocultarTodo);
  });

  boton.addEventListener('click', () => {
    const sel = q.querySelector('input[type=radio]:checked');
    if (!sel) {
      // Sin selección no se corrige: se pide elegir, sin penalizar.
      if (fbNo) {
        fbNo.textContent = 'Elige una opción antes de verificar.';
        fbNo.classList.add('visible');
      }
      return;
    }

    intentos++;
    ocultarTodo();
    const ok = sel.value === correcta;

    // Prioridad: retroalimentación específica del distractor > genérica.
    const especifica = q.querySelector('[data-fb-para="' + sel.value + '"]');
    if (ok) {
      (especifica || fbOk)?.classList.add('visible');
    } else {
      (especifica || fbNo)?.classList.add('visible');
    }

    document.dispatchEvent(new CustomEvent('quiz:respuesta', {
      detail: { id, respuesta: sel.value, correcta: ok, intentos }
    }));
  });
});
