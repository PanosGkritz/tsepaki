// Reels με πραγματικές εγγραφές οθόνης (από 1.0.4).
// Τα frames βγαίνουν με ./clip.sh στο clips/<όνομα>/0001.jpg… (30fps, χωρίς μπάρα κατάστασης και γρανάζι).
// window.CLIPREEL(spec): spec = { tag, dur, endA, hookEnd, phoneIn, phoneOut, hook(t,V), promise(t,V), result(t,V),
//   segs:[{a,b,clip,from,rate,n}], steps:[{a,b,n,text}], stickers:[{a,b,html,x,y,rot}], taps:[{t,x,y}], hide:[i], sfx }
(function () {
  const { clamp, lerp, ease, seg, back } = H$;
  if (typeof SCREENS !== 'undefined') {
    SCREENS.clip = function (st) {
      return `<div style="position:absolute;inset:0;background:#0E0F12;overflow:hidden"><img src="clips/${st.clip}/${String(st.i).padStart(4, '0')}.jpg" style="position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:top"></div>`;
    };
  }
  window.CLIPREEL = function (spec) {
    const S = 1.72, PY = 1020;
    function clipAt(t) {
      const sg = spec.segs.find((s) => t >= s.a && t < s.b) || (t < spec.segs[0].a ? spec.segs[0] : spec.segs[spec.segs.length - 1]);
      const local = clamp(t, sg.a, sg.b) - sg.a;
      const i = Math.max(1, Math.min(sg.n, Math.floor((sg.from + local * (sg.rate || 1)) * 30) + 1));
      return { clip: sg.clip, i };
    }
    if (window.CUES) (spec.hide || []).forEach((i) => { if (window.CUES[i]) window.CUES[i].hide = 1; });
    function frame(t) {
      const V = window.V2, { K, sticker } = V;
      let bg = K.green, gridC = '255,255,255', gridOp = 0.07, ph = null, layers = [], stp = null;
      if (t < spec.hookEnd) {
        layers = spec.hook(t, V);
      } else if (t < spec.phoneIn) {
        bg = K.bright; gridC = '0,0,0';
        layers = spec.promise ? spec.promise(t, V) : [];
        const k = ease(seg(t, spec.phoneIn - 0.9, spec.phoneIn));
        if (k > 0) ph = { x: 540, y: lerp(2800, PY, k), s: S, rot: lerp(8, 0, k), screen: 'clip', st: clipAt(spec.segs[0].a) };
      } else if (t < spec.phoneOut) {
        bg = K.cream; gridC = '0,0,0';
        const out = ease(seg(t, spec.phoneOut - 0.4, spec.phoneOut));
        ph = { x: 540, y: lerp(PY, 2800, out), s: S, rot: lerp(0, -6, out), screen: 'clip', st: clipAt(t) };
        stp = (spec.steps || []).find((s) => t >= s.a && t < s.b);
        for (const tp of spec.taps || []) {
          const k = seg(t, tp.t - 0.1, tp.t + 0.5);
          if (k <= 0 || k >= 1) continue;
          const [cx, cy] = H$.phonePoint(ph, tp.x * 360, tp.y * 760);
          const s = 0.55 + 0.45 * back(clamp(k / 0.35)), fade = 1 - seg(k, 0.7, 1);
          layers.push(`<div style="position:absolute;left:${cx - 60}px;top:${cy - 60}px;width:120px;height:120px;border-radius:60px;border:9px solid ${K.ink};background:rgba(255,255,255,0.55);box-shadow:8px 8px 0 ${K.ink};transform:scale(${s});opacity:${fade}"></div>`);
        }
      } else if (t < spec.endA) {
        layers = spec.result(t, V);
      }
      for (const s of spec.stickers || []) {
        if (t <= s.a || t >= s.b) continue;
        const k = back(seg(t, s.a, s.a + 0.3)), o = 1 - seg(t, s.b - 0.25, s.b);
        layers.push(`<div style="position:absolute;left:${s.x ?? 0}px;right:${s.x != null ? 'auto' : 0}px;top:${s.y}px;display:flex;justify-content:center;opacity:${o};transform:scale(${k}) rotate(${s.rot ?? -4}deg)">${s.html(V)}</div>`);
      }
      return { bg, gridC, gridOp, phone: ph, taps: [], layers, step: stp, end: { a: spec.endA } };
    }
    window.REEL = { duration: spec.dur, get cues() { return window.CUES; }, frame, sfx: spec.sfx || [] };
  };
})();
