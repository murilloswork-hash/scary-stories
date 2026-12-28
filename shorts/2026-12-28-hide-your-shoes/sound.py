from sfx import *
a=lambda k:A[k]['t']; e=lambda k:A[k]['t']+A[k]['d']
END=73.0
bed=drone([0,.3,a('a2'),a('b1'),a('c1'),a('c5'),a('d1'),a('d3'),a('e1'),a('e5'),a('f1'),a('f2'),a('g1'),a('g3'),a('h1'),a('h2'),a('h2')+3.4,END,T-.3,T],
          [.8,1,.6,.45,.5,.8,1.3,1.5,1.3,1.7,1.4,1.5,.8,1.3,1.0,1.2,1.6,1.6,1.1,0])
# original toy-box waltz
N=dict(B4=493.9,C5=523.3,D5=587.3,E5=659.3,F5=698.5,Gs=830.6,A5=880,B5=987.8,C6=1046.5)
TUNE=['E5','A5','C6','B5','Gs','E5','F5','A5','D5','E5',None,None,'E5','A5','B5','C6','B5','F5','E5','Gs','B4','A5',None,None]
def pling(f,sag=0):
    u,v=env(1.5,.002,3.2);p=2*np.pi*np.cumsum(f*(1-sag*u)*(1+.006*np.sin(2*np.pi*3.1*u)))/SR
    return (np.sin(p)+.35*np.sin(3.01*p)*np.exp(-u*5)+.18*np.sin(5.4*p)*np.exp(-u*12))*v
def box_(t0,t1,step,g0,g1,slow=0,det=1.0):
    x=t0;i=0
    while x<t1:
        k=(x-t0)/(t1-t0);n=TUNE[i%24]
        if n:
            put(x,pling(N[n]*det*(1-slow*.10*k)),(g0+(g1-g0)*k));
            if i%3==0:put(x,pling(N[n]*det/2*(1-slow*.10*k)),(g0+(g1-g0)*k)*.5)
        x+=step*(1+slow*k*.9);i+=1
def rumble(t0,t1,g0,g1):
    n_=int((t1-t0)*SR);u=np.arange(n_)/SR;k=u/u[-1];q=(np.sin(2*np.pi*41*u)+.6*np.sin(2*np.pi*62*u+np.sin(u*30))+lp(r.normal(size=n_),180)*3)*(.75+.25*np.sin(2*np.pi*11*u))
    put(t0,q*(g0+(g1-g0)*k)*np.minimum(1,np.minimum(u/.15,(u[-1]-u)/.15)),.12)
