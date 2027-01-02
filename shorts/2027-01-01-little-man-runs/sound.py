from sfx import *
import os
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
C=lambda k,i:chunks(k)[i]
HK=C('a1',2);RUNN=C('a1',4);G1=C('b2',1);Z1=C('c2',2)+.12;G2=C('e2',6);OFF=C('e4',3);DG=C('d4',1);DZ=C('d5',0)+.35;ONE=C('e5',4);ON2=C('g1',1);EYE=C('d2',2)+.1
# rain bed (drops out to a low hiss in the blackout)
rn=(bp(r.normal(size=n),900,6500)*.055+lp(r.normal(size=n),350)*.05)*(1+.15*np.sin(2*np.pi*.13*t))
rk=np.interp(t,[0,OFF,OFF+.3,a('g1'),a('g1')+.4,T-.4,T],[.55,.6,.42,.42,.6,.6,0])
# crossing beeper: two-tone chirp that speeds up with the count
def chirp(x,g=1,f=1900): put(x,tone(f,.07,26),.11*g);put(x+.035,tone(f*.79,.06,28),.08*g)
def beeps(x0,x1,d0,d1,g=1,f=1900):
    x=x0
    while x<x1-.03:
        chirp(x,g,f);k=(x-x0)/(x1-x0);x+=d0+(d1-d0)*k
def splash(x,g=1): put(x,ns(.35,11,500,5200),.42*g);put(x,tone(58,.35,12),.75*g);put(x+.05,ns(.25,16,1800,8000),.14*g)
def step(x,g=1): put(x,ns(.12,34,500,3500),.18*g);put(x,tone(95,.15,22),.25*g)
def hum(x0,x1,g=1):
    d=x1-x0;u=np.arange(int(d*SR))/SR;s=sum(np.sin(2*np.pi*f*u)/k for k,f in((1,120),(1.6,240),(2.4,360),(3.5,600)));put(x0,s*np.minimum(1,np.minimum(u/.05,(d-u)/.08))*(.8+.2*np.sign(np.sin(2*np.pi*7*u)))*.03,g)
def thunder(x,g=1):
    u=np.arange(int(3.2*SR))/SR;s=lp(r.normal(size=len(u)),170)*np.exp(-u*1.3)*(1+.7*np.sin(2*np.pi*2.3*u))*np.minimum(u/.02,1);put(x,s*5,g);put(x,crack(),.5*g)
def whip(x,g=1): u=np.arange(int(.35*SR))/SR;put(x,bp(r.normal(size=len(u)),400,4200)*np.sin(np.pi*u/.35)**2*.5,g)
def breath(x,g=1):
    u=np.arange(int(.38*SR))/SR;put(x,bp(r.normal(size=len(u)),350,1700)*np.sin(np.pi*u/.38)**1.5*.34,g);put(x+.36,bp(r.normal(size=len(u)),250,900)*np.sin(np.pi*u/.38)**1.5*.30,g)
def glass(x,g=1): put(x,tone(210,.16,24),.55*g);put(x,tone(1720,.18,26),.05*g);put(x,ns(.06,60,700,4000),.25*g)
def phone(x,g=1): put(x,buzz(),.5*g)
def clickon(x,g=1): put(x,ns(.03,90,1200,8000),.5*g);put(x,tone(120,.3,10),.25*g)
bed=drone([0,a('a2'),a('b0'),a('b1'),G1,a('b4'),a('c1'),Z1,Z1+.2,a('d2'),EYE,a('d4'),DZ+.5,a('e2'),a('e3'),OFF,OFF+.1,ONE,ONE+.2,a('f2'),a('f3'),a('g1'),a('g2'),T-.3,T],
 [1.8,1.9,.5,.5,.8,1.5,1.9,2.2,.4,.8,1.7,1.6,1.1,.9,1.8,2.2,.15,.6,2.5,1.8,1.7,.7,1.2,2.4,0])+rn*rk
