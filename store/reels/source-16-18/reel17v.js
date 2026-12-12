// Reel 17 με τη φωνή (Eleni, Eleven v4). Τα κομμάτια της φωνής μπαίνουν στη θέση κάθε υπότιτλου,
// ώστε το βίντεο να κρατά τον αργό ρυθμό του. Φορτώνεται μετά το reel17.js.
(function () {
  const base = window.REEL;
  // υπο-φράσεις της φωνής ανά υπότιτλο [αρχή, τέλος] στο mp3
  const V = [
    [[0.05, 2.54]],
    [[3.20, 5.44]],
    [[5.94, 7.82]],
    [[8.55, 10.47], [10.87, 12.04]],
    [[12.35, 13.54], [13.81, 14.88]],
    [[15.47, 15.72], [16.23, 17.27]],
    [[17.54, 20.47]],
    [[20.72, 21.89], [22.27, 23.68]],
    [[24.29, 26.48]],
    [[26.86, 29.71]],
  ];
  const START = [0.5, 3.6, 6.8, 10.0, 13.75, 16.9, 20.0, 23.5, 27.2, 30.4];
  const place = [];
  const cues = base.cues.map((c, i) => {
    const v = V[i], d0 = START[i], s0 = Math.max(0, v[0][0] - 0.06), s1 = v[v.length - 1][1] + 0.12;
    place.push([s0, s1, d0]);
    const sh = d0 - s0;
    const parts = i === 4 ? ['Πατάς τη μέρα', 'και βλέπεις τι φεύγει.'] : v.length === 1 ? [c.text] : (c.text.match(/^(.+?[.:;…»]+)\s(.+)$/) || [0, c.text, '']).slice(1);
    const marks = []; let ch = 0;
    v.forEach(([a, b], j) => { marks.push([a + sh, ch]); ch += parts[j].length + 1; marks.push([b + sh, ch]); });
    return { ...c, a: v[0][0] + sh, b: v[v.length - 1][1] + sh + 0.35, marks };
  });
  cues.forEach((c, i) => { if (cues[i + 1]) c.b = Math.min(c.b, cues[i + 1].a - 0.05); });
  window.REEL = { ...base, cues, voice: 'voice/v17.mp3', place };
})();
