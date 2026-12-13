# Φωνή reel από ξεχωριστές φράσεις: python3 buildv.py 20
# Διαβάζει lines.json (κείμενα) και starts.json (πότε μπαίνει κάθε φράση + επιπλέον ρυθμίσεις υποτίτλου).
# Γράφει voice/vNN.mp3, reelNNv.js (voice + place) και reelNNc.js (window.CUES με χρόνους λέξεων).
import json, re, subprocess, sys, wave
import numpy as np
SR = 44100
r = sys.argv[1]
lines = json.load(open('lines.json'))[r]
starts = json.load(open('starts.json'))[r]
buf, off, place, cues = [], 0.0, [], []
for f, who, voice, text in lines:
    spec = starts[f]
    d0, extra = (spec, {}) if isinstance(spec, (int, float)) else (spec[0], spec[1])
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f'voice/r{r}/{f}.mp3', '-af', 'loudnorm=I=-16:TP=-1.5', '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'])
    x = np.frombuffer(raw, np.int16).astype(np.float32)
    place.append([round(off, 3), round(off + len(x) / SR, 3), d0])
    buf += [x, np.zeros(int(0.5 * SR), np.float32)]; off += len(x) / SR + 0.5
    W = json.load(open(f'voice/r{r}/{f}.json'))['words']
    sub = re.sub(r'^\[[^\]]*\]\s*', '', text)
    words = sub.split(' ')
    assert len(words) == len(W), (f, words, [w['text'] for w in W])
    marks, ch = [], 0
    for w, tw in zip(words, W):
        marks.append([round(d0 + tw['start'], 3), ch]); ch += len(w) + 1; marks.append([round(d0 + tw['end'], 3), ch])
    c = {'a': round(d0 + W[0]['start'], 2), 'b': round(d0 + W[-1]['end'] + 0.35, 2), 'text': sub, 'who': who, 'marks': marks}
    c.update(extra); cues.append(c)
for i in range(len(cues) - 1): cues[i]['b'] = min(cues[i]['b'], round(cues[i + 1]['a'] - 0.05, 2))
y = np.clip(np.concatenate(buf), -32767, 32767).astype(np.int16)
with wave.open(f'voice/v{r}.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'voice/v{r}.wav', '-b:a', '192k', f'voice/v{r}.mp3'], check=True)
open(f'reel{r}v.js', 'w').write(f'// Reel {r} με φωνή (A: Eleni, B: Mark · Eleven v4, μία λήψη ανά φράση)\n(function(){{const b=window.REEL;window.REEL={{...b,voice:"voice/v{r}.mp3",place:' + json.dumps(place) + '};})();\n')
open(f'reel{r}c.js', 'w').write(f'window.CUES = ' + json.dumps(cues, ensure_ascii=False) + ';\n')
print(r, 'last cue ends', cues[-1]['b'])
