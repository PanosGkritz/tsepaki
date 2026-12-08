// Reel 17 · «Η 23 του μήνα» · ημερολόγιο και ιστορικό
(function () {
  const { clamp, lerp, ease, easeOut, seg, key, C, shoulderWorld, tapState, count } = H$;

  const cues = [
    { a: 0.5, b: 3.2, text: 'Κάθε μήνα, κάπου στις 23…' },
    { a: 3.6, b: 6.2, text: '…το πορτοφόλι μου βγάζει σκόρο.' },
    { a: 6.8, b: 9.6, text: 'Οπότε άνοιξα το ημερολόγιο.' },
    { a: 10.1, b: 13.1, text: 'Κάθε τελεία είναι μια χρέωση. Μέρα με τη μέρα.' },
    { a: 13.6, b: 16.4, text: 'Πατάς τη μέρα και βλέπεις τι φεύγει.' },
    { a: 16.9, b: 19.4, text: 'Α. Να η 23 μου.' },
    { a: 20.0, b: 23.0, text: 'Και στο ιστορικό, ό,τι έχω πληρώσει φέτος.' },
    { a: 23.5, b: 26.5, text: 'Μήνα με τον μήνα. Χωρίς να ψάχνω στην τράπεζα.' },
    { a: 27.2, b: 29.8, text: 'Ο σκόρος; Βρήκε άλλο σπίτι.' },
    { a: 30.4, b: 33.6, text: 'Τσεπάκι. Ξέρεις πού πάνε, πριν φύγουν.', y: 1440 },
  ];
  const talking = (t) => cues.some((c) => t >= c.a && t <= c.b - 0.15);

  const taps = [
    { t: 8.8, target: 'tab-cal' },
    { t: 15.0, target: 'day-23' },
    { t: 21.0, target: 'tab-clock' },
  ];

  const DOTS = { 5: ['#3B8BEB'], 10: ['#FF0033'], 18: ['#1ED760'], 23: ['#E50914', '#5DE0F5', '#F5A35C'] };
  const DAY23 = [
    { logo: 'netflix', name: 'Netflix', price: 13.99, date: 'Μηνιαία' },
    { logo: 'disney', name: 'Disney+', price: 10.99, date: 'Μηνιαία' },
    { logo: 'gym', name: 'Γυμναστήριο', price: 45.0, date: 'Μηνιαία' },
  ];
  const MONTHS = [['Ι', 61.97], ['Φ', 61.97], ['Μ', 70.96], ['Α', 70.96], ['Μ', 70.96], ['Ι', 79.95], ['Ι', 79.95], ['Α', 79.95], ['Σ', 92.95], ['Ο', 92.95], ['Ν', 92.95], ['Δ', 92.95]];
  const YEAR = MONTHS.reduce((a, m) => a + m[1], 0) - 92.95 + 2.99;

  // σκόρος
  function moth(t, x, y) {
    const flap = Math.abs(Math.sin(t * 28));
    return `<g transform="translate(${x} ${y})"><ellipse cx="-14" cy="0" rx="${18 * (0.4 + 0.6 * flap)}" ry="14" fill="#B9B0A0" stroke="${C.ink}" stroke-width="3"/><ellipse cx="14" cy="0" rx="${18 * (0.4 + 0.6 * flap)}" ry="14" fill="#B9B0A0" stroke="${C.ink}" stroke-width="3"/><ellipse rx="6" ry="13" fill="#6E6458" stroke="${C.ink}" stroke-width="3"/><path d="M-3 -12 l-8 -12 M3 -12 l8 -12" stroke="${C.ink}" stroke-width="2.5" stroke-linecap="round"/></g>`;
  }
  function mothPos(t) {
    const w = [649, 1170];
    if (t < 4.6) return null;
    if (t < 6.6) { const k = seg(t, 4.6, 6.6); return [lerp(w[0], 380, easeOut(k)) + Math.sin(t * 7) * 30, lerp(w[1], 820, easeOut(k)) + Math.cos(t * 9) * 20]; }
    if (t < 8.0) { const k = ease(seg(t, 6.6, 8.0)); const o = orbit(8.0); return [lerp(380, o[0], k), lerp(820, o[1], k)]; }
    return orbit(t);
  }
  const orbit = (t) => [540 + Math.cos(t * 3.1) * 80, 180 + Math.sin(t * 3.1) * 36 + Math.sin(t * 9) * 6];

  function frame(t) {
    const ps = key(t, [[6.4, 0], [7.5, 1], [26.6, 1], [27.4, 0]]);
    const late = t > 27.0;
    const A = {
      id: 0, x: lerp(540, 150, ps), y: lerp(1560, 1840, ps), s: lerp(1.15, 0.95, ps), shirt: C.blue,
      talk: talking(t), look: ps > 0.5 ? 1 : 0,
      eyes: ps > 0.5 ? (t > 16.9 && t < 19.6 ? 'side' : 'open') : late ? 'happy' : 'calm',
      mouth: late ? 'smile' : 'flat', brows: t > 4.6 && t < 6.4 ? 'up' : 'calm',
    };
    let wallet = '';
    if (ps < 0.6 && t < 7.0) {
      const k = 1 - clamp(ps * 2);
      A.armRFront = true; A.armR = [95, -330];
      const open = seg(t, 4.2, 4.6);
      const wx = A.x + 95 * A.s, wy = A.y - 330 * A.s;
      wallet = `<g transform="translate(${wx} ${wy - 10}) scale(${k})" opacity="${k}"><rect x="-55" y="-38" width="110" height="76" rx="14" fill="#7A4A2A" stroke="${C.ink}" stroke-width="6"/>
        <rect x="-55" y="${-38 - 60 * open}" width="110" height="${16 + 60 * open * 0}" rx="8" fill="#5E3820" stroke="${C.ink}" stroke-width="5" transform="rotate(${-20 * open} -55 -38)"/>
        ${open > 0.5 ? `<rect x="-40" y="-30" width="80" height="10" rx="5" fill="#2A1A10" opacity="0.6"/>` : ''}</g>`;
    }
    // σκόρος σε όλο το reel μετά το 4.6 (στο σκοτάδι, γύρω από τη λάμπα)
    const mp = mothPos(t);
    const mothSVG = mp ? moth(t, mp[0], mp[1]) : '';

    let phone = null;
    if (ps > 0.01) {
      const hand = [A.x + 100 * A.s, A.y - 260 * A.s];
      const k = ease(seg(t, 6.4, 7.5)) * (1 - ease(seg(t, 26.6, 27.4)));
      const zoom = key(t, [[16.6, 0], [17.2, 1], [19.4, 1], [19.9, 0]]);
      phone = { x: lerp(hand[0], 540, k), y: lerp(hand[1], lerp(800, 560, zoom), k), s: lerp(0.12, lerp(1.36, 1.75, zoom), k), rot: lerp(-14, 0, k), op: clamp(k * 3) };
      const home = { total: 92.95, paid: 2.99, subs: [
        { logo: 'youtube', name: 'YouTube Premium', price: 10.99, date: 'Πέμπτη 10/12', when: 'σε 2 μέρες' },
        { logo: 'spotify', name: 'Spotify', price: 8.99, date: 'Παρασκευή 18/12' },
        { logo: 'netflix', name: 'Netflix', price: 13.99, date: 'Τετάρτη 23/12' }], count: 6 };
      const pulse = {};
      [5, 10, 18, 23].forEach((d, i) => { const a = 10.7 + i * 0.55; pulse[d] = Math.sin(clamp((t - a) / 0.45) * Math.PI); });
      const cal = { sel: t >= 15.0 ? 23 : null, dots: DOTS, pulse, monthTotal: 92.95, paid: 2.99,
        selLabel: 'Τετάρτη 23/12 · 69,98 €', list: t >= 15.0 ? DAY23 : null, listK: seg(t, 15.05, 15.5) };
      const hist = { year: YEAR, count: 112, avg: YEAR / 12, saved: 35.96, months: MONTHS, barsK: seg(t, 21.6, 24.0), monthLabel: 'Δεκέμβριος 2026' };
      if (t < 9.0) { phone.screen = 'home'; phone.st = home; }
      else if (t < 9.4) { phone.screen = 'home'; phone.st = home; phone.screen2 = 'calendar'; phone.st2 = cal; phone.mix = ease(seg(t, 9.0, 9.4)); }
      else if (t < 21.2) { phone.screen = 'calendar'; phone.st = cal; }
      else if (t < 21.6) { phone.screen = 'calendar'; phone.st = cal; phone.screen2 = 'history'; phone.st2 = hist; phone.mix = ease(seg(t, 21.2, 21.6)); }
      else { phone.screen = 'history'; phone.st = hist; }
    }
    let pointer = null;
    if (phone && ps > 0.9) {
      const ts = tapState(t, taps);
      if (ts.on) { const from = shoulderWorld(t, A, 1); pointer = { ...ts, from, rest: [from[0] + 90, from[1] - 60] }; }
    }
    // ο σκόρος φαίνεται και πάνω από το σκοτάδι του πλάνου κινητού
    const frontSVG = ps > 0.5 && mp ? `<g opacity="0.9">${mothSVG}</g>` : '';
    return {
      persons: [A], phone, pointer,
      extraSVG: wallet + (ps <= 0.5 ? mothSVG : ''),
      frontSVG,
      dark: 0.5 * ps,
      cam: { s: 1 + 0.04 * seg(t, 0, 6.4) + (late ? 0.05 * seg(t, 27.4, 30) : 0), x: 540, y: late ? 900 : 960 },
      title: { a: 0.3, b: 6.2, text: 'Πού πάνε τα λεφτά σου;' },
      end: { a: 30.2, line: 'Ξέρεις πού πάνε, πριν φύγουν.' },
    };
  }

  const sfx = [
    [0.3, 'whoosh'], [4.3, 'creak'], [4.6, 'flutter'], [6.5, 'whoosh'],
    ...taps.map((x) => [x.t, 'tap']), [9.05, 'swipe'],
    [10.7, 'blip'], [11.25, 'blip'], [11.8, 'blip'], [12.35, 'blip2'],
    [15.1, 'pop'], [16.7, 'whoosh'], [21.25, 'swipe'], [21.7, 'rise'],
    [26.7, 'whoosh'], [27.4, 'flutter'], [30.2, 'chime'],
  ];
  window.REEL = { duration: 34.6, cues, frame, sfx };
})();
