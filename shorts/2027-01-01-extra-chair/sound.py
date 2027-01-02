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
HOOKOFF=chunks('a1')[4];DADSIT=chunks('b1')[2];K3=chunks('b2')[1];NOB=chunks('b2')[3];CARD=chunks('c2')[3];REVEAL=chunks('d2')[1];C0=chunks('g3')[1];TAIL=C0+.9
def clink(x,g=1,f=2600):
    for k,(ff,d) in enumerate([(f,.5),(f*1.51,.35),(f*2.2,.25)]): put(x,tone(ff,d,9+k*4),.05*g)
def clatter(x,g=1):
    for i,o in enumerate([0,.07,.15,.21,.3]): clink(x+o,g*(1-i*.15),2300+300*h_(i))
def h_(i): return (np.sin(i*127.1)*43758.5)%1
def scrape(x,d,g=1):
    u=np.arange(int(d*SR))/SR;s=bp(r.normal(size=len(u)),300,2400)*(.6+.4*np.sign(np.sin(2*np.pi*23*u)))*np.sin(np.pi*u/d)**.5;put(x,s*.12,g)
def creak(x,d=1.2,g=1,f0=180,f1=320):
    u=np.arange(int(d*SR))/SR;ff=f0+(f1-f0)*u/d+20*np.sin(2*np.pi*3*u);ph=2*np.pi*np.cumsum(ff)/SR;s=sum(np.sign(np.sin(ph*k))/k for k in(1,2,3))*(.5+.5*np.sign(np.sin(2*np.pi*31*u)))*np.sin(np.pi*u/d)**.4;put(x,bp(s,150,2500)*.05,g)
def shutter(x): put(x,ns(.05,60,1500,9000),.35);put(x+.07,ns(.06,60,1200,7000),.3)
def step(x,g=1): put(x,tone(90,.2,18),.5*g);put(x,ns(.15,35,300,1800),.25*g)
def crunch(x,g=1): put(x,ns(.18,22,900,6000),.2*g)
def pcrack(x,g=1):
    for o in(0,.025,.06,.11,.16): put(x+o,ns(.04,110,1800,9000),.35*g)
    put(x,tone(3100,.6,8),.04*g)
# music box: Auld Lang Syne (traditional), slow
N={'C4':60,'D4':62,'F4':65,'G4':67,'A4':69,'C5':72,'D5':74}
MEL=[('C4',1),('F4',1.5),('F4',.5),('F4',1),('A4',1),('G4',1.5),('F4',.5),('G4',1),('A4',1),('F4',1.5),('F4',.5),('A4',1),('C5',1),('D5',3),('D5',1),('C5',1.5),('A4',.5),('A4',1),('F4',1),('G4',1.5),('F4',.5),('G4',1),('A4',1),('F4',1.5),('D4',.5),('D4',1),('C4',1),('F4',3)]
def mbox(x0,x1,beat=.36,det=1.0,g=1,slow=0):
    x=x0;k=0
    while x<x1-.05:
        n,d=MEL[k%len(MEL)];f=440*2**((N[n]-69)/12)*det*(1-slow*k*.004)
        w=min(1.6,x1-x)
        put(x,tone(f*2,w,3.2),.05*g);put(x,tone(f*4,w*.6,6),.0175*g);put(x,tone(f*6.02,w*.4,9),.006*g)
        x+=d*beat*(1+slow*k*.03);k+=1
mbox(a('a2')-.05,DADSIT+.1,.34,1,1.0)
mbox(TAIL,T-.2,.42,.965,.9,1)
# wind through the open door
wind=lp(r.normal(size=n),500)*(1+.6*np.sin(2*np.pi*.17*t)+.4*np.sin(2*np.pi*.41*t))*.03
wk=np.interp(t,[0,NOB,NOB+.6,a('f1'),a('f1')+.3,a('f2')+.0,a('f2')+3.0,a('f3'),T],[0,0,1,1,.4,1,1,.3,.3])
# drone bed
bed=drone([0,HOOKOFF,HOOKOFF+.3,a('a2')+.3,a('b1'),DADSIT,DADSIT+.4,NOB,a('c1'),a('d1'),REVEAL,a('d3'),a('e1'),a('f1'),a('f3'),a('g1'),a('g2'),TAIL,T-.3,T],
 [1.8,1.8,.9,.35,.35,.5,1.3,1.5,1.7,1.9,2.4,1.5,1.8,1.6,2.1,2.5,1.8,1.9,2.2,0])+wind*wk
