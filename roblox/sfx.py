import numpy as np, soundfile as sf, json
SR=48000;J=json.load(open('tl.json'));A={l['id']:l for l in J['lines']};T=J['total'];n=int(T*SR);t=np.arange(n)/SR;r=np.random.default_rng(3)
def lp(x,f): 
    X=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X/(1+(q/f)**4),len(x))
def bp(x,a,b):return lp(x,b)-lp(x,a)
fx=np.zeros(n)
def put(at,x,g=1):
    i=int(at*SR);x=x[:n-i];fx[i:i+len(x)]+=x*g
def env(d,a,k):u=np.arange(int(d*SR))/SR;return u,np.minimum(u/a,1)*np.exp(-u*k)
def tone(f,d,k,a=.003):u,e=env(d,a,k);return np.sin(2*np.pi*f*u)*e
def ns(d,k,lo,hi,a=.002):u,e=env(d,a,k);return bp(r.normal(size=len(u)),lo,hi)*e*3
def buzz():
    u=np.arange(int(.42*SR))/SR;return np.sign(np.sin(2*np.pi*165*u))*((u<.16)|((u>.22)&(u<.38)))*.25
def hit(g=1):
    u,e=env(1.6,.004,2.6);b=np.sin(2*np.pi*(38*u+30*(1-np.exp(-u*9))/9*3))*e;return (b+.4*ns(1.6,6,80,1800))*g
def crack():
    z=np.zeros(int(.24*SR))
    for o in(0,.03,.07,.1):
        c=ns(.05,90,900,5000);i=int(o*SR);z[i:i+len(c)]+=c
    return z
def clunk():return tone(95,.35,14)+.7*ns(.35,45,500,4000)
def riser(d):u=np.arange(int(d*SR))/SR;return (np.sin(2*np.pi*(180*u+260*u*u/d))*.25+bp(r.normal(size=len(u)),400,3000)*.8)*(u/d)**2.4
def screech(d=1.1):
    u,e=env(d,.01,3.2);return sum(np.sin(2*np.pi*f*u+3*np.sin(2*np.pi*7*u)) for f in(740,784,1108,1175,1480))*e*.16

dr=np.sin(2*np.pi*46*t)*.5+np.sin(2*np.pi*69.3*t+np.sin(t*.7))*.28+np.sin(2*np.pi*92.7*t)*.16*(1+np.sin(2*np.pi*.23*t))+lp(r.normal(size=n),220)*1.1+np.sin(2*np.pi*277*t+2*np.sin(t*.9))*.03+np.sin(2*np.pi*293*t)*.025
def drone(ts,gs): return dr*np.interp(t,ts,gs)*.075
def hb(a,b,s):
    for x in np.arange(a,b,s): put(x,tone(52,.3,13),.55);put(x+.2,tone(46,.3,14),.4)
def knock(x,a=1.2): put(x,tone(82,.4,15)+tone(150,.4,24)*.6+.8*ns(.4,50,150,1500),a)
def finish(bed):
    v,_=sf.read('vo.wav')
    v=np.interp(np.arange(n)/SR,np.arange(len(v))/24000,v)
    mon=np.zeros(n)
    for l in J['lines']:
        if l['mon']:
            i,j=int(l['t']*SR),int((l['t']+l['d'])*SR);mon[i:j]=v[i:j]
    def rev(x,d,w):
        k=int(d*SR);ir=r.normal(size=k)*np.exp(-np.arange(k)/SR*6/d);ir/=np.sqrt((ir**2).sum());N=n+k;return np.fft.irfft(np.fft.rfft(x,N)*np.fft.rfft(ir,N),N)[:n]*w
    ab=lp(np.abs(v),8);duck=1-.45*np.clip(ab/.06,0,1)
    F=(fx+rev(fx,1.1,.22))*duck
    mix=lambda s:v*1.0+rev(v,.5,.06)+rev(mon,1.6,.5)+F*.42+bed*duck
    r2=np.roll(rev(fx,1.1,.12),500);L=mix(0)+r2*.4;Rr=mix(0)-r2*.4
    o=np.stack([L,Rr],1);o=np.tanh(o*1.5)*.8;o[-2400:]*=np.linspace(1,0,2400)[:,None];sf.write('raw.wav',o,SR)
