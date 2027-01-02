import json, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve
import os
d=json.load(open('v2.json')); SR=48000
SPEC=json.load(open('shots.json')) if os.path.exists('shots.json') else {}
def tagged(k): return [n for n,v in SPEC.items() if v.get(k)]
nar,_=sf.read('nar48.wav'); th,_=sf.read('thing48.wav')
N=max(len(nar),len(th),int(d['duration']*SR))+SR
rng=np.random.default_rng(1)
def lp(x,f,o=2): return sosfilt(butter(o,f,'low',fs=SR,output='sos'),x)
def hp(x,f,o=2): return sosfilt(butter(o,f,'high',fs=SR,output='sos'),x)
def bp(x,a,b,o=2): return sosfilt(butter(o,[a,b],'band',fs=SR,output='sos'),x)
def env(n,a,r): 
    e=np.ones(n); ai=int(a*SR); ri=int(r*SR); e[:ai]=np.linspace(0,1,ai); e[n-ri:]=np.linspace(1,0,ri); return e
shots=d['shots']+[{"name":"end","start":d['duration']}]
def shot_ranges(names):
    return [(int(s['start']*SR),int(shots[i+1]['start']*SR)) for i,s in enumerate(shots[:-1]) if s['name'] in names]
# room IR
ir=rng.standard_normal(int(0.9*SR))*np.exp(-np.linspace(0,9,int(0.9*SR))); ir=lp(ir,4000); ir[0]=3
def knock():
    n=int(0.5*SR); tt=np.arange(n)/SR
    x=sum(a*np.sin(2*np.pi*f*tt)*np.exp(-tt*dcy) for f,a,dcy in ((95,1,28),(170,0.7,35),(260,0.45,45),(410,0.25,60)))
    tr=lp(rng.standard_normal(n),1800)*np.exp(-tt*180)*0.9
    y=(x+tr); y=fftconvolve(y,ir)[:int(1.2*SR)]; return y/np.abs(y).max()
sfx=np.zeros(N)
for e in d['events']:
    if e['type']=='knock':
        for j in range(e['n']):
            s=int((e['t']+0.1+j*0.85)*SR)+int(rng.uniform(-0.03,0.03)*SR); k=knock()*rng.uniform(0.85,1.0)
            sfx[s:s+len(k)]+=k[:len(sfx)-s]*0.9
def stinger(t0,dur=6.0,gain=0.35):
    n=int(dur*SR); tt=np.arange(n)/SR
    boom=np.sin(2*np.pi*42*tt)*np.exp(-tt*1.2)
    st=sum(np.sign(np.sin(2*np.pi*f*tt+rng.uniform(0,6))) for f in (233.1,246.9,349.2,370.0))
    st=bp(st,200,2500)*np.clip(tt/2.0,0,1)*np.exp(-np.clip(tt-3,0,None)*1.5)*0.15
    y=boom+st; y=fftconvolve(y,ir)[:n]; y/=np.abs(y).max(); s=int(t0*SR); sfx[s:s+n]+=y[:len(sfx)-s]*gain
for e in d['events']:
    if e['type'] in ('shadow','marks','salt','sting'): stinger(e['t'], gain=0.3 if e['type']!='salt' else 0.22)
# radio static bursts (!static)
def static(t0,dur=1.6,gain=0.22):
    n=int(dur*SR); tt=np.arange(n)/SR
    x=bp(rng.standard_normal(n),900,3800,4)
    crk=(rng.random(n)<0.004)*rng.uniform(-1,1,n); x=x+bp(crk,500,5000)*4
    am=0.6+0.4*np.abs(np.sin(2*np.pi*7.3*tt)*np.sin(2*np.pi*2.1*tt+1))
    e=np.clip(tt/0.04,0,1)*np.exp(-np.clip(tt-0.5,0,None)*2.2)
    y=x*am*e; y/=np.abs(y).max(); s=int(t0*SR); sfx[s:s+n]+=y[:len(sfx)-s]*gain
