from sfx import *
a=lambda k:A[k]['t']; e=lambda k:A[k]['t']+A[k]['d']
END=e('h2')+.45
# classroom: fluorescent hum + clock ticks while normal; drone when the second roll starts
hum=(np.sin(2*np.pi*120*t)*.5+np.sin(2*np.pi*240*t)*.25)*.012
day=np.interp(t,[0,a('a2')-.05,a('a2'),a('c1'),a('c1')+1.2,a('e1'),a('e1')+.3,a('g1')+1.5,a('g1')+1.6,T],[0,0,1,1,0,0,1,1,0,0])
bed=drone([0,.3,a('a2')-.1,a('a2'),a('c1'),a('c2'),a('c3'),a('d3'),a('e1'),a('e1')+.4,a('f3'),a('g1')+1.5,a('g2'),a('g4')+1.3,a('h1'),END,T-.3,T],
          [1.3,1.4,1.2,.2,.3,1.0,1.4,1.5,1.0,.15,.5,.6,1.5,1.7,1.5,1.7,1.2,0])+hum*day
put(0,hit(),.9);put(0,screech(.9),.3);put(1.85,hit(),.35);put(a('a2'),ns(.5,8,200,3000),.12)
# clock ticks during the normal parts, the stop
def ticks(x0,x1,g=.1):
    for x in np.arange(x0,x1,1.0):put(x,tone(3200,.025,180),g);put(x,tone(1600,.03,140),g*.6)
ticks(a('a2'),a('c1')+1.75);put(a('c1')+1.75,clunk(),.35)
ticks(a('e1')+.4,a('g1')+1.5,.07)
# pencil ticks on the book
for x in(a('b4')-.4,):put(x,ns(.12,40,1500,6000),.25)
for i in range(12):put(a('g1')+.1+i*.1,ns(.06,60,1500,6000),.12)
# flicker
for x in np.arange(a('c1'),a('c1')+1.1,.14):put(x,buzz(),.18)
put(a('c1')+.05,clunk(),.4);put(a('c2')-.1,clunk(),.5)
put(a('c3')-.8,riser(.8),.35);put(a('c3')-.04,hit(),1.0);put(a('c3')-.04,screech(1.0),.6)
hb(a('c4'),a('c6'),.75)
put(a('c6')-.04,hit(),.7);put(a('c6'),crack(),.3)
hb(a('c7'),a('d3'),.62)
put(a('d2'),ns(.4,10,200,2000),.15)
put(a('d3')+1.85,ns(.5,12,800,5000),.3);put(a('d3')+2.4,hit(),.9);put(a('d3')+2.4,screech(.8),.45)
for x in(a('e1'),a('e1')+.12,a('e1')+.24):put(x,clunk(),.35)
put(a('f1')+1.6,riser(1.4),.15)
put(e('f3')-.9,riser(1.2),.4);put(e('f3')+.28,hit(),1.1);put(e('f3')+.28,screech(1.1),.7)
put(a('g1')+1.5,clunk(),.6);put(a('g1')+1.55,hit(),.45)
put(a('g2')-.04,hit(),.9);put(a('g2'),crack(),.4)
hb(a('g3'),a('g4'),.55)
t1=a('g3')+1.45;dt=(e('g3')-.2-t1)/11
for i in range(11):put(t1+i*dt,ns(.1,40,900,5000),.18)
t0=a('g4')+.25
for i in range(11):
    x=t0+((np.sin(i*7*127.1)*43758.5)%1)*.7;put(x,crack(),.22);put(x,tone(70,.25,12),.25)
put(a('g4')+1.3,hit(),1.0);put(a('g4')+1.3,screech(1.2),.6)
put(a('g5'),riser(2.6),.25)
hb(a('h1'),END,.5)
put(a('h2')+1.3,ns(.4,12,800,5000),.2)
put(END,hit(),.9);put(END,screech(1.1),.4)
finish(bed)
