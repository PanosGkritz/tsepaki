global.window = global;
global.H$ = new Proxy({}, { get: () => () => 0 });
for (const p of process.argv[2].split('+')) require('./' + p + '.js');
console.log(JSON.stringify({ duration: REEL.duration, sfx: REEL.sfx, voice: REEL.voice || null, place: REEL.place || null, shots: REEL.shots || null, clip: REEL.clip || null }));
