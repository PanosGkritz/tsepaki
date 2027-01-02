// Reel 31 · «Μιλάει 5 γλώσσες» · Ρυθμίσεις: ώρα υπενθύμισης, θέμα, γλώσσα, νόμισμα (πραγματική εγγραφή, 1.0.4, χωρίς την ενότητα Developer)
CLIPREEL({
  dur: 23.6, hookEnd: 4.2, phoneIn: 5.0, phoneOut: 16.9, endA: 21.0,
  hook: (t, { K, slam, big, block, sticker, tag }) => [tag('ΤΣΕΠΑΚΙ · ΡΥΘΜΙΣΕΙΣ', true),
    slam(t, 0.1, big('ΜΙΛΑΕΙ', 200, K.cream), { y: 300 }), slam(t, 1.0, block('5 ΓΛΩΣΣΕΣ.', 150, K.bright), { y: 540, rot: -3 }),
    slam(t, 2.7, big('ΕΓΩ<br>ΜΙΑΜΙΣΗ.', 150, K.cream), { y: 860 }),
    slam(t, 1.4, sticker('EL · EN · DE · FR · ES', K.cream, 54), { y: 1330, x: 120, rot: 4 })],
  segs: [{ a: 4.1, b: 9.7, clip: 'r4a', from: 0, rate: 0.9, n: 151 }, { a: 9.7, b: 13.5, clip: 'r4b', from: 0, rate: 0.75, n: 346 },
    { a: 13.5, b: 15.2, clip: 'r4b', from: 2.8, rate: 1.6, n: 346 }, { a: 15.2, b: 16.9, clip: 'r4b', from: 6.2, rate: 2.4, n: 346 }],
  steps: [{ a: 5.0, b: 9.6, n: 1, text: 'Ώρα υπενθύμισης' }, { a: 10.0, b: 13.4, n: 2, text: 'Σκούρο ή ανοιχτό' }, { a: 13.7, b: 16.7, n: 3, text: 'Γλώσσα & νόμισμα' }],
  result: (t, { K, slam, big, block }) => [slam(t, 17.3, big('ΤΩΡΑ ΞΕΡΩ', 150, K.cream), { y: 380 }),
    slam(t, 18.3, big('ΠΟΣΑ ΠΛΗΡΩΝΩ', 120, K.cream), { y: 560 }), slam(t, 19.3, block('ΚΑΙ ΣΕ ΚΟΡΟΝΕΣ.', 110, K.bright), { y: 760, rot: -2 })],
  sfx: [[0.1, 'boom'], [1.0, 'boom'], [1.4, 'pop'], [2.7, 'pop'], [4.1, 'whoosh'], [5.0, 'pop'], [6.5, 'flutter'], [10.0, 'pop'], [11.5, 'toggle'], [13.7, 'pop'], [14.4, 'tap'], [15.6, 'swipe'],
    [16.5, 'whoosh'], [17.3, 'pop'], [18.3, 'pop'], [19.3, 'boom'], [21.0, 'whoosh'], [21.6, 'chime']],
});
