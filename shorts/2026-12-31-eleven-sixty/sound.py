from sfx import *
import os, sfx
a=lambda k:A[k]['t']; e=lambda k:A[k]['t']+A[k]['d']
def chunks(k):
    l=A[k];ws=l['cap'].split(' ');ch=[];c=[]
    for w in ws:
        if w=='|':
            if c: ch.append(c)
            c=[];continue
        if c and (len(c)>=3 or len(' '.join(c+[w]))>15): ch.append(c);c=[]
        c.append(w)
    ch.append(c);tot=len(''.join(ws))+len(ws);q=l['t'];st=[]
    for c in ch:
        st.append(q)
        for w in c: q+=(len(w)+1)/tot*l['d']
    return st
FZ=a('d1');CH=a('g1');C61=chunks('h3')[1]
# crowd voices (cached): several voices shouting the same words
def crowd():
    if os.path.exists('crowd.npz'): return dict(np.load('crowd.npz'))
    from kokoro_onnx import Kokoro
    k=Kokoro(os.environ['RBX']+'/kokoro-v1.0.int8.onnx',os.environ['RBX']+'/voices-v1.0.bin');o={}
    for name,txt in dict(n3='Three!',n2='Two!',n1='One!',hny='Happy New Year!',woo='Woo hoo!',yeah='Yeah!').items():
        z=np.zeros(int(2.6*SR))
        for j,(v,sp) in enumerate([('af_bella',.85),('am_michael',.82),('bf_emma',.88),('am_fenrir',.8),('af_heart',.84),('bm_george',.86),('af_bella',.72),('am_puck',.76)]):
            x,_=k.create(txt,voice=v,speed=sp,lang='en-us');x=x[np.argmax(abs(x)>.012):];x=x/np.sqrt((x[abs(x)>.02]**2).mean())*.1
            ra=[1,1,1.06,.95,1.12,.9,1.2,1.04][j];m=int(len(x)*2/ra);y=np.interp(np.arange(m)*ra/2,np.arange(len(x)),x);i=int(abs(r.normal())*.035*SR);y=y[:len(z)-i];z[i:i+len(y)]+=y
        o[name]=z
    np.savez('crowd.npz',**o);return o
C=crowd()
def horn(x,d=.9,g=1,f=430):
    u=np.arange(int(d*SR))/SR;ff=f*(1+.16*np.minimum(u/.12,1)-.10*np.clip((u-d+.25)/.25,0,1)+.012*np.sin(2*np.pi*31*u));ph=2*np.pi*np.cumsum(ff)/SR
    s=sum(np.sin(ph*k)/k**.7 for k in range(1,9))*(1+.5*np.sin(2*np.pi*62*u))*np.minimum(u/.03,1)*np.minimum((d-u)/.08,1);put(x,bp(s,350,4200)*.16,g)
def squeak(x,d=.5,g=1,f=900,up=1):
    u=np.arange(int(d*SR))/SR;ff=f+up*700*u/d+120*np.sign(np.sin(2*np.pi*17*u));s=np.sin(2*np.pi*np.cumsum(ff)/SR)*(.5+.5*np.sign(np.sin(2*np.pi*(38+20*u)*u)))*np.sin(np.pi*u/d)**.6;put(x,bp(s,500,5000)*.3,g)
def boom(x,g=1):
    put(x,tone(62,.9,5),.5*g);put(x,ns(.7,7,80,900),.5*g);put(x+.12,ns(1.0,4,2500,8000),.10*g)
