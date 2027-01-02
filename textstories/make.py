#!/usr/bin/env python3
"""make.py STORYDIR prep|stills|full|at SECONDS
prep   = voice each line, set timing, mix sound      stills = prep + contact sheet to look at
full   = stills + full render + automatic checks -> <slug>.mp4 (voice + effects) and <slug>-captions-only.mp4 (effects only); no music in either"""
import sys,os,json,shutil,subprocess,base64,wave,concurrent.futures as cf
import numpy as np
HERE=os.path.dirname(os.path.abspath(__file__));S=44100;FPS=30
def run(c): subprocess.run(c,shell=True,check=True)
def prep(d,b):
  from kokoro_onnx import Kokoro
  from scipy.signal import resample_poly,butter,sosfilt
  m=os.path.expanduser('~/tsmodels/');k=Kokoro(m+'kokoro-v1.0.int8.onnx',m+'voices-v1.0.bin')
  st=json.load(open(d+'/story.json'));L=[];bpm=st.get('bpm');t=0 if bpm else .1;segs=[];pos={};LIP=[]
  for i,l in enumerate(st['lines']):
    assert l['scene'] not in pos,'scene names must be unique: '+l['scene']
    # "parts": [{"who","text","voice","speed","pause"}] = several people talking in one scene; "who" on a line or part drives that person's mouth
    ps=l.get('parts') or [{'who':l.get('who'),'text':l['say']}];bits=[];marks=[];z=0
    for j,q in enumerate(ps):
      a,r=k.create(q['text'],voice=q.get('voice',l.get('voice',(st.get('voices') or {}).get(q.get('who'),st['voice']))),speed=q.get('speed',l.get('speed',st['speed'])),lang='en-us')
      a=resample_poly(a,S,r);on=np.where(abs(a)>.012)[0];a=a[max(0,on[0]-900):on[-1]+2500].copy();a[:300]*=np.linspace(0,1,300);a[-1500:]*=np.linspace(1,0,1500);a*=.11/max(1e-6,np.sqrt((a[abs(a)>.01]**2).mean()))
      if j: g=np.zeros(int(q.get('pause',.15)*S));bits.append(g);z+=len(g)
      if q.get('who'): marks.append((q['who'],z/S,a))
      bits.append(a);z+=len(a)
    a=np.concatenate(bits)
    n=len(a)/S;lead=l.get('lead',.25 if i==0 else .12);D=max(l.get('min',0),n+lead+l.get('gap',.3))
    if bpm:
      D=l['beats']*60/bpm
      if n+lead+.08>D: raise SystemExit(f"line '{l['scene']}' needs {(n+lead+.08)*bpm/60:.1f} beats, has {l['beats']}")
    for w,o0,y in marks:
      e=np.array([np.sqrt((y[int(f*S/FPS):int((f+1)*S/FPS)+1]**2).mean()) for f in range(int(len(y)/S*FPS))]);LIP.append([w,round(t+lead+o0,3),[round(float(q),2) for q in np.clip(e/np.percentile(e,92),0,1)]])
    if st.get('caption_out') and not l.get('until'): l['until']=round(lead+n+st['caption_out'],2) # caption leaves this long after the voice, so the picture and song are alone
    pos[l['scene']]=t;L.append([round(t,3),round(t+D,3),l['caption'],l['scene'],round(t+lead,3),round(t+lead+n,3)]+[int(bool(l.get('hold'))),l.get('until',0)]);segs.append((t+lead,a));t+=D
  F=int((t+st.get('tail',.4))*FPS);N=int(F/FPS*S);v=np.zeros(N);o=np.zeros(N);rg=np.random.default_rng(5)
  T=lambda q:np.arange(int(q*S))/S;fl=lambda y,f,kd:sosfilt(butter(2,f,kd,fs=S,output='sos'),y)
  def add(z,at,y,g):
    i=int(at*S);y=y[:max(0,N-i)];z[i:i+len(y)]+=y*g
  def pop(f): q=T(.13);return np.sin(2*np.pi*np.cumsum(f*(1+1.2*q/.13))/S)*np.exp(-q*22)
  click=lambda:fl(rg.normal(size=1300),1500,'high')*np.exp(-np.arange(1300)/200)
  for at,a in segs: add(v,at,a,1)
  for e in st.get('sfx',[]):
    at=pos[e[0]]+e[1];kd=e[2];dur=e[3] if len(e)>3 else 1;gn=e[4] if len(e)>4 else 1 # [scene, second, kind, length, volume]
    o0=o;o=np.zeros(N) if gn!=1 else o
    if kd=='pop': add(o,at,pop(520),.28)
    elif kd=='pop2': add(o,at,pop(760),.28)
    elif kd=='typing':
      z=at
      while z<at+dur: add(o,z,click(),rg.uniform(.05,.1));z+=rg.uniform(.06,.15)
    elif kd=='chime':
      for j,f in enumerate((660,830,990)): q=T(1.2);add(o,at+j*.09,np.sin(2*np.pi*f*q)*np.exp(-q*4),.14)
    elif kd=='buzz': q=T(.45);add(o,at,np.tanh(3*np.sin(2*np.pi*155*q))*(np.sin(2*np.pi*24*q)>-.3)*np.clip((.45-q)*20,0,1),.22)
    elif kd=='whoosh': q=T(.4);add(o,at,fl(rg.normal(size=len(q)),900,'high')*np.sin(np.pi*q/.4)**2,.10)
    elif kd=='beep':
      for z in range(int(dur)): q=T(.09);add(o,at+z*.26,np.sin(2*np.pi*(1200+z*90)*q)*np.clip(q*200,0,1)*np.clip((.09-q)*60,0,1),.09)
    elif kd=='boom': q=T(1.6);add(o,at,np.tanh(2*np.sin(2*np.pi*np.cumsum(38+90*np.exp(-q*14))/S))*np.exp(-q*2.6)*np.clip(q*200,0,1),.75)
    elif kd=='heartbeat':
      z=at
      while z<at+dur:
        for h,g in((0,.7),(.22,.45)): q=T(.2);add(o,z+h,np.sin(2*np.pi*np.cumsum(46+50*np.exp(-q*30))/S)*np.exp(-q*15),g)
        z+=60/bpm if bpm else .95
    elif kd=='riser': q=T(dur);add(o,at,fl(rg.normal(size=len(q)),500,'high')*(q/dur)**3*np.clip((dur-q)*40,0,1),.16)
    elif kd=='thud': q=T(.25);add(o,at,np.sin(2*np.pi*np.cumsum(60+120*np.exp(-q*40))/S)*np.exp(-q*22),.6)
    elif kd=='knock': q=T(.22);add(o,at,(np.sin(2*np.pi*np.cumsum(150+160*np.exp(-q*60))/S)*np.exp(-q*30)+.5*fl(rg.normal(size=len(q)),900,'low')*np.exp(-q*70)),.6)
    elif kd=='drag': q=T(dur);add(o,at,fl(fl(rg.normal(size=len(q)),110,'high'),520,'low')*(.55+.45*np.sin(2*np.pi*7*q)*np.sin(2*np.pi*1.7*q))*np.clip(q*8,0,1)*np.clip((dur-q)*8,0,1),.5)
    elif kd=='scrub': # a brush going back and forth, two strokes a beat (length in seconds)
      st2=(60/bpm if bpm else .7)/2;z=at;up=0
      while z<at+dur-.05: q=T(st2*.8);add(o,z,fl(fl(rg.normal(size=len(q)),1500 if up else 1100,'high'),6500 if up else 4800,'low')*np.sin(np.pi*q/(st2*.8))**1.4,.17);z+=st2;up^=1
    elif kd=='drip': q=T(.16);add(o,at,np.sin(2*np.pi*np.cumsum(900+1500*q/.16)/S)*np.exp(-q*26),.3)
    elif kd=='tap': q=T(dur);add(o,at,fl(fl(rg.normal(size=len(q)),400,'high'),3200,'low')*(.8+.2*np.sin(2*np.pi*9*q))*np.clip(q*6,0,1)*np.clip((dur-q)*12,0,1),.09)
    elif kd=='clink':
      for f in (2100,3350,5200): q=T(.5);add(o,at,np.sin(2*np.pi*f*q)*np.exp(-q*14),.1)
    elif kd=='ring':
      for z in(0,1.4): q=T(.85);add(o,at+z,(np.sin(2*np.pi*440*q)+np.sin(2*np.pi*480*q))*np.clip(q*60,0,1)*np.clip((.85-q)*60,0,1),.05)
    elif kd=='rain': q=T(dur);add(o,at,fl(fl(rg.normal(size=len(q)),700,'high'),6000,'low')*np.clip(q*4,0,1)*np.clip((dur-q)*4,0,1),.035)
    else: raise SystemExit('unknown sound '+kd)
    if gn!=1: o0+=o*gn;o=o0
  for nm,y in(('s',v*.72/abs(v).max()+o*.5),('fx',o*.5)):
    w=wave.open(f'{b}/{nm}.wav','wb');w.setparams((1,2,S,0,'NONE',''));w.writeframes((np.clip(y,-1,1)*32767).astype('<i2').tobytes())
  open(b+'/tl.js','w').write('const L='+json.dumps(L)+';'+(f'window.BPM={bpm};' if bpm else '')+'window.LIP='+json.dumps(LIP)+';window.FRAMES='+str(F)+';')
  for l in L: print(f"{l[0]:6.2f}-{l[1]:6.2f}  {l[3]:8} {l[2]}")
  print('length',round(F/FPS,1));return L,F
