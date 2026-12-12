# Ήχος για το reel «Ανάκριση»: μουσική, ήχος αποσπάσματος με EQ ανά πλάνο, εφέ, φωνή (αν υπάρχει).
import sys, subprocess, json, wave
import numpy as np
src = open(sys.path[0] + '/audio.py').read()
head = src[:src.index('mix = music()')]
sys.argv = ['audio.py', sys.argv[1]]
exec(head)  # SR, N, DUR, info, fx, music helpers

def fx2(kind):
    if kind == 'crunch':
        out = np.zeros(int(0.35 * SR))
        for i in range(5):
            b = LP(noise(0.03), 0.5) * expdecay(0.03, 60) * 0.5; o = int(i * 0.06 * SR); add(out, o, b)
        return out
    if kind == 'tvon':
        d = 0.35; return (LP(noise(d), 0.7) * 0.25 + sine(15700, d) * 0.03) * expdecay(d, 6)
    if kind == 'sting':
        d = 1.2; t = t_(d); return (sine(55, d) + 0.6 * sine(110, d) + 0.3 * sine(165, d)) * np.exp(-t * 2.2) * 0.55
    if kind == 'clatter':
        out = np.zeros(int(0.9 * SR))
        for i in range(7):
            o = int((0.05 * i + rng.random() * 0.04) * SR)
            add(out, o, bell(600 + rng.random() * 900, 0.15, 30) * 0.25); add(out, o, LP(noise(0.05), 0.4) * expdecay(0.05, 50) * 0.3)
        return out
    if kind == 'riser':
        d = 2.1; t = t_(d); return (sweep(80, 400, d) * 0.25 + LP(noise(d), 0.1) * 0.3) * (t / d) ** 2
    if kind == 'hit':
        d = 1.5; t = t_(d); return (sweep(90, 35, d) + LP(noise(d), 0.05) * 0.8) * np.exp(-t * 3) * 0.8
    if kind == 'heartbeat':
        out = np.zeros(int(2.4 * SR))
        for i in range(4):
            for j, o2 in enumerate((0.0, 0.18)):
                b = sine(52, 0.2) * expdecay(0.2, 18) * (0.6 if j == 0 else 0.45); add(out, int((i * 0.62 + o2) * SR), b)
        return out
    if kind == 'tick':
        d = 0.03; return sine(2600, d) * expdecay(d, 150) * 0.18
    if kind == 'ding':
        out = np.zeros(int(1.2 * SR)); add(out, 0, bell(1318, 0.8, 5) * 0.3); add(out, int(0.12 * SR), bell(1760, 1.0, 4) * 0.3); return out
    if kind == 'swell':
        d = 2.2; t = t_(d); s = sum(np.sin(2 * np.pi * f * t) for f in (261.6, 329.6, 392.0, 523.3))
        return s * np.sin(np.pi * t / d) ** 2 * 0.06
    if kind == 'crtoff':
        d = 0.5; t = t_(d); a = (noise(0.03) * 0.6) * expdecay(0.03, 80)
        out = sweep(9000, 200, d) * np.exp(-t * 6) * 0.08; add(out, 0, a); return out
    return fx(kind)

# μουσική: lo-fi στην αρχή, σταματάει στο 2,95, ένταση στο απόσπασμα, ξανά lo-fi από το 18″
lofi = music()
m = np.zeros(N)
def env_seg(t0, t1, fi=0.05, fo=0.3):
    e = np.zeros(N); a, b = int(t0 * SR), min(N, int(t1 * SR)); e[a:b] = 1
    if fi > 0: k = int(fi * SR); e[a:a + k] = np.linspace(0, 1, k)
    if fo > 0: k = int(fo * SR); e[b - k:b] = np.linspace(1, 0, k)
    return e
# tape stop στο τέλος της εισαγωγής
intro = lofi * env_seg(0, 2.95, 0.4, 0.25)
m += intro
m += lofi * env_seg(18.0, DUR, 1.2, 1.2) * 0.9
# drone έντασης στο απόσπασμα
t = np.arange(N) / SR
dr = (np.sin(2 * np.pi * 55 * t) + 0.5 * np.sin(2 * np.pi * 82.4 * t + 0.4 * np.sin(t * 0.7))) * 0.05
dr *= env_seg(3.2, 16.6, 1.5, 0.05) * np.clip((t - 3.2) / 13.4, 0, 1) ** 1.2 * 1.6
m += dr

# ήχος αποσπάσματος
clip = info['clip']
raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', clip['src'], '-t', str(clip['dur']), '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'])
c = np.frombuffer(raw, np.int16).astype(float) / 32768
c = c / (np.max(np.abs(c)) + 1e-9)
f = int(0.25 * SR); c[-f:] *= np.linspace(1, 0, f)
muf = LP(LP(c, 0.12), 0.12) * 1.3  # πνιχτό, «από απέναντι»
# μάσκα: 1 = κοντινό τηλεόρασης (καθαρό)
mask = np.zeros(N)
for s0, s1, k in info['shots']:
    if k == 'B': mask[int(s0 * SR):int(s1 * SR)] = 1
mask = LP(mask, 0.002)
cl = np.zeros(N); o = int(clip['at'] * SR); e = min(N, o + len(c))
seg_mask = mask[o:e]
cl[o:e] = c[:e - o] * seg_mask + muf[:e - o] * (1 - seg_mask) * 0.85

sfx = np.zeros(N)
for t0, kind in info['sfx']:
    s = fx2(kind); o = int(t0 * SR); add(sfx, o, s * 0.85)

voice = np.zeros(N)
if info.get('voice'):
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', info['voice'], '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'])
    v = np.frombuffer(raw, np.int16).astype(float) / 32768
    for s0, s1, d0 in info.get('place') or [[0, len(v) / SR, 0]]:
        ch = v[int(s0 * SR):int(s1 * SR)].copy(); k = int(0.03 * SR)
        ch[:k] *= np.linspace(0, 1, k); ch[-k:] *= np.linspace(1, 0, k); add(voice, int(d0 * SR), ch)
    voice /= np.max(np.abs(voice)) + 1e-9
    w = int(0.05 * SR); en = np.sqrt(np.convolve(voice ** 2, np.ones(w) / w, 'same'))
    m *= 1 - 0.5 * np.clip(LP((en > 0.01).astype(float), 0.0004) * 1.5, 0, 1)

mix = m * 0.55 + cl * 0.85 + sfx * 0.75 + voice * 0.85
mix /= np.max(np.abs(mix)) / 0.89
st = np.stack([mix, mix], 1)
with wave.open('out/reelF_audio.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype('<i2').tobytes())
print('ok', DUR)
