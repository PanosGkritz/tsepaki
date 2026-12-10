// Reel «Ανάκριση»: το podcast στην τηλεόραση, το ανθρωπάκι στον καναπέ, το Τσεπάκι σώζει.
(function () {
  const { clamp, lerp, ease, easeOut, back, seg, key, C, tapState, count } = H$;
  const CLIP_AT = 3.0, CLIP_N = 414;
  const LUM = window.CLIP_LUM || [];
  const YEL = '#F2C14E';

  // ---------- υπότιτλοι ----------
  const F = (a, b, text) => ({ a: a + CLIP_AT, b: b + CLIP_AT, text, who: 'F' });
  const cues = [
    F(0.1, 2.3, 'Όλα, όλα τα.'),
    F(2.4, 5.2, 'Άνοιξε το κινητό σου ρε, για δες μου πόσα subscriptions έχεις.'),
    F(5.3, 7.5, 'Βγάλ’ το τώρα, τώρα, δημόσια! Και όχι, όχι, όχι.'),
    F(7.7, 10.8, 'Μη μιλάς! Άνοιξε το Apple ID σου, εσύ που μου το παίζεις cool,'),
    F(10.9, 13.3, 'και δείξε πόσα subscriptions πληρώνεις.'),
    { a: 18.6, b: 21.4, text: 'Πέντε συνδρομές. 89,96 € τον μήνα.' },
    { a: 22.2, b: 25.2, text: 'Η επόμενη φεύγει την Πέμπτη. Θα με ειδοποιήσει.' },
    { a: 26.4, b: 29.2, text: 'Ηρέμησε, Φάνη. Τα ’χω όλα στο Τσεπάκι.' },
  ];
  const talking = (t) => cues.some((c) => !c.who && t >= c.a && t <= c.b - 0.15);

  // ---------- πλάνα ----------
  // A = δωμάτιο/καναπές, B = κοντινό τηλεόρασης, P = κινητό
  const SHOTS = [
    [0, 2.95, 'A'], [2.95, 5.3, 'B'], [5.3, 8.2, 'A'], [8.2, 10.6, 'B'], [10.6, 13.0, 'A'],
    [13.0, 15.1, 'B'], [15.1, 17.7, 'A'], [17.7, 25.4, 'P'], [25.4, 29.15, 'A'], [29.15, 29.85, 'B'], [29.85, 40, 'A'],
  ];
  const shotAt = (t) => SHOTS.find((s) => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];
  const XF = 0.16; // διάρκεια μετάβασης
  function bOpacity(t) {
    // ομαλή μετάβαση γύρω από κάθε αλλαγή A↔B
    let op = shotAt(t)[2] === 'B' ? 1 : 0;
    for (let i = 1; i < SHOTS.length; i++) {
      const c = SHOTS[i][0], prev = SHOTS[i - 1][2], next = SHOTS[i][2];
      if ((prev === 'B') !== (next === 'B') && Math.abs(t - c) < XF) {
        const k = ease(seg(t, c - XF, c + XF));
        op = next === 'B' ? k : 1 - k;
      }
    }
    return op;
  }

  // ---------- κάμερα για το πλάνο A ----------
  function camA(t) {
    if (t < 2.95) return { s: key(t, [[0, 1.0], [2.5, 1.06], [2.95, 1.6]]), x: key(t, [[2.5, 540], [2.95, 260]]), y: key(t, [[0, 960], [2.5, 980], [2.95, 1600]]) };
    if (t < 8.2) return { s: key(t, [[5.3, 1.5], [8.2, 1.68]], easeOut), x: 540, y: 1050 };
    if (t < 13.0) return { s: key(t, [[10.6, 1.75], [13.0, 1.9]], easeOut), x: 540, y: 1030 };
    if (t < 17.7) return { s: key(t, [[15.1, 2.0], [17.0, 2.45]], easeOut), x: 540, y: 1000 };
    if (t < 25.4) return { s: 1.5, x: 540, y: 1408 };
    if (t < 29.85) return { s: key(t, [[25.4, 1.5], [26.2, 1.25], [29.15, 1.15]]), x: 540, y: key(t, [[25.4, 1300], [26.2, 1130]]) };
    return { s: key(t, [[29.85, 1.2], [30.6, 1.08]]), x: 540, y: 1080 };
  }

  // ---------- σκηνικό καναπέ ----------
  const GREEN = '#1F5C47', GREEN2 = '#2A7559';
  const couchBack = () => `<g><rect x="170" y="1010" width="740" height="420" rx="70" fill="${GREEN}" stroke="${C.ink}" stroke-width="8"/>
    <rect x="200" y="1040" width="330" height="300" rx="50" fill="${GREEN2}" opacity="0.55"/><rect x="550" y="1040" width="330" height="300" rx="50" fill="${GREEN2}" opacity="0.55"/></g>`;
  const couchFront = () => `<g>
    <rect x="200" y="1320" width="680" height="190" rx="46" fill="${GREEN2}" stroke="${C.ink}" stroke-width="8"/>
    <line x1="540" y1="1330" x2="540" y2="1500" stroke="${C.ink}" stroke-width="6" opacity="0.5"/>
    <rect x="110" y="1170" width="150" height="360" rx="60" fill="${GREEN}" stroke="${C.ink}" stroke-width="8"/>
    <rect x="820" y="1170" width="150" height="360" rx="60" fill="${GREEN}" stroke="${C.ink}" stroke-width="8"/>
    <rect x="150" y="1520" width="26" height="50" rx="8" fill="${C.ink}"/><rect x="904" y="1520" width="26" height="50" rx="8" fill="${C.ink}"/></g>`;
  // μπολ με ποπ κορν
  function bowl(x, y, rot = 0, spill = 0) {
    let pops = '';
    const P = [[-50, -14], [-22, -30], [8, -20], [36, -32], [56, -12], [-34, -2], [20, -4], [-6, -38], [44, -2]];
    P.forEach(([px, py], i) => { pops += `<circle cx="${px}" cy="${py}" r="${15 + (i % 3) * 3}" fill="#FFF3D6" stroke="#C9A86A" stroke-width="3"/>`; });
    let spilled = '';
    if (spill > 0) {
      for (let i = 0; i < 12; i++) {
        const k = easeOut(clamp(spill * 1.4 - i * 0.03));
        const sx = x + (i - 6) * 34 * k + Math.sin(i * 3) * 20, sy = y + k * (90 + (i % 4) * 40) - Math.sin(k * Math.PI) * 120;
        spilled += `<circle cx="${sx}" cy="${sy}" r="${13 + (i % 3) * 3}" fill="#FFF3D6" stroke="#C9A86A" stroke-width="3"/>`;
      }
    }
    return `${spilled}<g transform="translate(${x} ${y}) rotate(${rot})">${spill > 0.2 ? '' : pops}
      <path d="M-80 -10 h160 l-18 78 a14 14 0 0 1 -14 11 h-96 a14 14 0 0 1 -14 -11z" fill="#E5484D" stroke="${C.ink}" stroke-width="6"/>
      <path d="M-62 -10 l10 89 M-20 -10 l4 89 M20 -10 l-4 89 M62 -10 l-10 89" stroke="#fff" stroke-width="12" opacity="0.9"/>
      <path d="M-80 -10 h160 l-18 78 a14 14 0 0 1 -14 11 h-96 a14 14 0 0 1 -14 -11z" fill="none" stroke="${C.ink}" stroke-width="6"/></g>`;
  }
  // πίσω μέρος παλιάς τηλεόρασης στο προσκήνιο
  function tvBack(glow) {
    return `<g><line x1="190" y1="1600" x2="70" y2="1380" stroke="#0B0D0F" stroke-width="10" stroke-linecap="round"/><line x1="230" y1="1600" x2="350" y2="1400" stroke="#0B0D0F" stroke-width="10" stroke-linecap="round"/>
      <circle cx="70" cy="1380" r="14" fill="#0B0D0F"/><circle cx="350" cy="1400" r="14" fill="#0B0D0F"/>
      <path d="M-60 1600 h520 l-40 340 h-440z" fill="#0B0D0F"/>
      <path d="M-60 1600 h520" stroke="rgba(140,190,255,${0.5 * glow})" stroke-width="6"/></g>`;
  }

  // ---------- κοντινό τηλεόρασης (σελίδα) ----------
  function tvFront(t, op, zoom, collapse) {
    if (op <= 0) return '';
    const fi = clamp(Math.floor((t - CLIP_AT) * 30) + 1, 1, CLIP_N);
    const src = `clip/${String(fi).padStart(4, '0')}.jpg`;
    // κατάρρευση CRT: πρώτα κάθετα, μετά οριζόντια
    let sy = 1, sx = 1, white = 0;
    if (collapse > 0) { sy = Math.max(0.006, 1 - ease(clamp(collapse / 0.5))); sx = collapse > 0.5 ? Math.max(0, 1 - ease(clamp((collapse - 0.5) / 0.35))) : 1; white = clamp(collapse * 3); }
    const on = seg(t, 2.95, 3.15);
    return `<div style="position:absolute;inset:0;opacity:${op};background:radial-gradient(ellipse at 50% 40%, #1C2723 0%, #0A0E0C 70%)">
      <div style="position:absolute;inset:0;transform:scale(${zoom});transform-origin:540px 640px">
        <svg width="1080" height="1920" style="position:absolute;inset:0"><line x1="540" y1="330" x2="360" y2="120" stroke="#1A1A1A" stroke-width="10" stroke-linecap="round"/><line x1="540" y1="330" x2="740" y2="110" stroke="#1A1A1A" stroke-width="10" stroke-linecap="round"/><circle cx="360" cy="120" r="16" fill="#333"/><circle cx="740" cy="110" r="16" fill="#333"/></svg>
        <div style="position:absolute;left:60px;top:320px;width:960px;height:950px;border-radius:80px;background:linear-gradient(#7A4E2E,#5B3820);box-shadow:0 40px 90px rgba(0,0,0,0.6), inset 0 0 0 8px #2A1A10"></div>
        <div style="position:absolute;left:120px;top:385px;width:840px;height:650px;border-radius:70px;background:#121212"></div>
        <div style="position:absolute;left:150px;top:410px;width:780px;height:600px;border-radius:56px;overflow:hidden;background:#000">
          <div style="position:absolute;inset:0;transform:scale(${sx},${sy});opacity:${on}">
            <img src="${src}" style="position:absolute;left:-4px;top:0;width:788px;height:600px;object-fit:cover;filter:saturate(1.1) contrast(1.05)"/>
            <div style="position:absolute;inset:0;background:repeating-linear-gradient(0deg, rgba(0,0,0,0.16) 0 2px, transparent 2px 5px)"></div>
            <div style="position:absolute;inset:0;background:#fff;opacity:${white}"></div>
          </div>
          ${collapse > 0.85 ? `<div style="position:absolute;left:386px;top:296px;width:8px;height:8px;border-radius:4px;background:#fff;opacity:${1 - seg(collapse, 0.85, 1)};box-shadow:0 0 20px #fff"></div>` : ''}
          <div style="position:absolute;inset:0;border-radius:56px;box-shadow:inset 0 0 90px rgba(0,0,0,0.75)"></div>
          <div style="position:absolute;left:30px;top:20px;width:420px;height:160px;border-radius:50%;background:radial-gradient(ellipse, rgba(255,255,255,0.10), transparent 70%)"></div>
          ${collapse > 0 ? '' : `<div style="position:absolute;left:28px;bottom:26px;padding:8px 18px;border-radius:99px;background:rgba(239,230,210,0.92);font:600 26px Inter;color:#16201B"><svg width="18" height="22" viewBox="0 0 18 22" style="vertical-align:-3px;margin-right:8px"><rect x="5" y="1" width="8" height="13" rx="4" fill="#16201B"/><path d="M2 10a7 7 0 0 0 14 0M9 17v4" fill="none" stroke="#16201B" stroke-width="2" stroke-linecap="round"/></svg>Only Fanis</div>`}
        </div>
        <div style="position:absolute;left:170px;top:1080px;width:520px;height:120px;border-radius:24px;background:repeating-linear-gradient(90deg,#3A2414 0 10px,#4E311C 10px 20px)"></div>
        <div style="position:absolute;left:760px;top:1085px;width:70px;height:70px;border-radius:35px;background:#C9B38A;border:6px solid #2A1A10"></div>
        <div style="position:absolute;left:860px;top:1085px;width:70px;height:70px;border-radius:35px;background:#C9B38A;border:6px solid #2A1A10"></div>
      </div></div>`;
  }

  // ---------- κινητό ----------
  const SUBS = [
    { logo: 'youtube', name: 'YouTube Premium', price: 10.99, date: 'Πέμπτη 10/12', when: 'σε 2 μέρες' },
    { logo: 'spotify', name: 'Spotify', price: 8.99, date: 'Παρασκευή 18/12' },
    { logo: 'netflix', name: 'Netflix', price: 13.99, date: 'Τετάρτη 23/12' },
    { logo: 'disney', name: 'Disney+', price: 10.99, date: 'Τετάρτη 23/12' },
    { logo: 'gym', name: 'Γυμναστήριο', price: 45.0, date: 'Πέμπτη 31/12' },
  ];
  const DOTS = { 10: ['#FF0033'], 18: ['#1ED760'], 23: ['#E50914', '#5DE0F5'], 31: ['#F5A35C'] };

  function frame(t) {
    const shot = shotAt(t)[2];
    const bop = bOpacity(t);
    const lumi = LUM[clamp(Math.floor((t - CLIP_AT) * 30), 0, LUM.length - 1)] || 0.3;
    const tvOn = t >= 2.95 && t < 29.3;
    const glow = tvOn ? (0.55 + (lumi - 0.25) * 4) * (t < 16.6 ? 1 : 0.6) : 0;

    // ανθρωπάκι στον καναπέ
    const S = 1.2, P = { id: 0, x: 540, y: 1606, s: S, shirt: C.blue, legs: 30, bob: 0.5 };
    const scared = t >= 5.3 && t < 17.7;
    const relief = t >= 25.4;
    P.talk = talking(t);
    P.eyes = t < 5.3 ? 'calm' : scared ? (t >= 15.1 ? 'wide' : 'open') : relief ? (t > 29.2 ? 'happy' : 'calm') : 'open';
    P.look = 0;
    P.mouth = scared ? (t >= 10.6 ? 'wavy' : 'o') : relief ? 'smile' : 'flat';
    P.brows = scared ? 'up' : 'calm';
    P.sweat = t >= 10.6 && t < 17.7;
    P.tilt = scared ? Math.sin(t * 30) * (t >= 15.1 ? 1.5 : 0) : relief ? key(t, [[25.4, 0], [26.4, -4]]) : 0;
    // μάσημα στην αρχή και στο τέλος
    const chew = (t < 5.3 && Math.sin(t * 14) > 0) || (t > 30.0 && t < 31.5 && Math.sin(t * 14) > 0);
    if (chew && !P.talk) P.mouth = 'smirk';
    // χέρια: αριστερό κρατά μπολ, δεξί τρώει
    const eatCycle = (a) => { const k = Math.sin(clamp((t - a) / 0.8) * Math.PI); return k; };
    let eat = 0;
    for (const a of [0.3, 1.4, 30.0]) eat = Math.max(eat, eatCycle(a));
    if (t >= 5.3 && t < 6.5) eat = Math.max(0, 1 - seg(t, 5.3, 5.5)) * 0.7 + 0.5 * (1 - seg(t, 5.3, 6.5)); // παγώνει με το χέρι στον αέρα
    if (t >= 5.3 && t < 10.6) eat = 0.55;
    P.armL = [-70, -250];
    P.armR = [lerp(70, 30, eat), lerp(-250, -470, eat)];
    P.armRFront = true; P.armLFront = true;
    const dropT = 11.4;
    const dropped = t >= dropT;
    if (dropped && t < 25.4) { P.armL = [-95, -300]; P.armR = [95, -300]; }
    const holdsBowl = !dropped || t >= 29.9;
    if (t >= 29.9) { P.armL = [-70, -250]; }
    // ποπ κορν στο χέρι
    const handR = [P.x + P.armR[0] * S, P.y + P.armR[1] * S];
    let extra = '';
    const bowlPos = [P.x - 40, P.y - 240 * S];
    if (holdsBowl) extra += bowl(bowlPos[0], bowlPos[1]);
    else {
      const k = seg(t, dropT, dropT + 0.7);
      extra += bowl(lerp(bowlPos[0], 330, easeOut(k)), lerp(bowlPos[1], 1480, k * k), lerp(0, -110, k), k);
    }
    if (eat > 0.3 && !dropped) extra += `<circle cx="${handR[0] + 6}" cy="${handR[1] - 14}" r="14" fill="#FFF3D6" stroke="#C9A86A" stroke-width="3"/>`;

    // φως τηλεόρασης πάνω του
    const tvGlow = `<radialGradient id="tvg" cx="0.2" cy="0.95" r="0.8"><stop offset="0" stop-color="#9FC8FF" stop-opacity="${0.55 * glow}"/><stop offset="1" stop-color="#9FC8FF" stop-opacity="0"/></radialGradient>
      <rect x="0" y="600" width="1080" height="1320" fill="url(#tvg)"/>`;
    // ανάκριση: σκοτάδι γύρω, προβολέας πάνω του
    const interro = key(t, [[15.0, 0], [15.3, 1], [17.4, 1], [18.2, 0]]);
    const spot = interro > 0 ? `<radialGradient id="spot" cx="540" cy="960" r="520" gradientUnits="userSpaceOnUse"><stop offset="0.25" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.88"/></radialGradient>
      <rect x="-200" y="-200" width="1480" height="2400" fill="url(#spot)" opacity="${interro}"/>
      <polygon points="520,180 560,180 820,1200 260,1200" fill="#FFF6D8" opacity="${0.16 * interro}"/>` : '';

    const cam = camA(t);
    // σκοτάδι στο πλάνο κινητού
    const pK = ease(seg(t, 17.6, 18.2)) * (1 - ease(seg(t, 25.2, 25.6)));
    let phone = null, pointer = null;
    if (pK > 0.01) {
      const home = { total: count(t, 18.4, 19.6, 0, 89.96), paid: 0, subs: SUBS, count: 5 };
      const cal = { sel: 10, dots: DOTS, monthTotal: 89.96, paid: 0, selLabel: 'Πέμπτη 10/12 · 10,99 €', list: [SUBS[0]], listK: seg(t, 21.9, 22.3) };
      phone = { x: 540, y: lerp(2300, 930, back(clamp(seg(t, 17.6, 18.3)))) + lerp(0, 1400, ease(seg(t, 25.0, 25.6))), s: 1.15, rot: lerp(12, 0, ease(seg(t, 17.6, 18.3))) };
      if (t < 21.8) { phone.screen = 'home'; phone.st = home; }
      else if (t < 22.15) { phone.screen = 'home'; phone.st = home; phone.screen2 = 'calendar'; phone.st2 = cal; phone.mix = ease(seg(t, 21.8, 22.15)); }
      else { phone.screen = 'calendar'; phone.st = cal; }
      if (t >= 23.5) phone.notif = { k: seg(t, 23.5, 23.9) * (1 - seg(t, 25.0, 25.3)), title: 'YouTube Premium', body: 'Την Πέμπτη σού τραβάει 10,99 €.' };
      const ts = tapState(t, [{ t: 21.6, target: 'tab-cal', lead: 0.6 }]);
      if (ts.on) {
        const toWorld = (q) => [(q[0] - (540 - cam.x * cam.s)) / cam.s, (q[1] - (960 - cam.y * cam.s)) / cam.s];
        pointer = { ...ts, from: toWorld([980, 2000]), rest: toWorld([900, 1800]) };
      }
    }

    // κινήσεις κάμερας: μικρό «τρέμουλο» στην ανάκριση
    const shake = t >= 15.1 && t < 16.7 ? Math.sin(t * 47) * 3 : 0;
    cam.x += shake;

    // κοντινό τηλεόρασης
    const zoomB = t < 5.3 ? key(t, [[2.95, 1.0], [5.3, 1.07]]) : t < 10.6 ? key(t, [[8.2, 1.12], [10.6, 1.22]]) : t < 15.1 ? key(t, [[13.0, 1.35], [15.1, 1.55]], easeOut) : 1.0;
    const collapse = t >= 29.3 ? seg(t, 29.3, 29.75) : 0;
    const tvHTML = tvFront(t, bop, zoomB, collapse);
    // λάμψη/flash σε ορισμένες αλλαγές
    const flash = Math.max(0, 1 - Math.abs(t - 15.1) / 0.08) * 0.5;

    return {
      room: { flicker: t > 10.65 && t < 11.5, light: t >= 15.1 && t < 17.7 ? 0.6 : 1 },
      cam,
      behind: couchBack(),
      persons: [P],
      extraSVG: couchFront() + extra + `<defs></defs>` + tvGlow + spot + tvBack(glow),
      dark: 0.35 * pK,
      phone, pointer,
      frontHTML: tvHTML + (flash > 0 ? `<div style="position:absolute;inset:0;background:#fff;opacity:${flash}"></div>` : ''),
      title: { a: 0.2, b: 2.7, text: 'Βράδυ. Χαλαρά. Βάζω ένα podcast.', size: 60, y: 280 },
      end: { a: 30.6, line: 'Ξέρεις πόσα δίνεις.' },
    };
  }

  const sfx = [
    [0.45, 'crunch'], [1.55, 'crunch'], [2.7, 'whoosh'], [2.95, 'tvon'],
    [5.3, 'whoosh'], [5.32, 'sting'], [8.2, 'whoosh'], [10.6, 'whoosh'], [10.7, 'flicker'],
    [11.45, 'clatter'], [13.0, 'whoosh'], [13.0, 'riser'], [15.1, 'hit'], [15.2, 'heartbeat'],
    [17.55, 'whoosh'], ...Array.from({ length: 12 }, (_, i) => [18.4 + i * 0.1, 'tick']), [19.6, 'pop'],
    [21.6, 'tap'], [21.85, 'swipe'], [23.5, 'ding'], [25.2, 'whoosh'], [25.5, 'swell'],
    [29.3, 'crtoff'], [30.1, 'crunch'], [30.6, 'chime'],
  ];
  const shotsForAudio = SHOTS.filter((s) => s[2] !== 'P');
  window.REEL = { duration: 34.2, cues, frame, sfx, shots: SHOTS, clip: { src: '../fanis/in.mov', at: CLIP_AT, dur: 13.6 } };
})();
