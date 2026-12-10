/* app.js – Vem jobbar här? Yrken och verksamheter i närområdet, åk 1–3. */
(function () {
  'use strict';

  const D = window.VJH;
  const $ = function (s) { return document.querySelector(s); };

  const S = { niva: 1, i: 0, ljud: true, fas: 'start', klara: {}, stjarnor: {}, forsok: 0, maxNiva: 1, uppg: null, ordning: [] };
  let timer = null;

  /* ---------- Kotten ---------- */
  function kotten(uttryck) {
    const mun = {
      glad: 'M40 62 q20 16 40 0', tanker: 'M44 64 q16 8 32 -2',
      hejar: 'M38 60 q22 22 44 0', firar: 'M36 58 q24 26 48 0',
      nyfiken: 'M46 64 a10 10 0 0 0 20 0'
    }[uttryck] || 'M40 62 q20 16 40 0';
    const blick = uttryck === 'tanker' ? 'translate(-4,-3)' : uttryck === 'nyfiken' ? 'translate(4,2)' : '';
    return '<svg viewBox="0 0 120 120" role="img" aria-label="Kotten">' +
      '<ellipse cx="60" cy="46" rx="30" ry="34" fill="#8A5A33"/>' +
      '<ellipse cx="60" cy="40" rx="24" ry="26" fill="#A97245"/>' +
      '<path d="M30 30 q6 -18 20 -14 q-2 12 -8 18z" fill="#8A5A33"/>' +
      '<path d="M90 30 q-6 -18 -20 -14 q2 12 8 18z" fill="#8A5A33"/>' +
      '<circle cx="60" cy="86" r="20" fill="#8A5A33"/>' +
      '<circle cx="60" cy="84" r="16" fill="#A97245"/>' +
      '<g transform="' + blick + '">' +
      '<circle cx="48" cy="44" r="9" fill="#fff"/><circle cx="72" cy="44" r="9" fill="#fff"/>' +
      '<circle cx="48" cy="45" r="4.6" fill="#2C2A26"/><circle cx="72" cy="45" r="4.6" fill="#2C2A26"/>' +
      '</g>' +
      '<circle cx="36" cy="58" r="4" fill="#E7A98F" opacity=".7"/>' +
      '<circle cx="84" cy="58" r="4" fill="#E7A98F" opacity=".7"/>' +
      '<path d="' + mun + '" stroke="#5C3A20" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '</svg>';
  }

  /* ---------- bilder, allt ritat i kod ---------- */
  const HUS = '#E9DFCB', TAK = '#B4553F', VAGG = '#F4EBD8', RUTA = '#9FC3D8', MORK = '#3A3630';
  const BLÅ = '#3D5A80', GRÖN = '#4A7C59', RÖD = '#C0574A', GUL = '#E8B94A';

  function svg(inre) {
    return '<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">' + inre + '</svg>';
  }
  function grund(y) { return '<rect x="6" y="' + y + '" width="88" height="6" rx="3" fill="#D8CDB4"/>'; }

  const BILD = {
    /* ---- hus ---- */
    brandstation: function () {
      return svg(grund(88) +
        '<rect x="12" y="46" width="76" height="44" rx="4" fill="' + VAGG + '" stroke="' + MORK + '" stroke-width="2"/>' +
        '<rect x="8" y="38" width="84" height="10" rx="3" fill="' + TAK + '"/>' +
        '<rect x="18" y="58" width="26" height="32" rx="3" fill="' + RÖD + '"/>' +
        '<rect x="20" y="60" width="22" height="28" rx="2" fill="#E8A08F"/>' +
        '<rect x="56" y="58" width="26" height="32" rx="3" fill="' + RÖD + '"/>' +
        '<rect x="58" y="60" width="22" height="28" rx="2" fill="#E8A08F"/>' +
        '<circle cx="50" cy="26" r="11" fill="#fff" stroke="' + MORK + '" stroke-width="2"/>' +
        '<path d="M50 18 q7 6 4 11 q-2 4 -4 5 q-2 -1 -4 -5 q-3 -5 4 -11z" fill="' + RÖD + '"/>');
    },
    bibliotek: function () {
      return svg(grund(88) +
        '<path d="M50 16 L92 44 H8 Z" fill="' + TAK + '"/>' +
        '<rect x="16" y="44" width="68" height="44" rx="3" fill="' + VAGG + '" stroke="' + MORK + '" stroke-width="2"/>' +
        '<rect x="24" y="56" width="14" height="14" rx="2" fill="' + RUTA + '"/>' +
        '<rect x="62" y="56" width="14" height="14" rx="2" fill="' + RUTA + '"/>' +
        '<rect x="40" y="62" width="20" height="26" rx="3" fill="' + BLÅ + '"/>' +
        '<path d="M50 22 v14 M50 24 q-8 -3 -12 1 v10 q6 -3 12 0 q6 -3 12 0 v-10 q-4 -4 -12 -1z" fill="#fff" stroke="' + MORK + '" stroke-width="1.6"/>');
    },
    bageri: function () {
      let ränder = '';
      for (let x = 12; x < 88; x += 12) ränder += '<rect x="' + x + '" y="46" width="6" height="10" fill="#fff"/>';
      return svg(grund(88) +
        '<rect x="12" y="56" width="76" height="34" rx="3" fill="' + VAGG + '" stroke="' + MORK + '" stroke-width="2"/>' +
        '<rect x="10" y="46" width="80" height="10" fill="' + GRÖN + '"/>' + ränder +
        '<rect x="24" y="64" width="24" height="18" rx="2" fill="' + RUTA + '"/>' +
        '<rect x="56" y="64" width="20" height="26" rx="2" fill="' + BLÅ + '"/>' +
        '<ellipse cx="50" cy="34" rx="17" ry="11" fill="#D8A24B"/>' +
        '<path d="M36 30 q14 -8 28 0" stroke="#B47F2E" stroke-width="3" fill="none"/>');
    },
    sjukhus: function () {
      return svg(grund(88) +
        '<rect x="20" y="30" width="60" height="60" rx="4" fill="#F7F3EA" stroke="' + MORK + '" stroke-width="2"/>' +
        '<rect x="44" y="42" width="12" height="30" fill="' + RÖD + '"/>' +
        '<rect x="35" y="51" width="30" height="12" fill="' + RÖD + '"/>' +
        '<rect x="28" y="74" width="12" height="12" rx="2" fill="' + RUTA + '"/>' +
        '<rect x="60" y="74" width="12" height="12" rx="2" fill="' + RUTA + '"/>' +
        '<rect x="30" y="22" width="40" height="10" rx="3" fill="' + BLÅ + '"/>');
    },
    skola: function () {
      return svg(grund(88) +
        '<rect x="14" y="44" width="72" height="44" rx="3" fill="' + VAGG + '" stroke="' + MORK + '" stroke-width="2"/>' +
        '<path d="M50 20 L94 44 H6 Z" fill="' + BLÅ + '"/>' +
        '<circle cx="50" cy="34" r="7" fill="#fff" stroke="' + MORK + '" stroke-width="1.6"/>' +
        '<path d="M50 34 v-4 M50 34 l3 2" stroke="' + MORK + '" stroke-width="1.6"/>' +
        '<rect x="22" y="56" width="16" height="14" rx="2" fill="' + RUTA + '"/>' +
        '<rect x="62" y="56" width="16" height="14" rx="2" fill="' + RUTA + '"/>' +
        '<rect x="40" y="62" width="20" height="26" rx="3" fill="' + GUL + '"/>');
    },

    /* ---- saker ---- */
    slang: function () {
      return svg(
        '<circle cx="46" cy="62" r="26" fill="none" stroke="' + RÖD + '" stroke-width="10"/>' +
        '<circle cx="46" cy="62" r="12" fill="none" stroke="#E8A08F" stroke-width="8"/>' +
        '<path d="M46 36 q0 -18 22 -18 h12" stroke="' + RÖD + '" stroke-width="9" fill="none" stroke-linecap="round"/>' +
        '<rect x="74" y="10" width="16" height="16" rx="4" fill="' + MORK + '"/>' +
        '<path d="M90 18 q6 0 6 6" stroke="#7FB7D8" stroke-width="3" fill="none"/>');
    },
    deg: function () {
      return svg(
        '<ellipse cx="50" cy="70" rx="38" ry="12" fill="#E4D6BC"/>' +
        '<ellipse cx="50" cy="56" rx="24" ry="18" fill="#F0DFBE" stroke="#D3BE93" stroke-width="2"/>' +
        '<path d="M40 52 q10 -8 20 0" stroke="#D3BE93" stroke-width="2.5" fill="none"/>' +
        '<circle cx="22" cy="40" r="3" fill="#fff"/><circle cx="80" cy="36" r="3" fill="#fff"/>' +
        '<circle cx="70" cy="24" r="2.4" fill="#fff"/><circle cx="30" cy="22" r="2.4" fill="#fff"/>');
    },
    bocker: function () {
      return svg(
        '<rect x="18" y="62" width="64" height="16" rx="3" fill="' + BLÅ + '"/>' +
        '<rect x="22" y="46" width="56" height="16" rx="3" fill="' + GRÖN + '"/>' +
        '<rect x="26" y="30" width="48" height="16" rx="3" fill="' + GUL + '"/>' +
        '<rect x="22" y="50" width="6" height="4" fill="#F7F3EA"/><rect x="26" y="34" width="6" height="4" fill="#F7F3EA"/>' +
        '<rect x="18" y="66" width="6" height="4" fill="#F7F3EA"/>');
    },
    plaster: function () {
      return svg(
        '<rect x="12" y="42" width="76" height="20" rx="10" fill="#E8C9A8" stroke="#C9A276" stroke-width="2"/>' +
        '<rect x="40" y="26" width="20" height="52" rx="10" fill="#E8C9A8" stroke="#C9A276" stroke-width="2"/>' +
        '<circle cx="50" cy="52" r="7" fill="#F7EFE2"/>' +
        '<circle cx="34" cy="52" r="2" fill="#C9A276"/><circle cx="42" cy="52" r="2" fill="#C9A276"/>' +
        '<circle cx="58" cy="52" r="2" fill="#C9A276"/><circle cx="66" cy="52" r="2" fill="#C9A276"/>');
    },
    tunna: function () {
      return svg(
        '<path d="M26 36 h48 l-6 48 h-36 z" fill="' + GRÖN + '"/>' +
        '<rect x="22" y="26" width="56" height="12" rx="4" fill="#3B6347"/>' +
        '<rect x="44" y="16" width="12" height="10" rx="3" fill="#3B6347"/>' +
        '<circle cx="34" cy="88" r="5" fill="' + MORK + '"/><circle cx="66" cy="88" r="5" fill="' + MORK + '"/>' +
        '<path d="M36 50 h28 M38 64 h24" stroke="#3B6347" stroke-width="3"/>');
    },
    tavla: function () {
      return svg(
        '<rect x="12" y="20" width="76" height="58" rx="5" fill="#fff" stroke="' + MORK + '" stroke-width="2"/>' +
        '<rect x="20" y="28" width="60" height="42" rx="3" fill="#F2F6F4"/>' +
        '<path d="M32 40 v16 M24 48 h16" stroke="' + BLÅ + '" stroke-width="4"/>' +
        '<path d="M54 48 h14 M54 56 h14" stroke="' + RÖD + '" stroke-width="4"/>' +
        '<rect x="44" y="78" width="12" height="10" fill="' + MORK + '"/>' +
        '<rect x="30" y="86" width="40" height="5" rx="2" fill="' + MORK + '"/>');
    },
    gryta: function () {
      return svg(
        '<rect x="22" y="46" width="56" height="34" rx="6" fill="#8C8A85"/>' +
        '<rect x="18" y="40" width="64" height="10" rx="5" fill="#B6B4AE"/>' +
        '<circle cx="50" cy="34" r="5" fill="#B6B4AE"/>' +
        '<path d="M38 30 q-5 -8 0 -14 M50 28 q-5 -9 0 -16 M62 30 q-5 -8 0 -14" stroke="#C9C6BE" stroke-width="3" fill="none"/>' +
        '<rect x="12" y="54" width="10" height="8" rx="3" fill="#6E6C68"/><rect x="78" y="54" width="10" height="8" rx="3" fill="#6E6C68"/>');
    },

    /* ---- personer ---- */
    brandman: function () {
      return svg(
        '<circle cx="50" cy="34" r="13" fill="#F2C9A0"/>' +
        '<path d="M34 30 q4 -16 16 -16 q12 0 16 16 z" fill="' + RÖD + '"/>' +
        '<rect x="28" y="28" width="44" height="6" rx="3" fill="' + RÖD + '"/>' +
        '<rect x="31" y="46" width="38" height="40" rx="10" fill="' + RÖD + '"/>' +
        '<rect x="44" y="48" width="12" height="36" rx="2" fill="' + GUL + '"/>' +
        '<circle cx="36" cy="58" r="2.6" fill="' + MORK + '"/><circle cx="64" cy="58" r="2.6" fill="' + MORK + '"/>' +
        '<path d="M78 62 q10 4 8 14 q-2 8 -10 6" stroke="' + RÖD + '" stroke-width="6" fill="none" stroke-linecap="round"/>' +
        '<circle cx="50" cy="38" r="2" fill="' + MORK + '"/>');
    },
    bagare: function () {
      return svg(
        '<circle cx="50" cy="36" r="13" fill="#F2C9A0"/>' +
        '<circle cx="38" cy="22" r="9" fill="#fff" stroke="#DCD6C8" stroke-width="1.5"/>' +
        '<circle cx="50" cy="17" r="10" fill="#fff" stroke="#DCD6C8" stroke-width="1.5"/>' +
        '<circle cx="62" cy="22" r="9" fill="#fff" stroke="#DCD6C8" stroke-width="1.5"/>' +
        '<rect x="32" y="27" width="36" height="7" rx="3" fill="#fff" stroke="#DCD6C8" stroke-width="1.5"/>' +
        '<rect x="31" y="48" width="38" height="38" rx="10" fill="#F7F3EA" stroke="#DCD6C8" stroke-width="1.5"/>' +
        '<ellipse cx="50" cy="70" rx="14" ry="9" fill="#D8A24B"/>' +
        '<path d="M40 66 q10 -6 20 0" stroke="#B47F2E" stroke-width="2.4" fill="none"/>' +
        '<circle cx="45" cy="36" r="2" fill="' + MORK + '"/><circle cx="55" cy="36" r="2" fill="' + MORK + '"/>');
    },
    bibliotekarie: function () {
      return svg(
        '<circle cx="50" cy="34" r="13" fill="#F2C9A0"/>' +
        '<circle cx="50" cy="20" r="8" fill="#6B4A2F"/>' +
        '<path d="M37 32 a13 13 0 0 1 26 0" fill="#6B4A2F"/>' +
        '<circle cx="45" cy="36" r="4.6" fill="none" stroke="' + MORK + '" stroke-width="1.8"/>' +
        '<circle cx="55" cy="36" r="4.6" fill="none" stroke="' + MORK + '" stroke-width="1.8"/>' +
        '<path d="M49.6 36 h1" stroke="' + MORK + '" stroke-width="1.8"/>' +
        '<rect x="31" y="48" width="38" height="38" rx="10" fill="' + BLÅ + '"/>' +
        '<path d="M50 58 v14 M50 60 q-8 -4 -13 1 v12 q6 -4 13 0 q7 -4 13 0 v-12 q-5 -5 -13 -1z" fill="#fff"/>');
    },
    skoterska: function () {
      return svg(
        '<circle cx="50" cy="35" r="13" fill="#F2C9A0"/>' +
        '<path d="M35 30 q6 -14 15 -14 q9 0 15 14 z" fill="#7A5A3A"/>' +
        '<rect x="38" y="18" width="24" height="8" rx="3" fill="#fff" stroke="#DCD6C8" stroke-width="1.4"/>' +
        '<rect x="48" y="16" width="4" height="12" fill="' + RÖD + '"/><rect x="44" y="20" width="12" height="4" fill="' + RÖD + '"/>' +
        '<rect x="31" y="48" width="38" height="38" rx="10" fill="#fff" stroke="#DCD6C8" stroke-width="1.5"/>' +
        '<rect x="44" y="58" width="12" height="20" rx="2" fill="#E8C9A8"/>' +
        '<circle cx="45" cy="35" r="2" fill="' + MORK + '"/><circle cx="55" cy="35" r="2" fill="' + MORK + '"/>');
    },
    brevbarare: function () {
      return svg(
        '<circle cx="50" cy="35" r="13" fill="#F2C9A0"/>' +
        '<path d="M35 30 q6 -13 15 -13 q9 0 15 13 z" fill="' + BLÅ + '"/>' +
        '<path d="M34 30 h32 v4 h-32 z" fill="#2C4463"/>' +
        '<rect x="30" y="30" width="26" height="4" rx="2" fill="#2C4463"/>' +
        '<rect x="31" y="48" width="38" height="38" rx="10" fill="' + BLÅ + '"/>' +
        '<rect x="38" y="60" width="26" height="18" rx="2" fill="#fff"/>' +
        '<path d="M38 60 l13 9 l13 -9" stroke="' + BLÅ + '" stroke-width="2" fill="none"/>' +
        '<circle cx="45" cy="35" r="2" fill="' + MORK + '"/><circle cx="55" cy="35" r="2" fill="' + MORK + '"/>');
    },
    polis: function () {
      return svg(
        '<circle cx="50" cy="35" r="13" fill="#F2C9A0"/>' +
        '<path d="M33 28 q8 -14 17 -14 q9 0 17 14 z" fill="#243B5A"/>' +
        '<rect x="30" y="26" width="40" height="6" rx="3" fill="#243B5A"/>' +
        '<path d="M50 20 l2 4 l4 .5 l-3 3 l1 4 l-4 -2 l-4 2 l1 -4 l-3 -3 l4 -.5z" fill="' + GUL + '"/>' +
        '<rect x="31" y="48" width="38" height="38" rx="10" fill="#243B5A"/>' +
        '<path d="M50 56 l2.4 5 l5.6 .6 l-4 4 l1 5.4 l-5 -2.6 l-5 2.6 l1 -5.4 l-4 -4 l5.6 -.6z" fill="' + GUL + '"/>' +
        '<circle cx="45" cy="36" r="2" fill="' + MORK + '"/><circle cx="55" cy="36" r="2" fill="' + MORK + '"/>');
    }
  };

  function ritaBild(nyckel) {
    const f = BILD[nyckel];
    return f ? f() : svg('<rect x="10" y="10" width="80" height="80" rx="10" fill="#eee"/>');
  }

  /* ---------- ljud ---------- */
  let AC = null;
  function pip(frek, dur, typ) {
    if (!S.ljud) return;
    try {
      if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
      const o = AC.createOscillator(), g = AC.createGain();
      o.type = typ || 'sine'; o.frequency.value = frek; g.gain.value = 0.05;
      o.connect(g); g.connect(AC.destination);
      const n = AC.currentTime;
      o.start(n); g.gain.exponentialRampToValueAtTime(0.0008, n + dur); o.stop(n + dur + 0.02);
    } catch (e) {}
  }
  function speak(t) {
    if (!S.ljud || !t) return;
    if (window.__rost) { window.__rost(t); } else { console.warn('saknar mp3:', t); }
  }
  function rapp(h, v) {
    try { if (window.skolappar && window.skolappar.event) window.skolappar.event(h, v); } catch (e) {}
  }

  /* ---------- HUD ---------- */
  function uppdateraHud() {
    $('#nivaKnapp').textContent = 'Nivå ' + S.niva;
    $('#stjarnTal').textContent = Object.keys(S.stjarnor).length;
  }
  function setKotte(uttryck, text) {
    $('#kotteRuta').innerHTML = kotten(uttryck);
    if (text !== undefined) $('#fbText').textContent = text;
  }

  /* ---------- en uppgift ---------- */
  let uppgNr = 0;
  function visa() {
    const t = S.uppg;
    S.forsok = 0;
    uppgNr += 1;
    S.fas = 'fraga';
    $('#fraga').textContent = t.fraga;
    const rad = $('#kortRad');
    rad.innerHTML = '';
    t.kort.forEach(function (k) {
      const b = document.createElement('button');
      b.className = 'kort';
      b.dataset.rit = k.rit;
      b.setAttribute('aria-label', k.ord);
      b.innerHTML = '<span class="bild">' + ritaBild(k.rit) + '</span><span class="ord">' + k.ord + '</span>';
      b.addEventListener('click', function () { svara(b, k.rit); });
      rad.appendChild(b);
    });
    setKotte('nyfiken', '');
    uppdateraHud();
    speak(t.talaFraga);
  }

  function svara(knapp, rit) {
    if (S.fas !== 'fraga') return;
    if (rit === S.uppg.ratt) { knapp.classList.add('ratt'); ratt(); }
    else { knapp.classList.add('fel'); knapp.disabled = true; fel(); }
  }

  function ratt() {
    const nyckel = S.niva + ':' + S.i;
    S.klara[nyckel] = true;
    if (S.forsok === 0) S.stjarnor[nyckel] = true;
    S.fas = 'klar';
    pip(660, 0.12, 'sine');
    setTimeout(function () { pip(880, 0.16, 'sine'); }, 110);
    setKotte('firar', S.uppg.rattText);
    uppdateraHud();
    speak(S.uppg.rattText);
    /* vidare först när rösten har läst klart, och bara om barnet är kvar på samma uppgift */
    const nr = uppgNr;
    timer = setTimeout(function () {
      window.__rostNar(function () { if (nr === uppgNr && S.fas === 'klar') nasta(); });
    }, 2100);
  }

  function fel() {
    S.forsok += 1;
    const t = S.uppg;
    pip(240, 0.18, 'sawtooth');
    if (S.forsok === 1) {
      setKotte('nyfiken', D.FEL1);
      speak(D.FEL1);
    } else {
      setKotte('tanker', t.hint);
      speak(t.hint);
      rapp('hint');
      const rattKort = Array.prototype.find.call($('#kortRad').children, function (b) { return b.dataset.rit === t.ratt; });
      if (rattKort) rattKort.classList.add('puls');
    }
  }

  function nasta() {
    clearTimeout(timer);
    S.i += 1;
    if (S.i >= 5) {
      if (S.niva >= 3) { slut(); return; }
      startaNiva(S.niva + 1);
      return;
    }
    S.uppg = D.rundor[S.ordning[S.i]];
    visa();
  }

  function startaNiva(n) {
    clearTimeout(timer);
    S.niva = n;
    if (n > S.maxNiva) S.maxNiva = n;
    S.ordning = D.rundor.map(function (r, idx) { return idx; }).filter(function (idx) { return D.rundor[idx].niva === n; });
    S.i = 0;
    S.uppg = D.rundor[S.ordning[0]];
    $('#spel').hidden = false;
    $('#startskarm').hidden = true;
    $('#ruta').hidden = true;
    rapp('level', n);
    rapp('round_start');
    setKotte('hejar', '');
    visa();
    setTimeout(function () { speak(D.nivaer[n - 1].tala); }, 700);
  }

  function slut() {
    S.fas = 'slut';
    const antal = Object.keys(S.stjarnor).length;
    $('#rutaKotte').innerHTML = kotten('firar');
    $('#rutaText').textContent = 'Du samlade ' + antal + ' av 15 stjärnor.';
    $('#ruta').hidden = false;
    pip(660, 0.12); setTimeout(function () { pip(880, 0.12); }, 120);
    setTimeout(function () { pip(1040, 0.2); }, 250);
    speak(D.SLUT);
    rapp('round_done', Math.round(antal / 15 * 100));
  }

  function start() {
    S.klara = {}; S.stjarnor = {}; S.maxNiva = 1;
    startaNiva(1);
  }

  $('#startkotte').innerHTML = kotten('glad');
  $('#spela').addEventListener('click', start);
  $('#spelaIgen').addEventListener('click', start);

  $('#ljudknapp').addEventListener('click', function () {
    S.ljud = !S.ljud;
    this.textContent = S.ljud ? '🔊' : '🔇';
    this.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) rapp('sound_off');
  });

  $('#nivaKnapp').addEventListener('click', function () {
    const n = S.niva >= S.maxNiva ? 1 : S.niva + 1;
    startaNiva(n);
  });

  /* testkrok */
  window.__VJH_test = { S: S, visa: visa, nasta: nasta, svara: svara, startaNiva: startaNiva, slut: slut, BILD: Object.keys(BILD), D: D };
})();