# hook
put(0,hit(),1.0);put(.05,screech(.9),.14);beeps(.1,a('a2')-.1,.2,.16,.55)
for i in range(1,11): splash(i/3.,.28) if i/3.<a('a2') else None
put(RUNN-.5,riser(.5),.22);put(RUNN,hit(),.9)
put(a('a2')+.2,riser(1.6),.16);hb(a('a2'),a('b0')-.2,.6)
# Ninth Street
put(a('b1')+.2,tone(70,2,1.6),.12);hum(a('s1')-.15,a('b2'),.9);clickon(a('s1')-.12,.7)
clickon(G1,1);beeps(G1+.05,a('b3'),.5,.42,.8)
for x in np.arange(C('b2',2),a('b3'),.49): step(x,.8)
beeps(a('b3'),a('b4'),.4,.32,.7);put(C('b3',2),riser(1.2),.16)
beeps(a('b4'),a('c1'),.26,.2,.6);put(C('b4',1)-.03,hit(),.9)
for x in np.arange(a('b5')-.05,C('b5',1),.21): splash(x,.3)
ha=C('b5',1)+.05
for i in range(5): put(ha+.2+i*.17,tone(310-i*9,.11,18),.07)
# wet footsteps
d3=(C('c1',2)-a('c1'))/3
for i in range(3): splash(a('c1')+.1+i*d3,.85)
beeps(a('c1'),Z1,.19,.11,.45);put(C('c1',2)-.1,hit(),.5);put(C('c1',2),riser(1.2),.22)
for x in np.arange(a('c2'),Z1-.3,.2): splash(x,.35)
put(Z1,hit(),1.15);whip(Z1+.02,1.1);put(Z1+.27,clunk(),.8)
# out of breath: panting from the light
hum(a('d1'),a('d3'),.6)
x=a('d2')-.25
while x<a('d3')-.3: breath(x,.95 if x>e('d2') else .6);x+=.74
put(EYE,tone(1244,1.2,3),.05);put(EYE,hit(),.6)
# the climb
clickon(DG,1);whip(DG+.1,.8);put(DG+.1,riser(e('d4')-DG),.2);splash(e('d4')+.1,.8);beeps(DG,DZ,.16,.1,.4)
whip(DZ+.12,1.1);put(DZ+.52,clunk(),1);put(DZ+.52,hit(),.6)
for i in range(3): breath(DZ+.85+i*.6,.6) if DZ+1.3+i*.6<a('e1') else None
# the phone, the glass
phone(a('e2')+.1,.5);phone(a('e2')+1.1,.5);clickon(G2,1);beeps(G2,a('e3'),.42,.36,.7)
for x in np.arange(G2+.15,a('e3'),.28): step(x,.8)
x=a('e3')-.03;i=0
while x<a('e4')-.08: glass(x,(.75 if x<e('e3') else 1.2));x+=np.pi/17;i+=1
beeps(a('e4'),OFF-.1,.25,.15,.5);put(C('e4',2),riser(OFF-C('e4',2)),.3)
thunder(OFF,1.3);put(OFF+.15,tone(150,1.1,3.2)+0*tone(150,1.1,3.2),.25);put(OFF,ns(.5,8,200,3000),.5)
hb(a('e5')+.3,ONE,.75)
# except one
hum(ONE,a('f2'),1.5);clickon(ONE,1.2);put(ONE+.03,hit(),1.2);put(ONE+.05,screech(1.0),.2)
put(a('m1')-.3,riser(.3),.25);put(e('m1')+.02,hit(),.7)
put(a('f1')+.05,screech(.7),.1)
for x in np.arange(a('f1')+.7,a('f2'),.2): splash(x,.45)
# nowhere to go back to
hum(a('f2'),a('g1')-.3,.8);breath(C('f2',2)+.1,.5);breath(C('f2',4)+.1,.5)
u=np.arange(int(1.6*SR))/SR;put(a('f3')+.1,np.sin(2*np.pi*np.cumsum(300+90*u)/SR)*np.sin(np.pi*u/1.6)*.05*(.6+.4*np.sign(np.sin(2*np.pi*27*u))),.8)
clickon(ON2-.05,1.1);put(ON2-.05,tone(98,1.4,2.2),.15)
clickon(C('g1',2),.6);clickon(C('g1',5),.7)
# except ours
put(a('g2')-.05,hit(),.55);TT=T-(a('g2')-.08);U=a('g2')-.08
whip(U+.25*TT,.45);put(U+.33*TT,riser(.16*TT),.3);hum(U+.49*TT,T-.1,1.5);clickon(U+.49*TT,1.2);put(U+.5*TT,hit(),1.1);put(U+.72*TT,hit(),.8);put(U+.72*TT+.02,screech(.9),.17)
if os.environ.get('CHK'):
    v,_=sf.read('vo.wav');v=np.interp(np.arange(n)/SR,np.arange(len(v))/24000,v);duck=1-.45*np.clip(lp(np.abs(v),8)/.06,0,1);w=bp(v,300,4000);z=bp(fx*duck*.42+bed*duck,300,4000)
    for l in J['lines']:
        i,j=int(l['t']*SR),int((l['t']+l['d'])*SR);q=20*np.log10(np.sqrt((w[i:j]**2).mean())/np.sqrt((z[i:j]**2).mean()));print(l['id'],round(q,1),'<<<' if q<6 else '')
finish(bed)
