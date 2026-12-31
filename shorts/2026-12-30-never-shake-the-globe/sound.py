from sfx import *
a=lambda k:A[k]['t']; e=lambda k:A[k]['t']+A[k]['d']
Q1=a('b3')+1.75;Q2=a('e1')+1.75;Q3=a('f2')+.2;TAP1=a('h2')+.55;TAP2=e('h2')+.35;TAP3=a('h3')+.75;LIFT=a('i2')+.1;OUT=e('i2')+.1;Q4=OUT+1.35;FIN=Q4+.75;STOP=a('h1')+.75
def step(x,g=1):put(x,ns(.12,25,300,2600)+.6*tone(75,.12,28),g)               # snow crunch
def quake(x,d,g=1):
    u=np.arange(int(d*SR))/SR;k=(1-u/d)**1.3*np.minimum(u/.04,1)
    put(x,(lp(r.normal(size=len(u)),90)*9+np.sin(2*np.pi*(41*u+2*np.sin(2*np.pi*3*u)))*.5)*k*(.75+.25*np.sin(2*np.pi*8*u)),g)
    for q in np.arange(x,x+d*.8,.07):put(q+r.uniform(0,.03),ns(.05,60,400,3500),.35*g*(1-(q-x)/d)*r.uniform(.4,1))
def glass(x,g=1,f=2100):
    for m,k,v in((1,7,1),(1.51,10,.6),(2.37,13,.4)):put(x,tone(f*m,.7,k),v*g*.12)
def crash(x,g=1):
    put(x,ns(.35,14,1500,9000),.7*g)
    for i in range(7):put(x+r.uniform(0,.22),tone(r.uniform(2200,6200),.25,18),.16*g)
def whoosh(x,d=.4,g=1):u=np.arange(int(d*SR))/SR;put(x,bp(r.normal(size=len(u)),300,2500)*np.sin(np.pi*u/d)**2*1.5,g)
def sktap(x,g=1): # a giant fingertip on glass: deep thud with a huge ringing dome
    put(x,tone(58,.9,5)*1.2,g);put(x,tone(415,2.0,2.2),.26*g);put(x,tone(1130,1.6,3),.16*g);put(x,tone(1790,1.1,4.5),.1*g);put(x,ns(.08,50,800,5000),.4*g)
def pad(ts,gs,f): return sum(np.sin(2*np.pi*q*t+i+.6*np.sin(2*np.pi*(.11+.03*i)*t)) for i,q in enumerate(f))/len(f)*np.interp(t,ts,gs)
wind=bp(np.random.default_rng(9).normal(size=n),250,900)*(1+.5*np.sin(2*np.pi*.17*t)+.3*np.sin(2*np.pi*.41*t))
windg=np.interp(t,[0,a('c2'),a('c2')+1,a('d1'),a('d2'),a('d2')+.1,a('e1'),a('e2')+1.4,a('f1'),a('m1')-.1,a('m1'),a('g2')+2.6,a('m2'),a('h1'),STOP,STOP+.12,T],[0,0,.5,.15,.15,.6,.12,.6,.15,.15,.65,.65,.15,.5,.5,0,0])
bed=drone([0,a('b1')-.1,a('b1')+.1,Q1,Q1+.1,a('d1'),a('d2'),a('e1'),Q2,a('f1'),Q3,a('m1'),a('g2'),a('m2'),STOP,STOP+.15,TAP1,a('i1'),LIFT,OUT,OUT+.1,FIN,T-.3,T],
          [1.9,1.4,.35,.4,1.5,1.2,1.7,1.0,1.7,1.0,1.8,1.7,1.4,1.2,1.4,.25,.5,.5,1.4,1.7,2.1,2.0,1.4,0])
