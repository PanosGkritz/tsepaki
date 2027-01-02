// Reel 32 · «Πλήρωσα μια μέρα νωρίτερα» · κουμπί Πλήρωσα, επόμενη πληρωμή, Ημερολόγιο (πραγματική εγγραφή, 1.0.4)
CLIPREEL({
  dur: 21.2, hookEnd: 4.0, phoneIn: 4.9, phoneOut: 15.0, endA: 18.6,
  hook: (t, { K, slam, big, block, sticker, tag }) => [tag('ΤΣΕΠΑΚΙ', true),
    slam(t, 0.1, big('ΠΛΗΡΩΣΑ', 200, K.cream), { y: 300 }), slam(t, 1.5, block('ΜΙΑ ΜΕΡΑ<br>ΝΩΡΙΣ.', 140, K.bright), { y: 540, rot: -3 }),
    slam(t, 2.8, big('ΘΑ ΜΠΕΡ-<br>ΔΕΥΤΕΙ;', 150, K.cream), { y: 960 }),
    slam(t, 0.6, sticker('🏋️', K.cream, 80), { y: 1300, x: 780, rot: 8 })],
  segs: [{ a: 4.0, b: 7.6, clip: 'r6a', from: 0, rate: 1.0, n: 120 }, { a: 7.6, b: 10.9, clip: 'r6b', from: 0, rate: 1.5, n: 151 },
    { a: 10.9, b: 15.0, clip: 'r2', from: 0, rate: 2.4, n: 316 }],
  steps: [{ a: 4.9, b: 7.5, n: 1, text: 'Πατάς «Πλήρωσα»' }, { a: 7.7, b: 10.8, n: 2, text: 'Διαλέγεις την επόμενη' }, { a: 11.1, b: 14.8, n: 3, text: 'Δες όλο τον μήνα' }],
  stickers: [{ a: 9.4, b: 10.9, y: 1250, rot: -4, html: ({ sticker, K }) => sticker('✓ ΠΛΗΡΩΘΗΚΕ', K.bright, 60) }],
  result: (t, { K, slam, big, block }) => [slam(t, 15.4, big('ΟΥΤΕ Ο<br>ΓΥΜΝΑΣΤΗΣ ΜΟΥ', 120, K.cream), { y: 360 }),
    slam(t, 16.6, block('ΤΟΣΟ<br>ΟΡΓΑΝΩΜΕΝΟΣ.', 120, K.bright), { y: 800, rot: -2 })],
  sfx: [[0.1, 'boom'], [0.6, 'pop'], [1.5, 'boom'], [2.8, 'pop'], [4.0, 'whoosh'], [4.9, 'pop'], [7.0, 'tap'], [7.7, 'pop'], [8.5, 'tap'], [9.4, 'cash'],
    [11.1, 'pop'], [11.6, 'tap'], [12.8, 'tap'], [14.0, 'tap'], [14.6, 'whoosh'], [15.4, 'pop'], [16.6, 'boom'], [18.6, 'whoosh'], [19.2, 'chime']],
});
