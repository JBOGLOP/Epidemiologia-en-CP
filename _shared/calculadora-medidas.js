/* ============================================================================
   calculadora-medidas.js — Medidas de frecuencia, asociación e impacto
   Epidemiología del Cuidado Paliativo (37542002) · UAN
   ----------------------------------------------------------------------------
   Nace en la Sesión 4 (medidas) y la consumen las sesiones 5, 6, 7 y 8.
   Es la pieza de infraestructura más reutilizada del curso.

   ⚠️ FUENTE CANÓNICA, NO ENLACE. Se copia en línea en cada clase.

   TABLA 2×2
                         Desenlace +      Desenlace −
       Expuestos              a                b
       No expuestos           c                d

   QUÉ CALCULA
     R1  = a/(a+b)              riesgo en expuestos
     R0  = c/(c+d)              riesgo en no expuestos
     Rt  = (a+c)/N              riesgo en la población total
     RR  = R1/R0                riesgo relativo
     OR  = (a·d)/(b·c)          razón de odds
     RD  = R1 − R0              diferencia de riesgos (= riesgo atribuible en expuestos)
     FAE = (RR−1)/RR            fracción atribuible en EXPUESTOS
     FAP = (Rt − R0)/Rt         fracción atribuible POBLACIONAL
     NNT = 1/|RD|               número necesario a tratar (si RD ≠ 0)

     IC 95 % del OR — método de Woolf:
       exp( ln(OR) ± 1,96 · √(1/a + 1/b + 1/c + 1/d) )
     IC 95 % del RR — método de Katz:
       exp( ln(RR) ± 1,96 · √(1/a − 1/(a+b) + 1/c − 1/(c+d)) )

   ⚠️ FAE Y FAP NO SON LO MISMO
     FAE responde "entre los expuestos, qué proporción de casos es atribuible a
     la exposición". FAP responde "en toda la población, qué proporción lo es",
     y depende además de cuán frecuente sea la exposición. Confundirlas
     sobreestima el impacto poblacional de un factor poco prevalente.

   ⚠️ EL DISEÑO DECIDE QUÉ MEDIDA ES LEGÍTIMA
     En un estudio de casos y controles el investigador FIJA cuántos casos y
     cuántos controles hay. Los riesgos R1 y R0 no son estimables, y por tanto
     RR, RD, FAE, FAP y NNT tampoco: solo el OR es interpretable. Calcularlos
     igualmente y presentarlos como si fueran válidos es un error frecuente.
     Por eso el parámetro `diseno` no es cosmético.

   USO
     // 1. Núcleo puro, sin DOM — para pruebas o cálculo directo:
     Calculadora.medidas(40, 60, 20, 80, 'cohorte')
     // 2. Conectado al marcado de la plantilla:
     Calculadora.conectar();
     Calculadora.conectar({ diseno:'caso-control', alCalcular: r => … });

   EVENTO
     Emite 'calculadora:cambio' en document con detail = resultado.
   ============================================================================ */

