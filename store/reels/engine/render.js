// node render.js reel16 [fps] [from] [to] [--png t]
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
(async () => {
  const name = process.argv[2];
  const outName = name.split('+').pop();
  const pngAt = process.argv.indexOf('--png');
  const dir = __dirname;
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(dir, 'page.html'));
  for (const part of name.split('+')) await page.addScriptTag({ path: path.join(dir, part + '.js') });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => new Promise((r) => { const i = new Image(); i.onload = r; i.src = 'icon.png'; }));
  if (process.env.NOSUB) await page.evaluate(() => { REEL.cues = []; });
  if (pngAt > 0) {
    const times = process.argv.slice(pngAt + 1).map(Number);
    for (const t of times) {
      await page.evaluate((t) => render(t), t);
      await page.evaluate(() => Promise.all([...document.images].map((i) => i.complete ? 1 : new Promise((r) => { i.onload = i.onerror = r; }))));
      await page.screenshot({ path: path.join(dir, 'out', `${outName}_${t}.png`) });
    }
    await browser.close();
    return;
  }
  const fps = 30;
  const dur = await page.evaluate(() => REEL.duration);
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', path.join(dir, 'out', outName + '_video.mp4')], { stdio: ['pipe', 'inherit', 'inherit'] });
  const N = Math.round(dur * fps);
  for (let i = 0; i < N; i++) {
    await page.evaluate((t) => render(t), i / fps);
    await page.evaluate(() => Promise.all([...document.images].map((i) => i.complete ? 1 : new Promise((r) => { i.onload = i.onerror = r; }))));
    const buf = await page.screenshot({ type: 'jpeg', quality: 93 });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
    if (i % 150 === 0) console.log(name, i, '/', N);
  }
  ff.stdin.end();
  await new Promise((r) => ff.on('close', r));
  await browser.close();
})();
