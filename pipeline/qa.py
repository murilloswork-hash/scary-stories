"""qa.py episode|short|tiktok VIDEO [EXPECTED_SECONDS]  -> prints a report; exit code 1 if any check fails."""
import sys, subprocess, json, re, os
kind, vid = sys.argv[1], sys.argv[2]; exp=float(sys.argv[3]) if len(sys.argv)>3 else None
fails=[]; info={}
def chk(ok,msg): 
    print(('PASS ' if ok else 'FAIL ')+msg)
    if not ok: fails.append(msg)
pr=json.loads(subprocess.run(['ffprobe','-v','error','-show_streams','-show_format','-of','json',vid],capture_output=True,text=True).stdout)
v=[s for s in pr['streams'] if s['codec_type']=='video']; a=[s for s in pr['streams'] if s['codec_type']=='audio']
dur=float(pr['format']['duration']); size=int(pr['format']['size'])
chk(len(v)==1 and len(a)==1, f"one video + one audio stream ({len(v)}v/{len(a)}a)")
W,H=(1920,1080) if kind=='episode' else (1080,1920)
chk(v and int(v[0]['width'])==W and int(v[0]['height'])==H, f"resolution {v[0]['width']}x{v[0]['height']} (want {W}x{H})")
chk(size<95e6, f"size {size/1e6:.1f} MB (< 95 MB for upload)")
if kind=='episode': chk(180<=dur<=600, f"duration {dur:.1f}s within 3-10 min")
elif kind=="tiktok": chk(61<=dur<=90, f"duration {dur:.1f}s within 61-90 s (TikTok pays only for videos over 1 minute)")
else: chk(20<=dur<=38, f"duration {dur:.1f}s within 20-38 s (aim for 25-35)")
if exp: chk(abs(dur-exp)<3, f"duration {dur:.1f}s matches expected {exp:.1f}s")
e=subprocess.run(['ffmpeg','-v','info','-nostats','-i',vid,'-filter_complex','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
I=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',e)[-1]); TP=float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS',e)[-1])
chk(-19<=I<=-12, f"loudness {I} LUFS (want -19..-12)"); chk(TP<=-0.5, f"true peak {TP} dBFS (want <= -0.5)")
s=subprocess.run(['ffmpeg','-v','info','-nostats','-i',vid,'-af','silencedetect=n=-55dB:d=6','-f','null','-'],capture_output=True,text=True).stderr
sil=[(float(a),float(b)) for a,b in re.findall(r'silence_start: ([\d.]+)[\s\S]*?silence_end: ([\d.]+)',s)]
sil=[x for x in sil if x[1]<dur-8]
chk(not sil, f"no silent gaps > 6 s before the ending {sil}")
b=subprocess.run(['ffmpeg','-v','info','-nostats','-i',vid,'-vf','blackdetect=d=3:pix_th=0.06','-an','-f','null','-'],capture_output=True,text=True).stderr
blk=[(float(a),float(c)) for a,c in re.findall(r'black_start:([\d.]+) black_end:([\d.]+)',b)]
blk=[x for x in blk if x[1]<dur-12]
chk(not blk, f"no black stretches > 3 s before the ending {blk}")
import numpy as np
dark=0
for i in range(12):
    t=dur*(0.05+0.9*i/11)
    raw=subprocess.run(['ffmpeg','-v','error','-ss',f'{t:.2f}','-i',vid,'-frames:v','1','-vf','scale=320:-2,format=gray','-f','rawvideo','-'],capture_output=True).stdout
    m=np.frombuffer(raw,np.uint8).mean() if raw else 0
    if m<9: dark+=1
chk(dark<=2, f"{dark}/12 sampled frames nearly black (allow <= 2)")
if kind=='episode' and os.path.exists('v2.json'):
    d=json.load(open('v2.json')); import glob
    n=sum(1 for f in glob.glob('v2scenes/*.ass') for l in open(f) if l.startswith('Dialogue:') and ',Title,' not in l and ',Sub,' not in l)
    chk(n==len(d['segs']), f"captions {n} match narration lines {len(d['segs'])}")
print('RESULT:', 'PASS' if not fails else f'FAIL ({len(fails)})'); sys.exit(1 if fails else 0)
