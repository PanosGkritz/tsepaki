// Reel 22 · Οδηγός #3 · «Δεν είναι μόνο Netflix» (συνδρομές εκτός internet)
(function () {
  const { clamp, lerp, ease, seg, key, C, shoulderWorld, tapState, typed, count } = H$;
  const cues = window.CUES;
  const talking = (t, who) => cues.some((c) => c.who === who && t >= c.a && t <= c.b - 0.15);

  const SUBS = {
    netflix: { logo: 'netflix', name: 'Netflix', price: 13.99, date: 'Τετάρτη 23/12' },
    gym: { logo: 'gym', name: 'Γυμναστήριο', price: 35.0, date: 'Πέμπτη 31/12' },
    languages: { logo: 'languages', name: 'Αγγλικά', price: 60.0, date: 'Δευτέρα 4/1' },
  };
  const taps = [
    { t: 13.4, target: 'tab-plus' },
    { t: 17.2, target: 'cat-gym' },
    { t: 19.1, target: 'price' },
    { t: 21.6, target: 'save' },
  ];
  const adds = [['gym', 22.8], ['languages', 23.4]];
  function homeState(t) {
    const list = [SUBS.netflix];
    let total = 13.99, newIdx = -1, newK = 1;
    for (const [k, at] of adds) {
      if (t >= at) {
        const prev = total; list.push(SUBS[k]);
        total = count(t, at, at + 0.6, prev, prev + SUBS[k].price);
        newIdx = list.length - 1; newK = clamp((t - at) / 0.5);
      }
    }
    return { total, subs: list, newIdx, newK, paid: 0, count: list.length };
  }
  function catState(t) {
    return { offline: true, scroll: 470 * ease(seg(t, 14.6, 15.6)), pressIdx: t >= 17.2 && t < 17.45 ? 100 : -1 };
  }
  function formState(t) {
    const txt = t >= 19.6 ? typed(t, 19.6, '35', 0.3) : '';
    return { svc: { k: 'gym', n: 'Γυμναστήριο' }, plans: [], priceText: txt, priceFocus: t >= 19.1 && t < 21.4, caretT: t,
      price: txt ? Number(txt) : 0, savePress: t >= 21.6 && t < 21.8 };
  }
  function frame(t) {
    const ps = key(t, [[0, 1], [26.3, 1], [27.0, 0]]);
    const hook = t < 3.6;
    const shocked = t > 23.9 && t < 27.1;
    const A = {
      id: 0, x: lerp(400, 150, ps), y: lerp(1580, 1840, ps), s: lerp(1.1, 0.95, ps), shirt: C.blue,
      talk: talking(t, 'A'), look: ps > 0.5 ? 1 : 0, eyes: ps > 0.5 ? 'open' : 'happy',
      mouth: t > 3.6 && t < 6.4 ? 'smirk' : t > 26.6 ? 'smile' : 'flat', brows: t > 3.6 && t < 6.4 ? 'sly' : 'calm',
    };
    const B = {
      id: 3, x: lerp(960, 680, 1 - ps), y: lerp(1840, 1580, 1 - ps), s: lerp(0.95, 1.1, 1 - ps), shirt: C.orange, hair: '#2B2420',
      talk: talking(t, 'B'), look: -1,
      eyes: shocked ? 'wide' : hook || (t > 6.4 && t < 9.2) ? 'calm' : 'open',
      mouth: shocked && !talking(t, 'B') ? 'o' : hook && !talking(t, 'B') ? 'smile' : 'flat',
      brows: shocked ? 'up' : hook || (t > 6.4 && t < 9.2) ? 'sly' : 'calm',
      tilt: hook ? 6 : shocked ? -14 : -8, sweat: shocked,
    };
    let phone = null;
    if (ps > 0.01) {
      const hand = [A.x + 100 * A.s, A.y - 260 * A.s];
      const k = 1 - ease(seg(t, 26.3, 27.0));
      const hk = 1 - ease(seg(t, 3.4, 4.1));
      const zoom = key(t, [[23.6, 0], [24.2, 1], [25.9, 1], [26.3, 0]]);
      const pop = 1 + 0.06 * (1 - ease(seg(t, 0, 0.5)));
      phone = { x: lerp(hand[0], 540, k), y: lerp(hand[1], lerp(800 + 70 * hk, 1000, zoom), k), s: lerp(0.12, lerp(1.36 - 0.1 * hk, 1.8, zoom), k) * pop, rot: lerp(-14, 0, k), op: clamp(k * 3), screen: 'home', st: homeState(t) };
      if (t >= 13.6 && t < 17.8) {
        const cat = catState(t);
        phone.screen = 'home'; phone.screen2 = 'catalog'; phone.st2 = cat; phone.mix = ease(seg(t, 13.6, 14.0));
        if (t >= 14.0) { phone.screen = 'catalog'; phone.st = cat; phone.screen2 = null; phone.mix = 0; }
        if (t >= 17.4) { phone.screen2 = 'form'; phone.st2 = formState(t); phone.mix = ease(seg(t, 17.4, 17.8)); }
      } else if (t >= 17.8 && t < 22.6) { phone.screen = 'form'; phone.st = formState(t); }
      if (t >= 21.7 && t < 23.1) phone.coin = seg(t, 21.7, 23.1);
    }
    let pointer = null;
    if (phone && ps > 0.9) {
      const ts = tapState(t, taps);
      if (ts.on) { const from = shoulderWorld(t, A, 1); pointer = { ...ts, from, rest: [from[0] + 90, from[1] - 60] }; }
    }
    let frontHTML = H$.series(t, 3, 3.6, 26.3) + H$.steps(t, [
      { a: 12.1, b: 14.4, n: 1, text: 'Πάτα +' },
      { a: 14.5, b: 18.4, n: 2, text: '«Εκτός internet» → Γυμναστήριο' },
      { a: 18.5, b: 22.8, n: 3, text: 'Τιμή → Αποθήκευση' },
    ]);
    let frontSVG = '';
    if (t < 3.8) {
      const k = t < 0.05 ? 1 : 1 - seg(t, 3.4, 3.8);
      const sc = 1 + 0.18 * (1 - ease(seg(t, 0, 0.35))) + 0.03 * Math.sin(t * 9);
      frontSVG += `<g opacity="${k}" transform="translate(540 170) scale(${sc})"><text x="0" y="0" text-anchor="middle" font-family="Inter" font-weight="800" font-size="54" fill="#fff" stroke="#0B0B0B" stroke-width="8" paint-order="stroke">Γυμναστήριο 35 € · Αγγλικά 60 €</text><text x="0" y="125" text-anchor="middle" font-family="Inter" font-weight="800" font-size="130" fill="${C.orange}" stroke="#0B0B0B" stroke-width="10" paint-order="stroke">Τα μετράς;</text></g>`;
    }
    if (t > 23.9 && t < 26.4) {
      const k = seg(t, 23.9, 24.2) * (1 - seg(t, 26.1, 26.4));
      frontSVG += `<g opacity="${k}" transform="translate(540 230) scale(${1 + 0.1 * (1 - ease(seg(t, 23.9, 24.3)))})"><text x="0" y="0" text-anchor="middle" font-family="Inter" font-weight="800" font-size="110" fill="${C.orange}" stroke="#0B0B0B" stroke-width="10" paint-order="stroke">Είναι 108,99 €</text></g>`;
    }
    return { persons: [A, B], phone, pointer, frontHTML, frontSVG, dark: 0.5 * ps, room: { flicker: t > 24.0 && t < 24.9 },
      cam: { s: 1.02, x: 560, y: 1000 }, end: { a: 27.0, line: 'Όλα όσα πληρώνεις, σε ένα μέρος.' } };
  }
  const sfx = [
    [0.0, 'pop'], ...taps.map((x) => [x.t, 'tap']),
    [12.1, 'pop'], [14.5, 'pop'], [18.5, 'pop'],
    [13.65, 'swipe'], [14.6, 'swipe'], [17.45, 'swipe'], [19.6, 'key'], [19.9, 'key'],
    [21.75, 'coin'], [22.8, 'pop'], [23.4, 'pop'], [23.7, 'whoosh'], [24.0, 'boom'], [26.3, 'whoosh'], [27.0, 'chime'],
  ];
  window.REEL = { duration: 32.5, cues, frame, sfx };
})();