for e in d['events']:
    if e['type']=='static': static(e['t'])
# heavy machinery stopping/starting (!clunk): low thud + ringing steel
def clunk(t0,gain=0.5):
    n=int(2.5*SR); tt=np.arange(n)/SR
    thud=np.sin(2*np.pi*48*tt)*np.exp(-tt*6)+lp(rng.standard_normal(n),300)*np.exp(-tt*25)*0.8
    ring=sum(a*np.sin(2*np.pi*f*tt)*np.exp(-tt*dc) for f,a,dc in ((311,0.35,2.2),(487,0.25,2.8),(733,0.18,3.5),(1190,0.1,4.5)))
    y=thud+ring; y=fftconvolve(y,ir)[:n]; y/=np.abs(y).max(); s=int(t0*SR); sfx[s:s+n]+=y[:len(sfx)-s]*gain
for e in d['events']:
    if e['type']=='clunk': clunk(e['t'])
# railroad crossing bell: rings from each !bells until the next !quiet (or the end of the video)
def bell_ring(t0,t1,gain=0.11):
    n=int(max(0.1,t1-t0)*SR); s=int(t0*SR); tt=np.arange(int(0.6*SR))/SR
    ding=sum(a*np.sin(2*np.pi*f*tt+ph)*np.exp(-tt*dc) for f,a,dc,ph in ((1046,1,7,0),(1575,0.55,9,1),(2490,0.32,12,2),(3320,0.18,16,.5),(523,0.25,5,1.3)))
    ding+=hp(rng.standard_normal(len(tt)),3000)*np.exp(-tt*120)*0.6
    ding/=np.abs(ding).max(); y=np.zeros(n+len(ding))
    k=0
    while int(k*0.42*SR)<n:
        p=int(k*0.42*SR); y[p:p+len(ding)]+=ding*(0.85+0.15*(k%2)); k+=1
    e=np.ones(len(y)); f=int(0.25*SR); e[-f:]=np.linspace(1,0,f) if len(e)>f else 1
    y=fftconvolve(y,ir*0.5)[:len(y)]; y/=np.abs(y).max()+1e-9; y*=e
    sfx[s:s+len(y)]+=y[:max(0,len(sfx)-s)]*gain
evs=sorted(d['events'],key=lambda e:e['t'])
for i,e in enumerate(evs):
    if e['type']=='bells':
        t1=next((x['t'] for x in evs[i+1:] if x['type'] in ('quiet','bells')),d['duration'])
        bell_ring(e['t'],t1)
# a train passing in the dark (!train): rumble that swells and fades, wheel clacks, a distant whistle; it stops if !brakes comes first
def train(t0,dur=26.0,gain=0.5,stop=None):
    n=int(dur*SR); tt=np.arange(n)/SR
    sw=np.clip(tt/4,0,1)*np.clip((dur-tt)/6,0,1)
    if stop is not None: sw*=np.clip((stop-t0+2.5-tt)/2.5,0,1)
    rum=lp(rng.standard_normal(n),140,3); rum/=np.abs(rum).max()
    clack=np.zeros(n); ck=bp(rng.standard_normal(int(0.05*SR)),300,2500)*np.exp(-np.linspace(0,9,int(0.05*SR)))
    p=0.5
    while p<dur-0.5:
        for q in (0,0.16):
            i=int((p+q)*SR)
            if i+len(ck)<n: clack[i:i+len(ck)]+=ck*(1 if q==0 else 0.7)
        p+=1.05
    wh=np.zeros(n); i0=int(1.0*SR); L=int(2.2*SR); tw=np.arange(L)/SR
    w=sum(np.sin(2*np.pi*f*tw) for f in (311,370,466))*np.clip(tw/0.3,0,1)*np.clip((2.2-tw)/0.6,0,1); wh[i0:i0+L]=lp(w,2000)*0.25
    y=rum*0.9+clack/np.abs(clack).max()*0.5+wh
    y*=sw; y=fftconvolve(y,ir*0.3)[:n]; y/=np.abs(y).max()+1e-9; s=int(t0*SR); sfx[s:s+n]+=y[:max(0,len(sfx)-s)]*gain
