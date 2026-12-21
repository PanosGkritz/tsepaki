// Reel 23 · Οδηγός #4 · «Τι φεύγει τον Ιανουάριο;» (στυλ v2)
(function () {
  const { clamp, lerp, ease, seg } = H$;
  const V = () => window.V2;
  const SUB = {
    netflix: { logo: 'netflix', name: 'Netflix', price: 13.99, date: 'Πέμπτη 7/1' },
    spotify: { logo: 'spotify', name: 'Spotify', price: 11.99, date: 'Τρίτη 12/1' },
    gym: { logo: 'gym', name: 'Γυμναστήριο', price: 35.0, date: 'Θα χρεωθεί σε 3 εβδομάδες' },
    icloud: { logo: 'icloud', name: 'iCloud+', price: 2.99, date: 'Θα χρεωθεί σε 3 εβδομάδες' },
    disney: { logo: 'disney', name: 'Disney+', price: 9.99, date: 'Τρίτη 26/1' },
  };
  const TOTAL = 73.96;
  const homeSt = { total: TOTAL, paid: 0, monthLabel: 'Ιανουάριος 2027', subs: [SUB.netflix, SUB.spotify, SUB.gym, SUB.icloud], count: 5 };
  const dots = { 7: ['#E50914'], 12: ['#1ED760'], 15: ['#F5A35C', '#3B8BEB'], 26: ['#113CCF'] };
  function calSt(t) {
    const sel = t >= 12.45 ? 15 : 0;
    return { first: 4, today: 0, monthLabel: 'Ιανουάριος 2027', dots, sel, selLabel: 'Παρασκευή 15/1, 2 χρεώσεις',
      list: sel ? [SUB.gym, SUB.icloud] : [], listK: ease(seg(t, 12.5, 12.9)), monthTotal: TOTAL, paid: 0,
      pulse: t > 12.45 && t < 12.9 ? { 15: Math.sin(seg(t, 12.45, 12.9) * Math.PI) } : null };
  }
  if (window.CUES) { window.CUES[0].hide = 1; window.CUES[1].hide = 1; window.CUES[6].hide = 1; }
  function frame(t) {
    const { K, slam, big, block, sticker, tag, back } = V();
    const L = [];
    let bg = K.green, gridC = '255,255,255', gridOp = 0.07, ph = null, taps = [], stp = null;
    if (t < 4.6) {
      L.push(tag('ΤΣΕΠΑΚΙ · ΟΔΗΓΟΣ #4', true));
      L.push(slam(t, 0.15, big('ΤΑ', 190, K.cream), { y: 300 }));
      L.push(slam(t, 0.45, big('ΧΡΙΣΤΟΥ-<br>ΓΕΝΝΑ', 190, K.cream), { y: 480 }));
      L.push(slam(t, 1.0, big('ΤΕΛΕΙΩΝΟΥΝ.', 140, K.bright), { y: 860 }));
      L.push(slam(t, 2.35, block('ΟΙ ΧΡΕΩΣΕΙΣ', 120, K.cream), { y: 1120, rot: -3 }));
      L.push(slam(t, 2.9, block('ΟΧΙ.', 200, K.bright), { y: 1320, x: 380, rot: 4 }));
      L.push(slam(t, 0.8, sticker('🎄', K.cream, 70), { y: 290, x: 830, rot: 10 }));
      L.push(slam(t, -0.2, sticker('73,96 €<br>ΦΕΥΓΟΥΝ ΤΟΝ ΓΕΝΑΡΗ', K.cream, 58), { y: 1660, rot: -3 }));
    } else if (t < 8.35) {
      bg = K.bright; gridC = '0,0,0';
      L.push(tag('ΤΣΕΠΑΚΙ · ΟΔΗΓΟΣ #4'));
      L.push(slam(t, 4.85, big('ΤΙ ΦΕΥΓΕΙ', 170), { y: 260 }));
      L.push(slam(t, 5.4, big('ΤΟΝ', 170), { y: 440 }));
      L.push(slam(t, 5.75, block('ΙΑΝΟΥΑΡΙΟ;', 150, K.cream), { y: 620, rot: -2 }));
      L.push(slam(t, 7.0, sticker('3 ΒΗΜΑΤΑ', K.ink, 60, K.cream), { y: 960, x: 560, rot: 6 }));
      const k = ease(seg(t, 7.4, 8.35));
      if (k > 0) ph = { x: 540, y: lerp(2600, 1000, k), s: 1.45, rot: lerp(8, 0, k), screen: 'home', st: homeSt };
    } else if (t < 19.6) {
      bg = K.cream; gridC = '0,0,0';
      const zoom = ease(seg(t, 15.5, 16.1)) * (1 - ease(seg(t, 18.9, 19.5)));
      ph = { x: 540, y: lerp(1000, 1390, zoom), s: lerp(1.45, 2.3, zoom), screen: 'home', st: homeSt };
      if (t >= 9.7) {
        const mix = ease(seg(t, 9.7, 10.1));
        ph.screen2 = 'calendar'; ph.st2 = calSt(t); ph.mix = mix;
        if (t >= 10.1) { ph.screen = 'calendar'; ph.st = calSt(t); ph.screen2 = null; ph.mix = 0; }
      }
      taps = [{ target: 'tab-cal', k: seg(t, 9.4, 10.2) }, { target: 'day-15', k: seg(t, 12.2, 13.0) }];
      stp = [{ a: 8.4, b: 11.1, n: 1, text: 'Άνοιξε το ημερολόγιο' }, { a: 11.2, b: 15.2, n: 2, text: 'Πάτα μια μέρα' }, { a: 15.3, b: 19.5, n: 3, text: 'Δες όλο τον μήνα' }].find((s) => t >= s.a && t < s.b);
      if (t > 16.1 && t < 19.3) {
        const k = back(seg(t, 16.1, 16.5)), o = 1 - seg(t, 19.0, 19.3);
        L.push(`<div style="position:absolute;left:0;right:0;top:1250px;display:flex;justify-content:center;opacity:${o};transform:scale(${k}) rotate(-4deg)">${sticker('ΙΑΝΟΥΑΡΙΟΣ: 73,96 €', K.bright, 70)}</div>`);
      }
      if (t > 12.9 && t < 15.2) {
        const k = back(seg(t, 12.9, 13.3)), o = 1 - seg(t, 14.9, 15.2);
        L.push(`<div style="position:absolute;right:40px;top:1290px;opacity:${o};transform:scale(${k}) rotate(5deg)">${sticker('15/1: 37,99 €', K.green, 56, '#fff')}</div>`);
      }
    } else if (t < 22.7) {
      L.push(slam(t, 19.85, big('ΙΑΝΟΥΑΡΙΟΣ', 150, K.cream), { y: 420 }));
      L.push(slam(t, 20.5, block('ΧΩΡΙΣ', 190, K.bright), { y: 650, rot: -3 }));
      L.push(slam(t, 21.0, big('ΕΚΠΛΗ-<br>ΞΕΙΣ.', 210, K.cream), { y: 960 }));
      L.push(slam(t, 21.3, sticker('😌', K.cream, 70), { y: 1500, x: 800, rot: -8 }));
    }
    return { bg, gridC, gridOp, phone: ph, taps, layers: L, step: stp, end: { a: 22.7 } };
  }
  const sfx = [
    [0.15, 'boom'], [0.45, 'pop'], [1.0, 'pop'], [2.35, 'boom'], [2.9, 'pop'], [4.6, 'whoosh'], [4.85, 'pop'], [5.4, 'pop'], [5.75, 'boom'], [7.0, 'pop'], [7.5, 'whoosh'],
    [8.4, 'pop'], [9.7, 'tap'], [10.0, 'swipe'], [11.2, 'pop'], [12.45, 'tap'], [12.9, 'blip'], [15.3, 'pop'], [15.6, 'whoosh'], [16.1, 'coin'],
    [19.6, 'whoosh'], [19.85, 'boom'], [20.5, 'pop'], [21.0, 'boom'], [22.7, 'whoosh'], [23.3, 'chime'],
  ];
  window.REEL = { duration: 26.0, get cues() { return window.CUES; }, frame, sfx };
})();
