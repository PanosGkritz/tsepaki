// Reel 30 · «Πού πάνε τα λεφτά μου;» · Ιστορικό ανά μήνα και κατηγορία (πραγματική εγγραφή, 1.0.4)
CLIPREEL({
  dur: 22.4, hookEnd: 3.4, phoneIn: 6.0, phoneOut: 14.9, endA: 19.8,
  hook: (t, { K, slam, big, block, sticker, tag }) => [tag('ΤΣΕΠΑΚΙ · ΙΣΤΟΡΙΚΟ', true),
    slam(t, 0.1, big('ΚΑΘΕ ΜΗΝΑ', 150, K.cream), { y: 320 }), slam(t, 1.3, big('ΠΟΥ ΠΑΝΕ', 180, K.bright), { y: 500 }),
    slam(t, 2.2, block('ΤΑ ΛΕΦΤΑ<br>ΜΟΥ;', 140, K.cream), { y: 760, rot: -3 }),
    slam(t, 2.6, sticker('🤷', K.cream, 90), { y: 1250, x: 720, rot: 8 })],
  promise: (t, { K, slam, big, block, tag }) => [tag('ΤΣΕΠΑΚΙ · ΙΣΤΟΡΙΚΟ'),
    slam(t, 3.6, big('ΤΟ<br>ΙΣΤΟΡΙΚΟ', 180), { y: 250 }), slam(t, 4.6, block('ΤΟ ΞΕΡΕΙ.', 150, K.cream), { y: 640, rot: -2 })],
  segs: [{ a: 5.1, b: 9.5, clip: 'r3', from: 0.3, rate: 1.9, n: 451 }, { a: 9.5, b: 14.9, clip: 'r3', from: 8.7, rate: 1.0, n: 451 }],
  steps: [{ a: 6.2, b: 9.4, n: 1, text: 'Πατάς έναν μήνα' }, { a: 9.6, b: 14.7, n: 2, text: 'Δες πού πήγαν' }],
  result: (t, { K, slam, big, block }) => [slam(t, 16.0, block('35 €', 220, K.bright), { y: 330, rot: -2 }),
    slam(t, 16.9, big('ΓΥΜΝΑΣΤΗΡΙΟ.', 108, K.cream), { y: 680 }), slam(t, 18.3, block('ΝΑ ΠΑΩ ΚΙΟΛΑΣ.', 110, K.cream), { y: 900, rot: 3 })],
  sfx: [[0.1, 'boom'], [1.3, 'boom'], [2.2, 'pop'], [2.6, 'boing'], [3.4, 'whoosh'], [3.6, 'boom'], [4.6, 'pop'], [5.1, 'whoosh'],
    [6.2, 'pop'], [6.9, 'tap'], [7.6, 'tap'], [8.3, 'tap'], [9.6, 'pop'], [10.5, 'swipe'], [14.5, 'whoosh'], [16.0, 'boom'], [16.9, 'pop'], [18.3, 'boom'], [19.8, 'whoosh'], [20.4, 'chime']],
});
