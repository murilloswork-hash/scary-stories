from sfx import *
a=lambda k:A[k]['t']; e=lambda k:A[k]['t']+A[k]['d']
CNT=[e(k)-.02 for k in('c1','c2','c3','c4')];LAND=a('f2')+1.12;RED=a('g1')+1.18;PULL=a('d2')+2.0;SNAP=e('m1')+.62;DUCK=e('j4')+.5
def shutter(x,g=1):                       # camera flash: click, pop and a rising recharge whine
    put(x,ns(.05,90,1500,9000),.9*g);put(x+.05,ns(.05,80,900,6000),.6*g);put(x,ns(.5,9,400,5000),.35*g)
    u=np.arange(int(.6*SR))/SR;put(x+.08,np.sin(2*np.pi*(1800*u+1500*u*u))*np.exp(-u*3)*np.minimum(u/.1,1),.05*g)
def printer(x,d,g=1):                     # stepper motor whirr
    u=np.arange(int(d*SR))/SR;m=.6+.4*np.sign(np.sin(2*np.pi*17*u));y=(np.sign(np.sin(2*np.pi*142*u))*.12+np.sin(2*np.pi*426*u)*.12+bp(r.normal(size=len(u)),1200,5000)*.5)*m
    y*=np.minimum(u/.03,1)*np.minimum((d-u)/.04,1);put(x,y,.55*g)
def sq(f,d,k=5):u,q=env(d,.004,k);return lp(np.sign(np.sin(2*np.pi*f*u))*q,5200)
def paper(x,g=1):put(x,ns(.22,16,1500,8000,.03),.8*g)
def tick_(x):put(x,tone(880,.2,16)+tone(1320,.2,14),.22)
def arcade(x0,x1,g=1,slow=1.,pitch=1.):   # original little arcade loop, far away
    arp=[0,7,12,15,12,7,3,10, -4,3,8,12,8,3,-4,8];st=.142*slow;i=0;x=x0
    while x<x1:
        put(x,sq(329.6*pitch*2**(arp[i%16]/12),.2),.055*g)
        if i%4==0:put(x,sq(82.4*pitch*2**((0 if i%16<8 else -4)/12),.3,6),.1*g)
        if i%4==2:put(x,ns(.04,80,3000,9000),.08*g)
        x+=st;i+=1
    for k in range(int((x1-x0)/1.3)):
        z=x0+.5+k*1.3+r.random()*.5
        for j in range(4):put(z+j*.05,sq(700*pitch*2**(r.integers(0,12)/12),.06,20),.03*g)
arcade(a('b1')-.1,a('d1')-.05,1.25);arcade(a('d1')+.2,PULL-.1,.8,1.0);arcade(a('f1')-.1,LAND-.02,1.0)
arcade(a('i1')+.1,a('i1')+2.7,.9,1.25,.94)
bed=drone([0,.95,1.2,a('a2'),a('a3'),a('a3')+.9,a('b1')-.1,a('b1'),a('c4'),a('d1'),a('d2'),PULL-.1,PULL,a('f1')-.1,a('f1'),LAND,LAND+.1,RED-.1,RED,a('g3'),a('h1')+1.2,a('h2'),a('h4'),a('m1')-.4,a('m1'),SNAP,a('i1'),a('i1')+2.6,e('i1'),a('i2'),a('j1'),a('j3'),a('j4'),DUCK,DUCK+.1,T-.4,T],
          [1.8,1.8,.7,.9,1.0,1.5,1.3,.12,.15,.4,.6,.8,1.6,1.4,.25,.3,.9,1.0,1.7,1.2,.9,1.3,1.5,1.7,2.1,1.2,.15,.2,.9,.8,.9,1.2,1.4,1.7,2.0,1.4,0])
