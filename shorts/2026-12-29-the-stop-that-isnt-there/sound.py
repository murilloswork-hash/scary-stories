from sfx import *
a=lambda k:A[k]['t']; e=lambda k:A[k]['t']+A[k]['d']
SWAP=a('c1')+.85;APPEAR=a('d3')-.05;GRIN=a('f2')+1.05;SLAM=a('g3')+.55;WAVE=a('i3')-.05;FIN=e('j2')+.55
def hiss(x,d=.9,g=1):put(x,ns(d,3.5,1800,9000,.02),.5*g)            # air brakes / doors
def squeal(x,d=.8,g=1):
    u,q=env(d,.05,2.5);put(x,(np.sin(2*np.pi*(2100*u+90*np.sin(2*np.pi*6*u)))+.5*np.sin(2*np.pi*3150*u))*q*.25,g)
def beep(x,g=1):put(x,tone(1046,.12,25)+tone(1568,.12,25)*.5,.25*g)
# engine: low rumble that follows the bus (driving, idling, gone)
u=t
drv=np.interp(u,[0,a('d1'),a('d1')+1.6,SLAM+.4,SLAM+1.6,a('h1'),a('h1')+2.0,a('i1'),a('i2'),a('j1'),T],[1,1,.35,.35,1,1,.35,.35,.9,.25,.05])
eng=(lp(r.normal(size=n),140)*2.2+np.sin(2*np.pi*(38+10*drv)*u)*.35+np.sign(np.sin(2*np.pi*(19+5*drv)*u))*.06)*drv
eng[:int(a('a2')*SR)]*=.25
fx+=eng*.55
wind=lp(r.normal(size=n),900)-lp(r.normal(size=n),250);wind*=(1+.6*np.sin(2*np.pi*.31*u))*np.interp(u,[0,a('d2'),a('d2')+.5,a('f1'),a('g1'),SLAM,SLAM+.2,a('h2'),a('h3'),T],[.4,.1,.6,.9,1.2,1.2,.15,.5,.6,.6])
fx+=wind*.35
bed=drone([0,.9,a('a2'),a('b1'),a('b1')+.2,a('c1'),SWAP,SWAP+1,a('d1'),a('d3'),APPEAR+.1,a('e2'),a('e4'),a('f1'),GRIN,a('g1'),SLAM,SLAM+.3,a('h1'),a('h3'),a('i1'),a('i2'),WAVE,a('j1'),FIN,T-.4,T],
          [1.9,1.6,1.2,1.0,.4,.5,1.3,1.1,.9,1.0,1.7,1.2,1.5,1.3,1.8,2.0,2.0,.8,.3,.2,.7,1.2,2.0,1.5,1.9,1.3,0])
# hook
put(0,hit(),1.1);put(0,screech(1.0),.55);hiss(.05,.7,.6)
put(a('a2')-.1,ns(.5,6,300,2500),.3)
# opening drive
put(a('b1'),riser(.4),.25);put(a('b1')+1.85,clunk(),.25)
for x in(a('b2')+.4,a('b2')+1.2):beep(x,.7)
# the sign changes
for x in np.arange(SWAP-.35,SWAP+.25,.07):put(x,ns(.05,60,2000,7000),.25)
put(SWAP,hit(),1.0);put(SWAP,buzz(),.5);beep(SWAP+.1,1.2);put(SWAP+.05,tone(55,1.4,2),.6)
put(a('c2')+.1,tone(140,.4,6),.25)
# pulls over in the woods, doors open
squeal(a('d1')+.6,1.1,.9);hiss(a('d1')+1.55,1.0,1.0);put(a('d1')+1.7,clunk(),.35)
put(a('d2')+.3,ns(1.6,1.2,200,1200),.25)
# Mom appears
put(APPEAR,hit(),1.25);put(APPEAR,screech(.9),.5);put(APPEAR-.6,riser(.6),.4)
put(a('e2')+.25,ns(.18,22,400,3000),.5);put(a('e2')+1.5,ns(.15,25,300,2500),.6)
put(a('e4')-.05,hit(),.7);put(a('e4')+.1,tone(62,1.2,2.5),.5)
# the open door; she smiles wider
put(GRIN-.9,riser(.9),.55);put(GRIN,hit(),1.0);put(GRIN,screech(.8),.35)
hb(a('g1')-.2,SLAM,.5)
for i in range(5):put(a('g1')+.2+i*.27+r.random()*.1,buzz(),.18)
put(a('g2')+.1,ns(.2,18,300,2500),.5);put(a('g2')+1.1,ns(.2,18,300,2500),.5)
# slam
put(SLAM,clunk(),1.3);put(SLAM,hit(),1.2);put(SLAM,crack(),.6);hiss(SLAM-.2,.4,.7)
put(SLAM+.6,riser(.5),.2)
# home stop
squeal(a('h1')+1.1,.9,.6);hiss(a('h1')+2.0,.9,.9);beep(a('h1')+.8,.6)
put(a('h3')+.2,tone(523,.8,3)+tone(659,.8,3)*.6,.08)
# who's that
put(a('i1')+.1,tone(98,1.2,3),.4);hiss(a('i1')+.2,.6,.5)
hb(a('i2'),WAVE,.55);put(WAVE-.8,riser(.8),.6)
put(WAVE,hit(),1.3);put(WAVE,screech(1.3),.75)
for x in np.arange(WAVE+.1,WAVE+.8,.14):put(x,crack(),.15)
hb(a('j1'),FIN,.6)
put(FIN-.05,hit(),1.2);put(FIN,tone(46,2.2,1.4),.7)
finish(bed)
