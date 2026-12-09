# Μουσική χαλί και ηχητικά εφέ για τα reels 16–18.
# python3 audio.py reel16  -> out/reel16_audio.wav
import json, subprocess, sys
import numpy as np

SR = 44100
rng = np.random.default_rng(7)
name = sys.argv[1]
out_name = name.split('+')[-1]
info = json.loads(subprocess.check_output(['node', 'sfxdump.js', name], cwd=sys.path[0] or '.'))
DUR = info['duration']
N = int(DUR * SR)

def t_(d): return np.arange(int(d * SR)) / SR
def env(n, a=0.005, r=0.1):
    e = np.ones(n); ai = max(1, int(a * SR)); ri = max(1, int(r * SR))
    e[:ai] = np.linspace(0, 1, ai); e[-ri:] *= np.linspace(1, 0, ri) if ri < n else 1
    return e
def expdecay(d, k): t = t_(d); return np.exp(-t * k)
def lowpass(x, a):  # απλό φίλτρο 1ου βαθμού
    y = np.zeros_like(x); s = 0.0
    for i in range(len(x)): s += a * (x[i] - s); y[i] = s
    return y
def lp_fast(x, a):
    from scipy.signal import lfilter
    return lfilter([a], [1, -(1 - a)], x)
try:
    import scipy  # noqa
    LP = lp_fast
except Exception:
    LP = lowpass
def noise(d): return rng.standard_normal(int(d * SR))
def sine(f, d, ph=0): t = t_(d); return np.sin(2 * np.pi * f * t + ph)
def sweep(f0, f1, d):
    t = t_(d); f = np.geomspace(f0, f1, len(t)); return np.sin(2 * np.pi * np.cumsum(f) / SR)
def bell(f, d, k=4.0):
    t = t_(d); return (np.sin(2*np.pi*f*t) + 0.4*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*3) + 0.2*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*6)) * np.exp(-t * k)

def add(out, o, s):
    e = min(len(out), o + len(s))
    if o < e: out[o:e] += s[:e - o]