def brakes(t0,gain=0.32):
    n=int(5.0*SR); tt=np.arange(n)/SR
    sq=sum(a*np.sin(2*np.pi*(f+8*np.sin(2*np.pi*3.1*tt))*tt) for f,a in ((2150,1),(3320,.5),(1480,.4)))*np.clip(tt/0.3,0,1)*np.clip((3.0-tt)/0.8,0,1)
    hiss=hp(rng.standard_normal(n),2500)*np.clip((tt-2.7)/0.2,0,1)*np.exp(-np.clip(tt-2.9,0,None)*1.3)*1.4
    y=sq*0.5+hiss; y=fftconvolve(y,ir*0.4)[:n]; y/=np.abs(y).max()+1e-9; s=int(t0*SR); sfx[s:s+n]+=y[:max(0,len(sfx)-s)]*gain
for i,e in enumerate(evs):
    if e['type']=='train':
        st=next((x['t'] for x in evs[i+1:] if x['type'] in ('brakes','train')),None); qt=next((x['t'] for x in evs[i+1:] if x['type']=='quiet'),e['t']+26)
        st=st if (st is not None and st<qt) else None
        train(e['t'],dur=min(40,max(10,qt-e['t']+1.5)) if st is None else st-e['t']+3,stop=st)
    if e['type']=='brakes': brakes(e['t'])
# ticket punch tapping on glass (!punch): two sharp metal clicks against a window
def punch(t0,gain=0.55):
    n=int(0.25*SR); tt=np.arange(n)/SR
    c=sum(a*np.sin(2*np.pi*f*tt)*np.exp(-tt*dc) for f,a,dc in ((2900,1,90),(4300,.6,120),(1700,.5,70)))+hp(rng.standard_normal(n),3500)*np.exp(-tt*300)*.8
    c=fftconvolve(c,ir*0.25)[:n]; c/=np.abs(c).max()
    for j,dt in enumerate((0.15,0.55)):
        s=int((t0+dt)*SR); sfx[s:s+n]+=c[:max(0,len(sfx)-s)]*gain*(1 if j==0 else .85)
for e in d['events']:
    if e['type']=='punch': punch(e['t'])
# foghorn (!horn = our horn, close; !hornfar = the answer from far out in the fog): a low diaphone note with a falling grunt at the end
def foghorn(t0,far=False,gain=0.5,dur=2.8):
    n=int((dur+3.5)*SR); tt=np.arange(n)/SR; f0=98 if not far else 97
    bend=np.where(tt<dur-0.35,1.0,1.0-0.22*np.clip((tt-(dur-0.35))/0.35,0,1))
    ph=2*np.pi*np.cumsum(f0*bend)/SR
    x=sum(a*np.sin(k*ph) for k,a in ((1,1),(2,.8),(3,.55),(4,.35),(5,.22),(6,.14),(8,.08)))
    x=np.tanh(1.6*x)+0.05*lp(rng.standard_normal(n),600)
    e=np.clip(tt/0.18,0,1)*(tt<dur)+(tt>=dur)*0
    e=lp(e,30)
    y=x*e
    if far:
        y=lp(y,700,4); y=fftconvolve(y,ir*0.6)[:n]+fftconvolve(y,np.exp(-np.linspace(0,5,int(2.5*SR)))*rng.standard_normal(int(2.5*SR))*0.05)[:n]
    else:
        y=lp(y,2400); y=fftconvolve(y,ir)[:n]
    y/=np.abs(y).max(); s=int(t0*SR); sfx[s:s+n]+=y[:max(0,len(sfx)-s)]*gain
for e in d['events']:
    if e['type']=='horn': foghorn(e['t'])
    if e['type']=='hornfar': foghorn(e['t'],far=True,gain=0.42)
