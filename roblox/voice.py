import os, numpy as np, soundfile as sf, json, subprocess
from kokoro_onnx import Kokoro
k=Kokoro(os.environ['RBX']+'/kokoro-v1.0.int8.onnx',os.environ['RBX']+'/voices-v1.0.bin')
# id, spoken, caption, voice, speed, gap after
D=json.load(open('lines.json'));L=D['lines']
SR=24000;t=.12;out=[];parts=[]
for id,s,c,v,sp,g in L:
    mon=v=='MON'
    a,_=k.create(s,voice='bm_george' if mon else v,speed=sp*(1.22 if mon else 1),lang='en-us')
    i=np.where(abs(a)>.012)[0]; a=a[max(0,i[0]-300):i[-1]+1400]
    if mon:
        sf.write('t.wav',a,SR); subprocess.run('ffmpeg -y -v error -i t.wav -af "asetrate=24000*0.74,aresample=24000" t2.wav',shell=True,check=True); a,_=sf.read('t2.wav')
    a=a/np.sqrt((a[abs(a)>.02]**2).mean())*.13
    print(id,k.tokenizer.phonemize(s,'en-us'),round(len(a)/SR,2))
    out.append(dict(id=id,cap=c,t=round(t,3),d=round(len(a)/SR,3),mon=mon));parts.append((t,a.astype('f4')));t+=len(a)/SR+g
tot=t+D['tail']
x=np.zeros(int(tot*SR),'f4')
for s,a in parts: i=int(s*SR); x[i:i+len(a)]+=a
sf.write('vo.wav',x,SR); json.dump(dict(total=round(tot,2),lines=out),open('tl.json','w'),ensure_ascii=False); print(tot)
for o in out: print(o['id'],o['t'],o['d'])