def page(p,b):
  br=p.chromium.launch(executable_path=shutil.which('google-chrome') or shutil.which('chromium'),args=['--no-sandbox','--allow-file-access-from-files']);pg=br.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)))
  pg.goto('file://'+b+'/index.html');pg.evaluate("Promise.all(['500 40px Inter','600 40px Inter','700 40px Inter','800 40px Inter','800 40px Montserrat'].map(f=>document.fonts.load(f)))")
  if er: raise SystemExit('page error: '+er[0])
  return br,pg
G=lambda pg,t:base64.b64decode(pg.evaluate("t=>{draw(t);return c.toDataURL('image/jpeg',.92).split(',')[1]}",t))
def part(b,i,a,z):
  from playwright.sync_api import sync_playwright
  with sync_playwright() as p:
    br,pg=page(p,b);f=subprocess.Popen(f"ffmpeg -v error -y -f image2pipe -framerate {FPS} -c:v mjpeg -i - -c:v libx264 -crf 18 -preset veryfast -pix_fmt yuv420p {b}/part{i}.mp4",shell=True,stdin=subprocess.PIPE)
    for n in range(a,z): f.stdin.write(G(pg,n/FPS))
    f.stdin.close();assert f.wait()==0;br.close()
def stills(b,L):
  from playwright.sync_api import sync_playwright
  run(f'rm -f {b}/s_*.jpg')
  with sync_playwright() as p:
    br,pg=page(p,b);wide=[c for c in pg.evaluate('capWidths()') if c[1]>1010]
    for i,l in enumerate(L):
      for j,q in enumerate((.12,.88)): open(f'{b}/s_{i:02}{j}.jpg','wb').write(G(pg,l[0]+(l[1]-l[0])*q))
    br.close()
  run(f'cd {b} && montage s_*.jpg -tile 8x -geometry 250x+3+3 sheet.jpg')
  if wide: raise SystemExit(f'captions too wide, split them with |: {wide}')
  print('look at',b+'/sheet.jpg')
