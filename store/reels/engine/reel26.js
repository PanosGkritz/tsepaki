// Reel 26 · Οδηγός #7 · «Μοιράζεσαι Spotify; Ποιος χρωστάει;» (στυλ v2, Pro χωρίς τιμή)
(function () {
  const { clamp, lerp, ease, seg } = H$;
  const V = () => window.V2;
  const SUB = {
    netflix: { logo: 'netflix', name: 'Netflix', price: 13.99, date: 'Πέμπτη 7/1' },
    spotify: { logo: 'spotify', name: 'Spotify', price: 14.99, date: 'Κυριακή 3/1' },
    gym: { logo: 'gym', name: 'Γυμναστήριο', price: 35.0, date: 'Παρασκευή 15/1' },
  };
  const PEOPLE = [['Γιώργος', '#3B8BEB'], ['Μαρία', '#E0457B']];
  const av = (n, c, s = 30) => `<span style="width:${s}px;height:${s}px;border-radius:${s / 2}px;background:${c};display:flex;align-items:center;justify-content:center;${F(700, s * 0.42, '#fff')}">${n[0]}</span>`;
  if (typeof SCREENS !== 'undefined') {
    // Επεξεργασία συνδρομής με «Τη μοιράζομαι» (SubscriptionForm / subscription/[id].tsx)
    SCREENS.share26 = function (st) {
      const on = st.on || 0, n = st.people || 0, sc = st.scroll || 0;
      const chip = (l, sel) => `<span style="height:32px;padding:0 12px;border-radius:99px;display:inline-flex;align-items:center;${sel ? `background:#fff;${F(600, 12, '#111')}` : `background:${C.raised};${F(500, 12, C.text)}`}">${l}</span>`;
      const ppl = PEOPLE.slice(0, n).map(([nm, c], i) => {
        const k = clamp(st.pk?.[i] ?? 1);
        return `<div style="display:flex;align-items:center;gap:10px;background:${C.surface};border-radius:14px;padding:8px 10px;margin-top:8px;opacity:${k};transform:translateY(${(1 - k) * 10}px)">${av(nm, c)}<span style="flex:1;${F(500, 14)}">${nm.slice(0, Math.max(1, Math.round(nm.length * k)))}</span><span style="${F(500, 16, C.muted)}">×</span></div>`;
      }).join('');
      const each = 5.0, mine = n === 2 ? 4.99 : 0;
      const sk = clamp(st.splitK || 0);
      const split = n === 2 ? `<div style="opacity:${sk};margin-top:12px">
        <div style="display:flex;background:${C.surface};border-radius:14px;padding:4px"><span style="flex:1;height:32px;border-radius:11px;background:${C.raised};display:flex;align-items:center;justify-content:center;${F(600, 12.5)};box-shadow:0 0 0 ${st.glow ? 2 : 0}px ${C.bright}">Ίσα</span><span style="flex:1;display:flex;align-items:center;justify-content:center;${F(500, 12.5, C.muted)}">Δικά μου ποσά</span></div>
        <div style="display:flex;height:8px;border-radius:4px;overflow:hidden;margin:12px 0 6px"><div style="flex:1;background:${C.bright}"></div><div style="flex:1;background:${PEOPLE[0][1]}"></div><div style="flex:1;background:${PEOPLE[1][1]}"></div></div>
        ${[['Εσύ · το μερίδιό σου', mine, C.bright], [PEOPLE[0][0], each, PEOPLE[0][1]], [PEOPLE[1][0], each, PEOPLE[1][1]]].map(([l, v, c]) => `<div style="display:flex;align-items:center;gap:8px;padding:5px 2px"><span style="width:8px;height:8px;border-radius:4px;background:${c}"></span><span style="flex:1;${F(500, 13)}">${l}</span><span style="${F(600, 13)}">${v.toFixed(2).replace('.', ',')} €</span></div>`).join('')}
      </div>` : '';
      return `<div style="position:absolute;inset:0;background:${C.bg}">${statusBar()}
      <div style="display:flex;align-items:center;gap:6px;padding:4px 18px 8px">${ic.chevL(C.text)}<span style="${F(600, 18)}">Spotify</span></div>
      <div style="position:absolute;left:0;right:0;top:72px;bottom:80px;overflow:hidden"><div style="padding:0 18px;transform:translateY(${-sc}px)">
        <div style="display:flex;flex-direction:column;align-items:center;margin-top:4px">${logo('spotify', 56)}</div>
        <div style="${F(500, 12, C.muted)};margin:14px 0 8px">Πακέτο</div>
        <div style="display:flex;flex-wrap:wrap;gap:7px">${chip('Individual · 8,99 €')}${chip('Student · 4,99 €')}${chip('Duo · 11,99 €')}${chip('Family · 14,99 €', 1)}</div>
        <div style="${F(500, 12, C.muted)};margin:14px 0 8px">Τιμή</div>
        <div style="background:${C.surface};border-radius:16px;height:46px;display:flex;align-items:center;justify-content:space-between;padding:0 14px;${F(600, 15)}"><span>14,99</span><span style="color:${C.muted}">€ / μήνα</span></div>
        <div style="margin-top:14px;background:${C.surface};border-radius:16px;padding:12px 14px;display:flex;gap:12px;align-items:center;box-shadow:0 0 0 ${st.togGlow ? 2 : 0}px ${C.bright}">
          <div style="flex:1"><div style="${F(600, 14)}">Τη μοιράζομαι</div><div style="${F(400, 11, C.muted)};margin-top:3px;line-height:1.35">Αν τη μοιράζεσαι με φίλους ή οικογένεια, χώρισε το ποσό. Στα σύνολά σου θα μετράει μόνο το δικό σου μερίδιο.</div></div>
          <span data-id="tog-share" style="width:46px;height:28px;border-radius:14px;background:${on > 0.5 ? C.accent : C.raised};position:relative;flex:none"><span style="position:absolute;top:3px;left:${3 + 18 * on}px;width:22px;height:22px;border-radius:11px;background:#fff"></span></span></div>
        <div style="opacity:${on}">${ppl}
          <div data-id="add-person" style="margin-top:8px;height:40px;border-radius:14px;border:1.5px dashed ${C.border};display:flex;align-items:center;justify-content:center;${F(600, 13, C.bright)};${st.addPress ? 'transform:scale(0.96)' : ''}">+ Πρόσθεσε άτομο</div>
          ${split}</div>
      </div></div>
      <div data-id="save" style="position:absolute;left:18px;right:18px;bottom:22px;height:50px;border-radius:18px;background:${C.accent};display:flex;align-items:center;justify-content:center;${F(600, 15, '#fff')};${st.savePress ? 'transform:scale(0.96)' : ''}">Αποθήκευση αλλαγών</div></div>`;
    };
    // Σελίδα συνδρομής μετά την αποθήκευση: «Ποιος σού έδωσε το μερίδιό του» (SharePayments)
    SCREENS.paid26 = function (st) {
      const paid = st.paid || [0, 0];
      const all = paid[0] >= 1 && paid[1] >= 1;
      const rowP = ([nm, c], i) => {
        const p = clamp(paid[i]);
        return `<div data-id="paid-${i}" style="display:flex;align-items:center;gap:10px;padding:10px 4px;${i ? '' : `border-bottom:1px solid ${C.border}`}">${av(nm, c, 32)}<span style="flex:1;${F(500, 14)}">${nm}</span>
          <span style="height:30px;padding:0 12px;border-radius:15px;display:flex;align-items:center;gap:6px;background:${p > 0.5 ? 'rgba(76,195,138,0.18)' : C.raised};${F(600, 12, p > 0.5 ? C.bright : C.muted)};transform:scale(${1 + 0.12 * Math.sin(p * Math.PI)})">${p > 0.5 ? `✓ ${nm} πλήρωσε` : '5,00 €'}</span></div>`;
      };
      return `<div style="position:absolute;inset:0;background:${C.bg}">${statusBar()}
      <div style="display:flex;align-items:center;gap:6px;padding:4px 18px 8px">${ic.chevL(C.text)}<span style="${F(600, 18)}">Spotify</span></div>
      <div style="padding:0 18px">
        <div style="display:flex;align-items:center;gap:12px;margin-top:6px">${logo('spotify', 52)}<div><div style="${F(700, 26, C.text, 'letter-spacing:-0.5px')}">4,99 €<span style="${F(500, 13, C.muted)}"> / μήνα</span></div>
        <div style="${F(400, 12, C.muted)};margin-top:2px">συνολικά 14,99 € · μαζί με 2 άτομα</div></div></div>
        <div style="margin-top:18px;background:${C.surface};border-radius:22px;padding:14px">
          <div style="${F(600, 15)}">Ποιος σού έδωσε το μερίδιό του</div>
          <div style="${F(400, 11.5, C.muted)};margin-top:3px">Πάτα σε κάποιον όταν σου δώσει τα λεφτά του.</div>
          <div style="${F(600, 12, C.muted)};margin:12px 0 2px">Χρέωση Κυριακή 3/1</div>
          ${PEOPLE.map(rowP).join('')}
          <div style="height:${all ? 34 : 0}px;overflow:hidden;${F(600, 13.5, C.bright)};display:flex;align-items:center;justify-content:center;opacity:${all ? 1 : 0}">Όλοι πλήρωσαν! 🎉</div></div>
        <div style="margin-top:12px;height:46px;border-radius:16px;background:${C.raised};display:flex;align-items:center;justify-content:center;${F(600, 13.5)}">Στείλε μήνυμα για τα μερίδια</div>
        <div style="margin-top:16px;background:${C.surface};border-radius:18px;padding:12px 14px;${F(400, 12, C.muted)};line-height:1.4">Τη μέρα της χρέωσης σου θυμίζω να ζητήσεις τα μερίδια.</div>
      </div></div>`;
    };
  }
  function shSt(t) {
    return { on: ease(seg(t, 9.85, 10.1)), togGlow: t > 8.4 && t < 10.3, scroll: 190 * ease(seg(t, 10.4, 11.0)),
      people: t >= 13.4 ? (t >= 14.35 ? 2 : 1) : 0, pk: [seg(t, 13.4, 13.9), seg(t, 14.35, 14.85)],
      addPress: (t >= 13.2 && t < 13.4) || (t >= 14.15 && t < 14.35), splitK: seg(t, 15.0, 15.4), glow: t > 15.85 && t < 16.6,
      savePress: t >= 16.25 && t < 16.45 };
  }
  function pdSt(t) { return { paid: [seg(t, 19.0, 19.3), seg(t, 19.85, 20.15)] }; }
  if (window.CUES) { window.CUES[0].hide = 1; window.CUES[1].hide = 1; window.CUES[6].hide = 1; }
  function frame(t) {
    const { K, slam, big, block, sticker, tag, back } = V();
    const L = [];
    let bg = K.green, gridC = '255,255,255', gridOp = 0.07, ph = null, taps = [], stp = null;
    if (t < 4.95) {
      L.push(tag('ΤΣΕΠΑΚΙ · ΟΔΗΓΟΣ #7', true));
      L.push(slam(t, 0.15, big('ΠΑΛΙ ΕΓΩ', 180, K.cream), { y: 300 }));
      L.push(slam(t, 0.9, big('ΠΛΗΡΩΣΑ', 190, K.bright), { y: 510 }));
      L.push(slam(t, 1.8, block('ΓΙΑ ΟΛΟΥΣ.', 150, K.cream), { y: 740, rot: -3 }));
      L.push(slam(t, 3.0, block('ΠΟΙΟΣ<br>ΧΡΩΣΤΑΕΙ;', 120, K.bright), { y: 1060, x: 330, rot: 4 }));
      L.push(slam(t, 1.2, sticker('🎧', K.cream, 70), { y: 1330, x: 110, rot: -8 }));
      L.push(slam(t, -0.2, sticker('SPOTIFY FAMILY: 14,99 €', K.cream, 58), { y: 1680, rot: -3 }));
    } else if (t < 7.35) {
      bg = K.bright; gridC = '0,0,0';
      L.push(tag('ΤΣΕΠΑΚΙ · ΟΔΗΓΟΣ #7'));
      L.push(slam(t, 5.0, big('ΜΟΙΡΑΣΕ<br>ΤΟ', 190), { y: 250 }));
      L.push(slam(t, 5.6, block('ΣΕ 3 ΒΗΜΑΤΑ.', 130, K.cream), { y: 640, rot: -2 }));
      L.push(slam(t, 6.0, sticker('ΜΕ ΤΟ PRO', K.ink, 56, K.cream), { y: 920, x: 600, rot: 6 }));
      const k = ease(seg(t, 6.4, 7.35));
      if (k > 0) ph = { x: 540, y: lerp(2600, 1000, k), s: 1.45, rot: lerp(8, 0, k), screen: 'share26', st: shSt(t) };
    } else if (t < 21.2) {
      bg = K.cream; gridC = '0,0,0';
      const z = ease(seg(t, 12.2, 12.8)) * (1 - ease(seg(t, 20.6, 21.1)));
      ph = { x: 540, y: lerp(1000, 1160, z), s: lerp(1.45, 1.9, z), screen: 'share26', st: shSt(t) };
      if (t >= 16.55 && t < 16.95) { ph.screen2 = 'paid26'; ph.st2 = pdSt(t); ph.mix = ease(seg(t, 16.55, 16.95)); }
      if (t >= 16.95) { ph.screen = 'paid26'; ph.st = pdSt(t); }
      taps = [{ target: 'tog-share', k: seg(t, 9.4, 10.2) }, { target: 'add-person', k: seg(t, 12.85, 13.6) }, { target: 'add-person', k: seg(t, 13.8, 14.55) },
        { target: 'save', k: seg(t, 15.9, 16.7) }, { target: 'paid-0', k: seg(t, 18.6, 19.35) }, { target: 'paid-1', k: seg(t, 19.45, 20.2) }];
      stp = [{ a: 7.4, b: 11.95, n: 1, text: 'Άναψε «Τη μοιράζομαι»' }, { a: 12.0, b: 16.75, n: 2, text: 'Πρόσθεσε άτομα' }, { a: 16.8, b: 21.1, n: 3, text: 'Σημείωσε ποιος πλήρωσε' }].find((s) => t >= s.a && t < s.b);
      if (t > 15.4 && t < 16.6) {
        const k = back(seg(t, 15.4, 15.75)), o = 1 - seg(t, 16.35, 16.6);
        L.push(`<div style="position:absolute;right:40px;top:1420px;opacity:${o};transform:scale(${k}) rotate(5deg)">${sticker('5,00 € Ο ΚΑΘΕΝΑΣ', K.bright, 60)}</div>`);
      }
      if (t > 20.2 && t < 21.2) {
        const k = back(seg(t, 20.2, 20.5)), o = 1 - seg(t, 20.95, 21.2);
        L.push(`<div style="position:absolute;left:0;right:0;top:1290px;display:flex;justify-content:center;opacity:${o};transform:scale(${k}) rotate(-4deg)">${sticker('ΟΛΟΙ ΠΛΗΡΩΣΑΝ ✓', K.bright, 66)}</div>`);
      }
    } else if (t < 25.1) {
      L.push(slam(t, 21.45, block('5,00 €', 200, K.bright), { y: 360, rot: -2 }));
      L.push(slam(t, 22.05, big('Ο ΚΑΘΕΝΑΣ.', 160, K.cream), { y: 700 }));
      L.push(slam(t, 23.1, big('ΚΑΝΕΝΑ', 130, K.cream), { y: 930 }));
      L.push(slam(t, 23.5, block('«ΘΑ ΣΤΑ ΔΩΣΩ».', 110, K.cream), { y: 1080, rot: 3 }));
      L.push(slam(t, 23.9, sticker('🤝', K.cream, 70), { y: 1330, x: 800, rot: -8 }));
    }
    return { bg, gridC, gridOp, phone: ph, taps, layers: L, step: stp, end: { a: 25.1 } };
  }
  const sfx = [
    [0.15, 'boom'], [0.9, 'pop'], [1.2, 'pop'], [1.8, 'boom'], [3.0, 'boom'], [4.95, 'whoosh'], [5.0, 'pop'], [5.6, 'boom'], [6.0, 'pop'], [6.5, 'whoosh'],
    [7.4, 'pop'], [9.85, 'toggle'], [10.4, 'swipe'], [12.0, 'pop'], [13.25, 'tap'], [13.4, 'key'], [14.2, 'tap'], [14.35, 'key'], [15.0, 'blip'], [15.4, 'pop'], [16.3, 'tap'], [16.6, 'swipe'],
    [16.8, 'pop'], [19.05, 'coin'], [19.9, 'coin'], [20.2, 'chime'],
    [21.2, 'whoosh'], [21.45, 'boom'], [22.05, 'pop'], [23.1, 'pop'], [23.5, 'boom'], [23.9, 'pop'], [25.1, 'whoosh'], [25.7, 'chime'],
  ];
  window.REEL = { duration: 28.4, get cues() { return window.CUES; }, frame, sfx };
})();
