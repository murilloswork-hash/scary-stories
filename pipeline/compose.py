import json, os, sys, subprocess, math, random
import numpy as np, cv2
os.chdir(os.environ.get('WORK','/home/claude/work'))
P=os.environ.get('PL','plates/'); W,H=1920,1080; FPS=30
d=json.load(open('v2.json')); D=d['duration']+0.5
shots=d['shots']; ev=d['events']; segs=d['segs']
bounds=[(s['name'],s['start'],(shots[i+1]['start'] if i+1<len(shots) else D)) for i,s in enumerate(shots)]
bounds[0]=(bounds[0][0],0.0,bounds[0][2])   # road shot covers the opening title too
rng=np.random.default_rng(5)
def load(n):
    im=cv2.imread(P+n+'.png'); assert im is not None, n
    return im if im.shape[1]==W else cv2.resize(im,(W,H))
def loadz(n):
    z=cv2.imread(P+n+'_z.png',0)
    return None if z is None else (z if z.shape[1]==W else cv2.resize(z,(W,H)))
# ---------- shared layers ----------
yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
r=np.sqrt(((xx-W/2)/(W/2))**2+((yy-H/2)/(H/2))**2)
VIG=np.clip(1.0-0.55*np.clip(r-0.35,0,None)**1.6,0.25,1.0); VIG3=cv2.merge([(VIG*255).astype(np.uint8)]*3)
GP=[];GN=[]
for i in range(10):
    g=rng.normal(0,5.0,(H//2,W//2)).astype(np.float32); g=cv2.resize(g,(W,H),interpolation=cv2.INTER_LINEAR)
    g3=cv2.merge([g,g,g]); GP.append(np.clip(g3,0,255).astype(np.uint8)); GN.append(np.clip(-g3,0,255).astype(np.uint8))
# fog noise field (wide, low freq)
fz=rng.random((27,96)).astype(np.float32); FOGN=cv2.resize(fz,(W*2,H),interpolation=cv2.INTER_CUBIC)
FOGN=cv2.GaussianBlur(FOGN,(0,0),40); FOGN=(FOGN-FOGN.min())/(FOGN.max()-FOGN.min())
def knock_times():
    out=[]
    for e in ev:
        if e['type']=='knock':
            for j in range(e['n']): out.append(e['t']+0.1+j*0.85)
    return out
KT=knock_times()
def evt(name, after=0):
    for e in ev:
        if e['type']==name and e['t']>=after: return e['t']
def smooth(x): x=min(max(x,0),1); return x*x*(3-2*x)

def xform(img, s, dx, dy):
    M=np.float32([[s,0,(1-s)*W/2+dx],[0,s,(1-s)*H/2+dy]])
    return cv2.warpAffine(img,M,(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
def shake(T, amp=7):
    dx=dy=0.0
    for k in KT:
        u=T-k
        if 0<=u<0.35:
            a=amp*math.exp(-u*14); dx+=a*math.sin(u*90); dy+=a*0.6*math.cos(u*70)
    return dx,dy
def drift(T, a=3.0):
    return a*math.sin(T*0.31)+a*0.5*math.sin(T*0.77+1), a*0.7*math.sin(T*0.23+2)+a*0.3*math.sin(T*0.91)
def fog(img, z, T, dens=0.55, col=(70,62,55), speed=14):
    off=int(T*speed)%W
    n=FOGN[:,off:off+W]
    a=(z.astype(np.float32)/255.0)**0.8*dens*(0.55+0.9*n)
    a=np.clip(a,0,0.9)[...,None]
    return (img*(1-a)+np.array(col,np.float32)*a).astype(np.uint8)
def ripple_maps(horizon):
    mapx=xx.copy(); mapy=yy.copy(); return mapx,mapy
def ripple(img, T, horizon, amp=2.5):
    below=np.clip((yy-horizon)/40.0,0,1)
    ox=amp*below*np.sin(yy*0.21+T*2.2)*np.sin(yy*0.045-T*0.8)
    return cv2.remap(img,xx+ox,yy,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
def mix(a,b,t):
    return cv2.addWeighted(a,1-t,b,t,0) if 0<t<1 else (a if t<=0 else b)
def grade(img, lift=0, gain=1.0, tint=(1,1,1)):
    lut=np.clip(np.arange(256)*gain+lift,0,255).astype(np.uint8)
    img=cv2.LUT(img,lut)
    if tint!=(1,1,1):
        b,g,r=cv2.split(img); img=cv2.merge([cv2.convertScaleAbs(b,alpha=tint[0]),cv2.convertScaleAbs(g,alpha=tint[1]),cv2.convertScaleAbs(r,alpha=tint[2])])
    return img
def finish(img, fi):
    img=cv2.multiply(img,VIG3,scale=1/255)
    img=cv2.add(img,GP[fi%10]); img=cv2.subtract(img,GN[(fi*7+3)%10]); return img

# ---------- salt grains ----------
SJ=json.load(open(P+'salt.json')) if os.path.exists(P+'salt.json') else None
class Salt:
    def __init__(s):
        r=random.Random(4); s.g=[]
        for i in range(2600):
            u=r.random(); v=abs(r.gauss(0.12,0.06))
            s.g.append([u,v,r.uniform(0.6,1.6),r.uniform(0.3,1.0),r.uniform(0.0,1.0)])   # u along, v depth(0 back/glass,1 front), size, delay, speed
    def pt(s,u,v):
        bk=SJ['back']; fr=SJ['front']; n=len(bk)-1; i=min(int(u*n),n-1); f=u*n-i
        bx=bk[i][0]+(bk[i+1][0]-bk[i][0])*f; by=bk[i][1]+(bk[i+1][1]-bk[i][1])*f
        fx=fr[i][0]+(fr[i+1][0]-fr[i][0])*f; fy=fr[i][1]+(fr[i+1][1]-fr[i][1])*f
        return bx+(fx-bx)*v, by+(fy-by)*v
    def draw(s,img,prog,scale_info):
        over=img.copy()
        for (u,v,sz,dl,sp) in s.g:
            p=smooth((prog-dl*0.5)/(0.5+0.4*(1-sp)))
            vv=v+p*(0.9+0.7*sp)*(1-v*0.3)
            uu=u+p*0.03*math.sin(u*400)
            if vv>1.35: continue
            x,y=s.pt(uu,vv); c=int(205+40*((u*997)%1))
            cv2.circle(over,(int(x*16),int(y*16)),int(sz*16*1.4),(c,c,c-8),-1,cv2.LINE_AA,4)
        return cv2.addWeighted(img,0.08,over,0.92,0)
SALT=Salt() if SJ else None

# ---------- per-shot frame functions ----------
cache={}
def get(n):
    if n not in cache: cache[n]=load(n)
    return cache[n]
def getz(n):
    k=n+'_z'
    if k not in cache: cache[k]=loadz(n)
    return cache[k]

SPEC=json.load(open('shots.json')) if os.path.exists('shots.json') else {}
# ---------- falling snow (shots.json "snow": {"n":..,"speed":..,"wind":..,"size":..,"alpha":..,"rect":[x0,y0,x1,y1]}) ----------
_SR=np.random.default_rng(11); SNOW=_SR.random((900,5)).astype(np.float32)   # x, y, depth, phase, wobble
def snow(img, T, cfg):
    n=int(cfg.get('n',450)); sp=cfg.get('speed',110.0); wind=cfg.get('wind',25.0); sz=cfg.get('size',2.2); al=cfg.get('alpha',0.75)
    x0,y0,x1,y1=cfg.get('rect',[0,0,W,H]); ww=x1-x0; hh=y1-y0
    over=img.copy()
    for k in range(min(n,len(SNOW))):
        fx,fy,dp,ph,wb=SNOW[k]; z=0.35+0.65*dp            # nearer flakes are bigger and faster
        y=(fy*hh+T*sp*z)%hh+y0
        x=(fx*ww+T*wind*z+18*z*math.sin(T*(0.6+wb)+ph*6.3))%ww+x0
        r=max(1,int(round(sz*z*z*1.6))); c=int(190+60*dp)
        cv2.circle(over,(int(x),int(y)),r,(c,c,c),-1,cv2.LINE_AA)
    return cv2.addWeighted(img,1-al,over,al,0)
def generic(name, t, T, dur, p):
    s=SPEC[name]; pl=s['plates']; mode=s.get('mode','static')
    if mode=='crossfade':          # plate 0 -> plate 1 when an event happens
        te=evt(s['event']); k=smooth((T-te-s.get('delay',0))/s.get('xfade',2.5)) if te is not None else 0
        img=mix(get(pl[0]),get(pl[1]),k)
    elif mode=='progress':         # plate 0 -> plate 1 slowly across the shot
        img=mix(get(pl[0]),get(pl[1]),smooth((p-0.15)/0.7))
    elif mode=='flicker':          # plate 1 flashes in at random (failing light, lightning)
        r_=random.Random(int(T*12)+7); img=get(pl[1] if r_.random()<s.get('rate',0.1) else pl[0])
    else:
        img=get(pl[0])
    if 'ripple' in s: img=ripple(img,T,s['ripple'],s.get('ripple_amp',2.0))
    if 'fog' in s and getz(pl[0]) is not None:
        f=s['fog']; img=fog(img,getz(pl[0]),T,f.get('dens',0.5),tuple(f.get('col',[58,52,46])),f.get('speed',15))
    if 'snow' in s: img=snow(img,T,s['snow'])
    sc=1.0+s.get('start_zoom',0.02)+s.get('push',0.06)*smooth(p); pan=s.get('pan',[0,0])
    dx,dy=shake(T,s['shake']) if s.get('shake') else (0.0,0.0); ddx,ddy=drift(T,s.get('drift',2.0))
    img=xform(img,sc,dx+ddx+pan[0]*smooth(p),dy+ddy+pan[1]*smooth(p))
    return grade(img,s.get('lift',4),s.get('gain',1.3))

def frame(name, t, T, dur):
    p=t/max(dur,1e-3)
    if name in SPEC: return generic(name,t,T,dur,p)
    if name=='road':
        img=get('road'); img=fog(img,getz('road'),T,0.38,(55,52,48),25)
        s=1.0+0.16*p; bx=2*math.sin(T*7)*0.6; by=2.2*abs(math.sin(T*5.3))
        img=xform(img,s,bx,by); return grade(img,4,1.15)
    if name=='card':
        img=get('card'); fl=1.0+0.03*math.sin(T*9)*math.sin(T*3.3)
        img=xform(img,1.0+0.08*smooth(p),-20*p,10*p); return grade(img,0,fl)
    if name=='cabin':
        img=get('cabin'); img=ripple(img,T,640,2.0); img=fog(img,getz('cabin'),T,0.5,(58,52,46),18)
        img=xform(img,1.02+0.06*p,-30*p,0); return grade(img,6,1.6)
    if name=='sold':
        img=get('sold'); img=ripple(img,T,600,1.5); img=fog(img,getz('sold'),T,0.35,(175,172,168),10)
        img=xform(img,1.0+0.05*p,-20*p,0); return grade(img,0,1.0)
    if name=='dusk':
        k=smooth((p-0.15)/0.7); img=mix(get('dusk_a'),grade(get('dusk_b'),4,1.8),k)
        img=ripple(img,T,560,2.5); return xform(img,1.0+0.04*p,0,0)
    if name=='door2':
        base=get('door2_a'); img=base
        tf=evt('flash')
        if tf and T>tf-1:
            u=T-(tf-1); env=smooth(u/1.5)*(1-smooth((u-14)/4))
            if env>0.01:
                fl=get('door2_flash'); cx=W*(0.3+0.5*smooth(u/16))+60*math.sin(u*2.3)
                band=np.exp(-((xx[0]-cx)/420.0)**2)*env*(0.75+0.25*math.sin(u*6.1))
                a=np.repeat(band[None,:],H,0)[...,None]
                img=(base*(1-a)+fl*a).astype(np.uint8)
        dx,dy=shake(T); ddx,ddy=drift(T,2.5)
        return grade(xform(img,1.03+0.05*p,dx+ddx,dy+ddy),6,1.5)
    if name=='door3':
        ts=evt('shadow'); k=smooth((T-ts)/2.5)*(0.85+0.15*math.sin(T*0.9)) if ts else 0
        img=mix(get('door3_a'),get('door3_b'),k)
        dx,dy=shake(T,9); ddx,ddy=drift(T,2.5)
        return grade(xform(img,1.03+0.07*p,dx+ddx,dy+ddy),6,1.5)
    if name=='hallway':
        # failing lamp: random flickers
        r_=random.Random(int(T*12)); off=(r_.random()<0.10) or (0.62<p<0.66)
        img=get('hall_b') if off else get('hall_a')
        ddx,ddy=drift(T,3)
        return grade(xform(img,1.0+0.14*smooth(p),ddx,ddy),6,1.5)
    if name=='salt':
        img=get('salt').copy()
        tsalt=evt('salt'); prog=max(0,(T-tsalt-1.0)/9.0) if tsalt else 0
        if SALT: img=SALT.draw(img,min(prog,1.2),None)
        # breath on the glass
        if SJ:
            gl=np.array(SJ['glass'],np.float32); cxg=gl[:,0].mean(); cyb=max(gl[0][1],gl[1][1])
            br=smooth((T-tsalt)/3)*(0.55+0.45*math.sin(T*1.5)) if tsalt else 0
            if br>0.02:
                m=np.zeros((H,W),np.float32); cv2.ellipse(m,(int(cxg-80),int(cyb-90)),(330,120),0,0,360,1.0,-1)
                m=cv2.GaussianBlur(m,(0,0),60)*br*0.32
                img=(img*(1-m[...,None])+np.array([150,145,140],np.float32)*m[...,None]).astype(np.uint8)
        ddx,ddy=drift(T,2)
        return grade(xform(img,1.02+0.04*p,ddx,ddy),5,1.4)
    if name=='door4':
        img=get('door4'); dx,dy=shake(T,10); ddx,ddy=drift(T,2)
        return grade(xform(img,1.02+0.10*smooth(p),dx+ddx,dy+ddy),6,1.5)
    if name=='kitchen':
        td=evt('dawn'); k=smooth((T-td+2)/10) if td else 0
        img=mix(grade(get('kitchen_a'),4,1.6),get('kitchen_b'),k)
        ddx,ddy=drift(T,4); br=1+0.01*math.sin(T*1.8)
        return xform(img,1.03*br,ddx,ddy+3*math.sin(T*1.6))
    if name=='marks':
        tm=evt('marks'); k=smooth((T-tm-0.5)/3.0) if tm else 0
        img=mix(get('marks_a'),get('marks_b'),k)
        s=1.0+0.22*smooth(p)
        return xform(img,s,25*smooth(p),45*smooth(p))
    if name=='black':
        return np.zeros((H,W,3),np.uint8)
    raise Exception(name)

# ---------- captions (ASS) ----------
def ts(x):
    x=max(0,x); h=int(x//3600); m=int(x%3600//60); s=x%60; return f"{h}:{m:02d}:{s:05.2f}"
HDR="""[Script Info]
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080
WrapStyle: 0
[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Liberation Serif,52,&H00F0F4F6,&H00FFFFFF,&H00000000,&H40000000,0,0,0,0,100,100,1,0,1,4,3,2,220,220,64,1
Style: Thing,Liberation Serif,56,&H00D0D6FF,&H00FFFFFF,&H00000000,&H40000000,0,1,0,0,100,100,2,0,1,4,3,2,220,220,64,1
Style: Title,Liberation Serif,124,&H00D8E0E6,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,6,0,1,0,6,5,100,100,0,1
Style: Sub,Liberation Serif,40,&H0090A0A8,&H00FFFFFF,&H00000000,&H00000000,0,1,0,0,100,100,4,0,1,0,3,5,100,100,0,1
[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
def write_ass(i,a,b):
    e=[]
    if i==0:
        e.append(f"Dialogue: 0,{ts(0.4)},{ts(5.3)},Title,,0,0,0,,{{\\fad(1000,900)\\pos(960,470)}}{d['title']}")
        e.append(f"Dialogue: 0,{ts(1.0)},{ts(5.3)},Sub,,0,0,0,,{{\\fad(1000,900)\\pos(960,590)}}a short horror story")
    for s in segs:
        if a-0.01<=s['start']<b:
            st='Thing' if s.get('thing') else 'Cap'
            e.append(f"Dialogue: 0,{ts(s['start']-a)},{ts(min(s['end']-a+0.3,b-a))},{st},,0,0,0,,{{\\fad(150,200)}}{s['text']}")
    fn=f'v2scenes/{i:02d}.ass'; open(fn,'w').write(HDR+"\n".join(e)+"\n"); return fn

# ---------- render ----------
os.makedirs('v2scenes',exist_ok=True)
only=set(sys.argv[1:])
files=[]
for i,(name,a,b) in enumerate(bounds):
    out=f'v2scenes/{i:02d}.mp4'; files.append(out)
    if only and str(i) not in only and name not in only: continue
    n0=int(round(a*FPS)); n1=int(round(b*FPS)); n=n1-n0; dur=n/FPS
    ass=write_ass(i,n0/FPS,n1/FPS)
    fin=0.0 if i==0 else 0.5; fout=0.5
    if name in ('black',): fin=0
    vf=f"ass={ass},fade=t=in:st=0:d={max(fin,0.01)},fade=t=out:st={dur-fout}:d={fout}" if name!='black' else f"ass={ass}"
    if i==0: vf=f"ass={ass},fade=t=in:st=0:d=1.5,fade=t=out:st={dur-fout}:d={fout}"
    tmp=f'v2scenes/tmp{i:02d}.mp4'
    pr=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(FPS),'-i','-',
        '-vf',vf+',format=yuv420p','-c:v','libx264','-crf','23','-preset','veryfast','-pix_fmt','yuv420p',tmp],stdin=subprocess.PIPE)
    for f in range(n):
        T=(n0+f)/FPS; t=f/FPS
        img=frame(name,t,T,dur)
        if name!='black': img=finish(img,n0+f)
        pr.stdin.write(img.tobytes())
    pr.stdin.close(); pr.wait()
    if pr.returncode==0: os.replace(tmp,out); print('done',i,name,round(dur,1),flush=True)
    else: print('FAIL',i,name); sys.exit(1)
open('v2list.txt','w').write("".join(f"file '{p}'\n" for p in files))
