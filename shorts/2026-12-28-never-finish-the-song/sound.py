from sfx import *
from scipy.signal import lfilter
a=lambda k:A[k]['t']; e=lambda k:A[k]['t']+A[k]['d']
NT=.36;END=e('h2')+.5
HUM=dict(a=e('a1')+.2,b=e('c1')+.15,e=e('d1')+.12,g=e('f1')+.12)
MILO=[e('c3')+.12+i*.4 for i in range(4)]+[a('n5')+.05,a('n6')+.05,a('n7')+.05]
# the tune: A C E D C B G# ... (A). An original eight-note phrase; the last note is never played.
N=[0,3,7,5,3,2,-1]
def hum(on,base=220.,kind='vent',g=1,last=1.0):
    """hummed notes: gliding pitch, vibrato, closed-mouth tone, a soft music-box note on top so the tune reads on a phone"""
    on=np.array(on);t0=on[0];end=on[-1]+last;u=np.arange(int((end-t0+.1)*SR))/SR
    f=np.zeros(len(u));am=np.zeros(len(u))
    for i,o in enumerate(on):
        s=u>=o-t0;f[s]=base*2**(N[i]/12)
        d=(on[i+1] if i<6 else end)-o;x=u-(o-t0);w=(x>=0)&(x<d)
        am[w]=np.minimum(x[w]/.045,1)*np.minimum((d-x[w])/(.06 if i<6 else .45),1)*(1-.25*x[w]/d)
    k=int(.03*SR);f=np.convolve(np.pad(f,(k,0),constant_values=f[0]),np.ones(k)/k,'full')[k:k+len(u)]
    dep={'vent':.012,'milo':.006,'gran':.016}[kind];f=f*(1+dep*np.sin(2*np.pi*5.3*u))
    ph=2*np.pi*np.cumsum(f)/SR;roll={'vent':1.25,'milo':2.1,'gran':1.7}[kind]
    x=sum(np.sin(k*ph)/k**roll*(1.5 if 250<k*base<520 else 1) for k in range(1,12))
    if kind=='vent':x=x+.55*sum(np.sin(k*ph*.5+.3)/k**1.4 for k in range(1,7))+.35*sum(np.sin(k*ph*1.007)/k**1.5 for k in range(1,6))
    x=x+bp(r.normal(size=len(u)),500,2600)*(.5 if kind=='vent' else .25)
    x*=am
    if kind=='vent':
        for d,q in((.0113,.55),(.0197,.4)):
            D=int(d*SR);b=np.zeros(D+1);b[0]=1;aa=np.zeros(D+1);aa[0]=1;aa[D]=-q;x=lfilter(b,aa,x)
    x=x/np.sqrt((x[am>.2]**2).mean())*.2*g
    put(t0,x,1)
    for i,o in enumerate(on):put(o,tone(base*(4 if kind=='vent' else 2)*2**(N[i]/12),.9,6,.002),.07*g)
day=np.interp(t,[0,a('b1')-.02,a('b1'),a('b1')+1.95,a('b1')+2.05,T],[0,0,1,1,0,0])+np.interp(t,[0,a('f1')-.05,a('f1')+.1,a('f2'),a('f2')+.8,T],[0,0,1,1,0,0])
bed=drone([0,a('a2'),a('b1')-.1,a('b1'),a('b1')+2,a('c1'),HUM['b'],a('c2'),a('c2')+.2,a('c3'),a('d1'),a('d2'),a('d3'),a('d3')+.1,a('m1')-.05,a('m1'),a('e1'),a('e2'),a('f1'),a('f2'),a('f2')+.6,a('f3'),a('g1'),a('h1'),END,T-.3,T],
          [1.0,1.2,1.4,.1,.5,.6,.8,.9,.25,.5,1.1,.8,.7,1.3,1.7,2.0,1.6,.6,.15,.2,.5,1.3,1.4,1.2,1.6,1.2,0])
put(0,hit(),.8);put(0,ns(1.6,2,150,900,.2),.35)          # duct air
hum([HUM['a']+i*NT for i in range(7)],220,'vent',1.15)
put(a('a2')-.02,clunk(),.45)
for x in np.arange(a('a2')+.2,a('b1')-.2,.39):put(x,tone(118+15*np.sin(x*9),.2,18)+.5*ns(.2,40,300,2600),.42)   # crawling in the duct
put(e('a3')-.8,hit(),.6);put(e('a3')-.8,screech(.8),.28)
for i,x in enumerate(np.arange(a('b1'),a('b1')+1.9,.291*2)):put(x+.29,ns(.18,22,90,700),.5)                        # bed bounces
hum([a('b1')+.05+i*.27 for i in range(7)],440,'milo',.33,.4)
hum([HUM['b']+i*NT for i in range(7)],220,'vent',1.1)
put(a('c2')+.9,crack(),.3);put(a('c2')+1.5,crack(),.25)
hb(a('c2'),a('c3'),.8)
hum(MILO,440,'milo',.8,.45)
hb(a('c3')+.4,a('d1'),.6);put(a('n5')-.1,riser(1.6),.3)
put(a('d1')-.12,ns(.16,24,150,2200),.9);put(a('d1')-.1,tone(90,.3,14),.5)
hum([HUM['e']+i*NT for i in range(7)],220,'vent',1.25,1.1)
put(a('d2')-.05,hit(),.35)
put(a('d3')-.02,clunk(),.6);put(a('d3')-.02,hit(),.45)
hb(a('d3')+.2,a('m1'),.45);put(a('m1')-1.0,riser(1.0),.55)
put(a('m1')-.03,hit(),1.2);put(a('m1')-.03,screech(1.2),.75)
for i,x in enumerate(np.arange(a('e1'),a('e2')-.1,.2)):put(x,ns(.12,40,120,1100),.55)
hb(a('e1'),a('e2'),.4)
for x in np.arange(a('e2'),a('f1'),.9):put(x,tone(3000,.03,170),.06)
put(a('e2')+.02,clunk(),.3)
def bird(x):
    for i in range(4):
        u=np.arange(int(.07*SR))/SR;put(x+i*.1,np.sin(2*np.pi*(3300*u+9000*u*u))*np.sin(np.pi*u/.07),.05)
bird(a('f1')+.1);bird(a('f1')+1.4);sz=bp(r.normal(size=n),2500,9000)*.012*day*(t>a('f1'))
hum([HUM['g']+i*NT for i in range(7)],277.18,'gran',.95)
put(a('f2')+1.0,clunk(),.2)
for x in np.arange(a('f3')+.1,a('f3')+1.75,.2):put(x,crack(),.22)
put(a('f3')+.1,riser(1.7),.35);put(a('f3')+1.8,hit(),.9);put(a('f3')+1.8,screech(1.0),.35)
hb(a('g1'),a('h1'),.55)
put(a('h2')-.05,hit(),.3);put(a('h2')+.62,tone(60,1.2,3),.8);put(a('h2')+.62,ns(.6,8,60,500),.4)
put(a('h2')+1.72,hit(),1.1);put(a('h2')+1.72,screech(.9),.6)
hum([END+.75+i*NT for i in range(7)],220,'vent',1.0,.8)
put(END,clunk(),.6)
finish(bed+sz)
