// Μηχανή για τα reels 16–18: δωμάτιο, ανθρωπάκια, κινητό, υπότιτλοι.
// render(t) σχεδιάζει το καρέ τη στιγμή t (δευτερόλεπτα), ντετερμινιστικά.

const W = 1080, H = 1920;
const C = {
  bg: '#0E0F12', surface: '#17191E', raised: '#1F2228', border: '#2A2D34',
  text: '#F2F2F0', muted: '#A0A3AB', accent: '#1F6F54', bright: '#4CC38A',
  warning: '#F5A35C', danger: '#E5484D',
  cream: '#EFE6D2', ink: '#241B17', skin: '#F4DEC4', hair: '#6E4328',
  blue: '#3F6DB5', orange: '#EE9A4D',
};

// ---------- βοηθητικά ----------
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const ease = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const easeOut = (k) => 1 - Math.pow(1 - k, 3);
const back = (k) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); };
const seg = (t, a, b) => clamp((t - a) / (b - a));
// keys: [[t, v], ...] με ομαλή μετάβαση ανάμεσα
function key(t, keys, fn = ease) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i][0]) {
      const [t0, v0] = keys[i - 1], [t1, v1] = keys[i];
      return lerp(v0, v1, fn(seg(t, t0, t1)));
    }
  }
  return keys[keys.length - 1][1];
}
// διακριτή κατάσταση: [[t, value], ...]
function step(t, keys) {
  let v = keys[0][1];
  for (const [k, val] of keys) if (t >= k) v = val;
  return v;
}
const euro = (v) => v.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' €';
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// ---------- δωμάτιο ----------
function room(t, o = {}) {
  const light = o.light ?? 1;
  const flick = o.flicker ? (0.55 + 0.45 * Math.abs(Math.sin(t * 37) * Math.sin(t * 11))) : 1;
  const L = light * flick;
  let s = '';
  s += `<defs>
    <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1A221E"/><stop offset="1" stop-color="#26332C"/></linearGradient>
    <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A2618"/><stop offset="1" stop-color="#5E3E26"/></linearGradient>
    <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFE7B0" stop-opacity="0.9"/><stop offset="0.25" stop-color="#FFD98A" stop-opacity="0.35"/><stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></radialGradient>
    <linearGradient id="cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE3A3" stop-opacity="0.20"/><stop offset="1" stop-color="#FFE3A3" stop-opacity="0.05"/></linearGradient>
    <radialGradient id="pool" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFE0A0" stop-opacity="0.45"/><stop offset="1" stop-color="#FFE0A0" stop-opacity="0"/></radialGradient>
    <radialGradient id="vig" cx="0.5" cy="0.42" r="0.75"><stop offset="0.45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.75"/></radialGradient>
  </defs>`;
  s += `<rect width="${W}" height="1180" fill="url(#wall)"/>`;
  // ταπετσαρία: λεπτές κάθετες ρίγες
  for (let x = 30; x < W; x += 90) s += `<rect x="${x}" y="0" width="3" height="960" fill="#000" opacity="0.10"/>`;
  // ξύλινη επένδυση
  s += `<rect x="0" y="960" width="${W}" height="220" fill="#1C2621"/><rect x="0" y="952" width="${W}" height="16" fill="#2E3D35"/>`;
  for (let x = 0; x < W; x += 180) s += `<rect x="${x + 22}" y="995" width="136" height="150" rx="6" fill="none" stroke="#11171A" stroke-width="5" opacity="0.6"/>`;
  // πάτωμα
  s += `<rect x="0" y="1180" width="${W}" height="${H - 1180}" fill="url(#floor)"/>`;
  for (let i = 0; i < 9; i++) { const y = 1180 + Math.pow(i / 8, 1.6) * 740; s += `<rect x="0" y="${y}" width="${W}" height="3" fill="#2A1A10" opacity="0.6"/>`; }
  // κάδρο με το πορτοφολάκι
  s += `<g transform="translate(905 560)"><ellipse rx="92" ry="118" fill="#4A2E1C" stroke="#2A1A10" stroke-width="8"/><ellipse rx="70" ry="94" fill="#E9DFC8"/>
    <rect x="-38" y="-30" width="76" height="62" rx="16" fill="${C.accent}"/><rect x="-26" y="-44" width="40" height="22" rx="7" fill="#9AD9B8"/><rect x="-38" y="-6" width="76" height="12" fill="#17573F"/><circle cx="22" cy="0" r="7" fill="#E9DFC8"/></g>`;
  // διακόπτης
  s += `<rect x="70" y="620" width="34" height="56" rx="6" fill="#C9BFAE" opacity="0.8"/><rect x="82" y="634" width="10" height="20" rx="3" fill="#8D8475"/>`;
  // χαλί με κύκλους
  const rings = ['#2A211C', C.cream, '#2A211C', C.accent, '#2A211C', C.cream, '#2A211C', '#D7C7A4'];
  rings.forEach((c, i) => { const k = 1 - i / rings.length; s += `<ellipse cx="540" cy="1560" rx="${560 * k}" ry="${190 * k}" fill="${c}" opacity="${i === 0 ? 0.9 : 0.95}"/>`; });
  // σκαμπό στα πλάγια
  const stool = (x, prop) => `<g transform="translate(${x} 1330)"><ellipse cx="0" cy="0" rx="92" ry="26" fill="#C98F52" stroke="${C.ink}" stroke-width="6"/><rect x="-92" y="0" width="184" height="18" fill="#A46F3C"/>
    <line x1="-70" y1="16" x2="-92" y2="170" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/><line x1="70" y1="16" x2="92" y2="170" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/><line x1="0" y1="20" x2="0" y2="150" stroke="${C.ink}" stroke-width="10" stroke-linecap="round"/>${prop}</g>`;
  s += stool(95, `<rect x="-50" y="-36" width="84" height="26" rx="4" fill="${C.accent}" stroke="${C.ink}" stroke-width="5" transform="rotate(-8)"/>`);
  s += stool(985, `<path d="M-26 -58 h52 v40 a14 14 0 0 1 -14 14 h-24 a14 14 0 0 1 -14 -14z" fill="${C.cream}" stroke="${C.ink}" stroke-width="5"/><path d="M26 -48 q22 4 0 26" fill="none" stroke="${C.ink}" stroke-width="5"/>`);
  // φως
  s += `<polygon points="500,170 580,170 1040,1700 40,1700" fill="url(#cone)" opacity="${0.9 * L}"/>`;
  s += `<ellipse cx="540" cy="1560" rx="520" ry="200" fill="url(#pool)" opacity="${L}"/>`;
  s += `<line x1="540" y1="0" x2="540" y2="110" stroke="#111" stroke-width="5"/><rect x="522" y="100" width="36" height="34" rx="5" fill="#C8A24A" stroke="#6B5420" stroke-width="3"/>`;
  s += `<circle cx="540" cy="170" r="${340}" fill="url(#glow)" opacity="${L}"/>`;
  s += `<path d="M512 134 q-28 30 -10 64 q14 26 38 26 q24 0 38 -26 q18 -34 -10 -64z" fill="${L > 0.4 ? '#FFF4CF' : '#8D876F'}"/>`;
  // σκόνη στο φως
  for (let i = 0; i < 26; i++) {
    const px = 330 + rnd(i) * 420 + Math.sin(t * 0.4 + i) * 30;
    const py = ((rnd(i + 50) * 1300 + t * (12 + rnd(i + 9) * 14)) % 1300) + 250;
    s += `<circle cx="${px}" cy="${py}" r="${2 + rnd(i + 3) * 2.5}" fill="#FFF0C8" opacity="${(0.25 + 0.35 * rnd(i + 7)) * L}"/>`;
  }
  return s;
}
const vignette = (dark = 0) => `<rect width="${W}" height="${H}" fill="url(#vig)"/>` + (dark > 0 ? `<rect width="${W}" height="${H}" fill="#05070A" opacity="${dark}"/>` : '');

