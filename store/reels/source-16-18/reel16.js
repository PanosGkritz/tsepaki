// Reel 16 · «Κάνα δεκάρικο» · προσθήκη συνδρομής και σύνολο μήνα
(function () {
  const { clamp, lerp, ease, easeOut, back, seg, key, step, C, shoulderWorld, tapState, typed, count } = H$;

  const SUBS = {
    youtube: { logo: 'youtube', name: 'YouTube Premium', price: 10.99, date: 'Πέμπτη 10/12', when: 'σε 2 μέρες' },
    netflix: { logo: 'netflix', name: 'Netflix', price: 13.99, date: 'Τετάρτη 23/12' },
    spotify: { logo: 'spotify', name: 'Spotify', price: 8.99, date: 'Παρασκευή 18/12' },
    disney: { logo: 'disney', name: 'Disney+', price: 10.99, date: 'Τετάρτη 23/12' },
    gym: { logo: 'gym', name: 'Γυμναστήριο', price: 45.0, date: 'Πέμπτη 31/12' },
  };

  const cues = [
    { a: 0.5, b: 3.2, text: 'Ρώτα οποιονδήποτε πόσα δίνει σε συνδρομές.' },
    { a: 3.6, b: 6.0, text: 'Όλοι λένε το ίδιο: «Κάνα δεκάρικο».' },
    { a: 6.6, b: 9.2, text: 'Ας το μετρήσουμε. Πατάς το συν.' },
    { a: 9.8, b: 12.8, text: 'Γράφεις τι πληρώνεις. Υπάρχουν πάνω από 40 έτοιμες.' },
    { a: 13.3, b: 16.3, text: 'Διαλέγεις πακέτο. Οι τιμές είναι ήδη μέσα.' },
    { a: 16.8, b: 18.8, text: 'Και αποθήκευση.' },
    { a: 20.0, b: 23.2, text: 'Μετά τα υπόλοιπα. Spotify, Disney, γυμναστήριο…' },
    { a: 23.8, b: 26.4, text: '89,96 €. Τον μήνα.' },
    { a: 26.9, b: 29.6, text: 'Δηλαδή πάνω από 1.000 € τον χρόνο.' },
    { a: 30.4, b: 32.8, text: '«Κάνα δεκάρικο». Είπαμε.' },
    { a: 33.4, b: 36.6, text: 'Τσεπάκι. Μάθε πόσα πληρώνεις στ’ αλήθεια.', y: 1440 },
  ];
  const talking = (t) => cues.some((c) => t >= c.a && t <= c.b - 0.15);

  const taps = [
    { t: 8.6, target: 'tab-plus' },
    { t: 10.4, target: 'search' },
    { t: 12.6, target: 'cat-netflix' },
    { t: 14.8, target: 'plan-1' },
    { t: 17.4, target: 'save' },
  ];

  // πότε μπαίνει κάθε συνδρομή στην αρχική
  const adds = [['netflix', 18.5], ['spotify', 20.4], ['disney', 21.4], ['gym', 22.4]];

  function homeState(t) {
    const list = [SUBS.youtube];
    let total = 10.99, newIdx = -1, newK = 1;
    for (const [k, at] of adds) {
      if (t >= at) {
        list.push(SUBS[k]);
        const prev = total;
        total = count(t, at, at + 0.7, prev, prev + SUBS[k].price);
        newIdx = list.length - 1; newK = clamp((t - at) / 0.5);
      }
    }
    // ταξινόμηση κατά ημερομηνία όπως στην εφαρμογή
    const order = ['youtube', 'spotify', 'netflix', 'disney', 'gym'];
    const sorted = [...list].sort((a, b) => order.indexOf(a.logo) - order.indexOf(b.logo));
    const ni = newIdx >= 0 ? sorted.indexOf(list[newIdx]) : -1;
    return { total, subs: sorted, newIdx: ni, newK, paid: 0, yearly: t >= 27.0 ? count(t, 27.0, 28.0, 0, 1079.52) : null, yearlyK: seg(t, 26.9, 27.2) };
  }

  function frame(t) {
    // ps: 0 = πλάνο ομιλίας, 1 = πλάνο κινητού
    const ps = key(t, [[6.0, 0], [7.1, 1], [29.7, 1], [30.5, 0]]);
    const shocked = t >= 30.2 && t < 33.4;
    const A = {
      id: 0, x: lerp(540, 150, ps), y: lerp(1560, 1840, ps), s: lerp(1.15, 0.95, ps), shirt: C.blue,
      talk: talking(t) && !(t > 23.6 && t < 30.2),
      eyes: shocked ? 'calm' : ps > 0.5 ? 'open' : t > 3.6 && t < 6.0 ? 'happy' : 'calm',
      look: ps > 0.5 ? 1 : 0,
      mouth: shocked ? 'wavy' : t > 3.6 && t < 6.2 ? 'smile' : 'flat',
      brows: shocked ? 'up' : t > 3.6 && t < 6.2 ? 'sly' : 'calm',
      sweat: shocked,
      tilt: t > 3.6 && t < 6.0 ? -6 : shocked ? 4 : 0,
    };
    // χειρονομία «κάνα δεκάρικο»: σηκώνει το χέρι αδιάφορα
    if (t > 3.6 && t < 6.2 && ps < 0.1) {
      const k = ease(seg(t, 3.6, 4.0)) * (1 - ease(seg(t, 5.8, 6.2)));
      A.armL = [lerp(-88, -150, k), lerp(-210, -470, k) + Math.sin(t * 9) * 8 * k];
    }
    // στο πλάνο ομιλίας του τέλους: χέρια στη μέση
    if (shocked) { A.armL = [-70, -300]; A.armR = [70, -300]; }

    // κινητό
    let phone = null;
    if (ps > 0.01) {
      const zoom = key(t, [[23.4, 0], [24.2, 1], [29.2, 1], [29.8, 0]]);
      const hand = [A.x + 100 * A.s, A.y - 260 * A.s];
      const k = ease(seg(t, 6.0, 7.1)) * (1 - ease(seg(t, 29.7, 30.5)));
      phone = {
        x: lerp(hand[0], 540, k), y: lerp(hand[1], lerp(800, 1100, zoom), k),
        s: lerp(0.12, lerp(1.36, 1.95, zoom), k), rot: lerp(-14, 0, k), op: clamp(k * 3),
        screen: 'home', st: homeState(t),
      };
      // αρχική → κατάλογος → φόρμα → αρχική
      if (t >= 8.8 && t < 13.2) {
        const q = t >= 10.9 ? typed(t, 10.9, 'Net', 0.3) : '';
        const cat = { query: q, focus: t >= 10.4, caret: Math.floor(t * 2.5) % 2 === 0, pressIdx: t >= 12.6 && t < 12.85 ? 0 : -1 };
        phone.screen = 'home'; phone.st = homeState(t); phone.screen2 = 'catalog'; phone.st2 = cat; phone.mix = ease(seg(t, 8.8, 9.2));
        if (t >= 9.2) { phone.screen = 'catalog'; phone.st = cat; phone.screen2 = null; phone.mix = 0; }
        if (t >= 12.8) { phone.screen2 = 'form'; phone.st2 = formState(t); phone.mix = ease(seg(t, 12.8, 13.2)); }
      } else if (t >= 13.2 && t < 18.2) {
        phone.screen = 'form'; phone.st = formState(t);
      }
      if (t >= 17.5 && t < 19.2) phone.coin = seg(t, 17.5, 19.2);
      // φλασάκι γρήγορης προσθήκης
      phone.ff = t > 20.2 && t < 23.0;
    }
    function formState(t) {
      const sel = t >= 14.8 ? 1 : -1;
      return { svc: { k: 'netflix', n: 'Netflix' }, plans: [['Βασικό', 7.99], ['Standard', 13.99], ['Premium', 19.99]], sel, press: t >= 14.8 && t < 15.0 ? 1 : -1, price: sel === 1 ? 13.99 : 0, savePress: t >= 17.4 && t < 17.6 };
    }

    // δείκτης από τον δεξί ώμο
    let pointer = null;
    if (phone && ps > 0.9) {
      const ts = tapState(t, taps);
      if (ts.on) {
        const from = shoulderWorld(t, A, 1);
        pointer = { ...ts, from, rest: [from[0] + 90, from[1] - 60] };
      }
    }

    // ετικέτα fast-forward
    let frontHTML = '';
    if (phone && phone.ff) {
      const k = seg(t, 20.2, 20.5) * (1 - seg(t, 22.7, 23.0));
      frontHTML += `<div style="position:absolute;left:120px;top:250px;opacity:${k};background:${C.cream};color:#16201B;font:700 34px Inter;padding:10px 22px;border-radius:99px;transform:rotate(-6deg)">▸▸ x3</div>`;
    }

    // σοκ: λάμπα τρεμοπαίζει
    return {
      room: { flicker: t > 30.4 && t < 31.6 },
      persons: [A],
      phone, pointer, frontHTML,
      dark: 0.5 * ps,
      cam: { s: 1 + 0.04 * seg(t, 0, 6) + (shocked ? 0.12 * ease(seg(t, 30.2, 30.6)) : 0), x: 540, y: shocked ? 1100 : 960 },
      title: { a: 0.3, b: 6.0, text: 'Πόσα δίνεις σε συνδρομές;' },
      end: { a: 33.2, line: 'Μάθε πόσα πληρώνεις στ’ αλήθεια.' },
    };
  }

  const sfx = [
    [0.3, 'whoosh'], [6.1, 'whoosh'],
    ...taps.map((x) => [x.t, 'tap']),
    [8.85, 'swipe'], [10.9, 'key'], [11.2, 'key'], [11.5, 'key'], [12.85, 'swipe'],
    [17.55, 'coin'], [18.3, 'pop'],
    [20.4, 'pop'], [21.4, 'pop'], [22.4, 'pop'],
    [23.5, 'whoosh'], [24.0, 'boom'], [27.0, 'cash'],
    [29.7, 'whoosh'], [30.4, 'flicker'], [33.2, 'chime'],
  ];

  window.REEL = { duration: 37.6, cues, frame, sfx };
})();
