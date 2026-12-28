from sfx import *
a=lambda k:A[k]['t']; e=lambda k:A[k]['t']+A[k]['d']
BL0=a('g3')+.55; END=e('h2')+.45
bed=drone([0,.3,a('b1'),a('c1'),a('c4'),a('d1'),a('d4'),a('e1'),a('e3'),a('f1'),a('g1')-.1,a('g1')+.2,a('g2'),a('h1'),END,T-.3,T],
          [.9,1.2,.6,.8,1.3,1.1,.5,1.3,1.7,1.4,1.2,.2,.9,1.3,1.6,1.2,0])
hb(a('c4'),a('d1'),.8);hb(a('e1'),a('e3'),.62);hb(a('e3'),a('f1'),.55);hb(a('h1'),END,.7)
put(0,hit(),.9);put(0,screech(.9),.35);put(2.0,riser(.9),.3);put(a('a2'),hit(),.3)
def drip(x,g=.18):put(x,tone(1900,.09,40),g);put(x,tone(2600,.06,60),g*.5)
for x in np.arange(a('a2')+.3,a('b1'),.7):drip(x,.08)
for x in np.arange(a('c1'),a('c2'),.9):drip(x,.07)
for x in np.arange(a('d3'),a('d4'),.55):drip(x,.16)
for x in np.arange(a('e3'),a('f1'),.48):drip(x,.2)
put(a('c3')+.85,hit(),.35)
for i in range(1,11):put(a('c5')+.5+(i-1)/7.2,tone(1050,.07,60),.14)
for i in range(11,21):put(a('c6')-.05+(i-11)/14,tone(1050,.07,60),.14)
put(a('c7')+.9,hit(),1.0);put(a('c7')+.9,screech(1.0),.7)
put(a('d2')+.2,riser(1.2),.3);put(a('d3'),hit(),.4)
put(a('d4'),ns(.6,6,300,3000),.15)
fl=a('e1')+1.15
for x in(fl,fl+.12,fl+.27):put(x,clunk(),.6);put(x,buzz(),.25)
put(a('e1')+.9,hit(),.55)
put(a('e3')-1.1,riser(1.0),.45);put(a('e3')-.12,hit(),1.1);put(a('e3')-.12,screech(1.3),.9)
put(a('e4')+1.3,crack(),.6)
for x in np.arange(a('f1'),a('f1')+1.0,.12):put(x,ns(.12,40,300,2500),.3)
put(a('g1')-.1,hit(),.5)
for k in range(5):
    x=BL0+3*k
    if x<T-.3:put(x,tone(1800,.05,80),.35);put(x,tone(900,.08,50),.35);put(x,clunk(),.25)
for x in np.arange(a('g4'),END,.5):put(x,tone(2400,.03,120),.05)
put(a('h2'),hit(),.8);put(END,hit(),.9);put(END,screech(1.1),.4)
finish(bed)