def step(x,g=1):put(x,tone(74,.25,16),g);put(x,ns(.2,30,200,1500),.4*g)
# party music, original: 126 bpm, four chords
def music(x0,x1,det=1.0,g=1,stop=0):
    N_=int((x1-x0)*SR);m=np.zeros(N_);b=60/126;u=np.arange(N_)/SR
    ch=[(57,60,64),(53,57,60),(60,64,67),(55,59,62)];f=lambda n_:440*2**((n_-69)/12)*det
    def add(t0,s):
        i=int(t0*SR);s=s[:max(0,N_-i)];m[i:i+len(s)]+=s
    for k in range(int((x1-x0)/b)+1):
        add(k*b,tone(55,.28,11)*.9);add(k*b+b/2,ns(.07,50,5000,11000)*.16)
        if k%2: add(k*b,ns(.16,22,900,5000)*.35)
        c=ch[(k//4)%4]
        for h_ in range(2):
            w=np.arange(int(.2*SR))/SR
            for n_ in c: add(k*b+h_*b/2+b/4*0,np.sign(np.sin(2*np.pi*f(n_+12)*w))*np.exp(-w*13)*.035)
        add(k*b+b/2,np.sin(2*np.pi*f(c[0]-12)*np.arange(int(.2*SR))/SR)*np.exp(-np.arange(int(.2*SR))/SR*9)*.45)
        w=np.arange(int(.3*SR))/SR;add(k*b+(k%4==3)*b/2,np.sin(2*np.pi*f(c[(k*2)%3]+24)*w)*np.exp(-w*10)*.10)
    if stop:
        L=int(.7*SR);i0=N_-L;q=np.linspace(0,1,L);pos=i0+np.cumsum(1-q*.97);m[i0:]=np.interp(pos,np.arange(N_),m)*(1-q*.6)
    env_=np.minimum(u/.02,1)*np.minimum((x1-x0-u)/.04,1);put(x0,m*env_,g)
MU=.34
music(a('b1')-.05,a('b2')-.05,1,MU);music(a('b3')-.05,a('c1')-.05,1,MU*.5);music(a('c1')-.05,FZ+.45,1,MU,1)
music(CH+.25,C61+.1,.94,MU*.95,1)
glass=(np.sin(2*np.pi*1244*t)+np.sin(2*np.pi*1251*t)+.6*np.sin(2*np.pi*1865*t))*.006*(1+.5*np.sin(2*np.pi*.4*t))
ice=np.interp(t,[0,a('b1')-.1,a('b1'),a('b2')-.05,a('b2'),a('b3')-.1,a('b3'),FZ,FZ+.5,CH-.05,CH,C61,C61+.2,T],[1,1,0,0,1,1,0,0,1,1,0,0,1,1])
bed=drone([0,a('b1')-.1,a('b1'),a('b2')-.1,a('b2'),a('b3')-.1,a('b3'),FZ,FZ+.4,a('e1'),a('e2'),a('f1'),a('f3'),CH-.1,CH,a('h1'),a('h2'),C61,a('i3'),T-.4,T],
 [1.9,1.6,.25,.25,1.5,1.5,.5,.25,1.3,1.2,1.9,1.9,2.0,2.3,.3,.9,1.1,2.0,2.3,2.2,0])+glass*ice
# hook
put(0,hit(),1.0);horn(.02,.95,.8);horn(1.33,1.2,.8,400);squeak(1.12,.28,.35,700)
for x in np.arange(a('a2')+1.9,a('b1')-.3,.62):step(x,.7)
squeak(a('a2')+2.6,.4,.4,650)
for x in(a('b1')+.3,a('b1')+1.3,a('b1')+2.1,a('c1')+.5,a('c1')+1.5,a('n3')+.1,a('n2')+.1):boom(x,.55)
put(a('b1')-.05,C['woo'],.5)
# last year
put(a('b2')-.05,hit(),.55);put(a('b2')-.05,tone(1244,1.6,2.4),.12)
for x in np.arange(a('b2')+1.4,e('b2')+.15,.21):step(x,.8)
put(e('b2')+.05,clunk(),.7);put(a('b3')+.5,tone(700,.4,9),.1);put(a('b3')+1.0,clunk(),.3)
# three two one
for k in('n3','n2','n1'):put(a(k)-.02,C[k],.95)
put(a('n3')-.5,riser(2.9),.28)
put(FZ,hit(),1.1);put(FZ+.02,tone(1244,2.6,1.3),.22);put(FZ+.02,tone(1865,2.2,1.6),.12);put(FZ,ns(.3,16,2500,9000),.25)
put(chunks('d3')[1]+.02,tone(980,1.0,3.5),.10)
# the balloon
for x in(a('e1')+1.25,a('e1')+2.3,a('e1')+3.1):squeak(x,.35,.42,620)
put(a('e2')-.9,riser(1.85),.35);T1=a('e2')+.95;squeak(T1-.28,.42,.75,800);put(T1,hit(),1.1);put(T1+.03,screech(1.0),.26);put(a('e2')+.1,clunk(),.45);put(a('e2')+.35,clunk(),.45)
horn(a('e3')+.33,.85,.75);S1=a('e3')+1.75;D1=a('f1')-.05-S1;horn(S1+.1*D1,.85,.6,410)
for x in np.arange(S1+.47*D1,S1+.95*D1,.5):step(x,.8)
hb(a('e1'),a('f1'),.95);hb(a('f1'),CH-.3,.62)
horn(a('f1')+.16,1.9,.62,440)
put(a('f2')+.45,ns(.3,18,200,1200),.35)
for x in np.arange(a('f2')+1.4,a('f3')-.2,.6):step(x,.4)
SN=chunks('f3')[1]
for q in(0,.17):put(SN+.45+q,ns(.11,24,1800,6000,.03),.35)
squeak(a('f3')+.5,.4,.8,820);put(a('f3')+.82,hit(),.7)
for x in np.arange(a('f3')+1.2,a('f3')+1.95,.34):step(x,1.0)
put(CH-1.0,riser(.98),.45)
# happy new year: the crowd cheers in a loop
put(CH,hit(),.6);put(CH-.02,C['hny'],1.0);boom(CH,.4)
lp_=C['woo']*.6+C['yeah']*.5
for x in np.arange(CH+1.1,C61-.5,.952):put(x,lp_[:int(1.3*SR)]*np.interp(np.arange(int(1.3*SR))/SR,[0,1.0,1.3],[1,1,0]),.34)
put(C61,hit(),1.1);put(C61+.02,screech(1.1),.22);put(C61,tone(1244,2.0,1.6),.16)
# only feet, all landing together
JT=np.pi/6.6
for k in range(200):
    x=CH+k*JT
    if C61+.1<x<T-.6: step(x,1.0);put(x,ns(.12,40,100,700),.5)
squeak(a('i1')+.5,.35,.35,600);squeak(a('i1')+2.0,.35,.35,640)
T0=a('i3');squeak(T0+.7,.5,.8,800);put(T0+1.15,hit(),.8);put(T0+1.4,riser(1.35),.4);horn(T0+2.75,1.15,1.0,400);put(T0+2.78,hit(),1.0);put(T0+2.8,screech(.9),.2)
if os.environ.get('CHK'):
    def chk(bed):
        v,_=sf.read('vo.wav');v=np.interp(np.arange(n)/SR,np.arange(len(v))/24000,v);duck=1-.45*np.clip(lp(np.abs(v),8)/.06,0,1);w=bp(v,300,4000);z=bp(fx*duck*.42+bed*duck,300,4000)
        for l in J['lines']:
            i,j=int(l['t']*SR),int((l['t']+l['d'])*SR);q=20*np.log10(np.sqrt((w[i:j]**2).mean())/np.sqrt((z[i:j]**2).mean()));print(l['id'],round(q,1),'<<<' if q<6 else '')
    chk(bed)
finish(bed)
