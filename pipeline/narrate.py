import sys, json, re, numpy as np, soundfile as sf, subprocess
from kokoro_onnx import Kokoro
import os
WORK=os.environ.get("WORK","/home/claude/work")
k = Kokoro(WORK+"/models/kokoro-v1.0.onnx", WORK+"/models/voices-v1.0.bin")
story, out = sys.argv[1], sys.argv[2]
NV, NL, NS = "af_heart", "en-us", 0.86     # narrator
TV = "af_nicole"                            # the thing at the door (breathy)
sr=24000
lines=open(story).read().strip().split("\n")
voice=[]; thing=[]; t=0.0; segs=[]; shots=[]; events=[]; title=None
def push(nar, th):
    global t
    n=max(len(nar),len(th)); a=np.zeros(n,np.float32); b=np.zeros(n,np.float32); a[:len(nar)]=nar; b[:len(th)]=th
    voice.append(a); thing.append(b); t+=n/sr
def sil(s): push(np.zeros(int(sr*s),np.float32), np.zeros(0,np.float32))
def say(txt, v=NV, sp=None, lang=NL):
    sp=sp or NS
    s,_=k.create(txt,voice=v,speed=sp,lang=lang); return s.astype(np.float32)
VERT=bool(os.environ.get("VERT"))
if VERT: NS=0.97
sil(0.15 if VERT else 5.8)   # title card plays alone first (episodes)
for ln in lines:
    ln=ln.strip()
    if not ln: continue
    if ln.startswith("TITLE:"):
        title=ln[6:].strip(); continue
    if ln.startswith("SHOT"):
        shots.append({"name":ln.split()[1],"start":t}); sil(0.08 if VERT else 0.5); continue
    if ln.startswith("!"):
        p=ln[1:].split()
        if p[0]=="beat": sil(float(p[1])); continue
        if p[0]=="knock":
            n=int(p[1]); events.append({"type":"knock","n":n,"t":t}); sil(0.85*n+0.2); continue
        events.append({"type":p[0],"t":t}); continue
    if ln.startswith("V:"):
        txt=ln[2:].strip()
        s=say(txt,TV,0.72,"en-us")
        segs.append({"text":txt,"start":t,"end":t+len(s)/sr,"thing":True})
        push(np.zeros(0,np.float32), s); sil(0.6); continue
    for s_ in re.split(r'(?<=[.!?])\s+', ln):
        s=say(s_)
        segs.append({"text":s_,"start":t,"end":t+len(s)/sr})
        push(s,np.zeros(0,np.float32))
        w=len(s_.split()); sil((0.16 if w>6 else 0.26) if VERT else (0.35 if w>6 else 0.6))
    sil(0.08 if VERT else 0.35)
sil(1.0)
A=np.concatenate(voice); B=np.concatenate(thing)
sf.write(out+"_nar.wav",A,sr); sf.write(out+"_thing.wav",B,sr)
json.dump({"title":title,"duration":t,"segs":segs,"shots":shots,"events":events},open(out+".json","w"),indent=1)
print(round(t,1), len(shots), len(events))
