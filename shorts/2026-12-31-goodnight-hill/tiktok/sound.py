from sfx import *
h=lambda n:(np.sin(n*127.1)*43758.5)%1.0
HOOK=.62;OPEN=A['d5']['t']+.95+.4;BLINK=OPEN-.4;SH1=A['d4']['t']+.55;LIFT=A['e4']['t']+.25;FIN=A['e4']['t']+A['e4']['d']+.3;STOP=A['c1']['t']+.3;DOGT=A['c1']['t']+1.6;CUP0=A['c2']['t']+.5;OFF=A['c5']['t']+1.25
def chirp(f,d=.09):
    u=np.arange(int(d*SR))/SR;return np.sin(2*np.pi*(f*u+f*1.8*u*u/d))*np.sin(np.pi*u/d)**2
def breath(d,g=1):
    u=np.arange(int(d*SR))/SR;return bp(r.normal(size=len(u)),35,320)*np.sin(np.pi*u/d)**2*2.2*g
def rumble(d):
    u=np.arange(int(d*SR))/SR;return (lp(r.normal(size=len(u)),90)*3+np.sin(2*np.pi*31*u)*.5)*np.minimum(u/.4,1)
def chime(f):return tone(f,2.2,2.2)+tone(f*2.4,2.2,3.5)*.3
bed=drone([0,.5,HOOK,HOOK+.2,A['a4']['t']+3.4,A['b1']['t'],A['c1']['t'],A['c3']['t'],A['d4']['t'],OPEN,A['e2']['t'],A['e3']['t'],FIN,T],[1.2,1.2,.5,.35,.8,.4,.45,1.0,1.0,1.4,.6,1.2,1.6,0])
put(.02,rumble(.6),.5);put(HOOK-.05,crack(),.5);put(HOOK,hit(),.85)
for i,f in enumerate((659,784,988)):put(HOOK+.3+i*.45,chime(f),.08)
# birds chirp until they stop
x=HOOK+.4
while x<STOP:
    put(x,chirp(2600+h(x)*1400),.09*(1 if x>A['c1']['t']-2 else .5));x+=.16+h(x*3)*.25
put(STOP,tone(1800,.4,9),.05);put(STOP+.05,hit(.6),.35)
# the ground breathing
for s in np.arange(A['c2']['t']+.2,A['d2']['t'],2.99):put(s,breath(2.6),.8)
put(CUP0,ns(2.0,2,200,2500),.12)
put(DOGT+.3,ns(.6,8,300,3000),.15)
put(OFF,tone(2400,.05,80)+ns(.05,90,1000,6000),.5)
put(SH1,ns(.25,20,80,900),.4)
hb(A['d2']['t']+.3,A['e2']['t'],.62)
put(BLINK,ns(.25,20,80,900),.5);put(OPEN-.25,riser(.25),.4);put(OPEN,hit(),1.0);put(OPEN+.02,screech(.9),.3)
for i in range(4):put(A['e1']['t']+1.0+i*.75,ns(.6,6,2500,7000),.05)
put(A['e3']['t']+.2,breath(2.2,1.3),.9)
put(A['e4']['t']-.1,rumble(FIN-A['e4']['t']+.2),.3);put(LIFT,hit(),.9);put(LIFT,crack(),.5)
for i in range(6):put(LIFT+.3+i*.27,clunk(),.18)
put(FIN,hit(),.8)
finish(bed)
