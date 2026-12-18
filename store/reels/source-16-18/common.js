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
  // πόσο έχει πατηθεί κάτι (για αλλαγές κατάστασης)
  H$.after = (t, x) => t >= x;
  // κείμενο που γράφεται
  H$.typed = (t, a, text, dt = 0.28) => text.slice(0, clamp(Math.floor((t - a) / dt) + 1, 0, text.length) * (t >= a ? 1 : 0));
  // αριθμός που μετράει
  H$.count = (t, a, b, v0, v1) => lerp(v0, v1, H$.easeOut(seg(t, a, b)));
})();
