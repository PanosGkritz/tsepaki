// Κοινά εργαλεία σκηνοθεσίας για τα reels.
(function () {
  const { clamp, lerp, ease, seg, key } = H$;
  // κατάσταση δείκτη από λίστα πατημάτων
  H$.tapState = function (t, taps) {
    for (const tp of taps) {
      const lead = tp.lead ?? 0.6, hold = tp.hold ?? 0.25, back = tp.back ?? 0.5;
      if (t >= tp.t - lead && t <= tp.t + hold + back) {
        let k = t < tp.t ? ease(seg(t, tp.t - lead, tp.t)) : 1 - ease(seg(t, tp.t + hold, tp.t + hold + back));
        if (tp.stay && t >= tp.t) k = 1;
        return { on: true, target: tp.target, k, press: t >= tp.t && t <= tp.t + 0.18, ripple: seg(t, tp.t, tp.t + 0.45), dx: tp.dx, dy: tp.dy };
      }
    }
    return { on: false };
  };
  // αριθμημένα βήματα πάνω-κέντρο: steps = [{a, b, n, text}]
  H$.steps = function (t, steps) {
    const st = steps.find((x) => t >= x.a && t < x.b);
    if (!st) return '';
    const k = ease(seg(t, st.a, st.a + 0.3)) * (1 - ease(seg(t, st.b - 0.25, st.b)));
    const C = H$.C;
    return `<div style="position:absolute;left:0;right:0;top:150px;display:flex;justify-content:center;opacity:${k};transform:translateY(${(1 - k) * -20}px)"><div style="display:flex;align-items:center;gap:18px;background:${C.cream};border-radius:99px;padding:14px 34px 14px 14px;box-shadow:0 12px 30px rgba(0,0,0,0.35)"><span style="width:74px;height:74px;border-radius:37px;background:${C.accent};color:#fff;font:800 44px Inter;display:flex;align-items:center;justify-content:center">${st.n}</span><span style="font:700 44px Inter;color:#16201B;letter-spacing:-0.5px">${st.text}</span></div></div>`;
  };
  // ετικέτα σειράς «Οδηγός #N» πάνω αριστερά
  H$.series = function (t, n, a, b) {
    const k = seg(t, a, a + 0.4) * (1 - seg(t, b - 0.3, b));
    if (k <= 0) return '';
    return `<div style="position:absolute;left:44px;top:56px;opacity:${0.9 * k};font:700 28px Inter;color:#EFE6D2;background:rgba(31,111,84,0.85);padding:8px 18px;border-radius:14px">Οδηγός #${n} · Τσεπάκι σε 20″</div>`;
  };
  // πόσο έχει πατηθεί κάτι (για αλλαγές κατάστασης)
  H$.after = (t, x) => t >= x;
  // κείμενο που γράφεται
  H$.typed = (t, a, text, dt = 0.28) => text.slice(0, clamp(Math.floor((t - a) / dt) + 1, 0, text.length) * (t >= a ? 1 : 0));
  // αριθμός που μετράει
  H$.count = (t, a, b, v0, v1) => lerp(v0, v1, H$.easeOut(seg(t, a, b)));
})();