// ---------- ανθρωπάκι ----------
// p: {x, y (πατούσες), s, shirt, eyes, mouth, talk, look, tilt, armL:[x,y], armR:[x,y], hair, bob, id, sweat, blush}
function person(t, p) {
  const s = p.s ?? 1;
  const id = p.id ?? 0;
  const bob = Math.sin(t * 2.2 + id) * 4 * (p.bob ?? 1);
  const hipY = -230, topY = -420 + bob, headY = topY - 95;
  const sh = p.shirt || C.blue;
  const ink = C.ink;
  let g = `<g transform="translate(${p.x} ${p.y}) scale(${s})">`;
  // σκιά
  g += `<ellipse cx="0" cy="4" rx="90" ry="18" fill="#000" opacity="0.35"/>`;
  // πόδια
  const legSpread = p.legs ?? 52;
  g += `<path d="M-20 ${hipY} L${-legSpread} -8 l-22 6" fill="none" stroke="${ink}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`;
  g += `<path d="M20 ${hipY} L${legSpread} -8 l22 6" fill="none" stroke="${ink}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`;
  // χέρια (πίσω από κορμό αν κρέμονται)
  const shL = [-52, topY + 40], shR = [52, topY + 40];
  const aL = p.armL || [-88, hipY + 20 + bob * 0.5];
  const aR = p.armR || [88, hipY + 20 + bob * 0.5];
  const arm = (a, b) => {
    const mx = (a[0] + b[0]) / 2 + (b[0] > 0 ? 18 : -18), my = (a[1] + b[1]) / 2 + 14;
    return `<path d="M${a[0]} ${a[1]} Q${mx} ${my} ${b[0]} ${b[1]}" fill="none" stroke="${ink}" stroke-width="10" stroke-linecap="round"/><circle cx="${b[0]}" cy="${b[1]}" r="14" fill="${C.skin}" stroke="${ink}" stroke-width="6"/>`;
  };
  // κορμός
  g += `<rect x="-62" y="${topY}" width="124" height="${hipY - topY + 14}" rx="54" fill="${sh}" stroke="${ink}" stroke-width="7"/>`;
  g += `<rect x="-40" y="${topY + 20}" width="20" height="${hipY - topY - 40}" rx="10" fill="#fff" opacity="0.10"/>`;
  if (!p.armRFront) g += arm(shR, aR);
  if (!p.armLFront) g += arm(shL, aL);
  // κεφάλι
  const tilt = p.tilt ?? 0;
  g += `<g transform="translate(0 ${headY}) rotate(${tilt})">`;
  g += `<circle r="128" fill="${C.skin}" stroke="${ink}" stroke-width="8"/>`;
  // μαλλιά
  const hc = p.hair || C.hair;
  g += `<path d="M-124 -18 C-130 -120 -40 -140 0 -138 C60 -138 132 -110 124 -18 C110 -60 70 -84 18 -86 C-30 -88 -100 -70 -124 -18Z" fill="${hc}" stroke="${ink}" stroke-width="7" stroke-linejoin="round"/>`;
  g += `<path d="M6 -134 q-6 22 4 46" fill="none" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>`;
  g += `<path d="M-10 -136 q-4 -26 18 -30 q-6 14 4 24" fill="${hc}" stroke="${ink}" stroke-width="5" stroke-linejoin="round"/>`;
  // μάτια
  const lx = (p.look ?? 0) * 10;
  const blink = ((t + id * 1.7) % 3.6) < 0.12;
  const eyes = blink && p.eyes !== 'wide' ? 'closed' : (p.eyes || 'calm');
  const ex = [-46, 46], ey = -6;
  for (const x of ex) {
    if (eyes === 'calm') g += `<path d="M${x - 24} ${ey} q24 -12 48 0" fill="none" stroke="${ink}" stroke-width="7" stroke-linecap="round"/><path d="M${x - 20} ${ey + 4} q20 10 40 0" fill="none" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>`;
    else if (eyes === 'closed') g += `<path d="M${x - 22} ${ey + 2} q22 12 44 0" fill="none" stroke="${ink}" stroke-width="7" stroke-linecap="round"/>`;
    else if (eyes === 'open') g += `<ellipse cx="${x}" cy="${ey}" rx="17" ry="21" fill="#fff" stroke="${ink}" stroke-width="5"/><circle cx="${x + lx}" cy="${ey + 2}" r="9" fill="${ink}"/>`;
    else if (eyes === 'wide') g += `<circle cx="${x}" cy="${ey}" r="26" fill="#fff" stroke="${ink}" stroke-width="5"/><circle cx="${x + lx}" cy="${ey}" r="7" fill="${ink}"/>`;
    else if (eyes === 'side') g += `<path d="M${x - 24} ${ey - 6} h48" stroke="${ink}" stroke-width="7" stroke-linecap="round"/><ellipse cx="${x}" cy="${ey + 6}" rx="22" ry="11" fill="#fff" stroke="${ink}" stroke-width="5"/><circle cx="${x + (p.look ?? 1) * 12}" cy="${ey + 7}" r="7" fill="${ink}"/>`;
    else if (eyes === 'happy') g += `<path d="M${x - 22} ${ey + 6} q22 -26 44 0" fill="none" stroke="${ink}" stroke-width="7" stroke-linecap="round"/>`;
  }
  // φρύδια
  const br = p.brows || 'calm';
  const bY = ey - 40;
  if (br === 'calm') g += `<path d="M-70 ${bY} q24 -8 48 -2 M22 ${bY - 2} q24 -6 48 2" fill="none" stroke="${ink}" stroke-width="7" stroke-linecap="round"/>`;
  if (br === 'up') g += `<path d="M-72 ${bY - 16} q24 -14 48 -4 M24 ${bY - 20} q24 -10 48 4" fill="none" stroke="${ink}" stroke-width="7" stroke-linecap="round"/>`;
  if (br === 'angry') g += `<path d="M-72 ${bY - 6} l48 14 M24 ${bY + 8} l48 -14" fill="none" stroke="${ink}" stroke-width="8" stroke-linecap="round"/>`;
  if (br === 'sly') g += `<path d="M-72 ${bY} q24 -2 48 4 M24 ${bY - 14} q24 -12 48 0" fill="none" stroke="${ink}" stroke-width="7" stroke-linecap="round"/>`;
  // στόμα
  const talkAmt = p.talk ? (0.35 + 0.65 * Math.abs(Math.sin(t * 11 + id))) : 0;
  const m = p.mouth || 'flat';
  const my = 58;
  if (talkAmt > 0) g += `<ellipse cx="4" cy="${my}" rx="${16 + 6 * talkAmt}" ry="${4 + 14 * talkAmt}" fill="#5A2A22" stroke="${ink}" stroke-width="5"/>`;
  else if (m === 'flat') g += `<path d="M-14 ${my} q18 -4 32 -2" fill="none" stroke="${ink}" stroke-width="6" stroke-linecap="round"/>`;
  else if (m === 'smile') g += `<path d="M-26 ${my - 6} q28 26 56 0" fill="none" stroke="${ink}" stroke-width="7" stroke-linecap="round"/>`;
  else if (m === 'grin') g += `<path d="M-30 ${my - 8} q32 40 64 0 z" fill="#5A2A22" stroke="${ink}" stroke-width="6" stroke-linejoin="round"/>`;
  else if (m === 'smirk') g += `<path d="M-18 ${my + 2} q22 4 40 -12" fill="none" stroke="${ink}" stroke-width="7" stroke-linecap="round"/>`;
  else if (m === 'o') g += `<ellipse cx="4" cy="${my + 4}" rx="16" ry="22" fill="#5A2A22" stroke="${ink}" stroke-width="6"/>`;
  else if (m === 'frown') g += `<path d="M-24 ${my + 10} q26 -22 52 0" fill="none" stroke="${ink}" stroke-width="7" stroke-linecap="round"/>`;
  else if (m === 'wavy') g += `<path d="M-26 ${my} q9 -8 17 0 t17 0 t17 0 t17 0" fill="none" stroke="${ink}" stroke-width="6" stroke-linecap="round"/>`;
  if (p.blush) g += `<ellipse cx="-78" cy="34" rx="20" ry="10" fill="#E88A7A" opacity="0.5"/><ellipse cx="78" cy="34" rx="20" ry="10" fill="#E88A7A" opacity="0.5"/>`;
  if (p.sweat) { const sy = -40 + ((t * 40) % 30); g += `<path d="M104 ${sy} q14 22 0 30 q-14 -8 0 -30z" fill="#8FD0F0" stroke="${ink}" stroke-width="4"/>`; }
  g += `</g>`;
  if (p.armRFront) g += arm(shR, aR);
  if (p.armLFront) g += arm(shL, aL);
  g += `</g>`;
  return g;
}
// σημεία στον κόσμο για τον ώμο του προσώπου (για χέρι που πατάει το κινητό)
function shoulderWorld(t, p, side = 1) {
  const s = p.s ?? 1, bob = Math.sin(t * 2.2 + (p.id ?? 0)) * 4 * (p.bob ?? 1);
  return [p.x + 52 * side * s, p.y + (-420 + bob + 40) * s];
}