put(0,hit(),.8);put(0,screech(.8),.28);box_(.25,a('a2')-.2,.3,.22,.2,0,.94);put(2.2,riser(.8),.25)
for i in range(3):put(a('a2')+i*.6+.42,clunk(),.6)
put(a('b1'),hit(),.2)
t0=a('b2')+1.95
for x in(t0+.05,t0+.75,t0+1.35):put(x,tone(1250,.12,30),.3);put(x,clunk(),.2)
box_(a('c1')+.1,a('c2')-.1,.34,.10,.18);box_(a('c2')-.1,a('c3'),.42,.24,.34,.3,.97);box_(a('c3'),a('c5')+1.1,.42,.3,.42,.5,.95)
put(a('c5')+1.2,pling(N['E5']*.8,.35),.45)
rumble(a('c2'),a('c5')+1.5,.4,1.1);put(a('c5')+1.4,ns(.7,5,700,3500,.05),.3);put(a('c5')+1.65,buzz(),.22);put(a('c5')+1.65,hit(),.55)
for x in(a('c3')+.8,a('c3')+1.1,a('c4')+.16,a('c4')+1.1):put(x,clunk(),.55)
hb(a('d1'),a('d3')-.3,.75)
for i in range(9):put(a('d2')+.4+i*.14,ns(.1,45,500,3800),.32)
put(a('d3')-1.0,riser(.95),.4);put(a('d3')-.02,hit(),1.0);put(a('d3')-.02,screech(1.0),.6)
def step(x,g=.6):put(x,tone(70,.3,16),g);put(x+.02,ns(.09,60,300,2500),g*.6)
step(a('e1')+.42,.9);
for i in range(3):step(a('e1')+1.3+i*.63,.8)
put(a('e2')+.35,ns(1.2,2.5,200,900,.4),.22);put(a('e2')+1.5,crack(),.4)
hb(a('e3'),a('e5')-.3,.55);put(a('e4'),hit(),.5);put(a('e5')-.9,riser(.8),.4);put(a('e5')-.1,hit(),1.1);put(a('e5')-.1,screech(1.2),.75);put(a('e5')+.95,crack(),.45)
for i in range(7):step(a('f1')+.1+i*.18,.45)
put(a('f1')+1.35,clunk(),.9)
hb(a('f1')+1.5,a('f3'),.6)
for x in(.35,.78,1.0,1.33):put(a('f2')+x,clunk(),.75);put(a('f2')+x,tone(420,.12,30),.12)
box_(a('f3')+.1,a('g1')+.6,.38,.42,.05,0,.95);rumble(a('f3')+.1,a('g1')+.3,1.1,.1)
put(a('g1')+.1,sum(np.sin(2*np.pi*f*np.arange(int(1.3*SR))/SR+4*np.sin(2*np.pi*1.3*np.arange(int(1.3*SR))/SR)) for f in(310,467))*np.sin(np.pi*np.arange(int(1.3*SR))/SR/1.3)**2,.05)
put(a('g1')+1.3,hit(),.35);put(a('g2')+1.0,riser(.6),.25);put(a('g2')+1.6,hit(),.8);put(a('g2')+1.6,screech(.8),.3)
hb(a('g3'),a('h1'),.8);put(a('g3')+1.0,ns(.9,3,2500,7000,.2),.06)
put(a('g5')+2.35,tone(1480,1.2,3),.05);put(a('g5')+2.35,hit(),.3)
put(a('h1'),hit(),.35);put(a('h1')+1.05,hit(),.5)
h=a('h2');hb(h,END,.62)
for i in range(4):put(h+1.45+i*.57,tone(88,.35,12),.7);put(h+1.5+i*.57,ns(.16,24,250,1400),.3)
put(h+2.5,riser(.88),.4);put(h+3.4,hit(),1.1);put(h+3.4,screech(1.1),.6)
# the hum: the same tune, low, legato
fr=[];on=[];st=.46
for i in range(int((T-.3-(h+.7))/st)):
    n=TUNE[i%24];m=int(st*SR);prev=fr[-1][-1] if fr else 165.
    f=N[n]/4 if n else prev;u=np.arange(m)/SR;fr.append(f+(prev-f)*np.exp(-u/.045));on.append(np.minimum(1,u/.04)*np.minimum(1,(st-u)/.05)*.5+.5 if n else np.exp(-u*5))
f=np.concatenate(fr);u=np.arange(len(f))/SR;ph=2*np.pi*np.cumsum(f*(1+.009*np.sin(2*np.pi*5.1*u)))/SR
hum=sum(np.sin(k*ph)*g for k,g in((1,1),(2,.75),(3,.32),(4,.14),(5,.07)))+lp(r.normal(size=len(f)),500)*.25
put(h+.7,hum*np.concatenate(on)*np.interp(u,[0,.6,2.6,3.2,99],[0,.35,.5,.95,.95]),.30)
put(END,hit(),.9)
# keep the words on top of the music box: duck effects hard while someone speaks
import sfx
nn=len(sfx.fx);k=np.zeros(nn)
for l in J['lines']:k[int((l['t']-.05)*SR):int((l['t']+l['d'])*SR)]=1
sfx.fx*=1-.7*np.clip(lp(k,6),0,1)
finish(bed)
