/* ============================================================================
   deck.js — Navegación de diapositivas
   Epidemiología del Cuidado Paliativo (37542002) · UAN
   ----------------------------------------------------------------------------
   Origen: Presentacion_Maestra_Sesion7.html.

   ⚠️ FUENTE CANÓNICA, NO ENLACE. Se copia en línea dentro del <script> de cada
   clase (regla de portabilidad de CLAUDE.md: el archivo debe abrir descargado
   y sin conexión).

   MARCADO QUE ESPERA
     <body class="es-deck">
       <main class="deck">
         <section class="slide active" data-title="Portada">…</section>
         <section class="slide"        data-title="Desarrollo">…</section>
       </main>
       <nav class="nav">
         <div  class="nav__progreso" id="progreso"></div>
         <span class="nav__titulo"   id="nav-titulo"></span>
         <button class="nav__btn"    id="btn-prev">‹</button>
         <span class="nav__cuenta"   id="cuenta"></span>
         <button class="nav__btn"    id="btn-next">›</button>
       </nav>

   TECLADO
     ← →  ·  PageUp/PageDown  ·  Espacio  ·  Home/End  ·  F pantalla completa
     1-9  salto directo a diapositiva

   API
     Deck.mostrar(i)   ir a la diapositiva i (base 0)
     Deck.actual()     índice actual
     Deck.total()      número de diapositivas
     Deck.alCambiar(f) registra un callback f(indice, seccion)
   ============================================================================ */

const Deck = (function () {
  const slides = [...document.querySelectorAll('.slide')];
  if (!slides.length) return { mostrar(){}, actual:()=>0, total:()=>0, alCambiar(){} };

  const $ = id => document.getElementById(id);
  const oyentes = [];
  let actual = 0;

  function mostrar(i){
    actual = Math.max(0, Math.min(i, slides.length - 1));
    slides.forEach((s, k) => s.classList.toggle('active', k === actual));

    const titulo = slides[actual].dataset.title || '';
    if ($('nav-titulo')) $('nav-titulo').textContent = titulo;
    if ($('cuenta'))     $('cuenta').textContent = (actual + 1) + ' / ' + slides.length;
    if ($('progreso'))   $('progreso').style.width = ((actual + 1) / slides.length * 100) + '%';
    if ($('btn-prev'))   $('btn-prev').disabled = actual === 0;
    if ($('btn-next'))   $('btn-next').disabled = actual === slides.length - 1;

    // El hash permite volver a una diapositiva concreta y compartir el enlace.
    // replaceState en vez de location.hash: no ensucia el historial del navegador,
    // que en clase se recorre con las flechas decenas de veces.
    try { history.replaceState(null, '', '#d' + (actual + 1)); } catch (e) { /* file:// */ }

    // El scroll interno de la diapositiva se reinicia: al volver atrás la
    // diapositiva debe verse desde arriba, no donde el docente la dejó.
    slides[actual].scrollTop = 0;

    oyentes.forEach(f => f(actual, slides[actual]));
  }

  if ($('btn-prev')) $('btn-prev').onclick = () => mostrar(actual - 1);
  if ($('btn-next')) $('btn-next').onclick = () => mostrar(actual + 1);

  document.addEventListener('keydown', e => {
    // Si se está escribiendo en una reflexión o en la calculadora, las flechas
    // pertenecen al campo, no a la presentación.
    const escribiendo = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)
                     || document.activeElement.isContentEditable;
    if (escribiendo && e.key !== 'Escape') return;
    if (e.ctrlKey || e.altKey || e.metaKey) return;

    switch (e.key) {
      case 'ArrowRight': case 'PageDown': case ' ':
        e.preventDefault(); mostrar(actual + 1); break;
      case 'ArrowLeft':  case 'PageUp':
        e.preventDefault(); mostrar(actual - 1); break;
      case 'Home': e.preventDefault(); mostrar(0); break;
      case 'End':  e.preventDefault(); mostrar(slides.length - 1); break;
      case 'f': case 'F':
        if (document.fullscreenElement) document.exitFullscreen();
        else document.documentElement.requestFullscreen().catch(() => {});
        break;
      default:
        if (/^[1-9]$/.test(e.key)) mostrar(Number(e.key) - 1);
    }
  });

  // Entrada directa por hash (#d3), para retomar donde se quedó la clase.
  const h = /^#d(\d+)$/.exec(location.hash);
  mostrar(h ? Number(h[1]) - 1 : 0);

  return {
    mostrar,
    actual: () => actual,
    total:  () => slides.length,
    alCambiar: f => { oyentes.push(f); },
  };
})();

/* ---------------------------------------------------------------------------
   ACORDEÓN DE PASOS — patrón transversal a todas las estaciones
   <div class="paso">
     <button class="paso__cabeza" data-paso>Paso 1 <span>＋</span></button>
     <div class="paso__cuerpo"><div>…</div></div>
   </div>
   --------------------------------------------------------------------------- */
document.querySelectorAll('[data-paso]').forEach(b => {
  b.setAttribute('aria-expanded', 'false');
  b.addEventListener('click', () => {
    const paso = b.closest('.paso');
    const abierto = paso.classList.toggle('abierto');
    b.setAttribute('aria-expanded', String(abierto));
    const icono = b.querySelector('span');
    if (icono) icono.textContent = abierto ? '−' : '＋';
  });
});