def fx(kind):
    if kind == 'whoosh':
        d = 0.7; n = noise(d); t = t_(d)
        a = 0.02 + 0.25 * np.sin(np.pi * t / d) ** 2
        y = np.zeros_like(n); s = 0
        for i in range(len(n)): s += a[i] * (n[i] - s); y[i] = s
        return y * np.sin(np.pi * t / d) * 1.6
    if kind == 'tap':
        d = 0.06; return (sine(2200, d) * 0.4 + noise(d) * 0.3) * expdecay(d, 90) * 0.9
    if kind == 'key':
        d = 0.05; return (noise(d) * 0.4 + sine(3000, d) * 0.2) * expdecay(d, 120) * 0.6
    if kind == 'swipe':
        d = 0.25; t = t_(d); return LP(noise(d), 0.15) * np.sin(np.pi * t / d) * 0.8
    if kind == 'toggle':
        d = 0.08; return (sine(1500, d) + sine(900, d)) * expdecay(d, 60) * 0.35
    if kind == 'pop':
        d = 0.15; return sweep(500, 1300, d) * expdecay(d, 30) * 0.5
    if kind == 'coin':
        a = bell(1568, 0.5, 7) * 0.45; b = bell(2093, 0.9, 5) * 0.45
        out = np.zeros(int(1.0 * SR)); out[:len(a)] += a; o = int(0.09 * SR); add(out, o, b); return out
    if kind == 'boom':
        d = 1.0; return (sweep(120, 40, d) * 0.9 + LP(noise(d), 0.02) * 0.6) * expdecay(d, 4) * 0.9
    if kind == 'cash':
        out = bell(2637, 1.0, 4) * 0.35; n = LP(noise(0.12), 0.3) * expdecay(0.12, 30) * 0.5
        out[:len(n)] += n; return out
    if kind == 'flicker':
        d = 1.1; t = t_(d); buzz = np.sign(np.sin(2*np.pi*100*t)) * 0.12
        gate = (np.sin(t * 2*np.pi*7) > 0.2) * (rng.random(len(t)) > 0.0005)
        return LP(buzz * gate, 0.2) * 0.9
    if kind == 'chime':
        out = np.zeros(int(1.8 * SR))
        for i, f in enumerate([784, 988, 1175, 1568]):
            b = bell(f, 1.2, 3.5) * 0.28; o = int(i * 0.11 * SR); add(out, o, b)
        return out
    if kind == 'creak':
        d = 0.35; t = t_(d); f = 180 + 60 * np.sin(t * 30)
        return np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)) * LP(np.ones(len(t)), 0.5) * 0.08 * np.sin(np.pi*t/d)
    if kind == 'flutter':
        d = 0.9; t = t_(d); am = 0.5 + 0.5 * np.sign(np.sin(2*np.pi*22*t))
        return LP(noise(d), 0.25) * am * np.sin(np.pi*t/d) * 0.5
    if kind == 'blip':
        d = 0.12; return sine(1320, d) * expdecay(d, 25) * 0.3
    if kind == 'blip2':
        d = 0.18; return (sine(1760, d) + 0.5*sine(2640, d)) * expdecay(d, 18) * 0.3
    if kind == 'rise':
        d = 1.2; t = t_(d); return sweep(300, 1200, d) * np.sin(np.pi*t/d) ** 2 * 0.18
    if kind == 'boing':
        d = 0.5; t = t_(d); f = 220 * (1 + 0.5*np.exp(-t*8)*np.sin(t*60))
        return np.sin(2*np.pi*np.cumsum(f)/SR) * expdecay(d, 5) * 0.4
    if kind == 'lock':
        d = 0.2; a = (noise(0.05) * 0.5 + sine(700, 0.05)) * expdecay(0.05, 80)
        out = np.zeros(int(d * SR)); out[:len(a)] += a * 0.5; o = int(0.08*SR); add(out, o, a * 0.6); return out
    if kind == 'unlock':
        out = np.zeros(int(0.5 * SR)); a = bell(880, 0.3, 10) * 0.3; b = bell(1320, 0.4, 8) * 0.3
        out[:len(a)] += a; o = int(0.1*SR); add(out, o, b); return out
    if kind == 'error':
        out = np.zeros(int(0.5 * SR)); d = 0.14; b = np.sign(sine(180, d)) * 0.15 * env(int(d*SR), 0.005, 0.03)
        out[:len(b)] += b; o = int(0.2*SR); add(out, o, b); return LP(out, 0.3)
    if kind == 'shimmer':
        out = np.zeros(int(1.6 * SR))
        for i in range(9):
            b = bell(2000 + rng.random() * 2500, 0.6, 8) * 0.1; o = int(i * 0.1 * SR); add(out, o, b)
        return out
    if kind == 'sad':
        out = np.zeros(int(2.0 * SR))
        for i, f in enumerate([392, 370, 349]):
            d = 0.42 if i < 2 else 0.9; t = t_(d)
            ff = f * (1 + 0.012 * np.sin(2*np.pi*5*t) * (t > 0.2))
            s = np.sin(2*np.pi*np.cumsum(ff)/SR)
            s = (s + 0.5*np.sin(2*2*np.pi*np.cumsum(ff)/SR) + 0.25*np.sin(3*2*np.pi*np.cumsum(ff)/SR)) * env(len(t), 0.03, 0.15)
            o = int(i * 0.45 * SR); add(out, o, LP(s, 0.2) * 0.25)
        return out
    raise ValueError(kind)

