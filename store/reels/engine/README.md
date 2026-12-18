# Reel engine

Renders the Τσεπάκι reels (1080×1920) with Playwright, then adds the voice and sound effects.

```bash
node render.js reelNN+reelNNv            # -> out/reelNNv_video.mp4   (NOSUB=1 hides subtitles)
node render.js reelNN+reelNNv --png 2.0  # check a single frame at t=2.0 s
node sfxdump.js reelNN+reelNNv > out/reelNNv_sfx.json
python3 audio.py reelNN+reelNNv          # -> out/reelNNv_audio.wav
ffmpeg -i out/X_video.mp4 -i out/X_audio.wav -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart post-NN.mp4
```

Voice: `python3 ../tools/tts.py eleni|mark "<text>" voice/vNN.mp3` (it also writes word timings to .json).
`reelNN.js` = scenes and subtitles. `reelNNv.js` = voice file and `place: [srcStart, srcEnd, dstStart]`.
`reel18.js` is the reference: hook at t=0 with a big amount, phone on screen from the first frame.
