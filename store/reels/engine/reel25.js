// Reel 25 · Οδηγός #6 · «Η χρονιά σου σε συνδρομές» (στυλ v2, Pro χωρίς τιμή)
(function () {
  const { clamp, lerp, ease, seg } = H$;
  const V = () => window.V2;
  const SUB = {
    netflix: { logo: 'netflix', name: 'Netflix', price: 13.99, date: 'Πέμπτη 7/1' },
    spotify: { logo: 'spotify', name: 'Spotify', price: 11.99, date: 'Τρίτη 12/1' },
    gym: { logo: 'gym', name: 'Γυμναστήριο', price: 35.0, date: 'Παρασκευή 15/1' },
    icloud: { logo: 'icloud', name: 'iCloud+', price: 2.99, date: 'Παρασκευή 15/1' },
  };
  const homeSt = { total: 63.97, paid: 63.97, monthLabel: 'Δεκέμβριος 2026', subs: [SUB.netflix, SUB.spotify, SUB.gym, SUB.icloud], count: 7 };
  const YEAR = 811.93;
  const fx = (v) => v.toFixed(2).replace('.', ',') + ' €';
  const hasDOM = typeof document !== 'undefined';
  if (typeof SCREENS !== 'undefined') {
    // Ιστορικό με την κάρτα «Η χρονιά σου σε συνδρομές», όπως στην εφαρμογή
    SCREENS.history25 = function (st) {
      return `<div style="position:absolute;inset:0;background:${C.bg}">${statusBar()}
      <div style="padding:6px 20px">
        <div style="${F(600, 26, C.text, 'letter-spacing:-0.5px')}">Ιστορικό</div>
        <div style="margin-top:12px;background:${C.surface};border-radius:24px;padding:16px">
          <div style="${F(500, 12, C.muted)}">Πλήρωσες φέτος</div>
          <div style="${F(600, 34, C.text, 'letter-spacing:-1px')}">${fx(YEAR)}</div>
          <div style="display:flex;gap:8px;margin-top:10px"><div style="flex:1;background:${C.raised};border-radius:16px;padding:9px 12px"><div style="${F(400, 10.5, C.muted)}">Χρεώσεις</div><div style="${F(600, 14)}">64</div></div>
          <div style="flex:1;background:${C.raised};border-radius:16px;padding:9px 12px"><div style="${F(400, 10.5, C.muted)}">Μέσος όρος / μήνα</div><div style="${F(600, 14)}">67,66 €</div></div></div>
        </div>
        <div style="margin-top:12px;background:${C.surface};border-radius:20px;padding:12px 14px;display:flex;gap:10px;align-items:center"><span style="width:30px;height:30px;border-radius:15px;background:rgba(76,195,138,0.15);display:flex;align-items:center;justify-content:center">${ic.shield(C.bright, 16)}</span><div><div style="${F(500, 13)}">Γλίτωσες 167,88 € φέτος</div><div style="${F(400, 11, C.muted)}">Όσα θα έδινες για όσες ακύρωσες</div></div></div>
        <div data-id="wr-entry" style="margin-top:12px;border-radius:22px;padding:2px;background:linear-gradient(135deg,#8B3DFF,#3BA6FF);${st.press ? 'transform:scale(0.97)' : ''};box-shadow:0 0 0 ${st.glow ? 4 : 0}px rgba(139,61,255,0.45)">
          <div style="border-radius:20px;background:linear-gradient(135deg,rgba(91,33,182,0.95),rgba(29,78,216,0.85));padding:14px 16px;display:flex;align-items:center;gap:10px">
            <div style="flex:1"><div style="${F(600, 11.5, 'rgba(255,255,255,0.75)')}">2026</div><div style="${F(700, 16, '#fff')};margin-top:2px">Η χρονιά σου σε συνδρομές</div>
            <div style="${F(400, 11.5, 'rgba(255,255,255,0.8)')};margin-top:4px;line-height:1.35">Πόσα έδωσες, η αγαπημένη σου, ο πιο ακριβός μήνας. Έτοιμο για κοινοποίηση.</div></div>
            <svg width="20" height="20" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div>
        <div style="${F(600, 14)};margin:16px 0 8px">Ανά μήνα</div>
        <div style="background:${C.surface};border-radius:24px;height:120px"></div>
      </div>${tabBar('clock')}</div>`;
    };
    // «Η χρονιά σου»: story με ετικέτες της εφαρμογής (wrapped.tsx)
    const BG = [['#1F6F54', '#0B2E22'], ['#5B21B6', '#1E1033'], ['#0F766E', '#0A2523'], ['#7C3AED', '#14101F']];
    const PROG = [0, 1, 2, 6];
    SCREENS.wrapped = function (st) {
      const i = st.slide || 0, k = st.k ?? 1;
      const [a, b] = BG[i];
      const bars = Array.from({ length: 7 }, (_, j) => `<div style="flex:1;height:3px;border-radius:2px;background:rgba(255,255,255,${j <= PROG[i] ? 0.95 : 0.3})"></div>`).join('');
      const soft = (txt, sz = 15) => `<div style="${F(500, sz, 'rgba(255,255,255,0.78)')};text-align:center;line-height:1.35">${txt}</div>`;
      let body = '';
      if (i === 0) body = `<img src="icon.png" style="width:72px;height:72px;border-radius:20px;transform:scale(${0.6 + 0.4 * k})">${soft('Η χρονιά σου σε συνδρομές')}<div style="${F(700, 44, '#fff', 'letter-spacing:-1px')}">Το 2026 σου</div>${soft('Πάτα δεξιά για συνέχεια', 13)}`;
      if (i === 1) body = `${soft('Φέτος έδωσες σε συνδρομές')}<div style="${F(700, 52, '#fff', 'letter-spacing:-1.5px')}">${fx(YEAR * ease(clamp(st.count ?? 1)))}</div>${soft('σε 64 χρεώσεις, δηλαδή περίπου 2,22 € τη μέρα.', 14)}`;
      if (i === 2) body = `${soft('Εκεί έδωσες τα περισσότερα')}<div style="transform:scale(${0.6 + 0.4 * k})">${logo('spotify', 88)}</div><div style="${F(700, 32, '#fff')}">Spotify</div>${soft('143,88 € σε 12 χρεώσεις.', 14)}`;
      if (i === 3) {
        const row = (l, v, last) => `<div style="display:flex;justify-content:space-between;padding:9px 0;${last ? '' : 'border-bottom:1px solid rgba(255,255,255,0.14)'}"><span style="${F(400, 12.5, 'rgba(255,255,255,0.8)')}">${l}</span><span style="${F(700, 13, '#fff')}">${v}</span></div>`;
        body = `<div style="width:286px;border-radius:26px;padding:18px 18px 12px;background:linear-gradient(160deg,#5B2BC9,#8B3DFF);box-shadow:0 20px 40px rgba(0,0,0,0.4)">
          <div style="display:flex;align-items:center;gap:8px"><img src="icon.png" style="width:24px;height:24px;border-radius:7px"><span style="${F(600, 12.5, '#fff')}">Τσεπάκι</span></div>
          <div style="${F(700, 22, '#fff', 'letter-spacing:-0.5px')};margin:12px 0 6px;line-height:1.15">Το 2026 μου σε συνδρομές</div>
          ${row('Σύνολο', fx(YEAR))}${row('Η αγαπημένη μου', 'Spotify')}${row('Κατηγορία της χρονιάς', 'Streaming')}${row('Ενεργές συνδρομές', '7')}${row('Γλίτωσα', '167,88 €', 1)}</div>
          <div data-id="wr-share" style="margin-top:18px;height:46px;padding:0 26px;border-radius:23px;background:#fff;display:flex;align-items:center;gap:8px;${F(700, 14, '#14101F')};${st.sharePress ? 'transform:scale(0.94)' : ''}">
            <svg width="16" height="16" viewBox="0 0 24 24"><path d="M12 3v12M7 8l5-5 5 5M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" fill="none" stroke="#14101F" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>Μοιράσου το</div>`;
      }
      return `<div style="position:absolute;inset:0;background:linear-gradient(180deg,${a},${b})">${statusBar()}
        <div style="position:absolute;left:16px;right:16px;top:42px;display:flex;gap:4px">${bars}</div>
        <div style="position:absolute;right:16px;top:56px;${F(500, 20, '#fff')}">✕</div>
        <div data-id="wr-next" style="position:absolute;right:0;top:120px;width:120px;height:520px"></div>
        <div style="position:absolute;left:24px;right:24px;top:0;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;opacity:${0.3 + 0.7 * k};transform:translateY(${(1 - k) * 14}px)">${body}</div></div>`;
    };
  }
  function wrSt(t) {
    const cuts = [12.15, 13.2, 15.6, 17.25];
    let i = 0; cuts.forEach((c, j) => { if (t >= c) i = j; });
    return { slide: i, k: ease(seg(t, cuts[i], cuts[i] + 0.35)), count: seg(t, 13.3, 14.4), sharePress: t >= 18.0 && t < 18.25 };
  }
  if (window.CUES) { window.CUES[0].hide = 1; window.CUES[1].hide = 1; window.CUES[6].hide = 1; }
  function frame(t) {
    const { K, slam, big, block, sticker, tag, back } = V();
    const L = [];
    let bg = K.green, gridC = '255,255,255', gridOp = 0.07, ph = null, taps = [], stp = null;
    if (t < 4.8) {
      L.push(tag('ΤΣΕΠΑΚΙ · ΟΔΗΓΟΣ #6', true));
      L.push(slam(t, 0.15, big('ΤΟ 2026', 200, K.cream), { y: 290 }));
      L.push(slam(t, 0.75, big('ΕΔΩΣΕΣ', 180, K.bright), { y: 500 }));
      L.push(slam(t, 1.45, block('811,93 €', 170, K.cream), { y: 720, rot: -3 }));
      L.push(slam(t, 2.0, big('ΣΕ ΣΥΝΔΡΟΜΕΣ.', 118, K.cream), { y: 1010 }));
      L.push(slam(t, 2.8, block('ΤΟ ΗΞΕΡΕΣ;', 120, K.bright), { y: 1190, x: 300, rot: 4 }));
      L.push(slam(t, 0.9, sticker('🧾', K.cream, 70), { y: 300, x: 850, rot: 10 }));
      L.push(slam(t, -0.2, sticker('811,93 € ΤΟ 2026', K.cream, 64), { y: 1680, rot: -3 }));
    } else if (t < 7.85) {
      bg = K.bright; gridC = '0,0,0';
      L.push(tag('ΤΣΕΠΑΚΙ · ΟΔΗΓΟΣ #6'));
      L.push(slam(t, 4.9, big('ΔΕΣ ΤΗ', 170), { y: 260 }));
      L.push(slam(t, 5.3, big('ΧΡΟΝΙΑ ΣΟΥ', 150), { y: 430 }));
      L.push(slam(t, 6.0, block('ΣΕ 3 ΒΗΜΑΤΑ.', 130, K.cream), { y: 600, rot: -2 }));
      L.push(slam(t, 6.5, sticker('ΜΕ ΤΟ PRO', K.ink, 56, K.cream), { y: 900, x: 600, rot: 6 }));
      const k = ease(seg(t, 6.9, 7.85));
      if (k > 0) ph = { x: 540, y: lerp(2600, 1000, k), s: 1.45, rot: lerp(8, 0, k), screen: 'home', st: homeSt };
    } else if (t < 19.3) {
      bg = K.cream; gridC = '0,0,0';
      ph = { x: 540, y: 1000, s: 1.45, screen: 'home', st: homeSt };
      const hst = { press: t >= 11.75 && t < 11.95, glow: t > 10.6 && t < 12.0 };
      if (t >= 9.4 && t < 9.8) { ph.screen2 = 'history25'; ph.st2 = hst; ph.mix = ease(seg(t, 9.4, 9.8)); }
      if (t >= 9.8) { ph.screen = 'history25'; ph.st = hst; }
      if (t >= 11.95 && t < 12.35) { ph.screen2 = 'wrapped'; ph.st2 = wrSt(t); ph.mix = ease(seg(t, 11.95, 12.35)); }
      if (t >= 12.35) { ph.screen = 'wrapped'; ph.st = wrSt(t); ph.screen2 = null; ph.mix = 0; }
      taps = [{ target: 'tab-clock', k: seg(t, 8.85, 9.65) }, { target: 'wr-entry', k: seg(t, 11.4, 12.2) },
        { target: 'wr-next', k: seg(t, 12.75, 13.45) }, { target: 'wr-next', k: seg(t, 15.15, 15.85) }, { target: 'wr-next', k: seg(t, 16.8, 17.5) },
        { target: 'wr-share', k: seg(t, 17.65, 18.45) }];
      stp = [{ a: 7.9, b: 10.45, n: 1, text: 'Πάτα «Ιστορικό»' }, { a: 10.5, b: 14.05, n: 2, text: 'Άνοιξε «Η χρονιά σου»' }, { a: 14.1, b: 19.2, n: 3, text: 'Δες και μοιράσου το' }].find((s) => t >= s.a && t < s.b);
      if (t > 15.9 && t < 17.2) {
        const k = back(seg(t, 15.9, 16.25)), o = 1 - seg(t, 16.95, 17.2);
        L.push(`<div style="position:absolute;right:40px;top:1290px;opacity:${o};transform:scale(${k}) rotate(5deg)">${sticker('Η ΑΓΑΠΗΜΕΝΗ ΣΟΥ 🎧', K.bright, 54)}</div>`);
      }
      if (t > 18.3 && t < 19.3) {
        const k = back(seg(t, 18.3, 18.6)), o = 1 - seg(t, 19.05, 19.3);
        L.push(`<div style="position:absolute;left:0;right:0;top:1290px;display:flex;justify-content:center;opacity:${o};transform:scale(${k}) rotate(-4deg)">${sticker('ΕΤΟΙΜΟ ΓΙΑ STORY 📲', K.bright, 64)}</div>`);
      }
    } else if (t < 24.0) {
      const v = YEAR * ease(seg(t, 19.5, 20.9));
      L.push(slam(t, 19.45, block(fx(v), 170, K.bright), { y: 380, rot: -2 }));
      L.push(slam(t, 21.8, big('ΤΟΥ ΧΡΟΝΟΥ,', 150, K.cream), { y: 720 }));
      L.push(slam(t, 22.6, block('ΜΕ ΣΧΕΔΙΟ.', 140, K.cream), { y: 920, rot: 3 }));
      L.push(slam(t, 23.0, sticker('🎯', K.cream, 70), { y: 1250, x: 780, rot: -8 }));
    }
    return { bg, gridC, gridOp, phone: ph, taps, layers: L, step: stp, end: { a: 24.0 } };
  }
  const sfx = [
    [0.15, 'boom'], [0.75, 'pop'], [0.9, 'pop'], [1.45, 'boom'], [2.0, 'pop'], [2.8, 'boom'], [4.8, 'whoosh'], [4.9, 'pop'], [5.3, 'pop'], [6.0, 'boom'], [6.5, 'pop'], [7.0, 'whoosh'],
    [7.9, 'pop'], [9.25, 'tap'], [9.5, 'swipe'], [10.5, 'pop'], [11.8, 'tap'], [12.0, 'shimmer'], [13.1, 'tap'], [13.3, 'cash'], [14.1, 'pop'], [15.5, 'tap'], [15.9, 'pop'], [17.15, 'tap'], [18.05, 'tap'], [18.3, 'coin'],
    [19.3, 'whoosh'], [19.45, 'boom'], [20.9, 'cash'], [21.8, 'pop'], [22.6, 'boom'], [23.0, 'pop'], [24.0, 'whoosh'], [24.6, 'chime'],
  ];
  window.REEL = { duration: 27.3, get cues() { return window.CUES; }, frame, sfx };
})();
