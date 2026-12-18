// Reel 21 · Οδηγός #2 · «Η δωρεάν δοκιμή που δεν θα σε χρεώσει»
(function () {
  const { clamp, lerp, ease, back, seg, key, C, shoulderWorld, tapState, count } = H$;
  const cues = window.CUES;
  const talking = (t, who) => cues.some((c) => c.who === who && t >= c.a && t <= c.b - 0.15);

  const SUBS = {
    youtube: { logo: 'youtube', name: 'YouTube Premium', price: 10.99, date: 'Πέμπτη 17/12', when: 'σε 2 μέρες' },
    spotify: { logo: 'spotify', name: 'Spotify', price: 8.99, date: 'Παρασκευή 18/12' },
    netflix: { logo: 'netflix', name: 'Netflix', price: 13.99, date: 'Λήγει Τετάρτη 23/12', trial: true },
  };
  const taps = [
    { t: 8.4, target: 'tab-plus' },
    { t: 9.5, target: 'cat-netflix' },
    { t: 11.6, target: 'tog-trial' },
    { t: 13.2, target: 'next-date' },
    { t: 15.6, target: 'save' },
  ];
  function homeState(t) {
    const subs = [SUBS.youtube, SUBS.spotify];
    let total = 19.98, newIdx = -1, newK = 1;
    if (t >= 17.0) { subs.push(SUBS.netflix); newIdx = 2; newK = clamp((t - 17.0) / 0.5); }
    return { total, subs, newIdx, newK, paid: 0, count: subs.length };
  }
  function formState(t) {
    return { svc: { k: 'netflix', n: 'Netflix' }, plans: [['Βασικό', 7.99], ['Standard', 13.99], ['Premium', 19.99]], sel: 1, price: 13.99, trialMode: true,
      trial: t >= 11.6, trialPress: t >= 11.6 && t < 11.8, trialGlow: t > 10.4 && t < 11.6 ? 0.5 + 0.5 * Math.sin(t * 8) : 0,
      date: 'Τετάρτη 23/12', dateGlow: t > 12.4 && t < 14.4 ? 0.5 + 0.5 * Math.sin(t * 8) : 0, savePress: t >= 15.6 && t < 15.8 };
  }
  function frame(t) {
    const ps = key(t, [[0, 1], [24.4, 1], [25.1, 0]]);
    const hook = t < 3.9;
    const happy = t > 20.5 && t < 25.2;
    const A = {
      id: 0, x: lerp(400, 150, ps), y: lerp(1580, 1840, ps), s: lerp(1.1, 0.95, ps), shirt: C.blue,
      talk: talking(t, 'A'), look: ps > 0.5 ? 1 : 0, eyes: ps > 0.5 ? 'open' : 'happy',
      mouth: t > 4.3 && t < 7.4 ? 'smirk' : t > 24.8 ? 'smile' : 'flat', brows: t > 4.3 && t < 7.4 ? 'sly' : 'calm',
    };
    const B = {
      id: 3, x: lerp(960, 680, 1 - ps), y: lerp(1840, 1580, 1 - ps), s: lerp(0.95, 1.1, 1 - ps), shirt: C.orange, hair: '#2B2420',
      talk: talking(t, 'B'), look: -1,
      eyes: happy ? 'happy' : hook ? 'calm' : t > 19.7 && t < 20.6 ? 'wide' : 'open',
      mouth: happy && !talking(t, 'B') ? 'smile' : hook && !talking(t, 'B') ? 'wavy' : 'flat',
      brows: hook ? 'angry' : t > 19.7 && t < 20.6 ? 'up' : 'calm', tilt: hook ? 8 : happy ? -4 : -8,
    };
    let phone = null;
    if (ps > 0.01) {
      const hand = [A.x + 100 * A.s, A.y - 260 * A.s];
      const k = 1 - ease(seg(t, 24.4, 25.1));
      const hk = 1 - ease(seg(t, 3.7, 4.4));
      const zoom = key(t, [[19.2, 0], [19.8, 1], [23.8, 1], [24.3, 0]]);
      const pop = 1 + 0.06 * (1 - ease(seg(t, 0, 0.5)));
      phone = { x: lerp(hand[0], 540, k), y: lerp(hand[1], lerp(800 + 70 * hk, 900, zoom), k), s: lerp(0.12, lerp(1.36 - 0.1 * hk, 1.7, zoom), k) * pop, rot: lerp(-14, 0, k), op: clamp(k * 3), screen: 'home', st: homeState(t) };
      if (t >= 8.6 && t < 10.1) {
        const cat = { pressIdx: t >= 9.5 && t < 9.75 ? 0 : -1 };
        phone.screen = 'home'; phone.screen2 = 'catalog'; phone.st2 = cat; phone.mix = ease(seg(t, 8.6, 9.0));
        if (t >= 9.0) { phone.screen = 'catalog'; phone.st = cat; phone.screen2 = null; phone.mix = 0; }
        if (t >= 9.7) { phone.screen2 = 'form'; phone.st2 = formState(t); phone.mix = ease(seg(t, 9.7, 10.1)); }
      } else if (t >= 10.1 && t < 16.5) { phone.screen = 'form'; phone.st = formState(t); }
      if (t >= 15.7 && t < 17.1) phone.coin = seg(t, 15.7, 17.1);
      if (t >= 19.7) phone.notif = { k: seg(t, 19.7, 20.2), title: 'Netflix', body: 'Αύριο λήγει η δωρεάν δοκιμή. Μετά σού τραβάει 13,99 €. Αν δεν τη θες, ακύρωσέ τη σήμερα.' };
    }
    let pointer = null;
    if (phone && ps > 0.9) {
      const ts = tapState(t, taps);
      if (ts.on) { const from = shoulderWorld(t, A, 1); pointer = { ...ts, from, rest: [from[0] + 90, from[1] - 60] }; }
    }
    let frontHTML = H$.series(t, 2, 4.3, 24.4) + H$.steps(t, [
      { a: 7.6, b: 10.0, n: 1, text: 'Πάτα + → Netflix' },
      { a: 10.2, b: 14.5, n: 2, text: '«Είναι δωρεάν δοκιμή»' },
      { a: 14.7, b: 18.7, n: 3, text: 'Αποθήκευση' },
    ]);
    // άλμα στον χρόνο
    if (t > 18.8 && t < 20.6) {
      const k = seg(t, 18.8, 19.1) * (1 - seg(t, 20.3, 20.6));
      frontHTML += `<div style="position:absolute;left:0;right:0;top:140px;display:flex;justify-content:center;opacity:${k}"><div style="background:${C.cream};border-radius:28px;padding:18px 38px;font:800 56px Inter;color:#16201B;transform:rotate(-3deg)">Τρίτη 22/12 · 10:00</div></div>`;
    }
    let frontSVG = '';
    if (t < 4.0) {
      const k = t < 0.05 ? 1 : 1 - seg(t, 3.6, 4.0);
      const sc = 1 + 0.18 * (1 - ease(seg(t, 0, 0.35))) + 0.03 * Math.sin(t * 9);
      frontSVG += `<g opacity="${k}" transform="translate(540 170) scale(${sc})"><text x="0" y="0" text-anchor="middle" font-family="Inter" font-weight="800" font-size="70" fill="#fff" stroke="#0B0B0B" stroke-width="8" paint-order="stroke">«Δωρεάν» δοκιμή</text><text x="0" y="120" text-anchor="middle" font-family="Inter" font-weight="800" font-size="130" fill="${C.orange}" stroke="#0B0B0B" stroke-width="10" paint-order="stroke">−13,99 €</text></g>`;
    }
    if (t > 23.0 && t < 24.6) {
      const k = seg(t, 23.0, 23.3) * (1 - seg(t, 24.3, 24.6));
      frontSVG += `<g opacity="${k}" transform="translate(540 1660)"><text x="0" y="0" text-anchor="middle" font-family="Inter" font-weight="800" font-size="62" fill="${C.bright}" stroke="#0B0B0B" stroke-width="8" paint-order="stroke">✓ 13,99 € έμειναν στην τσέπη</text></g>`;
    }
    return { persons: [A, B], phone, pointer, frontHTML, frontSVG, dark: 0.5 * ps,
      cam: { s: 1.02, x: 560, y: 1000 }, end: { a: 25.1, line: 'Σου θυμίζει πριν σε χρεώσει.' } };
  }
  const sfx = [
    [0.0, 'error'], [0.05, 'cash'], ...taps.map((x) => [x.t, 'tap']),
    [7.6, 'pop'], [10.2, 'pop'], [14.7, 'pop'],
    [8.65, 'swipe'], [9.75, 'swipe'], [11.65, 'toggle'], [15.75, 'coin'], [17.0, 'pop'],
    [18.8, 'whoosh'], [19.75, 'blip2'], [23.0, 'shimmer'], [24.4, 'whoosh'], [25.1, 'chime'],
  ];
  window.REEL = { duration: 30.0, cues, frame, sfx };
})();
