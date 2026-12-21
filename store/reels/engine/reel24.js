// Reel 24 · Οδηγός #5 · «Κόψ' το σε 3 βήματα» (στυλ v2)
(function () {
  const { clamp, lerp, ease, seg } = H$;
  const V = () => window.V2;
  const SUB = {
    netflix: { logo: 'netflix', name: 'Netflix', price: 13.99, date: 'Πέμπτη 7/1' },
    spotify: { logo: 'spotify', name: 'Spotify', price: 11.99, date: 'Τρίτη 12/1' },
    gym: { logo: 'gym', name: 'Γυμναστήριο', price: 35.0, date: 'Παρασκευή 15/1' },
    icloud: { logo: 'icloud', name: 'iCloud+', price: 2.99, date: 'Παρασκευή 15/1' },
  };
  // Αρχική με την κάρτα «Το χρησιμοποιείς ακόμα;» και τον διάλογο επιβεβαίωσης, όπως στην εφαρμογή
  if (typeof SCREENS !== "undefined") SCREENS.review = function (st) {
    const gone = st.gone || 0;
    const subs = gone >= 1 ? [SUB.spotify, SUB.gym, SUB.icloud] : [SUB.netflix, SUB.spotify, SUB.gym, SUB.icloud];
    const total = 63.97 - 13.99 * ease(clamp(gone));
    const home = screenHome({ total, paid: 0, monthLabel: 'Ιανουάριος 2027', subs, count: gone >= 1 ? 3 : 4 });
    const ck = st.cardK ?? 1, cardOut = 1 - ease(clamp(gone * 1.5));
    const card = `<div style="position:absolute;left:14px;right:14px;top:${322 + (1 - ck) * 30}px;opacity:${ck * cardOut};transform:scale(${0.96 + 0.04 * ck});background:${C.raised};border-radius:22px;padding:14px;box-shadow:0 0 0 ${st.glow ? 3 : 1.5}px ${st.glow ? C.bright : C.border} inset, 0 18px 40px rgba(0,0,0,0.5)">
      <div style="display:flex;align-items:center;gap:10px">${logo('netflix', 36)}<div style="flex:1"><div style="${F(600, 14.5)}">Netflix</div><div style="${F(400, 11.5, C.muted)}">13,99 €/μήνα</div></div></div>
      <div style="${F(600, 16)};margin-top:12px">Το χρησιμοποιείς ακόμα;</div>
      <div style="${F(400, 12, C.muted)};margin-top:4px">Τους τελευταίους 4 μήνες σού κόστισε 55,96 €.</div>
      <div style="display:flex;gap:8px;margin-top:12px">
        <div style="flex:1;height:40px;border-radius:14px;background:${C.surface};display:flex;align-items:center;justify-content:center;${F(600, 12.5)}">Ναι, το κρατάω</div>
        <div data-id="rv-cancel" style="flex:1;height:40px;border-radius:14px;background:rgba(229,72,77,0.16);display:flex;align-items:center;justify-content:center;${F(600, 12.5, C.danger)};${st.cancelPress ? 'transform:scale(0.95)' : ''}">Όχι, ακύρωσέ το</div></div></div>`;
    let dlg = '';
    const dk = st.dlgK || 0;
    if (dk > 0) dlg = `<div style="position:absolute;inset:0;background:rgba(0,0,0,${0.55 * dk})"></div>
      <div style="position:absolute;left:28px;right:28px;top:240px;opacity:${dk};transform:scale(${0.92 + 0.08 * dk});background:#2A2D34;border-radius:26px;padding:22px 22px 16px">
      <div style="${F(600, 17)}">Να το βγάλω από το Τσεπάκι;</div>
      <div style="${F(400, 13, '#D8D8D4')};margin-top:10px;line-height:1.4">${st.mark ? `<span style="background:rgba(76,195,138,${0.35 * st.mark});border-radius:4px">Θυμήσου να το ακυρώσεις και στο Netflix</span>` : 'Θυμήσου να το ακυρώσεις και στο Netflix'}, αλλιώς θα συνεχίσει να σε χρεώνει. Οι χρεώσεις που έχουν γίνει μένουν στο ιστορικό.</div>
      <div style="display:flex;justify-content:flex-end;gap:20px;margin-top:18px;${F(600, 13.5, C.bright)}"><span>Άκυρο</span><span data-id="dlg-ok" style="color:${C.danger};${st.okPress ? 'opacity:0.6' : ''}">Ναι, ακύρωσέ το</span></div></div>`;
    return home + card + dlg;
  };
  function revSt(t) {
    return { cardK: ease(seg(t, 7.6, 8.1)), glow: t > 8.1 && t < 11.0, cancelPress: t >= 11.45 && t < 11.65,
      dlgK: ease(seg(t, 13.1, 13.4)) * (1 - ease(seg(t, 18.55, 18.75))), mark: seg(t, 16.0, 16.6), okPress: t >= 18.4 && t < 18.6,
      gone: seg(t, 18.75, 19.4) };
  }
  if (window.CUES) { window.CUES[0].hide = 1; window.CUES[1].hide = 1; window.CUES[6].hide = 1; }
  function frame(t) {
    const { K, slam, big, block, sticker, tag, back } = V();
    const L = [];
    let bg = K.green, gridC = '255,255,255', gridOp = 0.07, ph = null, taps = [], stp = null;
    if (t < 4.85) {
      L.push(tag('ΤΣΕΠΑΚΙ · ΟΔΗΓΟΣ #5', true));
      L.push(slam(t, 0.15, big('3 ΜΗΝΕΣ', 200, K.cream), { y: 300 }));
      L.push(slam(t, 0.9, big('ΔΕΝ ΤΟ<br>ΑΝΟΙΞΕΣ.', 170, K.bright), { y: 520 }));
      L.push(slam(t, 2.7, block('ΤΟ ΠΛΗΡΩΝΕΙΣ', 110, K.cream), { y: 1000, rot: -3 }));
      L.push(slam(t, 3.3, block('ΑΚΟΜΑ.', 180, K.bright), { y: 1230, x: 300, rot: 3 }));
      L.push(slam(t, 1.4, sticker('😴', K.cream, 70), { y: 560, x: 850, rot: 9 }));
      L.push(slam(t, -0.2, sticker('13,99 € ΤΟΝ ΜΗΝΑ', K.cream, 64), { y: 1680, rot: -3 }));
    } else if (t < 7.15) {
      bg = K.bright; gridC = '0,0,0';
      L.push(tag('ΤΣΕΠΑΚΙ · ΟΔΗΓΟΣ #5'));
      L.push(slam(t, 5.0, big('ΚΟΨ\' ΤΟ', 200), { y: 280 }));
      L.push(slam(t, 5.6, block('ΣΕ 3 ΒΗΜΑΤΑ.', 130, K.cream), { y: 500, rot: -2 }));
      const k = ease(seg(t, 6.3, 7.15));
      if (k > 0) ph = { x: 540, y: lerp(2600, 1000, k), s: 1.45, rot: lerp(8, 0, k), screen: 'review', st: revSt(t) };
    } else if (t < 20.2) {
      bg = K.cream; gridC = '0,0,0';
      const z = ease(seg(t, 13.0, 13.4)) * (1 - ease(seg(t, 18.8, 19.2)));
      ph = { x: 540, y: lerp(1000, 1080, z), s: lerp(1.45, 2.1, z), screen: 'review', st: revSt(t) };
      taps = [{ target: 'rv-cancel', k: seg(t, 11.2, 12.0) }, { target: 'dlg-ok', k: seg(t, 18.15, 18.95) }];
      stp = [{ a: 7.2, b: 12.9, n: 1, text: 'Πάτα «Όχι»' }, { a: 13.0, b: 15.6, n: 2, text: 'Επιβεβαίωσε' }, { a: 15.7, b: 20.1, n: 3, text: 'Ακύρωσέ το και στο Netflix' }].find((s) => t >= s.a && t < s.b);
      if (t > 19.3 && t < 20.2) {
        const k = back(seg(t, 19.3, 19.6)), o = 1 - seg(t, 19.95, 20.2);
        L.push(`<div style="position:absolute;left:0;right:0;top:1290px;display:flex;justify-content:center;opacity:${o};transform:scale(${k}) rotate(-4deg)">${sticker('−13,99 € τον μήνα', K.bright, 64)}</div>`);
      }
    } else if (t < 24.4) {
      const n = H$.count ? 0 : 0;
      const v = 167.88 * ease(seg(t, 20.45, 21.6));
      const txt = v.toFixed(2).replace('.', ',') + ' €';
      L.push(slam(t, 20.4, block(txt, 170, K.bright), { y: 380, rot: -2 }));
      L.push(slam(t, 21.7, big('ΤΟΝ ΧΡΟΝΟ,', 150, K.cream), { y: 720 }));
      L.push(slam(t, 22.3, big('ΠΙΣΩ ΣΤΗΝ<br>ΤΣΕΠΗ ΣΟΥ.', 160, K.cream), { y: 900 }));
      L.push(slam(t, 22.8, sticker('💸', K.cream, 70), { y: 1400, x: 780, rot: -8 }));
    }
    return { bg, gridC, gridOp, phone: ph, taps, layers: L, step: stp, end: { a: 24.4 } };
  }
  const sfx = [
    [0.15, 'boom'], [0.9, 'pop'], [1.4, 'pop'], [2.7, 'boom'], [3.3, 'pop'], [4.85, 'whoosh'], [5.0, 'boom'], [5.6, 'pop'], [6.4, 'whoosh'],
    [7.2, 'pop'], [7.6, 'blip'], [11.45, 'tap'], [13.0, 'pop'], [13.1, 'blip2'], [15.7, 'pop'], [16.0, 'shimmer'], [18.4, 'tap'], [18.8, 'swipe'], [19.3, 'coin'],
    [20.2, 'whoosh'], [20.4, 'boom'], [21.6, 'cash'], [21.7, 'pop'], [22.3, 'boom'], [24.4, 'whoosh'], [25.0, 'chime'],
  ];
  window.REEL = { duration: 27.8, get cues() { return window.CUES; }, frame, sfx };
})();
