// Reel 18 · «Ο αδιάκριτος» · απόκρυψη ποσών, κλείδωμα, χωρίς λογαριασμό
(function () {
  const { clamp, lerp, ease, seg, key, C, shoulderWorld, tapState } = H$;

  const cues = [
    { a: 0.5, b: 2.6, text: 'Τι κοιτάς εκεί;', who: 'B' },
    { a: 3.0, b: 5.8, text: 'Τις συνδρομές μου. Στο Τσεπάκι.', who: 'A' },
    { a: 6.2, b: 8.4, text: 'Για να δω… Πόσα δίνεις;', who: 'B' },
    { a: 8.9, b: 11.6, text: 'Ένα πάτημα στο ματάκι…', who: 'A' },
    { a: 12.0, b: 14.2, text: '…και δεν βλέπεις τίποτα.', who: 'A' },
    { a: 14.8, b: 17.4, text: 'Θα το ανοίξω όταν φύγεις.', who: 'B' },
    { a: 17.9, b: 21.0, text: 'Κλειδώνει με δακτυλικό. Καλή τύχη.', who: 'A' },
    { a: 22.8, b: 25.6, text: 'Καλά. Θα τα δω από τον λογαριασμό σου.', who: 'B' },
    { a: 26.0, b: 29.6, text: 'Ποιον λογαριασμό; Δεν έχει εγγραφή. Όλα μένουν στο κινητό μου.', who: 'A', size: 52 },
    { a: 30.0, b: 31.6, text: '…Καλό.', who: 'B' },
    { a: 32.4, b: 35.6, text: 'Τσεπάκι. Τα λεφτά σου, δική σου υπόθεση.', who: 'A', y: 1440 },
  ];
  const talking = (t, who) => cues.some((c) => c.who === who && t >= c.a && t <= c.b - 0.15);

  const taps = [
    { t: 10.8, target: 'eye', who: 'A' },
    { t: 18.6, target: 'tab-gear', who: 'A' },
    { t: 19.6, target: 'tog-lock', who: 'A', lead: 0.45 },
    { t: 21.7, target: 'finger', who: 'B', lead: 0.7, hold: 0.5 },
    { t: 25.9, target: 'finger', who: 'A', lead: 0.6 },
  ];

  const SUBS = [
    { logo: 'youtube', name: 'YouTube Premium', price: 10.99, date: 'Πέμπτη 10/12', when: 'σε 2 μέρες' },
    { logo: 'spotify', name: 'Spotify', price: 8.99, date: 'Παρασκευή 18/12' },
    { logo: 'netflix', name: 'Netflix', price: 13.99, date: 'Τετάρτη 23/12' },
    { logo: 'disney', name: 'Disney+', price: 10.99, date: 'Τετάρτη 23/12' },
  ];

  function frame(t) {
    const ps = key(t, [[8.5, 0], [9.5, 1], [29.6, 1], [30.3, 0]]);
    const endTalk = t > 30.0;
    const A = {
      id: 0, x: lerp(400, 150, ps), y: lerp(1580, 1840, ps), s: lerp(1.1, 0.95, ps), shirt: C.blue,
      talk: talking(t, 'A'), look: ps > 0.5 ? 1 : 0,
      eyes: ps > 0.5 ? 'open' : (t > 6.2 && t < 8.6) ? 'side' : endTalk ? 'happy' : 'calm',
      mouth: (t > 12.0 && t < 14.6) || (t > 21.0 && t < 22.8) ? 'smirk' : endTalk ? 'smile' : 'flat',
      brows: t > 17.9 && t < 22.8 ? 'sly' : 'calm',
    };
    if (A.eyes === 'side') A.look = 1;
    // ο φίλος: πορτοκαλί μπλούζα, μαύρα μαλλιά
    const lean = key(t, [[6.0, 0], [6.8, 1], [8.4, 1], [9.0, 0]]);
    const B = {
      id: 3, x: lerp(lerp(770, 690, lean), 960, ps), y: lerp(1580, 1840, ps), s: lerp(1.1, 0.95, ps), shirt: C.orange, hair: '#2B2420',
      talk: talking(t, 'B'), look: -1,
      eyes: ps > 0.5 ? (t > 21.9 && t < 22.9 ? 'wide' : 'open') : (t > 30.0 ? 'calm' : t > 14.8 && t < 17.4 ? 'side' : 'open'),
      mouth: t > 22.0 && t < 22.8 ? 'o' : t > 14.8 && t < 17.6 ? 'smirk' : t > 30 ? 'wavy' : 'flat',
      brows: t > 14.8 && t < 17.6 ? 'sly' : t > 12.0 && t < 14.6 ? 'angry' : t > 22 && t < 26 ? 'up' : 'calm',
      tilt: lerp(-14 * lean, -10, ps) + (t > 30 ? -6 : 0),
    };
    if (B.eyes === 'side') B.look = -1;

    let phone = null;
    if (ps > 0.01) {
      const hand = [A.x + 100 * A.s, A.y - 260 * A.s];
      const k = ease(seg(t, 8.5, 9.5)) * (1 - ease(seg(t, 29.6, 30.3)));
      phone = { x: lerp(hand[0], 540, k), y: lerp(hand[1], 800, k), s: lerp(0.12, 1.36, k), rot: lerp(-14, 0, k), op: clamp(k * 3) };
      const hidden = t >= 10.85;
      const home = { total: 92.95, paid: 2.99, subs: SUBS, count: 6, hidden, eyePress: t >= 10.8 && t < 11.0 };
      const set = { lock: t >= 19.65, lockPress: t >= 19.6 && t < 19.8, hide: hidden, privacyGlow: Math.max(0, Math.sin(clamp((t - 26.6) / 3.0) * Math.PI)) };
      const lock = { scan: t > 21.6 && t < 21.9 ? seg(t, 21.6, 21.9) : (t > 25.8 && t < 26.1 ? seg(t, 25.8, 26.1) : 0), fail: t > 21.9 && t < 24.6 ? seg(t, 21.9, 22.7) || 0.001 : 0, ok: t > 26.0 };
      if (t < 18.8) { phone.screen = 'home'; phone.st = home; }
      else if (t < 19.2) { phone.screen = 'home'; phone.st = home; phone.screen2 = 'settings'; phone.st2 = set; phone.mix = ease(seg(t, 18.8, 19.2)); }
      else if (t < 20.5) { phone.screen = 'settings'; phone.st = set; }
      else if (t < 20.9) { phone.screen = 'settings'; phone.st = set; phone.screen2 = 'lock'; phone.st2 = lock; phone.mix = ease(seg(t, 20.5, 20.9)); }
      else if (t < 26.2) { phone.screen = 'lock'; phone.st = lock; }
      else if (t < 26.6) { phone.screen = 'lock'; phone.st = lock; phone.screen2 = 'settings'; phone.st2 = set; phone.mix = ease(seg(t, 26.2, 26.6)); }
      else { phone.screen = 'settings'; phone.st = set; }
    }
    let pointer = null;
    if (phone && ps > 0.9) {
      const ts = tapState(t, taps);
      if (ts.on) {
        const tp = taps.find((x) => x.target === ts.target && t >= x.t - (x.lead ?? 0.6) && t <= x.t + 1.4);
        const who = tp ? tp.who : 'A';
        const from = who === 'B' ? shoulderWorld(t, B, -1) : shoulderWorld(t, A, 1);
        pointer = { ...ts, from, rest: [from[0] + (who === 'B' ? -90 : 90), from[1] - 60] };
      }
    }
    // ερωτηματικά πάνω από τον φίλο όταν βλέπει τελείες
    let frontSVG = '';
    if (t > 12.0 && t < 14.6) {
      const k = seg(t, 12.0, 12.4) * (1 - seg(t, 14.2, 14.6));
      frontSVG += `<text x="905" y="1110" font-family="Inter" font-weight="800" font-size="110" fill="${C.orange}" stroke="#0B0B0B" stroke-width="8" paint-order="stroke" opacity="${k}" transform="rotate(${Math.sin(t * 6) * 8} 930 1080)">?</text>`;
    }
    return {
      persons: [A, B], phone, pointer, frontSVG,
      dark: 0.5 * ps,
      cam: { s: 1.02 + 0.03 * seg(t, 0, 8.5), x: 560, y: 1000 },
      title: { a: 0.3, b: 8.4, text: 'Ο φίλος που κοιτάει πάντα την οθόνη σου', size: 62 },
      end: { a: 32.2, line: 'Τα λεφτά σου, δική σου υπόθεση.' },
    };
  }

  const sfx = [
    [0.3, 'whoosh'], [8.6, 'whoosh'],
    ...taps.map((x) => [x.t, 'tap']), [10.85, 'blip2'], [12.0, 'boing'],
    [18.85, 'swipe'], [19.65, 'toggle'], [20.55, 'lock'],
    [21.9, 'error'], [25.95, 'unlock'], [26.25, 'swipe'], [26.7, 'shimmer'],
    [29.7, 'whoosh'], [30.1, 'sad'], [32.2, 'chime'],
  ];
  window.REEL = { duration: 36.6, cues, frame, sfx };
})();
