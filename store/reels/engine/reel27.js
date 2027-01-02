// Reel 27 · «Άδειασα τις τσέπες μου. Βρήκα 9 συνδρομές.» · νέα αρχική-τσέπη (πραγματική εγγραφή, 1.0.4)
CLIPREEL({
  dur: 23.5, hookEnd: 4.9, phoneIn: 8.3, phoneOut: 17.7, endA: 20.9,
  hook: (t, { K, slam, big, block, sticker, tag }) => [tag('ΤΣΕΠΑΚΙ · ΝΕΑ ΑΡΧΙΚΗ', true),
    slam(t, 1.0, big('ΑΔΕΙΑΣΑ', 190, K.cream), { y: 300 }), slam(t, 1.6, big('ΤΙΣ ΤΣΕΠΕΣ<br>ΜΟΥ.', 160, K.cream), { y: 510 }),
    slam(t, 2.9, block('ΒΡΗΚΑ 9', 150, K.bright), { y: 900, rot: -3 }), slam(t, 3.6, block('ΣΥΝΔΡΟΜΕΣ.', 130, K.cream), { y: 1150, x: 160, rot: 2 }),
    slam(t, 0.0, sticker('🧾🧾🧾', K.cream, 70), { y: 1330, x: 640, rot: 8 })],
  promise: (t, { K, slam, big, block, sticker, tag }) => [tag('ΤΣΕΠΑΚΙ · ΝΕΑ ΑΡΧΙΚΗ'),
    slam(t, 5.1, big('ΟΛΕΣ ΣΕ', 190), { y: 260 }), slam(t, 5.8, block('ΜΙΑ ΤΣΕΠΗ.', 150, K.cream), { y: 480, rot: -2 }),
    slam(t, 6.6, sticker('ΝΕΟ', K.ink, 60, K.cream), { y: 760, x: 700, rot: 7 })],
  segs: [{ a: 7.4, b: 12.6, clip: 'r1a', from: 0, rate: 1.75, n: 511 }, { a: 12.6, b: 17.7, clip: 'r1a', from: 12.8, rate: 0.8, n: 511 }],
  steps: [{ a: 8.9, b: 12.5, n: 1, text: 'Πατάς μια μέρα' }, { a: 12.7, b: 17.5, n: 2, text: 'Δες τι έρχεται' }],
  stickers: [{ a: 11.7, b: 12.6, y: 1240, rot: 4, html: ({ sticker, K }) => sticker('👁 ΚΡΥΨΕ ΤΑ ΠΟΣΑ', K.bright, 56) }],
  result: (t, { K, slam, big, block }) => [slam(t, 18.0, big('ΤΟΥΛΑΧΙΣΤΟΝ', 120, K.cream), { y: 380 }),
    slam(t, 18.7, block('ΤΩΡΑ ΞΕΡΩ', 150, K.bright), { y: 560, rot: -2 }), slam(t, 19.4, big('ΠΟΥ ΠΗΓΑΝ.', 140, K.cream), { y: 860 })],
  sfx: [[1.0, 'boom'], [1.6, 'pop'], [2.9, 'boom'], [3.6, 'pop'], [4.9, 'whoosh'], [5.1, 'pop'], [5.8, 'boom'], [6.6, 'pop'], [7.4, 'whoosh'],
    [8.9, 'pop'], [9.7, 'tap'], [10.6, 'tap'], [11.7, 'pop'], [12.7, 'pop'], [13.5, 'swipe'], [17.3, 'whoosh'], [18.0, 'pop'], [18.7, 'boom'], [19.4, 'pop'], [20.9, 'whoosh'], [21.5, 'chime']],
});
