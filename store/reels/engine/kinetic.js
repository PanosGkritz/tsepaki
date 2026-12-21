// Στυλ v2 (από 20/12/2026): neo-brutalist κινητική τυπογραφία στο πράσινο της εφαρμογής.
// Φορτώνεται μετά το engine.js και αντικαθιστά το render(t). Κάθε reel ορίζει
// window.REEL = {duration, sfx, frame(t) -> {bg, layers:[html], phone, taps:[{target, k}], end:{a}}}
(function () {
  const { clamp, lerp, ease, seg } = H$;
  const back = (k) => { const c = 1.9; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };
  const K = { green: '#1F6F54', bright: '#4CC38A', mint: '#BFEBD3', cream: '#FFF3D6', ink: '#111111', white: '#FFFFFF' };
  const INK = `border:8px solid ${K.ink};box-shadow:16px 16px 0 ${K.ink}`;
  const grid = (op = 0.08, c = '0,0,0') => `<div style="position:absolute;inset:0;background-image:linear-gradient(rgba(${c},${op}) 2px,transparent 2px),linear-gradient(90deg,rgba(${c},${op}) 2px,transparent 2px);background-size:90px 90px"></div>`;
  // λέξη/γραμμή που «σκάει» στη θέση της
  const slamK = (t, a) => seg(t, a, a + 0.2);
  function slam(t, a, html, o = {}) {
    const k = slamK(t, a);
    if (k <= 0) return '';
    const out = o.b != null ? 1 - seg(t, o.b - 0.15, o.b) : 1;
    if (out <= 0) return '';
    const sc = 1 + 0.35 * (1 - ease(k));
    return `<div style="position:absolute;left:${o.x ?? 60}px;top:${o.y}px;${o.w ? `width:${o.w}px;` : ''}opacity:${Math.min(1, k * 2) * out};transform:rotate(${o.rot || 0}deg) scale(${sc});transform-origin:${o.origin || 'left center'};${o.style || ''}">${html}</div>`;
  }
  const big = (txt, size, color = K.ink, extra = '') => `<div style="font-family:'Inter Display',Inter;font-weight:900;font-size:${size}px;line-height:0.95;letter-spacing:${-size * 0.025}px;color:${color};${extra}">${txt}</div>`;
  const block = (txt, size, bg, color = K.ink) => `<div style="display:inline-block;${INK};border-radius:30px;background:${bg};padding:8px 36px 20px">${big(txt, size, color)}</div>`;
  const sticker = (txt, bg, size = 44, color = K.ink) => `<div style="display:inline-block;${INK};border-radius:24px;background:${bg};padding:16px 28px;font:900 ${size}px Inter;line-height:1.1;color:${color};white-space:nowrap">${txt}</div>`;
  const tag = (txt, dark) => `<div style="position:absolute;left:60px;top:70px;font:800 34px Inter;background:${dark ? K.cream : K.ink};color:${dark ? K.ink : K.cream};padding:12px 26px;border-radius:999px">${txt}</div>`;
  // βήμα ①②③ πάνω από το κινητό
  function step(t, s) {
    if (!s || t < s.a || t >= s.b) return '';
    const k = seg(t, s.a, s.a + 0.25), out = 1 - seg(t, s.b - 0.2, s.b);
    return `<div style="position:absolute;left:0;right:0;top:170px;display:flex;justify-content:center;opacity:${out};transform:translateY(${(1 - back(k)) * -60}px) rotate(${s.n % 2 ? -2 : 2}deg)">
      <div style="display:flex;align-items:center;gap:22px;${INK};border-radius:28px;background:${K.white};padding:14px 34px 14px 14px">
      <span style="width:84px;height:84px;border-radius:20px;background:${K.green};color:#fff;font:900 54px Inter;display:flex;align-items:center;justify-content:center;border:6px solid ${K.ink}">${s.n}</span>
      <span style="font:900 52px Inter;color:${K.ink};letter-spacing:-1px">${s.text}</span></div></div>`;
  }
  // υπότιτλοι: λευκό κουτί με μαύρο περίγραμμα, η λέξη που ακούγεται σε πράσινο
  function subs(t, cues) {
    const cue = (cues || []).find((c) => t >= c.a - 0.05 && t <= c.b + 0.2);
    if (!cue || cue.hide) return '';
    const k = seg(t, cue.a - 0.05, cue.a + 0.15), out = 1 - seg(t, cue.b, cue.b + 0.2);
    const prog = cue.marks ? H$.key(t, cue.marks, (x) => x) : seg(t, cue.a, cue.b) * cue.text.length;
    let acc = 0;
    const html = cue.text.split(' ').map((w) => { const st = acc; acc += w.length + 1; const cur = prog >= st && prog < acc;
      return `<span style="${cur ? `background:${K.bright};box-shadow:0 0 0 6px ${K.bright};border-radius:6px` : ''}">${w}</span>`; }).join(' ');
    return `<div style="position:absolute;left:70px;right:70px;top:${cue.y ?? 1560}px;display:flex;justify-content:center;opacity:${k * out}">
      <div style="${INK};border-radius:26px;background:${K.white};padding:20px 32px 24px;font:800 52px Inter;line-height:1.25;color:${K.ink};text-align:center;text-wrap:balance">${html}</div></div>`;
  }
  // κινητό με σκληρή σκιά
  function phone(t, ph) {
    const w = (360 + 24) * ph.s, h = (760 + 24) * ph.s;
    const sh = `<div style="position:absolute;left:${ph.x - w / 2 + 22}px;top:${ph.y - h / 2 + 22}px;width:${w}px;height:${h}px;border-radius:${56 * ph.s}px;background:${K.ink};transform:rotate(${ph.rot || 0}deg);opacity:${ph.op ?? 1}"></div>`;
    return sh + phoneHTML(t, ph);
  }
  function endCard(t, a) {
    const k = seg(t, a, a + 0.3);
    if (k <= 0) return '';
    const ik = back(seg(t, a + 0.15, a + 0.6)), ck = back(seg(t, a + 0.45, a + 0.9)), sk = back(seg(t, a + 0.8, a + 1.2));
    return `<div style="position:absolute;inset:0;background:${K.green};opacity:${k}">${grid(0.1, '255,255,255')}
      <div style="position:absolute;left:60px;top:330px;transform:scale(${0.6 + 0.4 * ik});transform-origin:left center">${big('ΟΛΑ ΟΣΑ<br>ΠΛΗΡΩΝΕΙΣ,<br>ΣΕ ΕΝΑ<br>ΜΕΡΟΣ.', 150, K.cream)}</div>
      <div style="position:absolute;left:70px;right:70px;top:1100px;${INK};background:${K.cream};border-radius:40px;padding:40px;display:flex;align-items:center;gap:34px;transform:translateY(${(1 - ck) * 300}px) rotate(-1.5deg);opacity:${clamp(ck)}">
        <img src="icon.png" style="width:180px;height:180px;border-radius:40px;border:6px solid ${K.ink}">
        <div>${big('Τσεπάκι', 100, K.ink, 'letter-spacing:-3px')}<div style="font:800 44px Inter;color:${K.green};margin-top:12px">${window.REEL && window.REEL.live ? 'Τώρα στο Google Play' : 'Σύντομα στο Google Play'}</div></div></div>
      <div style="position:absolute;right:80px;top:1010px;transform:scale(${sk}) rotate(7deg)">${sticker('ΔΩΡΕΑΝ', K.bright)}</div>
    </div>`;
  }
  function render2(t) {
    const R = window.REEL, f = R.frame(t);
    const stage = document.getElementById('stage');
    let html = `<div style="position:absolute;inset:0;background:${f.bg || K.green}"></div>` + (f.grid === false ? '' : grid(f.gridOp ?? 0.08, f.gridC || '0,0,0'));
    html += (f.under || []).join('');
    if (f.phone) html += phone(t, f.phone);
    stage.innerHTML = html;
    let top = '';
    for (const tp of f.taps || []) {
      const el = stage.querySelector(`[data-id="${tp.target}"]`);
      if (!el || tp.k <= 0 || tp.k >= 1) continue;
      const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const s = 0.55 + 0.45 * back(clamp(tp.k / 0.35)), fade = 1 - seg(tp.k, 0.7, 1);
      top += `<div style="position:absolute;left:${cx - 60}px;top:${cy - 60}px;width:120px;height:120px;border-radius:60px;border:9px solid ${K.ink};background:rgba(255,255,255,0.55);box-shadow:8px 8px 0 ${K.ink};transform:scale(${s});opacity:${fade}"></div>`;
    }
    top += (f.layers || []).join('') + step(t, f.step) + (f.end ? endCard(t, f.end.a) : '') + subs(t, R.cues);
    stage.insertAdjacentHTML('beforeend', top);
  }
  if (typeof document !== 'undefined' && document.getElementById) window.render = render2;
  window.V2 = { K, INK, grid, slam, big, block, sticker, tag, back };
})();
