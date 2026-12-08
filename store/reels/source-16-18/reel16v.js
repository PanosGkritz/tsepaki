// Reel 16 συγχρονισμένο με τη φωνή (Eleni, Eleven v4). Φορτώνεται μετά το reel16.js.
(function () {
  const base = window.REEL;
  // [αρχή, τέλος] κάθε φράσης στη φωνή, ανά υπότιτλο (υπο-φράσεις μέσα)
  const V = [
    [[0.10, 3.09]],
    [[3.53, 4.81], [5.16, 6.04]],
    [[7.05, 8.03], [8.75, 9.62]],
    [[10.74, 11.99], [12.66, 14.68]],
    [[15.30, 16.28], [16.98, 18.52]],
    [[19.13, 20.52]],
    [[22.45, 23.70], [24.18, 27.13]],
    [[27.72, 29.24], [29.82, 30.76]],
    [[31.46, 34.02]],
    [[34.65, 35.56], [36.09, 36.55]],
    [[37.24, 37.87], [38.41, 40.27]],
  ];
  // σημεία αντιστοίχισης παλιός χρόνος -> νέος χρόνος
  const A = [[0, 0]];
  base.cues.forEach((c, i) => { const v = V[i]; A.push([c.a, v[0][0]], [c.b, v[v.length - 1][1]]); });
  const NEWDUR = 41.6;
  A.push([base.duration, NEWDUR]);
  const toOld = (t) => {
    for (let i = 1; i < A.length; i++) if (t <= A[i][1]) { const [o0, n0] = A[i - 1], [o1, n1] = A[i]; return o0 + (o1 - o0) * (t - n0) / (n1 - n0); }
    return base.duration;
  };
  const toNew = (t) => {
    for (let i = 1; i < A.length; i++) if (t <= A[i][0]) { const [o0, n0] = A[i - 1], [o1, n1] = A[i]; return n0 + (n1 - n0) * (t - o0) / (o1 - o0); }
    return NEWDUR;
  };
  // υπότιτλοι: η λέξη που ανάβει ακολουθεί τις υπο-φράσεις της φωνής
  const cues = base.cues.map((c, i) => {
    const v = V[i];
    const parts = v.length === 1 ? [c.text] : splitText(c.text, v.length);
    const marks = []; let ch = 0;
    v.forEach(([a, b], j) => { marks.push([a, ch]); ch += parts[j].length + 1; marks.push([b, ch]); });
    return { ...c, a: v[0][0], b: v[v.length - 1][1] + 0.35, marks };
  });
  function splitText(text, n) {
    // χωρίζει στο πρώτο σημείο στίξης που κλείνει πρόταση ή άνω-κάτω τελεία
    const m = text.match(/^(.+?[.:;…»]+)\s(.+)$/);
    return m ? [m[1], m[2]] : [text, ''];
  }
  window.REEL = {
    duration: NEWDUR,
    cues,
    frame: (t) => {
      const f = base.frame(toOld(t));
      if (f.end) f.end = { ...f.end, a: toNew(f.end.a) };
      if (f.title) f.title = { ...f.title, a: toNew(f.title.a), b: toNew(f.title.b) };
      return f;
    },
    sfx: base.sfx.map(([t, k]) => [toNew(t), k]),
    voice: 'voice/v16.mp3',
  };
})();
