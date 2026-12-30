from sfx import *
a=lambda k:A[k]['t']; e=lambda k:A[k]['t']+A[k]['d']
HOOK2=a('a1')+1.72;T30=a('c1')+1.05;EYES=e('c3')-.02;T45=a('d2')+.05;T60=a('d3')-.1;DROP=a('e3')+.45;SHUT=e('e4')-.3;ARM1=a('f2')+.55;ARM2=a('f2')+1.45;T90=a('g1')-.12;T95=a('g1')+.72;FULL=a('g2')-.05;ZERO=a('h3')+1.25;OUT=a('h4')+1.75;REV=e('i2')-.1;FIN=e('i2')+1.15
def ding(x,g=1,f=1318):put(x,tone(f,1.3,3.5)+.4*tone(f*2.01,1.3,6),.3*g);put(x+.28,tone(f*.794,1.5,3),.26*g)
def tick(x,f=880,g=1):put(x,tone(f,.16,22)+.5*tone(f*1.5,.16,28),.35*g)
def creak(x,d=.7,g=1):
    u,q=env(d,.08,2.2);f=170+70*np.sin(2*np.pi*1.3*u)+30*np.sin(2*np.pi*9*u);put(x,np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*q*bp(r.normal(size=len(u)),30,900)*2.2,g)
def rumble(x,d=.9,g=1):put(x,ns(d,3,60,500,.05),g)
def slide(x,d=.6,g=1):put(x,ns(d,1.5,500,3500,.12)*.6+.25*tone(120,d,2,.1),g)
# elevator music: an original little bossa in F that slows and sinks as the load climbs
SEC=70;m=np.zeros(int(SEC*SR));bt=.42
def nt(at,midi,d,g):
    i=int(at*SR);u=np.arange(int(d*SR))/SR;f=440*2**((midi-69)/12);x=(np.sin(2*np.pi*f*u)+.35*np.sin(4*np.pi*f*u)+.12*np.sin(6*np.pi*f*u))*np.minimum(u/.008,1)*np.exp(-u*3.2/d);x=x[:max(0,len(m)-i)];m[i:i+len(x)]+=x*g
CH=[[53,57,60,64],[50,57,60,65],[55,58,62,65],[48,58,60,64]];ME=[[(0,76),(1.5,74),(2,72),(3,69)],[(0,74),(1,72),(2.5,69)],[(0,70),(1.5,74),(2,77),(3,74)],[(0,72),(2,70),(3,67)]]
for bar in range(int(SEC/(4*bt))):
    c=CH[bar%4];b0=bar*4*bt;nt(b0,c[0]-12,.7,.5);nt(b0+2.5*bt,c[0]-5,.6,.35)
    for q in(.5,1.5,3):
        for k in c[1:]:nt(b0+q*bt,k,.35,.13)
    for q,k in ME[bar%4]:nt(b0+q*bt,k,.75,.32)
rate=np.interp(t,[0,a('a2')+.9,a('a2')+1,T30,T30+.3,T45,T60,a('e1'),ARM1,ARM2,T95,FULL,a('h1'),a('h2'),T],[.62,.5,1,1,.94,.9,.84,.82,.76,.7,.6,.4,1,.8,.55])
pos=(np.cumsum(rate)/SR)%(SEC-3);mz=np.interp(pos,np.arange(len(m))/SR,m)
g=np.interp(t,[0,a('b1')-.1,a('b1'),a('b2')-.1,a('b2'),T30,a('d1'),a('e1'),a('f1'),T95,FULL-.02,FULL,a('h2')-.1,a('h2')+.1,ZERO-.4,ZERO-.35,REV+.3,REV+.8,FIN,T],[.5,.5,.1,.15,.8,.75,.6,.45,.5,.55,.5,0,0,.3,.35,0,0,.0,.0,.0])
fx+=mz*g*.42
hum=(np.sin(2*np.pi*58*t)*.5+lp(r.normal(size=n),160)*1.6)*np.interp(t,[0,a('b1')-.05,a('b1'),a('b2')-.05,a('b2'),a('e1')-.1,a('e1')+.3,SHUT,SHUT+.2,FULL,FULL+.3,T],[.7,.7,.1,.1,.7,.7,.15,.15,.75,.75,.0,.0]);fx+=hum*.4
bed=drone([0,a('b1')-.1,a('b1')+.1,T30-.1,T30+.1,EYES,EYES+.3,T60,a('e1'),a('e2')+1.2,DROP,a('f1'),ARM2,FULL,a('g3')+1.5,a('h1'),a('h2')+.4,a('h3'),ZERO,ZERO+.3,OUT,a('i1'),a('i2'),REV-.1,REV,FIN,T-.4,T],[1.9,1.6,.1,.1,.9,1.0,1.4,1.4,.8,1.0,1.7,1.4,1.8,2.0,1.6,.9,.15,.2,.2,1.6,1.8,.8,.9,.5,2.0,1.5,1.4,0])
# hook
put(0,hit(),1.1);put(0,screech(.9),.5)
for i in range(3):put(HOOK2-1.5+i*.5,buzz(),.35)
slide(HOOK2+.35,.7,.9);ding(HOOK2+.3,.6);put(a('a2')-.05,hit(),.8);hb(a('a2')+.1,a('b1')-.1,.45)
# walk
for i in range(12):
    x=a('b1')+.1+i*.3
    if x<a('b2')-.1:put(x,ns(.07,45,200,1800),.3)
