// Reel 18 · «Ο αδιάκριτος» · απόκρυψη ποσών, κλείδωμα, χωρίς λογαριασμό
(function () {
  const { clamp, lerp, ease, seg, key, C, shoulderWorld, tapState } = H$;

  const cues = [{"a": 0.23, "b": 3.53, "text": "Ενενήντα τρία ευρώ; Σε συνδρομές;!", "who": "B", "marks": [[0.23, 0], [0.737, 9], [0.79, 9], [1.03, 14], [1.11, 14], [1.79, 20], [2.15, 20], [2.23, 23], [2.27, 23], [3.27, 35]]}, {"a": 3.58, "b": 6.81, "text": "Τις συνδρομές μου. Στο Τσεπάκι.", "who": "A", "marks": [[3.58, 0], [3.7, 4], [3.74, 4], [4.3, 14], [4.38, 14], [4.9, 19], [5.34, 19], [5.5, 23], [5.54, 23], [6.46, 32]]}, {"a": 6.86, "b": 8.41, "text": "Για να ξαναδώ…", "who": "B", "marks": [[6.86, 0], [6.98, 4], [7.02, 4], [7.1, 7], [7.18, 7], [8.06, 15]]}, {"a": 8.76, "b": 11.67, "text": "Ένα πάτημα στο ματάκι…", "who": "A", "marks": [[8.76, 0], [9.0, 4], [9.16, 4], [9.64, 11], [9.72, 11], [9.88, 15], [9.96, 15], [11.32, 23]]}, {"a": 12.07, "b": 14.27, "text": "…και δεν βλέπεις τίποτα.", "who": "A", "marks": [[12.069, 0], [12.16, 5], [12.24, 5], [12.4, 9], [12.44, 9], [12.88, 17], [12.96, 17], [13.92, 25]]}, {"a": 15.04, "b": 17.63, "text": "Θα το ανοίξω όταν φύγεις.", "who": "B", "marks": [[15.04, 0], [15.12, 3], [15.2, 3], [15.28, 6], [15.36, 6], [15.92, 13], [16.0, 13], [16.32, 18], [16.36, 18], [17.28, 26]]}, {"a": 17.98, "b": 21.29, "text": "Κλειδώνει με δακτυλικό. Καλή τύχη.", "who": "A", "marks": [[17.98, 0], [18.46, 10], [18.487, 10], [18.54, 13], [18.58, 13], [19.3, 24], [20.02, 24], [20.22, 29], [20.3, 29], [20.94, 35]]}, {"a": 22.88, "b": 26.11, "text": "Καλά. Θα τα δω από τον λογαριασμό σου.", "who": "B", "marks": [[22.88, 0], [23.52, 6], [24.144, 6], [24.2, 9], [24.24, 9], [24.32, 12], [24.36, 12], [24.48, 15], [24.507, 15], [24.6, 19], [24.64, 19], [24.72, 23], [24.747, 23], [25.2, 34], [25.28, 34], [25.76, 39]]}, {"a": 26.16, "b": 31.63, "text": "Ποιον λογαριασμό; Δεν έχει εγγραφή. Όλα μένουν στο κινητό μου.", "who": "A", "marks": [[26.16, 0], [26.48, 6], [26.56, 6], [27.6, 18], [28.08, 18], [28.2, 22], [28.24, 22], [28.453, 27], [28.48, 27], [29.28, 36], [29.68, 36], [29.88, 40], [29.92, 40], [30.24, 47], [30.28, 47], [30.4, 51], [30.44, 51], [30.8, 58], [30.88, 58], [31.28, 63]], "size": 52}, {"a": 31.88, "b": 34.87, "text": "…Οκ. Πώς το λένε αυτό;", "who": "B", "marks": [[31.88, 0], [32.6, 5], [33.288, 5], [33.4, 9], [33.44, 9], [33.52, 12], [33.56, 12], [33.8, 17], [33.84, 17], [34.52, 23]]}, {"a": 35.08, "b": 39.51, "text": "Τσεπάκι. Τα λεφτά σου, δική σου υπόθεση.", "who": "A", "marks": [[35.08, 0], [35.84, 9], [36.547, 9], [36.6, 12], [36.64, 12], [37.0, 18], [37.08, 18], [37.64, 23], [37.8, 23], [38.04, 28], [38.12, 28], [38.2, 32], [38.24, 32], [39.16, 41]], "y": 1440}];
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
    const ps = key(t, [[0, 1], [31.4, 1], [32.1, 0]]);
    const endTalk = t > 31.8;
    const hook = t < 3.4;
    const A = {
      id: 0, x: lerp(400, 150, ps), y: lerp(1580, 1840, ps), s: lerp(1.1, 0.95, ps), shirt: C.blue,
      talk: talking(t, 'A'), look: ps > 0.5 ? 1 : 0,
      eyes: ps > 0.5 ? 'open' : (t > 6.2 && t < 8.6) ? 'side' : endTalk ? 'happy' : 'calm',
      mouth: (t > 12.0 && t < 14.6) || (t > 21.0 && t < 22.8) ? 'smirk' : endTalk ? 'smile' : 'flat',
      brows: t > 17.9 && t < 22.8 ? 'sly' : 'calm',
    };
    if (A.eyes === 'side') A.look = 1;
    // ο φίλος: πορτοκαλί μπλούζα, μαύρα μαλλιά
    const lean = 0;
    const peek = key(t, [[0, 1], [3.2, 1], [3.8, 0], [6.5, 0], [6.9, 1], [8.1, 1], [8.6, 0]]);
    const B = {
      id: 3, x: lerp(lerp(770, 690, lean), 960, ps), y: lerp(1580, 1840, ps), s: lerp(1.1, 0.95, ps), shirt: C.orange, hair: '#2B2420',
      talk: talking(t, 'B'), look: -1,
      eyes: ps > 0.5 ? ((t > 21.9 && t < 22.9) || hook ? 'wide' : t > 31.8 ? 'calm' : 'open') : 'calm',
      mouth: hook && !talking(t, 'B') ? 'o' : t > 22.0 && t < 22.8 ? 'o' : t > 14.8 && t < 17.6 ? 'smirk' : t > 31.8 ? 'wavy' : 'flat',
      brows: hook ? 'up' : t > 14.8 && t < 17.6 ? 'sly' : t > 12.0 && t < 14.6 ? 'angry' : t > 22 && t < 26 ? 'up' : 'calm',
      tilt: -10 - 10 * peek + (t > 31.8 ? -6 : 0),
    };
    if (B.eyes === 'side') B.look = -1;

    let phone = null;
    if (ps > 0.01) {
      const hand = [A.x + 100 * A.s, A.y - 260 * A.s];
      const k = 1 - ease(seg(t, 31.4, 32.1));
      const pop = 1 + 0.06 * (1 - ease(seg(t, 0, 0.5)));
      const hk = 1 - ease(seg(t, 3.2, 3.9));
      phone = { x: lerp(hand[0], 540, k), y: lerp(hand[1], 800 + 70 * hk, k), s: lerp(0.12, 1.36 - 0.1 * hk, k) * pop, rot: lerp(-14, 0, k), op: clamp(k * 3) };
      const hidden = t >= 10.85;
      const home = { total: 92.95, paid: 2.99, subs: SUBS, count: 6, hidden, eyePress: t >= 10.8 && t < 11.0 };
      const set = { lock: t >= 19.65, lockPress: t >= 19.6 && t < 19.8, hide: hidden, privacyGlow: Math.max(0, Math.sin(clamp((t - 26.6) / 4.6) * Math.PI)) };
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
    // hook: το ποσό μεγάλο πάνω από το κινητό, από το πρώτο καρέ
    if (t < 3.6) {
      const k = (t < 0.05 ? 1 : 1 - seg(t, 3.2, 3.6));
      const sc = 1 + 0.18 * (1 - ease(seg(t, 0, 0.35))) + 0.03 * Math.sin(t * 9);
      frontSVG += `<g opacity="${k}" transform="translate(540 200) scale(${sc})"><text x="0" y="0" text-anchor="middle" font-family="Inter" font-weight="800" font-size="120" fill="${C.orange}" stroke="#0B0B0B" stroke-width="10" paint-order="stroke">92,95 €</text><text x="0" y="62" text-anchor="middle" font-family="Inter" font-weight="800" font-size="50" fill="#fff" stroke="#0B0B0B" stroke-width="8" paint-order="stroke">τον μήνα σε συνδρομές</text></g>`;
    }
    return {
      persons: [A, B], phone, pointer, frontSVG,
      dark: 0.5 * ps,
      cam: { s: 1.02, x: 560, y: 1000 },
      end: { a: 34.8, line: 'Τα λεφτά σου, δική σου υπόθεση.' },
    };
  }

  const sfx = [
    [0.0, 'cash'], [0.05, 'pop'],
    ...taps.map((x) => [x.t, 'tap']), [10.85, 'blip2'], [12.0, 'boing'],
    [18.85, 'swipe'], [19.65, 'toggle'], [20.55, 'lock'],
    [21.9, 'error'], [25.95, 'unlock'], [26.25, 'swipe'], [26.7, 'shimmer'],
    [31.5, 'whoosh'], [33.0, 'sad'], [34.8, 'chime'],
  ];
  window.REEL = { duration: 40.0, cues, frame, sfx };
})();
