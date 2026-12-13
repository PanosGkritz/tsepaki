// Reel 20 · Οδηγός #1 · «Πρόσθεσε μια συνδρομή σε 3 βήματα»
(function () {
  const { clamp, lerp, ease, seg, key, C, shoulderWorld, tapState, typed, count } = H$;
  const cues = window.CUES;
  const talking = (t, who) => cues.some((c) => c.who === who && t >= c.a && t <= c.b - 0.15);

  const SUBS = {
    youtube: { logo: 'youtube', name: 'YouTube Premium', price: 10.99, date: 'Πέμπτη 17/12', when: 'σε 2 μέρες' },
    spotify: { logo: 'spotify', name: 'Spotify', price: 8.99, date: 'Παρασκευή 18/12' },
    netflix: { logo: 'netflix', name: 'Netflix', price: 13.99, date: 'Τετάρτη 23/12' },
    disney: { logo: 'disney', name: 'Disney+', price: 10.99, date: 'Τετάρτη 23/12' },
    gym: { logo: 'gym', name: 'Γυμναστήριο', price: 45.0, date: 'Πέμπτη 31/12' },
  };
  const taps = [
    { t: 8.2, target: 'tab-plus' },
    { t: 9.9, target: 'search' },
    { t: 11.8, target: 'cat-netflix' },
    { t: 13.7, target: 'plan-1' },
    { t: 15.5, target: 'save' },
  ];
  const adds = [['netflix', 16.9], ['spotify', 20.0], ['disney', 20.6], ['gym', 21.2]];
  const order = ['youtube', 'spotify', 'netflix', 'disney', 'gym'];

  function homeState(t) {
    const list = [SUBS.youtube];
    let total = 10.99, newIdx = -1, newK = 1;
    for (const [k, at] of adds) {
      if (t >= at) {
        list.push(SUBS[k]);
        const prev = total;
        total = count(t, at, at + 0.6, prev, prev + SUBS[k].price);
        newIdx = list.length - 1; newK = clamp((t - at) / 0.5);
      }
    }
    const sorted = [...list].sort((a, b) => order.indexOf(a.logo) - order.indexOf(b.logo));
    return { total, subs: sorted, newIdx: newIdx >= 0 ? sorted.indexOf(list[newIdx]) : -1, newK, paid: 0, count: list.length };
  }
  function formState(t) {
    const sel = t >= 13.7 ? 1 : -1;
    return { svc: { k: 'netflix', n: 'Netflix' }, plans: [['Βασικό', 7.99], ['Standard', 13.99], ['Premium', 19.99]], sel, press: t >= 13.7 && t < 13.9 ? 1 : -1, price: sel === 1 ? 13.99 : 0, savePress: t >= 15.5 && t < 15.7 };
  }

  function frame(t) {
    const ps = key(t, [[0, 1], [24.3, 1], [25.0, 0]]);
    const hook = t < 3.4;
    const shocked = t > 22.2 && t < 25.2;
    const A = {
      id: 0, x: lerp(400, 150, ps), y: lerp(1580, 1840, ps), s: lerp(1.1, 0.95, ps), shirt: C.blue,
      talk: talking(t, 'A'), look: ps > 0.5 ? 1 : 0,
      eyes: ps > 0.5 ? 'open' : 'happy', mouth: t > 3.6 && t < 6.6 ? 'smirk' : t > 24.5 ? 'smile' : 'flat',
      brows: t > 3.6 && t < 6.6 ? 'sly' : 'calm',
    };
    const B = {
      id: 3, x: lerp(960, 680, 1 - ps), y: lerp(1840, 1580, 1 - ps), s: lerp(0.95, 1.1, 1 - ps), shirt: C.orange, hair: '#2B2420',
      talk: talking(t, 'B'), look: -1,
      eyes: shocked ? 'wide' : hook ? 'calm' : t > 17.0 && t < 18.4 ? 'wide' : 'open',
      mouth: shocked && !talking(t, 'B') ? 'o' : hook ? 'smile' : 'flat',
      brows: shocked || (t > 17.0 && t < 18.4) ? 'up' : hook ? 'sly' : 'calm',
      tilt: hook ? 6 : shocked ? -14 : -8, sweat: shocked,
    };

    let phone = null;
    if (ps > 0.01) {
      const hand = [A.x + 100 * A.s, A.y - 260 * A.s];
      const k = 1 - ease(seg(t, 24.3, 25.0));
      const hk = 1 - ease(seg(t, 3.2, 3.9));
      const zoom = key(t, [[21.6, 0], [22.2, 1], [23.9, 1], [24.3, 0]]);
      const pop = 1 + 0.06 * (1 - ease(seg(t, 0, 0.5)));
      phone = { x: lerp(hand[0], 540, k), y: lerp(hand[1], lerp(800 + 70 * hk, 1080, zoom), k), s: lerp(0.12, lerp(1.36 - 0.1 * hk, 1.95, zoom), k) * pop, rot: lerp(-14, 0, k), op: clamp(k * 3), screen: 'home', st: homeState(t) };
      if (t >= 8.4 && t < 12.4) {
        const q = t >= 10.3 ? typed(t, 10.3, 'Net', 0.3) : '';
        const cat = { query: q, focus: t >= 9.9, caret: Math.floor(t * 2.5) % 2 === 0, pressIdx: t >= 11.8 && t < 12.05 ? 0 : -1 };
        phone.screen = 'home'; phone.screen2 = 'catalog'; phone.st2 = cat; phone.mix = ease(seg(t, 8.4, 8.8));
        if (t >= 8.8) { phone.screen = 'catalog'; phone.st = cat; phone.screen2 = null; phone.mix = 0; }
        if (t >= 12.0) { phone.screen2 = 'form'; phone.st2 = formState(t); phone.mix = ease(seg(t, 12.0, 12.4)); }
      } else if (t >= 12.4 && t < 16.4) { phone.screen = 'form'; phone.st = formState(t); }
      if (t >= 15.6 && t < 17.0) phone.coin = seg(t, 15.6, 17.0);
    }
    let pointer = null;
    if (phone && ps > 0.9) {
      const ts = tapState(t, taps);
      if (ts.on) { const from = shoulderWorld(t, A, 1); pointer = { ...ts, from, rest: [from[0] + 90, from[1] - 60] }; }
    }
    let frontHTML = H$.series(t, 1, 3.6, 24.3) + H$.steps(t, [
      { a: 6.9, b: 9.1, n: 1, text: 'Πάτα +' },
      { a: 9.3, b: 12.2, n: 2, text: 'Διάλεξε τη συνδρομή' },
      { a: 12.3, b: 16.6, n: 3, text: 'Πακέτο → Αποθήκευση' },
    ]);
    if (t > 19.8 && t < 21.9) {
      const k = seg(t, 19.8, 20.1) * (1 - seg(t, 21.6, 21.9));
      frontHTML += `<div style="position:absolute;left:120px;top:250px;opacity:${k};background:${C.cream};color:#16201B;font:700 34px Inter;padding:10px 22px;border-radius:99px;transform:rotate(-6deg)">▸▸ x3</div>`;
    }
    let frontSVG = '';
    if (t < 3.6) {
      const k = t < 0.05 ? 1 : 1 - seg(t, 3.2, 3.6);
      const sc = 1 + 0.18 * (1 - ease(seg(t, 0, 0.35))) + 0.03 * Math.sin(t * 9);
      frontSVG += `<g opacity="${k}" transform="translate(540 210) scale(${sc})"><text x="0" y="0" text-anchor="middle" font-family="Inter" font-weight="800" font-size="130" fill="${C.orange}" stroke="#0B0B0B" stroke-width="10" paint-order="stroke">Λες 20 €;</text><text x="0" y="66" text-anchor="middle" font-family="Inter" font-weight="800" font-size="50" fill="#fff" stroke="#0B0B0B" stroke-width="8" paint-order="stroke">τον μήνα σε συνδρομές</text></g>`;
    }
    if (t > 22.0 && t < 24.4) {
      const k = seg(t, 22.0, 22.3) * (1 - seg(t, 24.1, 24.4));
      frontSVG += `<g opacity="${k}" transform="translate(540 230) scale(${1 + 0.1 * (1 - ease(seg(t, 22.0, 22.4)))})"><text x="0" y="0" text-anchor="middle" font-family="Inter" font-weight="800" font-size="120" fill="${C.orange}" stroke="#0B0B0B" stroke-width="10" paint-order="stroke">Είναι 89,96 €</text></g>`;
    }
    return { persons: [A, B], phone, pointer, frontHTML, frontSVG, dark: 0.5 * ps, room: { flicker: t > 22.3 && t < 23.2 },
      cam: { s: 1.02, x: 560, y: 1000 }, end: { a: 25.1, line: 'Μάθε πόσα πληρώνεις στ’ αλήθεια.' } };
  }
  const sfx = [
    [0.0, 'cash'], [0.05, 'pop'], ...taps.map((x) => [x.t, 'tap']),
    [6.9, 'pop'], [9.3, 'pop'], [12.3, 'pop'],
    [8.45, 'swipe'], [10.3, 'key'], [10.6, 'key'], [10.9, 'key'], [12.05, 'swipe'],
    [15.65, 'coin'], [16.9, 'pop'], [20.0, 'pop'], [20.6, 'pop'], [21.2, 'pop'],
    [21.7, 'whoosh'], [22.1, 'boom'], [24.3, 'whoosh'], [25.1, 'chime'],
  ];
  window.REEL = { duration: 30.0, cues, frame, sfx };
})();
