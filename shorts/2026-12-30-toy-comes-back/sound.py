from sfx import *
a=lambda k:A[k]['t']; e=lambda k:A[k]['t']+A[k]['d']
A['m1']['mon']=True  # the fake Mom's voice gets the big reverb
HOOKB=a('a1')+1.85;SNAP=a('a1')+1.9;DROP=a('b3')+.75;T300=a('c1')+.35;HUG=a('f1')+1.45;T300B=a('g1')+.2;REACH=a('h1')+2.6;GRAB=a('h2')+.25;THROW=a('h2')+3.55;SLAM=a('h3')+.12;TURN=a('h3')+1.55;BACK=a('i2')+1.2;FIN=e('i3')+.35
def creak(x,d=.7,g=1):
    u,q=env(d,.08,2.2);f=170+70*np.sin(2*np.pi*1.3*u)+30*np.sin(2*np.pi*9*u);put(x,np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*q*bp(r.normal(size=len(u)),30,900)*2.2,g)
def rattle(x0,x1,g=1):
    for x in np.arange(x0,x1,.085):put(x+r.uniform(0,.02),ns(.05,60,300,2500),.22*g*r.uniform(.6,1))
    d=x1-x0;u=np.arange(int(d*SR))/SR;put(x0,lp(r.normal(size=len(u)),180)*np.minimum(u/.2,1)*np.minimum((d-u)/.2,1)*2.5,g)
def beep(x,g=1):
    for i in range(2):put(x+i*.16,np.sign(np.sin(2*np.pi*1900*np.arange(int(.09*SR))/SR))*.12,g)
def step(x,g=1):put(x,ns(.07,45,150,1500)+.5*tone(80,.07,30),g)
def snore(x0,x1,g=1):
    u=np.arange(int((x1-x0)*SR))/SR;ph=(u*.8)%1;en=np.sin(np.pi*np.clip(ph/.45,0,1))**2*(ph<.45);put(x0,lp(r.normal(size=len(u)),260)*en*(1+.6*np.sin(2*np.pi*38*u))*1.8,g)
# music box: an original little tune in A minor that slows and goes out of tune at the end
mb=np.zeros(n)
def bell(at,midi,g,det=0):
    i=int(at*SR);f=440*2**((midi+det-69)/12);u=np.arange(int(1.6*SR))/SR;x=(np.sin(2*np.pi*f*u)+.4*np.sin(2*np.pi*f*2.01*u)*np.exp(-u*6)+.2*np.sin(2*np.pi*f*3.98*u)*np.exp(-u*9))*np.exp(-u*3)*np.minimum(u/.003,1);x=x[:max(0,n-i)];mb[i:i+len(x)]+=x*g
TUNE=[81,76,79,77,76,72,74,76,69,72,71,74,72,71,69,64]
def play(x0,x1,step_=.3,g=.12,det=0,slow=0):
    x=x0;i=0
    while x<x1:bell(x,TUNE[i%16],g,det*(i%3==1));x+=step_*(1+slow*i*.04);i+=1
play(.05,HOOKB,.24,.08,det=-.6)
play(a('b1'),a('c1')-.2,.3,.13)
play(a('i1'),a('i2'),.34,.1)
play(a('i2'),FIN-.4,.42,.09,det=-.8,slow=1)
fx+=mb
bed=drone([0,HOOKB,a('b1')-.1,a('b1')+.2,a('b3'),a('c1'),a('c2'),a('d1'),a('d1')+.3,a('e1'),a('f1'),HUG,a('g1'),a('m1'),a('g3'),a('h1'),REACH,a('h2'),THROW,SLAM,TURN,a('h4'),a('i1'),a('i1')+.3,a('i2'),BACK,FIN,T-.3,T],
          [1.8,1.9,1.4,.4,.5,1.2,1.6,1.2,.6,.7,.9,1.6,1.3,1.7,1.4,1.6,2.0,1.6,1.9,2.0,1.9,1.4,.9,.35,.5,1.4,1.9,1.4,0])
# hook
put(0,hit(),1.1);put(0,screech(.8),.35);creak(.3,1.2,.45);put(SNAP-.45,riser(.45),.4);put(SNAP,hit(),1.2);put(SNAP,crack(),.5)
# drop in the bin
put(a('b3')+.1,clunk(),.6);put(DROP+.2,ns(.3,10,100,900)+tone(70,.3,10),.9);put(DROP+.5,clunk(),1.0)
# 3:00, wheels up the driveway
beep(T300,.9);rattle(a('c1')+1.3,a('d1')+.1,1.0)
# morning
creak(a('d1')+.05,.9,.6);put(a('d1')+.9,hit(),.7);put(a('d2')+.1,tone(1200,.5,8),.15)
put(a('e1')+.05,ns(.6,4,200,1200,.1),.25)
# Nico runs, hugs it
for i in range(8):step(a('f1')+.3+i*.15,.45)
put(HUG-.35,riser(.35),.4);put(HUG,hit(),1.1);put(HUG,screech(.7),.3)
# night two
beep(T300B,1.0);rattle(a('g1')+.9,a('m1')+.1,.9);put(a('m1')-.1,clunk(),.5);creak(a('m1')+.2,1.0,.4)
put(a('g2')+.05,ns(.5,5,300,2000,.08),.25)
snore(a('g3')+1.5,a('h1')+.2,.55)
# the arm
creak(a('h1')+.3,.8,.6)
for x in np.arange(a('h1')+.6,REACH+.9,.32):put(x,crack(),.12)
put(REACH-.6,riser(.6),.45);put(REACH+.5,hit(),.9);put(REACH+.9,ns(.12,40,600,3000),.6);put(REACH+1.3,ns(.12,40,600,3000),.6)
hb(a('h1')+.4,a('h2'),.42)
# grab, throw
put(GRAB+.3,hit(),.8)
for i in range(3):step(a('h2')+.1+i*.18,.4)
put(THROW-.1,ns(.4,6,500,3000,.05),.5);put(THROW+.55,clunk(),.8)
# slam, turn
put(SLAM,clunk(),1.3);put(SLAM,hit(),1.2);put(SLAM+.05,crack(),.4)
rattle(TURN-.35,TURN+.9,.6);put(TURN+.6,riser(.5),.4);put(TURN+1.1,hit(),.9);put(TURN+1.1,screech(.9),.35)
rattle(a('h4'),a('i1')-.2,.8)
# end
creak(a('i2')+.1,.9,.6);put(BACK-.3,riser(.3),.35);put(BACK,hit(),.9)
put(a('i3')-.4,riser(.4),.4);put(FIN-.35,hit(),1.3);put(FIN-.35,screech(1.1),.5);put(FIN-.3,tone(46,2.0,1.5),.7)
finish(bed)
