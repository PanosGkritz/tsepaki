global.window = global;
global.H$ = new Proxy({}, { get: () => () => 0 });
require('./' + process.argv[2] + '.js');
console.log(JSON.stringify({ duration: REEL.duration, sfx: REEL.sfx }));
