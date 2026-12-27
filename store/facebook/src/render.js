const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  await p.goto('file://' + __dirname + '/slides.html'); await p.evaluate(() => document.fonts.ready);
  for (let i = 1; i <= 6; i++) await (await p.$('#s' + i)).screenshot({ path: __dirname + `/../fb-0${i}.png` });
  await b.close();
})();
