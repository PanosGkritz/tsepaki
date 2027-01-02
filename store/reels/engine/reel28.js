// Reel 28 · «Ανοίξαμε το Pro σε όλους. Όχι, δεν μας χάκαραν.» · δωρεάν για όλους, προς το παρόν (πραγματική εγγραφή, 1.0.4)
CLIPREEL({
  dur: 22.8, hookEnd: 3.3, phoneIn: 8.1, phoneOut: 17.3, endA: 20.2,
  hook: (t, { K, slam, big, block, sticker, tag }) => [tag('ΤΣΕΠΑΚΙ PRO', true),
    slam(t, 0.1, big('ΑΝΟΙΞΑΜΕ', 170, K.cream), { y: 300 }), slam(t, 0.7, big('ΤΟ PRO', 210, K.bright), { y: 490 }),
    slam(t, 1.3, block('ΣΕ ΟΛΟΥΣ.', 150, K.cream), { y: 760, rot: -3 }),
    slam(t, 2.0, sticker('ΟΧΙ, ΔΕΝ ΜΑΣ ΧΑΚΑΡΑΝ 😅', K.bright, 56), { y: 1120, x: 90, rot: 4 })],
  promise: (t, { K, slam, big, block, sticker, tag }) => [tag('ΤΣΕΠΑΚΙ PRO'),
    slam(t, 4.9, big('ΔΩΡΕΑΝ', 220), { y: 250 }), slam(t, 5.7, big('ΓΙΑ ΟΛΟΥΣ,', 150), { y: 480 }),
    slam(t, 6.5, block('ΠΡΟΣ ΤΟ ΠΑΡΟΝ.', 110, K.cream), { y: 680, rot: -2 })],
  segs: [{ a: 7.2, b: 11.5, clip: 'r1b', from: 0, rate: 1.0, n: 150 }, { a: 11.5, b: 14.1, clip: 'r1c', from: 0, rate: 1.8, n: 166 },
    { a: 14.1, b: 17.3, clip: 'r5b', from: 22, rate: 1.6, n: 871 }],
  steps: [{ a: 8.2, b: 11.4, n: 1, text: 'Ειδοποίηση ακρίβειας' }, { a: 11.6, b: 14.0, n: 2, text: 'Γλίτωσέ τα' }, { a: 14.2, b: 17.1, n: 3, text: 'Κοινές συνδρομές' }],
  stickers: [{ a: 9.0, b: 11.4, y: 1250, rot: -4, html: ({ sticker, K }) => sticker('+12% 📈', K.bright, 60) }],
  result: (t, { K, slam, big, block }) => [slam(t, 17.75, block('ΔΩΡΕΑΝ;', 170, K.bright), { y: 420, rot: -3 }),
    slam(t, 18.5, big('ΤΟ ΚΡΑΤΑΩ.', 170, K.cream), { y: 760 })],
  sfx: [[0.1, 'boom'], [0.7, 'boom'], [1.3, 'pop'], [2.0, 'pop'], [3.3, 'whoosh'], [4.9, 'boom'], [5.7, 'pop'], [6.5, 'pop'], [7.2, 'whoosh'],
    [8.2, 'pop'], [9.0, 'error'], [11.6, 'pop'], [12.2, 'swipe'], [14.2, 'pop'], [15.0, 'coin'], [16.9, 'whoosh'], [17.75, 'boom'], [18.5, 'pop'], [20.2, 'whoosh'], [20.8, 'chime']],
});