put(0,hit(),1.1);put(0,screech(.95),.6);shutter(.95,1)
printer(1.0,1.0);put(a('a1')+2.72,tone(120,.2,18)+.5*ns(.2,50,200,1500),.7)
for i in range(4):shutter(a('a2')+.325*i,.5)
printer(a('a2')+1.35,1.1);put(a('a2')+1.35,hit(),.45)
put(a('a3')+.85,hit(),.7);put(a('a3')+.2,riser(.65),.35)
for i in range(7):put(a('b1')+.1+i*.39/2,ns(.09,50,150,900),.3)
for x in CNT:shutter(x,1.1)
put(CNT[3]+.3,screech(.7),.12)
printer(a('d1')-.05,.85);printer(a('d1')+.75,1.05,.8);put(a('d1')+1.75,clunk(),.4)
put(a('d2')+.42,tone(120,.2,18)+.5*ns(.2,50,200,1500),.8);paper(a('d2')+1.5);paper(PULL-.05,1.3)
put(PULL,hit(),1.0);put(PULL,screech(.9),.4)
put(a('e2')-.05,ns(.12,30,400,4000),.5);put(a('e3')-.05,hit(),.45)
for x in(a('e1')+1.1,a('e2')+.6,a('e3')+.35):put(x,tone(620,.1,30),.2)
u=np.arange(int(.75*SR))/SR;put(LAND-.75,np.sin(2*np.pi*(1500*u-650*u*u))*np.minimum(u/.05,1)*.5,.13)
put(LAND,clunk(),1.0);put(LAND,hit(),.7);put(LAND,tone(1568,.7,7)+tone(2349,.7,9),.1);tick_(LAND+.35)
for i,x in enumerate((RED-.8,RED-.55,RED-.3)):put(x,buzz(),.35);
put(RED,hit(),1.2);put(RED,tone(55,1.6,2),.7);put(RED,clunk(),.6);tick_(RED+.35)
put(a('g2')+.6,ns(.12,35,200,1600),.6);put(a('g2')+1.7,ns(.12,35,200,1600),.6)
hb(a('g3'),a('h2'),.62);paper(a('h1')+1.3)
put(a('h2')+.35,riser(1.7),.4);put(a('h2')+1.0,ns(.5,5,2000,7000,.1),.25)
hb(a('h3'),a('m1')-.4,.5);put(a('h3')+.3,crack(),.4);put(a('h3')+1.0,crack(),.3)
put(a('m1')-1.3,riser(.95),.8);put(a('m1')-.36,hit(),1.25);put(a('m1')-.36,screech(1.3),.8)
for x in np.arange(a('m1')-.2,a('m1')+.5,.13):put(x,crack(),.18)
shutter(SNAP,1.5);put(SNAP,hit(),.7);tick_(SNAP+.25)
put(e('i1')-.55,buzz(),.5);put(e('i1')-.55,hit(),.55)
shutter(a('i2')+.35,1.1);printer(a('i2')+.95,1.15);put(a('i2')+2.05,clunk(),.4)
put(a('j1')+.7,hit(),.35);put(a('j2')-.05,hit(),.7);put(a('j2')+1.0,ns(.12,30,400,4000),.4)
hb(a('j2')+.3,a('j4'),.6);put(a('j3')+.4,tone(120,.2,18)+.5*ns(.2,50,200,1500),.7)
put(a('j3')+1.55,hit(),.5);put(a('j4')+.1,riser(e('j4')+.35-a('j4')),.6);hb(a('j4'),DUCK-.3,.42)
put(DUCK,hit(),1.3);put(DUCK,screech(1.4),.9);shutter(DUCK,1.0);put(DUCK+.75,clunk(),.5)
for x in np.arange(DUCK+1.4,T-.5,.62):put(x,tone(52,.3,13),.5);put(x+.2,tone(46,.3,14),.35)
# the two of them scream, under the screech
import os
from kokoro_onnx import Kokoro
K=Kokoro(os.environ['RBX']+'/kokoro-v1.0.int8.onnx',os.environ['RBX']+'/voices-v1.0.bin')
for w,g,f in(('af_heart',.5,1.32),('am_puck',.4,1.4)):
    y,_=K.create('Aaaah!',voice=w,speed=.7,lang='en-us');i=np.where(abs(y)>.012)[0];y=y[i[0]:i[-1]]
    m=int(len(y)/f*2);y=np.interp(np.linspace(0,len(y)-1,m),np.arange(len(y)),y);y=y/np.sqrt((y[abs(y)>.02]**2).mean())*.2;print(w,'scream',m/SR)
    y*=np.minimum(np.arange(m)/(.02*SR),1)*np.minimum((m-np.arange(m))/(.12*SR),1);put(a('m1')+.42,y,g)
finish(bed)