# hook
put(0,hit(),1.0);put(.02,tone(880,1.4,3),.08);put(.6,riser(1.6),.12)
put(HOOKOFF-.05,ns(.4,9,200,2000),.5)
FD=HOOKOFF+.3*(a('a2')-HOOKOFF);clatter(FD+.1,1.2)
# the plate empties: fork taps
for k in range(5): clink(a('a3')+.35+k*.42,.7,2500+k*90)
# Nana's warning, Dad's eye-roll
for x in(a('a2')+.4,a('a2')+1.7): clink(x,.35,3000)
put(a('b0')-.05,tone(140,.3,12),.2);scrape(a('b0')+.05,.5,.5)
# photo
scrape(a('b1')+.05,.45,.45);shutter(DADSIT+.12);put(DADSIT+.15,hit(),.9);put(DADSIT+.16,tone(1500,.9,5),.06)
# three knocks
for k in range(3): knock(K3+.38*k,1.3)
creak(NOB+.05,1.4,1.2,160,300);put(NOB+.1,ns(.9,3,200,1500),.25)
# candles lean
put(a('c1')+.1,riser(1.6),.18);put(a('c1')+1.2,ns(.5,8,300,2500),.25)
# chair slides by itself
S0=a('c2')-.05;S1=CARD;scrape(S0+.1*(S1-S0),.45*(S1-S0),1.3)
put(CARD+.2,tone(1245,1.1,3),.06);put(CARD+.2,tone(1866,1.0,4),.04)
hb(a('c3'),a('d2')+.3,.7)
# the reveal
put(REVEAL-.6,riser(.62),.35);put(REVEAL,hit(),1.2);put(REVEAL+.02,screech(.9),.2);pcrack(REVEAL+.05,1)
# here you go honey: bowl
clink(a('d3')+.9,.6,1900)
hb(a('e1'),a('f1'),.8)
# dawn door
creak(a('f1')+.35*(a('f2')-a('f1')),1.5,1.2,150,280)
# Dad walks out
U0=a('f2')-.05;DU=a('f3')-U0
scrape(U0+.05,.4,.5)
for x in np.arange(U0+.2*DU,U0+.6*DU,.31): step(x,.7)
for x in np.arange(U0+.6*DU,U0+.9*DU,.31): crunch(x,.8)
put(U0+.97*DU,clunk(),.6)
# it smiles
put(a('f3')+.6,hit(),.9);pcrack(a('f3')+.55,.8)
put(a('g1')-.3,riser(.3),.2);put(e('g1')+.05,tone(70,1.4,2),.3)
# the card, the chair
put(C0-.1,tone(1245,1.2,2.5),.07);put(C0+.1,hit(),.6)
scrape(TAIL+.05*(T-TAIL),.4*(T-TAIL),1.2)
put(T-2.3,hit(),.9);put(T-2.28,screech(.9),.15)
if os.environ.get('CHK'):
    v,_=sf.read('vo.wav');v=np.interp(np.arange(n)/SR,np.arange(len(v))/24000,v);duck=1-.45*np.clip(lp(np.abs(v),8)/.06,0,1);w=bp(v,300,4000);z=bp(fx*duck*.42+bed*duck,300,4000)
    for l in J['lines']:
        i,j=int(l['t']*SR),int((l['t']+l['d'])*SR);q=20*np.log10(np.sqrt((w[i:j]**2).mean())/np.sqrt((z[i:j]**2).mean()));print(l['id'],round(q,1),'<<<' if q<6 else '')
finish(bed)