# ambience bed
amb=np.zeros(N)
brown=np.cumsum(rng.standard_normal(N)); brown=hp(brown,20); brown/=np.abs(brown).max()
wind=bp(rng.standard_normal(N),250,1200)*(0.5+0.5*np.sin(2*np.pi*np.arange(N)/SR*0.07+1)*np.sin(2*np.pi*np.arange(N)/SR*0.031))
wind/=np.abs(wind).max()
lake=lp(rng.standard_normal(N),500,4); lap=np.zeros(N)
for s in range(0,N,int(SR*0.5)):
    if rng.random()<0.55:
        L=int(SR*rng.uniform(0.6,1.4)); w=np.hanning(L)*rng.uniform(0.4,1); lap[s:s+L]+=w[:len(lap)-s]
lake=lake*lap; lake/=np.abs(lake).max()
def mask(names,fade=1.5):
    m=np.zeros(N)
    for a,b in shot_ranges(names): m[a:b]=1
    k=np.hanning(int(fade*SR)); k/=k.sum(); return fftconvolve(m,k,'same')
tt=np.arange(N)/SR
drone=(np.sin(2*np.pi*55*tt)+0.5*np.sin(2*np.pi*55.4*tt)+0.3*np.sin(2*np.pi*82.6*tt))*0.33
outside=mask(['road','cabin','dusk','sold']+tagged('outside')); inside=1-outside
amb+= wind*(0.05*outside+0.02*inside)
amb+= lake*(0.08*mask(['cabin','dusk']+tagged('lake'))+0.05*mask(['door3','hallway']+tagged('lake_far')))
amb+= brown*0.03
# tension rises with the thing's voice
tension=mask(['door3','hallway','salt','door4']+tagged('tension'),4.0)
amb+= drone*(0.03+0.07*tension)*mask([s['name'] for s in d['shots'] if s['name']!='black'],3)
# clock ticking inside at night
tick=np.zeros(N); tk=hp(rng.standard_normal(int(0.012*SR)),2500)*np.exp(-np.linspace(0,8,int(0.012*SR)))
for s in range(0,N-SR,SR): tick[s:s+len(tk)]+=tk*(1 if (s//SR)%2 else 0.7)
amb+= tick*0.05*mask(['door2','door3','hallway','kitchen']+tagged('tick'))
# running lift machinery (shots tagged "machine"): motor hum + a chair clacking over the wheel every few seconds
mh=(np.sin(2*np.pi*60*tt)+0.6*np.sin(2*np.pi*120*tt)+0.25*np.sin(2*np.pi*180*tt))*(0.8+0.2*np.sin(2*np.pi*0.4*tt))
clk=np.zeros(N); ck=bp(rng.standard_normal(int(0.08*SR)),400,3000)*np.exp(-np.linspace(0,10,int(0.08*SR)))
for s0 in range(int(1.3*SR),N-SR,int(4.7*SR)):
    clk[s0:s0+len(ck)]+=ck; s1=s0+int(0.22*SR); clk[s1:s1+len(ck)]+=ck*0.6
amb+= (mh*0.02+clk*0.12)*mask(tagged('machine'),0.6)
fade=np.ones(N); fi=int((0.2 if os.environ.get('VERT') else 3)*SR); fade[:fi]=np.linspace(0,1,fi)
amb*=fade
V=np.zeros(N); V[:len(nar)]+=nar; V[:len(th)]+=th
# duck ambience under voice slightly
ve=fftconvolve(np.abs(V),np.ones(int(0.3*SR))/(0.3*SR),'same'); duck=1-0.35*np.clip(ve*8,0,1)
mix=V*1.0+sfx*0.8+amb*duck
end=int((d['duration']+0.5)*SR); mix=mix[:end]
mix/=np.abs(mix).max()*1.12
sf.write('mix_raw.wav',mix.astype(np.float32),SR)
print('ok',len(mix)/SR)