LOOK=('sk','hair','style','top','fit','hat','glasses','beard')
def cast_check(d):
  """Everyone on screen is listed in story.json "cast" as {name: look}. Nobody may repeat or nearly repeat someone from an older story."""
  import glob
  me=json.load(open(d+'/story.json'));cast=me.get('cast')
  if not cast: raise SystemExit('story.json needs "cast": {"Name": {look}} for everyone on screen (see PROCEDURE.md)')
  if 'CAST' not in open(d+'/scenes.js').read(): raise SystemExit('scenes.js must draw people from CAST.<Name>, so the check covers what is really on screen')
  bad=[];names=list(cast)
  def near(a,b): return (a.get('style')==b.get('style') and (a.get('hair')==b.get('hair') or a.get('top')==b.get('top'))) or sum(a.get(k)==b.get(k) for k in LOOK if a.get(k) or b.get(k))>=4
  for i,n in enumerate(names):
    for o in names[i+1:]:
      if cast[n].get('style')==cast[o].get('style'): bad.append(f'{n} and {o} have the same hair style')
  old=[json.load(open(f)) for f in sorted(glob.glob(os.path.dirname(d)+'/*/story.json')) if os.path.dirname(f)!=d]
  old=[q for q in old if q.get('same_cast_as')!=os.path.basename(d)]
  if not me.get('same_cast_as'):
    for st in old:
      for o,q in (st.get('cast') or {}).items():
        bad+=[f"{n} looks too much like {o} from {st['title']}" for n in names if near(cast[n],q)]
    if any(me.get('theme')==q.get('theme') for q in old[-3:]): bad.append('same phone colors as one of the last 3 videos: change "theme"')
  if bad: raise SystemExit('CAST CHECK FAILED: '+'; '.join(bad))
  print('cast check passed:',', '.join(names))