// ---------- εικονίδια ----------
const ic = {
  home: (c) => `<svg width="22" height="22" viewBox="0 0 24 24"><path d="M3 11 12 4l9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" fill="none" stroke="${c}" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  cal: (c) => `<svg width="22" height="22" viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15.5" rx="3" fill="none" stroke="${c}" stroke-width="1.8"/><path d="M3.5 10h17M8 3v4M16 3v4" stroke="${c}" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  clock: (c) => `<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" fill="none" stroke="${c}" stroke-width="1.8"/><path d="M12 7.5V12l3 2" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  gear: (c) => `<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.2" fill="none" stroke="${c}" stroke-width="1.8"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7" stroke="${c}" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  eye: (c, s = 16) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" fill="none" stroke="${c}" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="none" stroke="${c}" stroke-width="2"/></svg>`,
  eyeOff: (c, s = 16) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" fill="none" stroke="${c}" stroke-width="2"/><path d="M4 4l16 16" stroke="${c}" stroke-width="2" stroke-linecap="round"/></svg>`,
  search: (c) => `<svg width="16" height="16" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5" fill="none" stroke="${c}" stroke-width="2"/><path d="M16 16l4.5 4.5" stroke="${c}" stroke-width="2" stroke-linecap="round"/></svg>`,
  chevL: (c) => `<svg width="16" height="16" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  chevR: (c) => `<svg width="16" height="16" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  finger: (c, s = 64) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.4" stroke-linecap="round"><path d="M7.5 4.8A8 8 0 0 1 20 11.5"/><path d="M4.5 8.5A8 8 0 0 0 4 11.5v2"/><path d="M8 11.5a4 4 0 0 1 8 0v1.5a10 10 0 0 1-1 4.5"/><path d="M12 11.5v2a12 12 0 0 1-2.2 7"/><path d="M5.5 17.5a10 10 0 0 0 .5-3.5"/><path d="M16.5 20a14 14 0 0 0 1-3"/><path d="M20 15a17 17 0 0 1-.3 2"/></svg>`,
  lock: (c, s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="3" fill="none" stroke="${c}" stroke-width="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="${c}" stroke-width="2"/></svg>`,
  shield: (c, s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><path d="M12 3l7 3v5.5c0 4.6-3 8-7 9.5-4-1.5-7-4.9-7-9.5V6z" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round"/><path d="M8.8 12.2l2.2 2.2 4.2-4.4" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/></svg>`,
  bell: (c, s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round"/><path d="M10 20.5a2 2 0 0 0 4 0" fill="none" stroke="${c}" stroke-width="2"/></svg>`,
  user: (c, s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.8" fill="none" stroke="${c}" stroke-width="2"/><path d="M4.5 20c1.2-3.6 4-5.3 7.5-5.3s6.3 1.7 7.5 5.3" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/></svg>`,
};

// λογότυπα: χρωματιστό τετράγωνο με σύμβολο (όπως η εφεδρική λύση της εφαρμογής)
const LOGOS = {
  youtube: { bg: '#FFFFFF', fg: '#FF0033', glyph: (s) => `<svg width="${s * 0.62}" height="${s * 0.46}" viewBox="0 0 28 20"><rect width="28" height="20" rx="6" fill="#FF0033"/><path d="M11 6l7 4-7 4z" fill="#fff"/></svg>` },
  netflix: { bg: '#000000', glyph: (s) => `<span style="color:#E50914;font:700 ${s * 0.62}px Inter;letter-spacing:-1px">N</span>` },
  spotify: { bg: '#1ED760', glyph: (s) => `<svg width="${s * 0.62}" height="${s * 0.62}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#000"/><path d="M6 9.5c4-1.3 8.5-1 12 1M7 13c3.2-1 6.7-.7 9.6.8M8 16.2c2.5-.7 5-.5 7.2.6" fill="none" stroke="#1ED760" stroke-width="1.8" stroke-linecap="round"/></svg>` },
  disney: { bg: '#0B1C4A', glyph: (s) => `<span style="color:#fff;font:600 ${s * 0.34}px Inter;letter-spacing:-0.5px">D<span style="color:#5DE0F5">+</span></span>` },
  gym: { bg: '#F5A35C', glyph: (s) => `<svg width="${s * 0.6}" height="${s * 0.6}" viewBox="0 0 24 24"><path d="M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12" stroke="#2A1608" stroke-width="2.4" stroke-linecap="round"/></svg>` },
  icloud: { bg: '#E8EEF8', glyph: (s) => `<svg width="${s * 0.62}" height="${s * 0.62}" viewBox="0 0 24 24"><path d="M7 18h10.5a4 4 0 0 0 .5-8 6 6 0 0 0-11.4-1.4A4.7 4.7 0 0 0 7 18z" fill="#3B8BEB"/></svg>` },
  xbox: { bg: '#107C10', glyph: (s) => `<svg width="${s * 0.58}" height="${s * 0.58}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="#fff" stroke-width="2"/><path d="M7 6c3 2 7 7 9.5 12M17 6c-3 2-7 7-9.5 12" stroke="#fff" stroke-width="2" fill="none"/></svg>` },
  languages: { bg: '#0C8599', glyph: (s) => `<span style="color:#fff;font:700 ${s * 0.42}px Inter">Aa</span>` },
  tutoring: { bg: '#1971C2', glyph: (s) => `<svg width="${s * 0.62}" height="${s * 0.62}" viewBox="0 0 24 24"><path d="M2 9l10-5 10 5-10 5z" fill="#fff"/><path d="M6 11v5c3 2 9 2 12 0v-5" stroke="#fff" stroke-width="2" fill="none"/></svg>` },
  swim: { bg: '#1C7ED6', glyph: (s) => `<svg width="${s * 0.62}" height="${s * 0.62}" viewBox="0 0 24 24"><path d="M2 15c3-2 5 2 8 0s5 2 8 0 3-1 4 0M2 19c3-2 5 2 8 0s5 2 8 0 3-1 4 0" stroke="#fff" stroke-width="2" fill="none"/></svg>` },
  cosmote: { bg: '#E20074', glyph: (s) => `<span style="color:#fff;font:700 ${s * 0.5}px Inter">T</span>` },
};
const logo = (k, s = 36) => { const L = LOGOS[k]; return `<div style="width:${s}px;height:${s}px;border-radius:${s * 0.32}px;background:${L.bg};display:flex;align-items:center;justify-content:center;flex:none;overflow:hidden">${L.glyph(s)}</div>`; };

// ---------- οθόνες εφαρμογής (360 x 760) ----------
const SW = 360, SH = 760;
const F = (w, sz, c = C.text, extra = '') => `font-family:Inter;font-weight:${w};font-size:${sz}px;color:${c};${extra}`;
const statusBar = () => `<div style="height:34px;display:flex;align-items:center;justify-content:space-between;padding:0 22px;${F(600, 13)}"><span>9:41</span><span style="display:flex;gap:5px;align-items:center"><svg width="16" height="11" viewBox="0 0 16 11"><rect x="0" y="7" width="3" height="4" rx="1" fill="#F2F2F0"/><rect x="4.5" y="5" width="3" height="6" rx="1" fill="#F2F2F0"/><rect x="9" y="2.5" width="3" height="8.5" rx="1" fill="#F2F2F0"/><rect x="13" y="0" width="3" height="11" rx="1" fill="#F2F2F0"/></svg><svg width="24" height="12" viewBox="0 0 24 12"><rect x="0.5" y="0.5" width="20" height="11" rx="3" fill="none" stroke="#F2F2F0" opacity="0.5"/><rect x="2" y="2" width="15" height="8" rx="2" fill="#F2F2F0"/></svg></span></div>`;
function tabBar(active) {
  const tabs = [['home', 'Αρχική'], ['cal', 'Ημερολόγιο'], ['plus', ''], ['clock', 'Ιστορικό'], ['gear', 'Ρυθμίσεις']];
  return `<div style="position:absolute;left:0;right:0;bottom:0;height:74px;background:${C.surface};display:flex;align-items:flex-start;justify-content:space-around;padding-top:9px">` +
    tabs.map(([k, l]) => k === 'plus'
      ? `<div data-id="tab-plus" style="width:46px;height:46px;border-radius:23px;background:${C.accent};display:flex;align-items:center;justify-content:center;margin-top:-2px"><svg width="20" height="20" viewBox="0 0 20 20"><path d="M10 3v14M3 10h14" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg></div>`
      : `<div data-id="tab-${k}" style="display:flex;flex-direction:column;align-items:center;gap:3px;width:58px">${ic[k](active === k ? C.bright : C.muted)}<span style="${F(500, 9.5, active === k ? C.bright : C.muted)}">${l}</span></div>`).join('') + `</div>`;
}
function row(sub, opts = {}) {
  const amt = opts.hidden ? '•••• €' : euro(sub.price);
  return `<div style="display:flex;align-items:center;gap:12px;padding:11px 14px;${opts.last ? '' : `border-bottom:1px solid ${C.border}`};${opts.style || ''}">${logo(sub.logo, 36)}
    <div style="flex:1;min-width:0"><div style="${F(500, 14.5)}">${sub.name}${sub.trial ? ` <span style="margin-left:6px;padding:2px 8px;border-radius:99px;background:rgba(238,154,77,0.18);${F(600, 10.5, C.orange)}">Δοκιμή</span>` : ''}</div><div style="${F(400, 11.5, C.muted)};margin-top:2px">${sub.date}${sub.when ? ` · <span style="color:${C.warning}">${sub.when}</span>` : ''}</div></div>
    <div style="${F(600, 14.5)};font-variant-numeric:tabular-nums">${amt}</div></div>`;
}
// home: {total, subs:[...], count, hidden, scroll, highlight:index, newIdx, newK}
function screenHome(st) {
  const hidden = st.hidden;
  const total = hidden ? '•••• €' : euro(st.total);
  const paid = hidden ? '•••• €' : euro(st.paid ?? 0);
  const left = hidden ? '•••• €' : euro(st.total - (st.paid ?? 0));
  let rows = '';
  st.subs.forEach((s, i) => {
    let style = '';
    if (st.newIdx === i) { const k = st.newK ?? 1; style = `opacity:${k};transform:translateY(${(1 - k) * -14}px);background:rgba(76,195,138,${0.18 * (1 - Math.abs(k - 0.6))})`; }
    rows += row(s, { hidden, last: i === st.subs.length - 1, style });
  });
  return `<div style="position:absolute;inset:0;background:${C.bg}">${statusBar()}
  <div style="padding:6px 20px 0;transform:translateY(${-(st.scroll || 0)}px)">
    <div style="${F(400, 12.5, C.muted)}">Καλημέρα</div>
    <div style="display:flex;justify-content:space-between;align-items:center"><div style="${F(600, 26, C.text, 'letter-spacing:-0.5px')}">Το Τσεπάκι μου</div></div>
    <div style="margin-top:14px;background:${C.accent};border-radius:26px;padding:18px">
      <div style="display:flex;justify-content:space-between;align-items:center"><span style="${F(500, 12.5, '#DDF2E7')}">${st.monthLabel || 'Δεκέμβριος 2026'}</span>
      <span style="display:flex;gap:6px;align-items:center"><span style="background:rgba(255,255,255,0.14);border-radius:99px;padding:4px 10px;${F(500, 11, '#fff')}">${st.count ?? st.subs.length} συνδρομές</span>
      <span data-id="eye" style="width:26px;height:26px;border-radius:13px;background:rgba(255,255,255,${st.eyePress ? 0.35 : 0.14});display:flex;align-items:center;justify-content:center">${hidden ? ic.eyeOff('#fff', 15) : ic.eye('#fff', 15)}</span></span></div>
      <div style="${F(600, 38, '#fff', 'letter-spacing:-1px;font-variant-numeric:tabular-nums')};margin-top:10px">${total}</div>
      <div style="${F(400, 12, '#D5EEE1')}">το σύνολο αυτού του μήνα</div>
      ${st.yearly != null ? `<div style="${F(500, 12, '#fff')};margin-top:6px;opacity:${st.yearlyK ?? 1}">${hidden ? '•••• €' : euro(st.yearly)} τον χρόνο</div>` : ''}
      <div style="display:flex;gap:8px;margin-top:12px">
        <div style="flex:1;background:rgba(255,255,255,0.13);border-radius:16px;padding:9px 12px"><div style="${F(400, 10.5, '#D5EEE1')}">Πληρώθηκαν</div><div style="${F(600, 14, '#fff')}">${paid}</div></div>
        <div style="flex:1;background:rgba(255,255,255,0.13);border-radius:16px;padding:9px 12px"><div style="${F(400, 10.5, '#D5EEE1')}">Απομένουν</div><div style="${F(600, 14, '#fff')}">${left}</div></div>
      </div></div>
    <div style="display:flex;justify-content:space-between;align-items:center;margin:20px 0 10px"><span style="${F(600, 16)}">Επόμενες χρεώσεις</span><span style="${F(500, 12, C.bright)}">Όλες</span></div>
    <div style="background:${C.surface};border-radius:24px;overflow:hidden">${rows}</div>
  </div>${tabBar('home')}</div>`;
}
const CATALOG = [
  { k: 'netflix', n: 'Netflix', c: 'Streaming' }, { k: 'spotify', n: 'Spotify', c: 'Μουσική' },
  { k: 'youtube', n: 'YouTube Premium', c: 'Streaming' }, { k: 'disney', n: 'Disney+', c: 'Streaming' },
  { k: 'cosmote', n: 'MagentaTV', c: 'TV' }, { k: 'xbox', n: 'Xbox Game Pass', c: 'Gaming' },
];
const OFFLINE = [
  { k: 'gym', n: 'Γυμναστήριο', c: 'Δραστηριότητες' }, { k: 'tutoring', n: 'Φροντιστήριο', c: 'Δραστηριότητες' },
  { k: 'languages', n: 'Ξένες γλώσσες', c: 'Δραστηριότητες' }, { k: 'swim', n: 'Κολύμβηση', c: 'Δραστηριότητες' },
];
// catalog: {query, caret, filtered(bool), pressIdx, offline(bool), scroll}
function screenCatalog(st) {
  const q = st.query || '';
  const items = q ? CATALOG.filter((c) => c.n.toLowerCase().startsWith(q.toLowerCase())) : CATALOG;
  const card = (c, i) => `<div data-id="cat-${c.k}" style="background:${C.surface};border-radius:18px;padding:12px;height:104px;position:relative;${st.pressIdx === i ? 'transform:scale(0.96);background:#23262D' : ''}">${logo(c.k, 40)}
     <div style="${F(500, 13.5)};margin-top:12px">${c.n}</div><div style="${F(400, 11, C.muted)}">${c.c}</div>
     <div style="position:absolute;right:10px;top:10px;width:24px;height:24px;border-radius:12px;background:${C.raised};display:flex;align-items:center;justify-content:center"><svg width="12" height="12" viewBox="0 0 12 12"><path d="M6 2v8M2 6h8" stroke="${C.muted}" stroke-width="1.6" stroke-linecap="round"/></svg></div></div>`;
  return `<div style="position:absolute;inset:0;background:${C.bg}">${statusBar()}<div style="position:absolute;left:0;right:0;top:34px;bottom:74px;overflow:hidden">
  <div style="padding:6px 20px;transform:translateY(${-(st.scroll || 0)}px)">
    <div style="${F(600, 26, C.text, 'letter-spacing:-0.5px')}">Νέα συνδρομή</div>
    <div data-id="search" style="margin-top:14px;background:${C.surface};border-radius:16px;height:44px;display:flex;align-items:center;gap:8px;padding:0 14px;${st.focus ? `box-shadow:0 0 0 1.5px ${C.bright} inset` : ''}">${ic.search(C.muted)}
      <span style="${F(400, 14, q ? C.text : C.muted)}">${q || 'Αναζήτηση, π.χ. Netflix'}</span>${st.focus && st.caret ? `<span style="width:1.5px;height:18px;background:${C.bright};margin-left:-6px"></span>` : ''}</div>
    <div style="display:flex;gap:8px;margin-top:12px">${['Όλα', 'Streaming', 'Μουσική', 'Gaming'].map((c, i) => `<span style="height:32px;padding:0 14px;border-radius:99px;display:flex;align-items:center;${i === 0 ? `background:${C.text};${F(500, 12.5, C.bg)}` : `background:${C.surface};${F(500, 12.5, C.text)}`}">${c}</span>`).join('')}</div>
    <div style="${F(600, 14)};margin:16px 0 10px">${q ? 'Αποτελέσματα' : 'Δημοφιλείς στην Ελλάδα'}</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${items.map(card).join('')}</div>
    ${q ? '' : `<div style="text-align:center;${F(500, 12.5, C.bright)};margin-top:14px">Δείξε όλες (41)</div>`}
    ${st.offline ? `<div style="${F(600, 14)};margin:22px 0 2px">Συνδρομές εκτός internet</div><div style="${F(400, 11.5, C.muted)};margin-bottom:10px">Ό,τι πληρώνεις σταθερά: γυμναστήριο, μαθήματα, φροντιστήριο, ενοίκιο.</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${OFFLINE.map((c, i) => card(c, 100 + i)).join('')}</div>` : ''}
  </div></div>${tabBar('')}</div>`;
}
// form: {svc, plans:[[name,price]], sel, price, savePress}
function screenForm(st) {
  const svc = st.svc;
  return `<div style="position:absolute;inset:0;background:${C.bg}">${statusBar()}
  <div style="padding:6px 20px">
    <div style="display:flex;align-items:center;gap:6px">${ic.chevL(C.text)}<span style="${F(600, 18)}">Νέα συνδρομή</span></div>
    <div style="display:flex;flex-direction:column;align-items:center;margin-top:16px">${logo(svc.k, 64)}<div style="${F(600, 17)};margin-top:8px">${svc.n}</div></div>
    ${st.plans && st.plans.length ? `<div style="${F(500, 12, C.muted)};margin:16px 0 6px">Πακέτο</div>
    <div style="display:flex;flex-wrap:wrap;gap:8px">${st.plans.map((p, i) => `<span data-id="plan-${i}" style="height:34px;padding:0 12px;border-radius:99px;display:flex;align-items:center;${st.sel === i ? `background:${C.text};${F(500, 12.5, C.bg)}` : `background:${C.surface};${F(500, 12.5, C.text)}`};${st.press === i ? 'transform:scale(0.95)' : ''}">${p[0]} · ${euro(p[1]).replace(' €', ' €/μήνα')}</span>`).join('')}</div>
    ${st.trialMode ? '' : `<div style="${F(400, 11, C.muted)};margin-top:8px">Τιμές Δεκεμβρίου 2026. Αν πληρώνεις άλλο ποσό, άλλαξέ το από κάτω.</div>`}` : `<div style="${F(400, 11.5, C.muted)};margin-top:12px;text-align:center">Την πληρώνεις εσύ, π.χ. με μετρητά ή μεταφορά. Πατάς «Πλήρωσα» και σου θυμίζω αν την ξεχάσεις.</div>`}
    <div style="${F(500, 12, C.muted)};margin:14px 0 6px">Τιμή</div>
    <div data-id="price" style="background:${C.surface};border-radius:16px;height:46px;display:flex;align-items:center;justify-content:space-between;padding:0 14px;${F(500, 15, (st.price || st.priceText) ? C.text : C.muted)};${st.priceFocus ? `box-shadow:0 0 0 1.5px ${C.bright} inset` : ''}"><span>${st.priceText != null ? (st.priceText || '0,00') + (st.priceFocus && Math.floor(st.caretT * 2.5) % 2 === 0 ? '<span style="display:inline-block;width:1.5px;height:17px;background:' + C.bright + ';margin-left:2px;vertical-align:middle"></span>' : '') : st.price ? st.price.toFixed(2).replace('.', ',') : '0,00'}</span><span style="color:${C.muted}">€</span></div>
    ${st.trialMode ? `<div style="margin-top:14px;background:${C.surface};border-radius:16px;padding:12px 14px;${st.trialGlow ? `box-shadow:0 0 0 ${1.5 + 2 * st.trialGlow}px rgba(238,154,77,${0.5 + 0.5 * st.trialGlow}) inset` : ''}"><div style="display:flex;align-items:center;justify-content:space-between"><span style="${F(500, 14)}">Είναι δωρεάν δοκιμή</span>
      <span data-id="tog-trial" style="width:46px;height:28px;border-radius:14px;background:${st.trial ? C.accent : C.raised};position:relative;${st.trialPress ? 'transform:scale(0.94)' : ''}"><span style="position:absolute;top:3px;left:${st.trial ? 21 : 3}px;width:22px;height:22px;border-radius:11px;background:#fff"></span></span></div>
      <div style="${F(400, 11, C.muted)};margin-top:6px">Θα σου θυμίσουμε πριν λήξει, για να την ακυρώσεις αν δεν τη θες.</div></div>` : `<div style="${F(500, 12, C.muted)};margin:14px 0 6px">Συχνότητα</div>
    <div style="background:${C.surface};border-radius:16px;height:44px;display:flex;padding:4px"><span style="flex:1;border-radius:12px;background:${C.raised};display:flex;align-items:center;justify-content:center;${F(500, 13)}">Μηνιαία</span><span style="flex:1;display:flex;align-items:center;justify-content:center;${F(500, 13, C.muted)}">Ετήσια</span></div>`}
    <div style="${F(500, 12, st.trial ? C.orange : C.muted)};margin:14px 0 6px">${st.trial ? 'Λήγει η δοκιμή' : 'Επόμενη χρέωση'}</div>
    <div data-id="next-date" style="background:${C.surface};border-radius:16px;height:46px;display:flex;align-items:center;padding:0 14px;${F(500, 14)};${st.dateGlow ? `box-shadow:0 0 0 ${1.5 + 2 * st.dateGlow}px rgba(238,154,77,${0.5 + 0.5 * st.dateGlow}) inset` : ''}">${st.date || 'Τετάρτη 23/12'}</div>
  </div>
  <div data-id="save" style="position:absolute;left:20px;right:20px;bottom:26px;height:52px;border-radius:20px;background:${C.accent};display:flex;align-items:center;justify-content:center;${F(600, 15, '#fff')};${st.savePress ? 'transform:scale(0.97);opacity:0.85' : ''}">Αποθήκευση</div></div>`;
}
// calendar: {sel, dots:{day:[logos]}, pulse:day, list:[subs], monthTotal}
function screenCalendar(st) {
  const days = ['Δ', 'Τ', 'Τ', 'Π', 'Π', 'Σ', 'Κ'];
  const first = st.first ?? 1; // 1/12/2026 είναι Τρίτη → στήλη 1
  let cells = '';
  for (let i = 0; i < first; i++) cells += '<div></div>';
  for (let d = 1; d <= 31; d++) {
    const sel = st.sel === d, dots = st.dots[d] || [];
    const pulse = st.pulse && st.pulse[d] ? st.pulse[d] : 0;
    cells += `<div style="height:44px;display:flex;flex-direction:column;align-items:center;gap:3px">
      <div data-id="day-${d}" style="width:32px;height:32px;border-radius:16px;display:flex;align-items:center;justify-content:center;${sel ? `background:${C.accent};${F(600, 13.5, '#fff')}` : d === (st.today ?? 8) ? `box-shadow:0 0 0 1.5px ${C.muted} inset;${F(500, 13.5)}` : F(500, 13.5)}">${d}</div>
      <div style="display:flex;gap:2px;height:7px;transform:scale(${1 + pulse * 0.8})">${dots.map((c) => `<span style="width:6px;height:6px;border-radius:3px;background:${c}"></span>`).join('')}</div></div>`;
  }
  const list = st.list && st.list.length
    ? `<div style="background:${C.surface};border-radius:22px;overflow:hidden;opacity:${st.listK ?? 1};transform:translateY(${(1 - (st.listK ?? 1)) * 12}px)">${st.list.map((s, i) => row(s, { last: i === st.list.length - 1 })).join('')}</div>`
    : `<div style="${F(400, 12.5, C.muted)}">Καμία χρέωση αυτή τη μέρα.</div>`;
  return `<div style="position:absolute;inset:0;background:${C.bg}">${statusBar()}
  <div style="padding:6px 20px">
    <div style="${F(600, 26, C.text, 'letter-spacing:-0.5px')}">Ημερολόγιο</div>
    <div style="margin-top:12px;background:${C.surface};border-radius:24px;padding:12px 10px 8px">
      <div style="display:flex;align-items:center;justify-content:space-between;padding:0 6px"><span style="width:30px;height:30px;border-radius:15px;background:${C.raised};display:flex;align-items:center;justify-content:center">${ic.chevL(C.text)}</span>
        <div style="text-align:center"><div style="${F(600, 14.5)}">${st.monthLabel || 'Δεκέμβριος 2026'}</div><div style="${F(400, 11, C.muted)}">${euro(st.monthTotal)} · πληρώθηκαν ${euro(st.paid ?? 0)}</div></div>
        <span style="width:30px;height:30px;border-radius:15px;background:${C.raised};display:flex;align-items:center;justify-content:center">${ic.chevR(C.text)}</span></div>
      <div style="display:grid;grid-template-columns:repeat(7,1fr);margin-top:10px;text-align:center;${F(500, 11, C.muted)}">${days.map((d) => `<div>${d}</div>`).join('')}</div>
      <div style="display:grid;grid-template-columns:repeat(7,1fr);margin-top:6px">${cells}</div>
    </div>
    <div style="${F(600, 14)};margin:16px 0 8px">${st.sel ? st.selLabel : 'Διάλεξε μέρα'}</div>
    ${list}
  </div>${tabBar('cal')}</div>`;
}
// history: {year, barsK, months:[...] , avg, count, saved}
function screenHistory(st) {
  const months = st.months;
  const max = Math.max(...months.map((m) => m[1]));
  const bars = months.map(([l, v], i) => {
    const k = clamp((st.barsK ?? 1) * months.length - i);
    const h = 92 * (v / max) * easeOut(k);
    return `<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:5px"><div style="height:96px;display:flex;align-items:flex-end"><div style="width:15px;height:${h}px;border-radius:6px;background:${i === months.length - 1 ? C.bright : '#2F6B53'}"></div></div><span style="${F(500, 9.5, C.muted)}">${l}</span></div>`;
  }).join('');
  return `<div style="position:absolute;inset:0;background:${C.bg}">${statusBar()}
  <div style="padding:6px 20px">
    <div style="${F(600, 26, C.text, 'letter-spacing:-0.5px')}">Ιστορικό</div>
    <div style="margin-top:12px;background:${C.surface};border-radius:24px;padding:16px">
      <div style="${F(500, 12, C.muted)}">Πλήρωσες φέτος</div>
      <div style="${F(600, 34, C.text, 'letter-spacing:-1px;font-variant-numeric:tabular-nums')}">${euro(st.year)}</div>
      <div style="display:flex;gap:8px;margin-top:10px"><div style="flex:1;background:${C.raised};border-radius:16px;padding:9px 12px"><div style="${F(400, 10.5, C.muted)}">Χρεώσεις</div><div style="${F(600, 14)}">${st.count}</div></div>
      <div style="flex:1;background:${C.raised};border-radius:16px;padding:9px 12px"><div style="${F(400, 10.5, C.muted)}">Μέσος όρος / μήνα</div><div style="${F(600, 14)}">${euro(st.avg)}</div></div></div>
    </div>
    <div style="margin-top:12px;background:${C.surface};border-radius:20px;padding:12px 14px;display:flex;gap:10px;align-items:center"><span style="width:30px;height:30px;border-radius:15px;background:rgba(76,195,138,0.15);display:flex;align-items:center;justify-content:center">${ic.shield(C.bright, 16)}</span><div><div style="${F(500, 13)}">Γλίτωσες ${euro(st.saved)} φέτος</div><div style="${F(400, 11, C.muted)}">Όσα θα είχαν χρεωθεί από συνδρομές που ακύρωσες.</div></div></div>
    <div style="${F(600, 14)};margin:16px 0 8px">Ανά μήνα</div>
    <div style="background:${C.surface};border-radius:24px;padding:14px 10px 10px"><div style="${F(500, 11, C.muted)};padding:0 6px">${st.monthLabel}</div><div style="${F(600, 20)};padding:0 6px;margin-bottom:6px">${euro(months[months.length - 1][1])}</div><div style="display:flex">${bars}</div></div>
  </div>${tabBar('clock')}</div>`;
}
// settings: {lock(bool), lockPress, scroll}
function screenSettings(st) {
  const tog = (on, id = '') => `<span data-id="${id}" style="width:46px;height:28px;border-radius:14px;background:${on ? C.accent : C.raised};position:relative;flex:none"><span style="position:absolute;top:3px;left:${on ? 21 : 3}px;width:22px;height:22px;border-radius:11px;background:#fff"></span></span>`;
  const item = (icon, title, sub, right, press) => `<div style="display:flex;gap:12px;align-items:center;padding:12px 14px;border-bottom:1px solid ${C.border};${press ? 'background:#23262D' : ''}"><span style="width:32px;height:32px;border-radius:10px;background:${C.raised};display:flex;align-items:center;justify-content:center;flex:none">${icon}</span><div style="flex:1"><div style="${F(500, 14)}">${title}</div>${sub ? `<div style="${F(400, 11, C.muted)};margin-top:2px">${sub}</div>` : ''}</div>${right}</div>`;
  const lockOn = st.lock;
  return `<div style="position:absolute;inset:0;background:${C.bg}">${statusBar()}
  <div style="padding:6px 20px">
    <div style="${F(600, 26, C.text, 'letter-spacing:-0.5px')}">Ρυθμίσεις</div>
    <div style="${F(500, 12, C.muted)};margin:16px 0 8px">Ασφάλεια</div>
    <div style="background:${C.surface};border-radius:22px;overflow:hidden">
      ${item(ic.lock(C.text, 17), 'Κλείδωμα εφαρμογής', 'Ζητάει δακτυλικό ή τον κωδικό του κινητού κάθε φορά που ανοίγεις το Τσεπάκι.', tog(lockOn, 'tog-lock'), st.lockPress)}
      ${item(ic.eyeOff(C.text, 17), 'Απόκρυψη ποσών', 'Πατάς το ματάκι στην αρχική.', tog(st.hide))}
    </div>
    <div style="${F(500, 12, C.muted)};margin:16px 0 8px">Υπενθυμίσεις</div>
    <div style="background:${C.surface};border-radius:22px;overflow:hidden">
      ${item(ic.bell(C.text, 17), 'Πριν από κάθε χρέωση', '2 μέρες πριν · 10:00', ic.chevR(C.muted))}
      ${item(ic.clock(C.text), 'Ετήσιες συνδρομές', 'μία εβδομάδα πριν', ic.chevR(C.muted))}
    </div>
    <div style="${F(500, 12, C.muted)};margin:16px 0 8px">Απόρρητο</div>
    <div style="background:${C.surface};border-radius:22px;padding:14px;display:flex;gap:12px;${st.privacyGlow ? `box-shadow:0 0 0 ${2 * st.privacyGlow}px ${C.bright} inset` : ''}"><span style="width:32px;height:32px;border-radius:10px;background:rgba(76,195,138,0.15);display:flex;align-items:center;justify-content:center;flex:none">${ic.shield(C.bright, 17)}</span><div style="${F(400, 12.5, C.text)};line-height:1.45">Όλα τα δεδομένα σου μένουν μόνο σε αυτό το κινητό. Δεν συνδεόμαστε με τράπεζα και δεν στέλνουμε τίποτα σε server.</div></div>
    <div style="background:${C.surface};border-radius:22px;padding:14px;display:flex;gap:12px;margin-top:10px;align-items:center"><span style="width:32px;height:32px;border-radius:10px;background:${C.raised};display:flex;align-items:center;justify-content:center;flex:none">${ic.user(C.text, 17)}</span><div style="${F(500, 13.5)}">Χωρίς λογαριασμό. Χωρίς εγγραφή.</div></div>
  </div>${tabBar('gear')}</div>`;
}
// lock: {scan (0..1), fail (0..1 shake), ok}
function screenLock(st) {
  const shake = st.fail ? Math.sin(st.fail * 40) * 10 * (1 - st.fail) : 0;
  const col = st.fail > 0 ? C.danger : st.ok ? C.bright : C.text;
  return `<div style="position:absolute;inset:0;background:${C.bg}">${statusBar()}
    <div style="position:absolute;top:150px;left:0;right:0;display:flex;flex-direction:column;align-items:center">
      <img src="icon.png" style="width:76px;height:76px;border-radius:22px"/>
      <div style="${F(600, 20)};margin-top:18px">Το Τσεπάκι είναι κλειδωμένο</div>
      <div style="${F(400, 13, C.muted)};margin-top:6px">Ξεκλείδωσε με το δακτυλικό σου</div>
    </div>
    <div style="position:absolute;top:470px;left:0;right:0;display:flex;flex-direction:column;align-items:center;transform:translateX(${shake}px)">
      <div data-id="finger" style="width:104px;height:104px;border-radius:52px;background:${C.surface};display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 ${st.scan ? 6 + 6 * Math.sin(st.scan * 12) : 0}px rgba(76,195,138,0.18)">${ic.finger(col, 60)}</div>
      <div style="${F(500, 13, st.fail > 0 ? C.danger : C.muted)};margin-top:14px;height:18px">${st.fail > 0 ? 'Δεν αναγνωρίστηκε. Δοκίμασε ξανά.' : ''}</div>
    </div></div>`;
}
const SCREENS = { home: screenHome, catalog: screenCatalog, form: screenForm, calendar: screenCalendar, history: screenHistory, settings: screenSettings, lock: screenLock };

// ---------- κινητό ----------
// ph: {x,y (κέντρο), s (κλίμακα), rot, screen, st, screen2, st2, mix (0..1 slide), notif, coin, tap:{x,y,k}}
const PH_W = SW + 24, PH_H = SH + 24;
function phoneHTML(t, ph) {
  const a = SCREENS[ph.screen](ph.st);
  let inner = `<div style="position:absolute;inset:0;transform:translateX(${-(ph.mix || 0) * 40}px);opacity:${1 - (ph.mix || 0)}">${a}</div>`;
  if (ph.screen2 && ph.mix > 0) inner += `<div style="position:absolute;inset:0;transform:translateX(${(1 - ph.mix) * 60}px);opacity:${ph.mix}">${SCREENS[ph.screen2](ph.st2)}</div>`;
  // κερματάκι που πέφτει στο τσεπάκι
  if (ph.coin != null && ph.coin > 0 && ph.coin < 1) {
    const k = ph.coin;
    const cy = lerp(-120, 300, easeOut(clamp(k / 0.45)));
    const show = 1 - seg(k, 0.85, 1);
    inner += `<div style="position:absolute;inset:0;background:rgba(14,15,18,${0.75 * show});display:flex;flex-direction:column;align-items:center">
      <div style="position:absolute;top:${cy}px;left:160px;width:40px;height:40px;border-radius:20px;background:#F2C14E;border:3px solid #B8862A;opacity:${k < 0.5 ? 1 : 0};display:flex;align-items:center;justify-content:center;${F(700, 18, '#8A5E12')}">€</div>
      <div style="position:absolute;top:310px;transform:scale(${1 + 0.12 * Math.sin(clamp((k - 0.45) / 0.2) * Math.PI)});opacity:${show}"><div style="width:120px;height:96px;border-radius:26px;background:${C.accent};position:relative"><div style="position:absolute;left:18px;top:-20px;width:60px;height:30px;border-radius:9px;background:#9AD9B8"></div><div style="position:absolute;left:0;right:0;top:40px;height:16px;background:#17573F"></div></div></div>
      <div style="position:absolute;top:440px;${F(600, 17, '#fff')};opacity:${seg(k, 0.5, 0.6) * show}">Αποθηκεύτηκε</div></div>`;
  }
  // ειδοποίηση από πάνω
  if (ph.notif) {
    const n = ph.notif;
    inner += `<div style="position:absolute;left:10px;right:10px;top:${lerp(-110, 40, back(clamp(n.k)))}px;background:#2A2D34;border-radius:20px;padding:12px;display:flex;gap:10px;box-shadow:0 10px 30px rgba(0,0,0,0.5)"><img src="icon.png" style="width:34px;height:34px;border-radius:10px"/><div style="flex:1"><div style="display:flex;justify-content:space-between;${F(500, 10.5, C.muted)}"><span>ΤΣΕΠΑΚΙ</span><span>τώρα</span></div><div style="${F(600, 13.5)}">${n.title}</div><div style="${F(400, 12.5, '#D8D8D4')}">${n.body}</div></div></div>`;
  }
  if (ph.tap && ph.tap.k > 0 && ph.tap.k < 1) {
    const k = ph.tap.k;
    inner += `<div style="position:absolute;left:${ph.tap.x - 30}px;top:${ph.tap.y - 30}px;width:60px;height:60px;border-radius:30px;background:rgba(255,255,255,${0.35 * (1 - k)});transform:scale(${0.4 + k * 1.2})"></div>`;
  }
  return `<div style="position:absolute;left:${ph.x - PH_W / 2}px;top:${ph.y - PH_H / 2}px;width:${PH_W}px;height:${PH_H}px;transform:rotate(${ph.rot || 0}deg) scale(${ph.s});transform-origin:center;opacity:${ph.op ?? 1}">
    <div style="position:absolute;inset:0;border-radius:56px;background:#0A0A0C;box-shadow:0 40px 80px rgba(0,0,0,0.55), 0 0 0 3px #2B2E35 inset"></div>
    <div style="position:absolute;left:12px;top:12px;width:${SW}px;height:${SH}px;border-radius:46px;overflow:hidden;background:${C.bg}">${inner}
      <div style="position:absolute;top:9px;left:50%;margin-left:-14px;width:28px;height:28px;border-radius:14px;background:#000"></div></div></div>`;
}
// μετατροπή σημείου οθόνης κινητού → συντεταγμένες καρέ
function phonePoint(ph, sx, sy) {
  const dx = (sx + 12 - PH_W / 2) * ph.s, dy = (sy + 12 - PH_H / 2) * ph.s;
  const r = (ph.rot || 0) * Math.PI / 180;
  return [ph.x + dx * Math.cos(r) - dy * Math.sin(r), ph.y + dx * Math.sin(r) + dy * Math.cos(r)];
}
// χέρι με δείκτη που πατάει (μακρύ ραβδί από τον ώμο)
function pointer(from, tip, press) {
  const [x0, y0] = from, [x1, y1] = tip;
  const d = Math.hypot(x1 - x0, y1 - y0) || 1;
  const ux = (x1 - x0) / d, uy = (y1 - y0) / d;
  const fx = x1 - ux * 50, fy = y1 - uy * 50;
  const ang = Math.atan2(uy, ux) * 180 / Math.PI;
  const mx = (x0 + fx) / 2 - uy * 40, my = (y0 + fy) / 2 + Math.abs(ux) * 40;
  const sc = press ? 0.88 : 1;
  return `<path d="M${x0} ${y0} Q${mx} ${my} ${fx} ${fy}" fill="none" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/>
   <g transform="translate(${x1} ${y1}) rotate(${ang - 90}) scale(${sc})"><circle cx="0" cy="-52" r="27" fill="${C.skin}" stroke="${C.ink}" stroke-width="6"/><rect x="-10" y="-50" width="20" height="50" rx="10" fill="${C.skin}" stroke="${C.ink}" stroke-width="6"/><path d="M-16 -66 q16 8 32 0" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/></g>`;
}

// ---------- υπότιτλοι ----------
function subtitle(t, cues) {
  const cue = cues.find((c) => t >= c.a - 0.05 && t <= c.b + 0.25);
  if (!cue) return '';
  const k = seg(t, cue.a - 0.05, cue.a + 0.2), out = 1 - seg(t, cue.b, cue.b + 0.25);
  const words = cue.text.split(' ');
  const total = cue.text.length;
  const prog = cue.marks ? key(t, cue.marks, (k) => k) : seg(t, cue.a, cue.b - 0.2) * total;
  let acc = 0;
  const hl = cue.who === 'B' ? C.orange : cue.who === 'F' ? '#F2C14E' : C.bright;
  const html = words.map((w) => {
    const st = acc; acc += w.length + 1;
    const on = prog >= st;
    const cur = prog >= st && prog < acc;
    return `<span style="color:${cur ? hl : on ? '#fff' : 'rgba(255,255,255,0.92)'}">${w}</span>`;
  }).join(' ');
  const label = cue.who && cue.label ? `<div style="font-family:Inter;font-weight:600;font-size:30px;color:${hl};margin-bottom:6px;-webkit-text-stroke:0">${cue.label}</div>` : '';
  return `<div style="position:absolute;left:50px;right:50px;top:${cue.y ?? 1390}px;text-align:center;opacity:${k * out};transform:scale(${0.92 + 0.08 * back(k)})">${label}
    <div style="display:inline-block;background:rgba(8,9,10,0.62);border-radius:34px;padding:16px 30px 20px;font-family:Inter;font-weight:800;font-size:${cue.size ?? 58}px;line-height:1.18;letter-spacing:-0.5px;color:#fff;paint-order:stroke fill;-webkit-text-stroke:10px #0B0B0B;text-wrap:balance">${html}</div></div>`;
}
// μεγάλος τίτλος πάνω
function title(t, tt) {
  if (!tt) return '';
  const k = seg(t, tt.a, tt.a + 0.4), out = 1 - seg(t, tt.b - 0.3, tt.b);
  if (k <= 0 || out <= 0) return '';
  return `<div style="position:absolute;left:80px;right:80px;top:${tt.y ?? 300}px;text-align:center;opacity:${k * out};transform:translateY(${(1 - easeOut(k)) * 20}px)">
    <div style="font-family:Inter;font-weight:700;font-size:${tt.size ?? 70}px;line-height:1.12;letter-spacing:-1px;color:${C.cream};text-wrap:balance">${tt.text}</div>
    ${tt.sub ? `<div style="font-family:Inter;font-weight:500;font-size:34px;color:${C.bright};margin-top:16px">${tt.sub}</div>` : ''}</div>`;
}
// τελική κάρτα
function endCard(t, a, line) {
  const k = seg(t, a, a + 0.5);
  if (k <= 0) return '';
  const ik = back(seg(t, a + 0.2, a + 0.8));
  return `<div style="position:absolute;inset:0;background:rgba(10,12,11,${0.82 * k})"></div>
  <div style="position:absolute;left:0;right:0;top:640px;display:flex;flex-direction:column;align-items:center;opacity:${k}">
    <img src="icon.png" style="width:230px;height:230px;border-radius:62px;transform:scale(${ik});box-shadow:0 20px 60px rgba(31,111,84,0.55)"/>
    <div style="font-family:Inter;font-weight:700;font-size:92px;color:${C.cream};margin-top:40px;letter-spacing:-2px">Τσεπάκι</div>
    <div style="font-family:Inter;font-weight:500;font-size:40px;color:${C.bright};margin-top:10px;opacity:${seg(t, a + 0.6, 1.0 + a)}">${line}</div>
    <div style="margin-top:46px;padding:16px 34px;border-radius:99px;background:${C.cream};font-family:Inter;font-weight:600;font-size:34px;color:#16201B;opacity:${seg(t, a + 1.0, a + 1.4)}">${window.REEL && window.REEL.live ? 'Τώρα στο Google Play' : 'Σύντομα στο Google Play'}</div>
    <div style="margin-top:22px;font-family:Inter;font-weight:500;font-size:30px;color:${C.cream};opacity:${0.85 * seg(t, a + 1.3, a + 1.7)}">Σύντομα και στο App Store</div>
  </div>`;
}

// ---------- κύριο render ----------
// Κάθε reel ορίζει window.REEL = {duration, cues, frame(t) -> {room, cam:{s,x,y}, persons:[], phone, pointer:{person, tap:[sx,sy], press}, title, extraSVG, extraHTML, dark, end:{a,line}}}
function render(t) {
  const R = window.REEL;
  const f = R.frame(t);
  const cam = f.cam || { s: 1, x: 540, y: 960 };
  const worldT = `translate(${540 - cam.x * cam.s} ${960 - cam.y * cam.s}) scale(${cam.s})`;
  let svg = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="position:absolute;inset:0"><g transform="${worldT}">${room(t, f.room || {})}${(f.behind || '')}${(f.persons || []).map((p) => person(t, p)).join('')}${f.extraSVG || ''}</g>${vignette(f.dark || 0)}</svg>`;
  let html = '';
  if (f.phone) html += phoneHTML(t, f.phone);
  let top = '';
  const stage = document.getElementById('stage');
  stage.innerHTML = svg + html;
  if (f.phone && f.pointer && f.pointer.on) {
    const pp = { ...f.pointer };
    const cv = (q) => [540 - cam.x * cam.s + q[0] * cam.s, 960 - cam.y * cam.s + q[1] * cam.s];
    pp.from = cv(pp.from); pp.rest = cv(pp.rest);
    const el = stage.querySelector(`[data-id="${pp.target}"]`);
    let to = pp.rest;
    if (el) { const r = el.getBoundingClientRect(); to = [r.left + r.width / 2 + (pp.dx || 0) * f.phone.s, r.top + r.height / 2 + (pp.dy || 0) * f.phone.s]; }
    const tx = lerp(pp.rest[0], to[0], pp.k), ty = lerp(pp.rest[1], to[1], pp.k);
    let rip = '';
    if (pp.ripple > 0 && pp.ripple < 1) rip = `<circle cx="${to[0]}" cy="${to[1]}" r="${(14 + 44 * pp.ripple) * f.phone.s}" fill="#fff" opacity="${0.4 * (1 - pp.ripple)}"/>`;
    top += `<svg width="${W}" height="${H}" style="position:absolute;inset:0">${rip}${pointer(pp.from, [tx, ty], pp.press)}</svg>`;
  }
  if (f.frontSVG) top += `<svg width="${W}" height="${H}" style="position:absolute;inset:0">${f.frontSVG}</svg>`;
  stage.insertAdjacentHTML('beforeend', top + (f.frontHTML || '') + title(t, f.title) + (f.end ? endCard(t, f.end.a, f.end.line) : '') + subtitle(t, R.cues));
}
window.render = render;
window.H$ = { clamp, lerp, ease, easeOut, back, seg, key, step, euro, rnd, C, phonePoint, shoulderWorld };
