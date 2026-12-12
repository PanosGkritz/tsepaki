import json, subprocess, numpy as np, wave
SR=44100
W={ # word timings (start,end) from ElevenLabs, tags dropped
'b1':[(0.08,0.587),(0.64,0.88),(0.96,1.64),(2,2.08),(2.12,3.12)],
'a2':[(0.08,0.2),(0.24,0.8),(0.88,1.4),(1.84,2),(2.04,2.96)],
'b3':[(0.16,0.28),(0.32,0.4),(0.48,1.36)],
'a4':[(0.16,0.4),(0.56,1.04),(1.12,1.28),(1.36,2.72)],
'a5':[(0.069,0.16),(0.24,0.4),(0.44,0.88),(0.96,1.92)],
'b6':[(0.24,0.32),(0.4,0.48),(0.56,1.12),(1.2,1.52),(1.56,2.48)],
'a7':[(0.08,0.56),(0.587,0.64),(0.68,1.4),(2.12,2.32),(2.4,3.04)],
'b8':[(0.08,0.72),(1.344,1.4),(1.44,1.52),(1.56,1.68),(1.707,1.8),(1.84,1.92),(1.947,2.4),(2.48,2.96)],
'a9':[(0.16,0.48),(0.56,1.6),(2.08,2.2),(2.24,2.453),(2.48,3.28),(3.68,3.88),(3.92,4.24),(4.28,4.4),(4.44,4.8),(4.88,5.28)],
'b10':[(0.08,0.8),(1.488,1.6),(1.64,1.72),(1.76,2),(2.04,2.72)],
'a11':[(0.08,0.84),(1.547,1.6),(1.64,2),(2.08,2.64),(2.8,3.04),(3.12,3.2),(3.24,4.16)],
}
L=[('b1','B',0.15,'Ενενήντα τρία ευρώ; Σε συνδρομές;!',{}),
('a2','A',3.5,'Τις συνδρομές μου. Στο Τσεπάκι.',{}),
('b3','B',6.7,'Για να ξαναδώ…',{}),
('a4','A',8.6,'Ένα πάτημα στο ματάκι…',{}),
('a5','A',12.0,'…και δεν βλέπεις τίποτα.',{}),
('b6','B',14.8,'Θα το ανοίξω όταν φύγεις.',{}),
('a7','A',17.9,'Κλειδώνει με δακτυλικό. Καλή τύχη.',{}),
('b8','B',22.8,'Καλά. Θα τα δω από τον λογαριασμό σου.',{}),
('a9','A',26.0,'Ποιον λογαριασμό; Δεν έχει εγγραφή. Όλα μένουν στο κινητό μου.',{'size':52}),
('b10','B',31.8,'…Οκ. Πώς το λένε αυτό;',{}),
('a11','A',35.0,'Τσεπάκι. Τα λεφτά σου, δική σου υπόθεση.',{'y':1440}),
]
buf=[];off=0.0;place=[];cues=[]
for f,who,d0,text,extra in L:
    raw=subprocess.check_output(['ffmpeg','-v','error','-i',f'voice/r18/{f}.mp3','-af','loudnorm=I=-16:TP=-1.5','-ac','1','-ar',str(SR),'-f','s16le','-'])
    x=np.frombuffer(raw,np.int16).astype(np.float32)
    place.append([round(off,3),round(off+len(x)/SR,3),d0])
    buf.append(x); buf.append(np.zeros(int(0.5*SR),np.float32)); off+=len(x)/SR+0.5
    words=text.split(' '); assert len(words)==len(W[f]),(f,words)
    marks=[];ch=0
    for w,(s,e) in zip(words,W[f]):
        marks.append([round(d0+s,3),ch]); ch+=len(w)+1; marks.append([round(d0+e,3),ch])
    c={'a':round(d0+W[f][0][0],2),'b':round(d0+W[f][-1][1]+0.35,2),'text':text,'who':who,'marks':marks}; c.update(extra); cues.append(c)
for i in range(len(cues)-1): cues[i]['b']=min(cues[i]['b'],round(cues[i+1]['a']-0.05,2))
y=np.concatenate(buf); y=np.clip(y,-32767,32767).astype(np.int16)
with wave.open('voice/v18.wav','wb') as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes(y.tobytes())
subprocess.run(['ffmpeg','-v','error','-y','-i','voice/v18.wav','-b:a','192k','voice/v18.mp3'],check=True)
open('reel18v.js','w').write('// Reel 18 με φωνή (A: Eleni, B: Mark · Eleven v4, μία λήψη ανά φράση)\n(function(){const b=window.REEL;window.REEL={...b,voice:"voice/v18.mp3",place:'+json.dumps(place)+'};})();\n')
open('cues18.json','w').write(json.dumps(cues,ensure_ascii=False))
print(place[-1], cues[-1]['b'])
