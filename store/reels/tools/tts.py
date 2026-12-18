#!/usr/bin/env python3
"""Φωνή για τα reels μέσω ElevenLabs API (το key το βάζει ο proxy του cloud, header xi-api-key).

python3 tts.py <voice: eleni|mark|voice_id> "<κείμενο με v4 tags>" <out.mp3>
Γράφει out.mp3 και out.json (χρόνους λέξεων). Τυπώνει τα credits που ξοδεύτηκαν.
"""
import base64, json, sys, urllib.request

VOICES = {'eleni': 'aTP4J5SJLQl74WTSRXKW', 'mark': '1SM7GgM6IMuvQlz2BwM3'}
API = 'https://api.elevenlabs.io/v1'

def call(path, body=None):
    req = urllib.request.Request(API + path, data=json.dumps(body).encode() if body else None,
                                 headers={'Content-Type': 'application/json', 'xi-api-key': 'proxy-injected'})
    with urllib.request.urlopen(req) as r:
        return json.load(r)

def used():
    try: return call('/user/subscription')['character_count']
    except Exception: return None  # ο μετρητής είναι προαιρετικός (μπορεί να δώσει 429)

def tts(voice, text, out, model='eleven_v4'):
    vid = VOICES.get(voice, voice)
    before = used()
    d = call(f'/text-to-speech/{vid}/with-timestamps?output_format=mp3_44100_128', {'text': text, 'model_id': model})
    open(out, 'wb').write(base64.b64decode(d['audio_base64']))
    al = d.get('normalized_alignment') or d['alignment']
    words, cur = [], None
    for ch, s, e in zip(al['characters'], al['character_start_times_seconds'], al['character_end_times_seconds']):
        if ch.isspace():
            if cur: words.append(cur); cur = None
        elif cur: cur['text'] += ch; cur['end'] = e
        else: cur = {'text': ch, 'start': s, 'end': e}
    if cur: words.append(cur)
    words = [w for w in words if not (w['text'].startswith('[') and w['text'].endswith(']'))]
    json.dump({'text': text, 'voice': vid, 'model': model, 'words': words}, open(out.rsplit('.', 1)[0] + '.json', 'w'), ensure_ascii=False, indent=1)
    after = used()
    print(f'{out}: {after - before if before is not None and after is not None else "?"} credits, {len(words)} λέξεις')

if __name__ == '__main__':
    tts(sys.argv[1], sys.argv[2], sys.argv[3])
