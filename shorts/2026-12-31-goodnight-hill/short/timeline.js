// ---- YouTube Short timeline
const HOOK=.62,BLINK=A('d2')+.95,OPEN=BLINK+.42,LIFT=A('e3')+.25,FIN=E('e3')+.3,PHOTO=A('d1')+1.45,STOP=A('c1')+.28,ROW2=A('e1')+1.45,HB2=A('c2')+1.25;
const FLASH=[OPEN,LIFT];
const END={t:FIN,lines:[['SAY','#fff'],['GOODNIGHT.','#ff3b30'],['FOLLOW FOR MORE','#ffd91a',54]]};
window.TOTAL=TL.total;
window.frame=t=>{let sc=VG,blur=0,black=0;const post=[];resetAll(t);if(t>A('c2'))noBirds();
 if(t<A('a2')){// HOOK: the town heaving under the hill, everyone calling to it
  const k=S2(t,0,A('a2'));shotGap(t,k);post.push(()=>clock(t,.25));
 }else if(t<A('b1')){// all of us, out loud
  const k=S2(t,A('a2'),A('b1'));dusk();shotRow(t,k,'call',-31.5,-29.2);
 }else if(t<A('b2')){// Benji thought it was stupid
  const k=S2(t,A('b1'),A('b2'));dusk();idle(BEN,t);place(BEN,BX+2.2,-4.4);BEN.face(t<A('b1')+.55?'roll':'smirk');BEN.aL.rotation.set(-1.2,.6,0,'YXZ');BEN.aR.rotation.set(-1.2,-.6,0,'YXZ');front(BEN,mix(6.4,5.6,k),44,-.6,.3);
 }else if(t<A('b3')){// last night: Kai and Grandma at the window
  const k=S2(t,A('b2'),A('b3'));shotWindow(t,k,'call','call');shutters(1);
 }else if(t<A('b4')){// Benji climbs onto his roof
  const k=S2(t,A('b3'),A('b4'));shotBenjiRoof(t,k,'smirk');BEN.G.position.y=mix(6.0,7.05,sm(0,.7,k));walk(BEN,t,1-k,8);
 }else if(t<A('c1')){// GOOD MORNING!
  const k=S2(t,A('b4'),A('c1'));onRoof(t);BEN.face('cheer');BEN.aL.rotation.set(0,0,2.5+Math.sin(t*10)*.12);BEN.aR.rotation.set(0,0,-2.5-Math.sin(t*10+1)*.12);const p=BEN.G.position;look(p.x+mix(1.6,.9,k),p.y+mix(2.4,3.0,k),p.z-mix(8.4,7,k),p.x,p.y+3.7,p.z,52);keyL(p.x-2,p.y+9,p.z-8,p.x,p.y+3.6,p.z,120);if(t<A('b4')+.3)shake(t,.25);
 }else if(t<A('c2')){// the birds stop
  const k=S2(t,A('c1'),A('c2'));shotBirds(t,k,t>STOP);birds(t,t>STOP,S2(t,STOP+.45,E('c1')+.3));
 }else if(t<HB2){// the ground goes up and down
  const k=S2(t,A('c2'),HB2);shotStreet(t,k,1);
 }else if(t<A('d1')){// like breathing: the whole hill swells
  const k=S2(t,HB2,A('d1'));shotHillBreath(t,k);
 }else if(t<A('d2')){// two round lakes. I've swum in them.
  const k=S2(t,A('d1'),A('d2'));breathe(t,.3);eyes(0,0);night();look(mix(4,1,k),mix(9,11.5,k),mix(16,-8,k),0,13.5,-80,mix(46,40,k));if(t>PHOTO)post.push(()=>swimPhoto(t,PHOTO,560,600,-.05));
 }else if(t<A('d2')+.62){// Kai looks up
  const k=S2(t,A('d2'),A('d2')+.62);shotWindow(t,k,'up','fear',6.4);shutters(1);
 }else if(t<A('e1')){// I watched them blink
  const k=S2(t,A('d2'),A('e1'));const sh=t<BLINK?0:t<OPEN?sm(BLINK,BLINK+.14,t)*(1-sm(OPEN-.14,OPEN,t)):0;shotEyes(t,k,72,60,42,t>OPEN-.07?1:0,0,-.5,sh);if(t>OPEN&&t<OPEN+.35)shake(t,.35);
 }else if(t<ROW2){// the whole town whispers
  const k=S2(t,A('e1'),ROW2);shotWindow(t,k,'whisper','whisper',6.8);shutters(1);
 }else if(t<A('e2')){
  const k=S2(t,ROW2,A('e2'));shotRow(t,k,'whisper',-32.5,-29.5);
 }else if(t<A('e3')){// and the hill whispered back
  const k=S2(t,A('e2'),A('e3'));shotEyes(t,k,60,50,44,1,mix(1.2,0,sm(0,.5,k)),mix(-1.2,-.5,sm(0,.5,k)));mouthOpen(sm(0,.8,k)*.85);look(mix(-2,0,k),mix(9,10.8,k),EYEC.z+mix(70,56,k),0,mix(10,11,k),EYEC.z,mix(52,46,k),mix(-.04,0,k));if(t>A('e2')+.15&&t<A('e2')+.5)shake(t,.25);
 }else{// I'm not tired anymore: the hill lifts
  const k=S2(t,A('e3'),FIN);night();eyes(0,1,0,-.4);mouthOpen(.8+.2*sm(0,.6,k));const L=sm(LIFT-.1,FIN,t);hill.position.y=HC.y+L*9;hill.rotation.x=-L*.04;ROCKS.forEach((q,i)=>{const f=cl(L*1.6-h(i)*.4);q.r.position.set(q.p.x,q.p.y+.5-f*f*30,q.p.z+f*8);q.r.rotation.set(f*4,f*3,0)});onRoof(t);BEN.face('fear');
  look(BX+mix(4.4,4,k),mix(12.4,12,k),mix(17,15,k),-4,mix(13,16,k),-80,50);keyL(BX+2,14,4,BX,8,-1.6,60);if(t>LIFT)shake(t,.5*L+.15);if(t>FIN-.3)post.push(()=>dark(.85*sm(FIN-.3,FIN,t)));
 }