put(a('b1')+1.9,tone(900,.12,30),.1);ding(a('b2')-.1,.5);tick(a('b2')+1.7,1046,.6)
# the number climbs
for x in np.arange(T30-.3,T30+.1,.06):put(x,ns(.05,60,2000,7000),.2)
for x,f,gg in[(T30,784,1.1),(T45,698,1.0),(T60,622,1.1),(ARM1,587,.7),(ARM2,554,.7),(T90,523,.9),(T95,494,1.0)]:tick(x,f,gg);tick(x+.12,f*.89,gg*.8)
put(T30,tone(62,1.1,3),.6);creak(a('c2')+.5,.8,.5)
put(EYES-.5,riser(.5),.35);put(EYES,hit(),1.1);creak(EYES+.05,.6,.7)
creak(a('d1')+.9,.7,.5);creak(T60+.1,.8,.8);rumble(T60+.05,.8,.5)
for i in range(4):put(T60+.2+i*.09,crack(),.12)
# seven
ding(a('e1')+.02,1);slide(a('e1')+.2,.7,.8);put(a('e2')+1.2,riser(.7),.35);put(a('e2')+1.7,tone(98,1.2,3),.45)
hb(a('e2')+1.2,DROP,.45);put(DROP-.02,hit(),.55);put(DROP+.55,clunk(),1.0);put(DROP+.62,ns(.4,12,150,1500),.7);put(DROP+.1,screech(.8),.4)
slide(SHUT-.95,.95,1.0);put(SHUT,clunk(),1.1);put(SHUT,hit(),.6);put(SHUT+.5,ns(.12,30,120,900),.6)
# climbing in
creak(a('f1')+.2,1.0,.7);creak(a('f1')+1.1,.8,.6)
for x in(ARM1,ARM2):put(x,clunk(),1.1);put(x,hit(),.95);rumble(x,.8,.7);put(x+.05,crack(),.3)
hb(ARM2+.3,FULL,.38);put(FULL-1.0,riser(1.0),.6)
put(FULL,hit(),1.3)
for i in range(4):put(FULL+.05+i*.45,buzz(),.5)
ding(a('g3')-.02,.8);slide(a('g3'),.5,1.0)
for i in range(16):
    x=a('g3')+.75+i*.21
    if x<a('h1')+.75:put(x,ns(.07,40,100,900)+.5*tone(80,.07,30),.55)
put(a('g3')+.35,screech(1.0),.45)
# looking back; the screen; it got out too
put(a('h1')+.8,ns(.5,5,300,1800,.1),.3);put(a('h2')+1.35,ns(.6,4,500,2600,.15),.3)
for x in np.arange(ZERO-.35,ZERO,.06):put(x,ns(.05,60,2000,7000),.25)
put(ZERO,hit(),1.35);tick(ZERO,440,1.2);put(ZERO+.05,tone(46,1.8,1.6),.7);put(ZERO+.05,screech(.8),.35)
hb(a('h4')+.6,a('i1')-.05,.45);put(OUT-.5,riser(.5),.35)
for i in range(9):put(OUT+.05+i*.33,clunk(),.55)
for x in np.arange(OUT+.1,a('i1')-.05,.11):put(x,crack(),.16)
put(OUT,screech(.9),.3);put(a('h5')-.05,hit(),1.0)
# home
put(a('i1')+.87,clunk(),.9);slide(a('i1')+1.8,.4,.5);put(a('i1')+3.15,ns(.3,8,150,1200),.4)
creak(a('i2')+.2,.9,.55);put(REV-.7,riser(.7),.6);put(REV,hit(),1.4);put(REV,screech(1.4),.75);creak(REV+.4,1.0,.6)
for x in np.arange(REV+.15,REV+.8,.13):put(x,crack(),.16)
put(FIN,hit(),1.0);put(FIN,tone(46,2.0,1.5),.7);ding(FIN+.35,.8)
finish(bed)
