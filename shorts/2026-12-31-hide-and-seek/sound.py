from sfx import *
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
KN=[e('c1')+.08,e('c1')+.4,e('c1')+.72];WIN=e('c3')-.32;OUTL=a('d1')+.78;C8=a('m1_5');G8=a('g3_5')
STR=[.05,1.9,a('b1')+.35,a('d1')+1.3,a('m1_2')+.3,C8,a('f1')+.4,G8+.05,a('h1')+1.45]
def thunder(x,g=1):
    put(x,ns(.25,12,1500,7000),.5*g);u=np.arange(int(3.2*SR))/SR;put(x+.05,lp(r.normal(size=len(u)),140)*np.exp(-u*1.1)*np.minimum(u/.15,1)*(1+.6*np.sin(2*np.pi*1.7*u))*6,g)
def tick(x,g=1):put(x,tone(2600,.05,90),g*.18);put(x,tone(1300,.06,70),g*.09)
def creak(x,d=.9,g=1,f0=180):
    u=np.arange(int(d*SR))/SR;f=f0+60*np.sin(2*np.pi*.7*u)+30*u/d;ph=2*np.cumsum(np.pi*f)/SR;sig=np.sign(np.sin(ph))*.3*(1+np.sin(2*np.pi*23*u))*np.sin(np.pi*u/d);put(x,bp(sig,150,2500),g)
def step(x,g=1):put(x,tone(70,.25,16),g);put(x,ns(.2,30,200,1500),.5*g)
def rattle(x,d,g=1):
    for q in np.arange(x,x+d,.055):put(q+r.uniform(0,.015),tone(r.uniform(900,1400),.06,60),g*.3)
def bird(x,g=1):
    u=np.arange(int(.18*SR))/SR;f=3200+900*np.sin(2*np.pi*14*u);put(x,np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*u/.18)*.12,g)
rainN=bp(np.random.default_rng(5).normal(size=n),700,6000)*(1+.2*np.sin(2*np.pi*.13*t))
rg=np.interp(t,[0,a('b1')-.1,a('b1'),a('b1')+1.6,a('b1')+1.7,a('d1'),a('e1'),a('i1'),a('i1')+1.2,T],[.5,.5,1.3,1.3,.45,.45,.55,.5,0,0])
bed=drone([0,2,a('b1'),a('b1')+1.7,a('c1'),KN[0],a('g1'),a('d1'),OUTL,a('m1_1'),e('m1_10'),a('f1'),a('g3'),G8,a('h2'),a('i1'),a('i1')+1.4,a('j1'),a('j2')+1.8,a('j2')+2.2,T-.3,T],
 [2.0,1.6,1.2,.6,.7,1.5,1.2,1.0,1.9,2.0,1.7,1.9,1.6,2.1,1.8,1.5,.35,.5,.7,1.9,1.6,0])+rainN*rg*.045
# hook
put(0,hit(),1.3);put(0,screech(.9),.22);thunder(.06,1.0);creak(.35,1.4,.7,140);thunder(1.92,.7);put(a('a2')+.3,riser(1.2),.3);creak(a('a2')+1.2,.8,.55,210);put(e('a2')-.15,clunk(),.6)
thunder(a('b1')+.37,1.1)
for x in np.arange(a('b1')+1.7,KN[0]-.4,1.0):tick(x,1)
put(a('b2')+.7,tone(660,.5,6),.12);put(a('b2')+.7,tone(990,.5,8),.07);put(a('b2')+2.55,tone(784,.5,6),.12);put(a('b2')+2.55,tone(1175,.5,8),.07);put(a('b2')+2.45,ns(.3,12,400,3000),.35)
for x in KN: knock(x,1.6)
put(KN[0],tone(48,1.4,2.4),.6);put(a('g1')+.1,tone(58,1.6,2),.3)
put(WIN,hit(),.8);put(OUTL-.02,clunk(),.9);put(OUTL,ns(.2,30,200,2000),.4);thunder(a('d1')+1.32,1.0)
for x in np.arange(a('d1')+1.7,e('m1_10')+.3,.75):tick(x,1.3)
put(a('m1_1')-.6,riser(.6),.35);creak(a('m1_1')+.1,1.6,.6,120);thunder(e('m1_2')+.03,.6)
for i,x in enumerate(np.arange(a('m1_6'),a('m1_8')-.1,.33)):step(x,.6)
put(C8,hit(),.9);put(C8+.02,crack(),.22)
put(a('e1')+.1,ns(.3,20,300,2500),.4);creak(a('e1')+.2,.6,.5,230);put(e('g2')-.05,clunk(),1.0);put(e('g2')-.05,tone(70,.5,10),.8)
hb(a('f1'),a('h2'),.55)
for x in np.arange(a('f1')+.2,a('f1')+1.75,.55):step(x,.9);creak(x+.08,.35,.25,160)
thunder(a('f1')+.42,.7);rattle(a('f1')+2.05,1.2,1.0)
put(G8,hit(),.8);put(e('g3_5')+.03,screech(1.0),.32);thunder(e('g3_5')+.08,.6)
put(a('h1')+1.35,clunk(),.5);[tick(a('h1')+1.35+q,1.5) for q in(0,.35,.7)]
RT=a('h2')+(a('i1')-a('h2'))*.66;rattle(RT,.4,1.6);put(RT,tone(90,.4,12),.6)
creak(a('i1')+.5,1.3,.6,200);put(a('i1')+.55,riser(.8),.2)
for i,x in enumerate(np.arange(a('i1')+1.6,T-3.6,1.7)):bird(x,.8);bird(x+.22,.6)
for x in np.arange(a('i2'),a('j2')+1.6,1.0):tick(x,.8)
creak(a('j2')+2.0,1.2,.7,150);put(a('j2')+2.9,hit(),1.2);put(a('j2')+2.9,screech(.9),.22)
finish(bed)
