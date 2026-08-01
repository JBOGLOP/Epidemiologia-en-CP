/* ============================================================================
   telemetria.js — Envío de respuestas al tablero en vivo (Google Apps Script)
   Epidemiología del Cuidado Paliativo (37542002) · UAN
   ----------------------------------------------------------------------------
   Origen: estaciones de la Sesión 7 y Dashboard_Vivo.html.

   ⚠️ FUENTE CANÓNICA, NO ENLACE. Se copia en línea en cada clase.

   POR QUÉ text/plain Y NO application/json
     Apps Script no responde a la petición preflight de CORS. Con
     Content-Type: application/json el navegador dispara un OPTIONS que Apps
     Script no atiende, y el envío falla. Con text/plain la petición es
     "simple", no hay preflight, y el servidor parsea el body como JSON.

   REGLA INNEGOCIABLE
     Un fallo de red NUNCA puede romper la clase. Todo va con .catch(), y si
     CONFIG.endpoint está vacío la telemetría queda desactivada en silencio:
     el archivo sigue funcionando descargado y sin conexión.

   DATOS
     Se envían equipo (o iniciales), paso y respuestas. NUNCA datos
     identificables de pacientes reales: los estudiantes trabajan con casos
     anonimizados. El Apps Script valida el token y limita el tamaño del payload.

   USO
     Telemetria.iniciar({
       sesion:   '07',
       version:  '1.0.0',
       endpoint: 'https://script.google.com/macros/s/…/exec',   // '' = desactivada
       token:    'UAN_SES7_2026_8MAY',                          // UAN_SES{n}_2026_{DDMMM}
       paso:     () => Deck.actual() + 1,
     });
     Telemetria.enviar({ tipo:'reflexion', payload:{ dice, calla } });
     Telemetria.equipo('grupo-b');     // fija   el equipo
     Telemetria.equipo();              // lee    el equipo
   ============================================================================ */

const Telemetria = (function () {

  let cfg = { sesion:'00', version:'1.0.0', endpoint:'', token:'', paso: () => 0 };
  let clave = 'uan_ses00_estado';

  /* --- Estado del equipo en sessionStorage (nunca localStorage: CLAUDE.md) - */
  function leerEstado(){
    try { return JSON.parse(sessionStorage.getItem(clave) || '{}'); }
    catch { return {}; }
  }
  function equipo(valor){
    if (valor === undefined) return leerEstado().equipo || 'sin-equipo';
    try {
      const s = leerEstado(); s.equipo = valor;
      sessionStorage.setItem(clave, JSON.stringify(s));
    } catch { /* modo privado o file:// con storage bloqueado */ }
    return valor;
  }

  /* --- Indicador visual en la barra inferior ------------------------------ */
  function marcarEstado(clase){
    const el = document.getElementById('estado');
    if (!el) return;
    el.className = 'nav__estado' + (clase ? ' nav__estado--' + clase : '');
    el.title = clase === 'ok'    ? 'Última respuesta enviada al tablero'
             : clase === 'error' ? 'No se pudo enviar: la clase continúa igual'
             : 'Telemetría desactivada en esta sesión';
  }

  /* --- Envío -------------------------------------------------------------- */
  function enviar(datos){
    if (!cfg.endpoint) return Promise.resolve(false);
    return fetch(cfg.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(Object.assign({
        token:       cfg.token,
        sesion:      cfg.sesion,
        equipo:      equipo(),
        paso:        cfg.paso(),
        htmlVersion: cfg.version,
        userAgent:   navigator.userAgent,
        // Hora local de Bogotá: el tablero se proyecta en clase y la marca de
        // tiempo debe coincidir con el reloj de la sala.
        hora: new Date().toLocaleString('es-CO', { timeZone: 'America/Bogota' }),
      }, datos)),
    })
    .then(() => { marcarEstado('ok'); return true; })
    .catch(() => { marcarEstado('error'); return false; });
  }

  /* --- Arranque ----------------------------------------------------------- */
  function iniciar(opciones = {}){
    cfg = Object.assign(cfg, opciones);
    clave = 'uan_ses' + cfg.sesion + '_estado';
    marcarEstado(cfg.endpoint ? '' : '');

    // Se enganchan solos los eventos que emiten quiz.js y calculadora-medidas.js,
    // para que una clase no tenga que cablear nada a mano.
    document.addEventListener('quiz:respuesta', e => {
      enviar({ tipo:'quiz', payload: e.detail });
    });
    document.addEventListener('calculadora:preset', e => {
      enviar({ tipo:'preset', payload: e.detail });
    });

    return { enviar, equipo };
  }

  return { iniciar, enviar, equipo, marcarEstado };
})();