const Calculadora = (function () {

  const Z = 1.959964;   // percentil 97,5 de la normal estándar

  const PRESETS = {
    base:    [40, 60, 20, 80],   // asociación moderada
    nula:    [50, 50, 50, 50],   // OR = RR = 1
    fuerte:  [70, 30, 15, 85],   // asociación fuerte
    inversa: [15, 85, 55, 45],   // factor protector
  };

  const fmt  = (x, n = 2) => (Number.isFinite(x) ? x.toFixed(n) : '—');
  const pct  = (x, n = 1) => (Number.isFinite(x) ? (x * 100).toFixed(n) + ' %' : '—');
  const pp   = (x, n = 1) => (Number.isFinite(x) ? (x * 100).toFixed(n) + ' pp' : '—');

  /* -------------------------------------------------------------------------
     NÚCLEO — función pura. Devuelve números crudos y cadenas formateadas.
     `diseno`: 'cohorte' | 'transversal' | 'caso-control'
     ------------------------------------------------------------------------- */
  function medidas(a, b, c, d, diseno = 'cohorte') {
    a = Number(a) || 0; b = Number(b) || 0; c = Number(c) || 0; d = Number(d) || 0;

    const n1 = a + b, n0 = c + d, N = n1 + n0;
    const casoControl = diseno === 'caso-control';

    const r = {
      a, b, c, d, n1, n0, N, diseno, casoControl,
      valido: false,
      R1:NaN, R0:NaN, Rt:NaN, RR:NaN, OR:NaN, RD:NaN, FAE:NaN, FAP:NaN, NNT:NaN,
      icOR:[NaN,NaN], icRR:[NaN,NaN],
      texto: 'Introduce un valor mayor que cero en las cuatro celdas.',
      aviso: '',
    };

    // Las cuatro celdas deben ser positivas: con un cero el OR se indefine y
    // el IC de Woolf divide por cero. Se prefiere no mostrar nada a mostrar Infinity.
    if (!(a > 0 && b > 0 && c > 0 && d > 0)) return r;
    r.valido = true;

    r.R1 = a / n1;
    r.R0 = c / n0;
    r.Rt = (a + c) / N;
    r.OR = (a * d) / (b * c);

    const seOR = Math.sqrt(1/a + 1/b + 1/c + 1/d);                    // Woolf
    r.icOR = [Math.exp(Math.log(r.OR) - Z*seOR), Math.exp(Math.log(r.OR) + Z*seOR)];

    if (!casoControl) {
      r.RR  = r.R1 / r.R0;
      r.RD  = r.R1 - r.R0;
      r.NNT = r.RD !== 0 ? 1 / Math.abs(r.RD) : NaN;

      // Cuando RR < 1 la exposición protege, y la fracción ATRIBUIBLE se vuelve
      // negativa: (RR−1)/RR con RR = 0,27 da −266 %, un número que no significa
      // nada para el estudiante. En ese caso la medida correcta es la fracción
      // PREVENIDA, que es positiva y sí se lee. No es un ajuste cosmético: son
      // dos medidas distintas y confundirlas es un error de interpretación.
      r.preventiva = r.RR < 1;
      if (r.preventiva) {
        r.FAE = 1 - r.RR;                        // fracción prevenida en expuestos
        r.FAP = (r.R0 - r.Rt) / r.R0;            // fracción prevenida poblacional
        r.etiquetaFraccion = 'Fracción prevenida';
      } else {
        r.FAE = (r.RR - 1) / r.RR;               // fracción atribuible en expuestos
        r.FAP = (r.Rt - r.R0) / r.Rt;            // fracción atribuible poblacional
        r.etiquetaFraccion = 'Fracción atribuible';
      }

      const seRR = Math.sqrt(1/a - 1/n1 + 1/c - 1/n0);                // Katz
      r.icRR = [Math.exp(Math.log(r.RR) - Z*seRR), Math.exp(Math.log(r.RR) + Z*seRR)];
    }

    /* --- Lectura en palabras: el número nunca va solo (CLAUDE.md) --------- */
    const icTxt = fmt(r.icOR[0]) + ' – ' + fmt(r.icOR[1]);
    const cruzaUno = r.icOR[0] <= 1 && r.icOR[1] >= 1;
    const precision = cruzaUno
      ? 'El intervalo de confianza incluye el 1: estos datos no permiten descartar que no haya asociación.'
      : 'El intervalo de confianza no incluye el 1, de modo que la asociación es compatible con un efecto real en estos datos.';

    if (casoControl) {
      const dir = r.OR > 1 ? 'mayores' : (r.OR < 1 ? 'menores' : 'iguales');
      r.texto =
        'Las odds de exposición entre los casos son ' + fmt(r.OR) + ' veces ' + dir +
        ' que entre los controles (IC 95 %: ' + icTxt + '). ' + precision;
      r.aviso =
        'Diseño de casos y controles: el número de casos y de controles lo fija el ' +
        'investigador, así que los riesgos no son estimables. Solo el OR es ' +
        'interpretable; RR, diferencia de riesgos, fracciones atribuibles y NNT no ' +
        'se calculan. El OR aproxima el RR únicamente cuando el desenlace es poco frecuente.';
    } else {
      const veces = r.RR > 1 ? 'un riesgo ' + fmt(r.RR) + ' veces mayor'
                  : r.RR < 1 ? 'un riesgo ' + fmt(1 / r.RR) + ' veces menor'
                             : 'el mismo riesgo';
      r.texto =
        'El riesgo en expuestos es ' + pct(r.R1) + ' frente a ' + pct(r.R0) +
        ' en no expuestos: ' + veces + ' (RR = ' + fmt(r.RR) +
        '; IC 95 %: ' + fmt(r.icRR[0]) + ' – ' + fmt(r.icRR[1]) + '). ' +
        'En términos absolutos la diferencia es de ' + pp(r.RD) + '. ' + precision;

      if (r.RR > 1) {
        r.texto += ' Si la asociación fuera causal, ' + pct(r.FAE) +
          ' de los casos entre los expuestos y ' + pct(r.FAP) +
          ' de los casos de toda la población serían atribuibles a la exposición.';
      } else if (r.preventiva) {
        r.texto += ' Al ser RR < 1 la exposición actúa como factor protector: lo que se ' +
          'calcula es fracción PREVENIDA, no atribuible. Si la asociación fuera causal, la ' +
          'exposición evitaría ' + pct(r.FAE) + ' de los casos que habría entre los expuestos ' +
          'y ' + pct(r.FAP) + ' de los que habría en toda la población.';
      }

      // Recordatorio honesto: la aritmética no autoriza la lectura causal.
      r.aviso = 'Estas medidas de impacto suponen que la asociación es causal y que no ' +
                'hay confusión ni sesgo de selección. La aritmética no demuestra la causalidad.';
      if (diseno === 'transversal') {
        r.aviso = 'Diseño transversal: exposición y desenlace se miden a la vez, de modo que ' +
                  'lo estimado es prevalencia, no incidencia, y la secuencia temporal no queda ' +
                  'establecida. ' + r.aviso;
      }
    }

    /* --- Cadenas listas para pintar --------------------------------------- */
    r.fmt = {
      R1: pct(r.R1), R0: pct(r.R0), Rt: pct(r.Rt),
      RR: casoControl ? 'n/a' : fmt(r.RR),
      OR: fmt(r.OR),
      RD: casoControl ? 'n/a' : pp(r.RD),
      FAE: casoControl ? 'n/a' : pct(r.FAE),
      FAP: casoControl ? 'n/a' : pct(r.FAP),
      NNT: casoControl || !Number.isFinite(r.NNT) ? 'n/a' : Math.ceil(r.NNT).toString(),
      icOR: icTxt,
      icRR: casoControl ? 'n/a' : fmt(r.icRR[0]) + ' – ' + fmt(r.icRR[1]),
    };
    return r;
  }

  /* -------------------------------------------------------------------------
     CONEXIÓN AL DOM
     Contrato por defecto (el de _shared/plantilla-clase.html):
       entradas  #c-a #c-b #c-c #c-d
       salidas   #r-rr #r-or #r-ic #r-rd #r-fae #r-fap #r-nnt
       texto     #r-texto        aviso  #r-aviso
       presets   [data-preset="base|nula|fuerte|inversa"]
     Cualquier salida ausente se ignora, de modo que una estación puede mostrar
     solo las medidas que le interesan.
     ------------------------------------------------------------------------- */
  function conectar(opts = {}) {
    const cfg = Object.assign({
      celdas:  ['c-a','c-b','c-c','c-d'],
      diseno:  'cohorte',
      alCalcular: null,
    }, opts);

    const $ = id => document.getElementById(id);
    const celdas = cfg.celdas.map($);
    if (celdas.some(el => !el)) return null;   // esta clase no tiene calculadora

    const pintar = (id, valor) => { const el = $(id); if (el) el.textContent = valor; };

    function calcular(){
      const [a,b,c,d] = celdas.map(el => el.value);
      const r = medidas(a, b, c, d, cfg.diseno);

      pintar('r-rr',  r.valido ? r.fmt.RR  : '—');
      pintar('r-or',  r.valido ? r.fmt.OR  : '—');
      pintar('r-ic',  r.valido ? r.fmt.icOR : '—');
      pintar('r-rd',  r.valido ? r.fmt.RD  : '—');
      pintar('r-fae', r.valido ? r.fmt.FAE : '—');
      pintar('r-fap', r.valido ? r.fmt.FAP : '—');
      pintar('r-nnt', r.valido ? r.fmt.NNT : '—');
      pintar('r-texto', r.texto);
      pintar('r-aviso', r.aviso);

      // El rótulo cambia con el signo del efecto: "atribuible" cuando la
      // exposición daña, "prevenida" cuando protege. Si la clase no incluye
      // estos elementos, se ignora.
      const etq = r.etiquetaFraccion || 'Fracción atribuible';
      pintar('r-fae-etq', etq + ' en expuestos');
      pintar('r-fap-etq', etq + ' poblacional');

      const avisoEl = $('r-aviso');
      if (avisoEl) avisoEl.style.display = r.aviso ? '' : 'none';

      document.dispatchEvent(new CustomEvent('calculadora:cambio', { detail: r }));
      if (cfg.alCalcular) cfg.alCalcular(r);
      return r;
    }

    celdas.forEach(el => el.addEventListener('input', calcular));

    document.querySelectorAll('[data-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = PRESETS[btn.dataset.preset];
        if (!p) return;
        p.forEach((v, i) => { celdas[i].value = v; });
        calcular();
        document.dispatchEvent(new CustomEvent('calculadora:preset', {
          detail: { preset: btn.dataset.preset }
        }));
      });
    });

    calcular();
    return { calcular, medidas };
  }

  return { medidas, conectar, PRESETS };
})();