bed=bed+wind*windg*.11+pad([0,a('b1'),a('b1')+.3,Q1-.05,Q1,T],[0,0,.03,.03,0,0],[262,330,392,494])+pad([0,a('d1'),a('d1')+1,a('e1'),Q3,a('m1'),a('i1'),LIFT,OUT,T-.4,T],[0,0,.022,.01,.02,.03,.03,.02,.05,.05,0],[220,233,330,349])
# hook
put(0,hit(),1.2);put(0,screech(.9),.25);[glass(x,.6,f) for x,f in((.5,1900),(1.1,2500),(1.7,2100))]
put(a('a1')+2.05,riser(.35),.4);put(a('a1')+2.35,hit(),1.0);quake(a('a1')+3.35,.7,.8);crash(a('a1')+3.45,.35)
# yard sale, match cuts
glass(a('b1')+.1,.8,2600);d=A['b2']['d'];[whoosh(a('b2')+d*q-.12,.25,.35) for q in(.23,.53)];put(a('b2')+d*.55,tone(49,1.2,2.2,.3),.8)
# shakes
whoosh(Q1-.2,.35,.7);quake(Q1+.2,2.5,1.0);put(Q1+.2,hit(),1.1);[glass(Q1+i*.16,.5,2200+i*150) for i in range(4)]
put(a('c2')+.3,tone(1568,1.4,2.5)+.5*tone(2093,1.4,3),.12);put(a('c2')+.7,tone(1318,1.4,2.5),.1)
put(a('d1')+2.0,hit(),.7);put(a('d1')+3.0,riser(.6),.3);put(a('d2')+1.15,hit(),1.1);put(a('d2')+1.15,screech(.9),.28)
whoosh(Q2-.2,.35,.7);quake(Q2+.1,2.2,.9);put(Q2+.1,hit(),1.1);[glass(Q2+i*.16,.5,2200+i*150) for i in range(5)]
[crash(a('e2')+x,g) for x,g in((.25,.3),(.5,.38),(.72,.28),(1.0,.34),(1.25,.25))]
put(a('e2')+1.35,hit(),.9)
for i,x in enumerate(np.arange(a('e2')+1.4,a('f1')-.1,.21)):step(x,.45+.03*i)
hb(a('e2')+1.4,a('f1'),.4)
put(a('f1')+1.1,clunk(),.6);glass(a('f1')+1.12,.6,1900)
put(Q3,hit(),1.4);quake(Q3,2.4,1.35);put(Q3,screech(.9),.28);crash(Q3+.3,.4);hb(a('f3'),a('m1')-.9,.45)
for q in(0,.27,.54):knock(a('m1')-.8+q,1.7)
[knock(a('m1')+x,.5) for x in(.15,.42,.7,.95)]
put(a('g2')+A['g2']['d']*.36,riser(1.2),.35);put(a('g2')+A['g2']['d']*.72-.1,hit(),.7);put(a('g2')+A['g2']['d']*.72,clunk(),.6)
put(a('m2')+A['m2']['d']*.56,tone(60,.6,6),.6);hb(a('m2')+1.9,STOP-.3,.5)
# everything stops, then the taps
put(STOP-.02,ns(.05,60,300,3000),.3);put(STOP+.05,tone(3136,2.2,1.6),.05)
for x,g in((TAP1,1.5),(TAP2,1.3),(TAP2+.42,1.1),(TAP3,.6),(TAP3+.4,.7)):sktap(x,g)
PL=e('i1')+.42;hb(a('i1')+.1,PL-.1,.55);crash(PL,1.6);put(PL,hit(),.7)
quake(LIFT,2.4,.95);put(LIFT,crack(),.7);put(LIFT+.1,hit(),1.1);put(LIFT+1.0,crack(),.7);put(LIFT+1.1,riser(max(.3,OUT-LIFT-1.1)),.6)
put(OUT,hit(),1.5);put(OUT,screech(1.2),.4);put(OUT+.1,tone(41,2.4,1.2),.9);put(Q4-.5,riser(.5),.5);quake(Q4,2.0,1.5);put(Q4,hit(),1.3);[glass(Q4+i*.17,.6,2000+i*140) for i in range(7)];crash(Q4+.3,.5)
finish(bed)