# --- μουσική: ήρεμο lo-fi, 84 bpm ---
def music():
    bpm = 84; beat = 60 / bpm; bar = beat * 4
    chords = [[57, 60, 64, 67], [53, 57, 60, 64], [48, 52, 55, 59], [55, 59, 62, 65]]  # Am7 Fmaj7 Cmaj7 G7
    mtof = lambda m: 440 * 2 ** ((m - 69) / 12)
    out = np.zeros(N + SR * 3)
    nbars = int(DUR / bar) + 2
    for b in range(nbars):
        ch = chords[b % 4]; o = int(b * bar * SR)
        # pad: ρηχό, ζεστό
        for m in ch:
            d = bar * 1.05; t = t_(d); f = mtof(m)
            s = (np.sin(2*np.pi*f*t) + 0.3*np.sin(2*np.pi*2*f*t + 0.3)) * env(len(t), 0.4, 0.6) * 0.05
            add(out, o, s)
        # μπάσο
        f = mtof(ch[0] - 12); d = beat * 1.8; t = t_(d)
        s = np.sin(2*np.pi*f*t) * np.exp(-t*1.5) * 0.16
        add(out, o, s); o2 = o + int(beat * 2.5 * SR); add(out, o2, s * 0.7)
        # κλικ/ρυθμός: απαλό rim + hi-hat
        for k in range(8):
            oo = o + int(k * beat / 2 * SR)
            h = LP(noise(0.04), 0.6) * expdecay(0.04, 90) * (0.035 if k % 2 else 0.05)
            add(out, oo, h)
        for k in (1, 3):
            oo = o + int(k * beat * SR); r = (noise(0.06)*0.4 + sine(320, 0.06)) * expdecay(0.06, 50) * 0.07
            add(out, oo, r)
        # μελωδία: λίγες νότες kalimba
        mel = [ch[2] + 12, ch[3] + 12, ch[1] + 12, ch[2] + 12]
        for k, m in enumerate(mel):
            if (b + k) % 3 == 2: continue
            oo = o + int((k * 1.0 + (0.5 if k % 2 else 0)) * beat * SR)
            s = bell(mtof(m), 0.9, 4.5) * 0.06
            add(out, oo, s)
    # ήπια λάμπα/βινύλιο
    out[:N] += LP(noise(DUR), 0.05)[:N] * 0.012
    return out[:N]

mix = music()
fade = np.ones(N); fi = int(0.6 * SR); fo = int(1.2 * SR)
fade[:fi] = np.linspace(0, 1, fi); fade[-fo:] = np.linspace(1, 0, fo)
mix *= fade
voice = None
if info.get('voice'):
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', info['voice'], '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'])
    v = np.frombuffer(raw, np.int16).astype(float) / 32768
    # ανάσα/θόρυβος στο 21,63–21,83″ χαμηλώνει
    if info['voice'].endswith('v16.mp3'):
        a0, a1 = int(21.58 * SR), int(21.88 * SR); v[a0:a1] *= 0.25
    voice = np.zeros(N)
    if info.get('place'):
        # κομμάτια της φωνής σε νέες θέσεις: [αρχή, τέλος, νέα αρχή]
        for s0, s1, d0 in info['place']:
            c = v[int(s0 * SR):int(s1 * SR)].copy(); f = int(0.03 * SR)
            c[:f] *= np.linspace(0, 1, f); c[-f:] *= np.linspace(1, 0, f)
            o = int(d0 * SR); e2 = min(N, o + len(c)); voice[o:e2] += c[:e2 - o]
    else:
        voice[:min(N, len(v))] = v[:N]
    # ducking: η μουσική χαμηλώνει όταν μιλάει η φωνή
    w = int(0.05 * SR); e = np.sqrt(np.convolve(voice ** 2, np.ones(w) / w, 'same'))
    act = LP((e > 0.01).astype(float), 0.0004)
    mix *= 1 - 0.45 * np.clip(act * 1.5, 0, 1)
for t0, kind in info['sfx']:
    s = fx(kind); o = int(t0 * SR); e = min(N, o + len(s))
    if o < N: mix[o:e] += s[:e - o] * 0.85
if voice is not None:
    mix = mix / np.max(np.abs(mix)) * 0.30 + voice / np.max(np.abs(voice)) * 0.80
peak = np.max(np.abs(mix)); mix = mix / peak * 0.89
st = np.stack([mix, mix], 1)
import wave
with wave.open(f'out/{out_name}_audio.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((st * 32767).astype('<i2').tobytes())
print('ok', name, DUR)