def main():
  d=os.path.abspath(sys.argv[1]);cmd=sys.argv[2];slug=os.path.basename(d);b='/home/claude/build/'+slug;os.makedirs(b,exist_ok=True)
  for f in(HERE+'/index.html',HERE+'/engine.js',d+'/scenes.js'): shutil.copy(f,b)
  st=json.load(open(d+'/story.json'))
  if not st.get('legacy'): cast_check(d)
  L,F=prep(d,b)
  open(b+'/tl.js','a').write('const CAST='+json.dumps(st.get('cast') or {})+';'+('window.THEME='+json.dumps(st['theme'])+';' if st.get('theme') else ''))
  if cmd=='prep':return
  if cmd=='at': # make.py STORYDIR at 1.5,3,7.25 = just those seconds, side by side in at.jpg
    from playwright.sync_api import sync_playwright
    run(f'rm -f {b}/at_*.jpg')
    with sync_playwright() as p:
      br,pg=page(p,b)
      for i,q in enumerate(sys.argv[3].split(',')): open(f'{b}/at_{i:03}.jpg','wb').write(G(pg,float(q)))
      br.close()
    return run(f'cd {b} && montage at_*.jpg -tile {sys.argv[4] if len(sys.argv)>4 else 5}x -geometry 400x+4+4 at.jpg')
  stills(b,L)
  if cmd!='full':return
  h=F//2
  with cf.ProcessPoolExecutor(2) as e: [f.result() for f in[e.submit(part,b,0,0,h),e.submit(part,b,1,h,F)]]
  open(b+'/l.txt','w').write("file part0.mp4\nfile part1.mp4\n");out=f'{b}/{slug}.mp4'
  run(f'cd {b} && ffmpeg -v error -y -f concat -i l.txt -i s.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -af loudnorm=I=-15:TP=-1.5 -ar 44100 -shortest -movflags +faststart {out}')
  out2=f'{b}/{slug}-captions-only.mp4'
  run(f'cd {b} && ffmpeg -v error -y -f concat -i l.txt -i fx.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 160k -shortest -movflags +faststart {out2}')
  run(f'cd {b} && rm -f d_*.jpg && ffmpeg -v error -y -i {out} -vf fps=1,scale=216:-2 d_%03d.jpg && montage d_*.jpg -tile 12x -geometry +3+3 seconds.jpg')
  dur=float(subprocess.check_output(f'ffprobe -v error -show_entries format=duration -of csv=p=0 {out}',shell=True));bad=[]
  if abs(dur-F/FPS)>.3: bad.append('length is off')
  if not 59<=dur<=60.05: bad.append(f'length {dur:.1f}s: it has to be 59 to 60 seconds (TikTok plays 60 seconds of a song)')
  log=subprocess.run(f'ffmpeg -i {out} -vf blackdetect=d=0.7:pix_th=0.03 -af silencedetect=n=-45dB:d=4,volumedetect -f null -',shell=True,capture_output=True,text=True).stderr
  if 'black_start' in log: bad.append('long black section')
  if 'silence_start' in log: bad.append('over 4s of silence')
  if float(log.split('mean_volume: ')[1].split()[0])<-24: bad.append('too quiet')
  print('CHECKS FAILED: '+'; '.join(bad) if bad else f'CHECKS PASSED {dur:.1f}s\n  with voice: {out}\n  captions only: {out2}\n  now look at {b}/seconds.jpg (one frame per second)');sys.exit(bool(bad))
if __name__=='__main__':main()
