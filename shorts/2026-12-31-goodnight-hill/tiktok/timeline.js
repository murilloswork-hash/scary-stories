// ---- TikTok timeline (61-90 s)
const HOOK=.62,WIN=A('a2')+2.25,GRAN1=A('a4')+1.55,RUDE=A('a4')+3.45,NIGHT2=A('b2')+1.6,STOP=A('c1')+.3,DOGT=A('c1')+1.6,CUP0=A('c2')+.5,OFF=A('c5')+1.25,GRAN2=A('c5')+2.05,PHOTO=A('d2')+1.5,SH1=A('d4')+.55,OP1=SH1+.75,SH2=A('d5')+.95,OP2=SH2+.4,ROW2=A('e1')+1.9,LIFT=A('e4')+.25,FIN=E('e4')+.3;
const FLASH=[OP2,LIFT];
const END={t:FIN,lines:[['SAY','#fff'],['GOODNIGHT.','#ff3b30'],['FOLLOW FOR MORE','#ffd91a',54]]};
const blinkK=(t,a,b)=>t<a?0:t<b?sm(a,a+.14,t)*(1-sm(b-.14,b,t)):0;
window.TOTAL=TL.total;
window.frame=t=>{let sc=VG,blur=0,black=0;const post=[];resetAll(t);if(t>A('c2'))noBirds();if(t>E('c2'))cupAt(1);
 if(t<A('a2')){// HOOK: the town heaving under the hill, everyone calling to it
  const k=S2(t,0,A('a2'));shotGap(t,k);post.push(()=>clock(t,.25));
 }else if(t<WIN){// at eight o'clock everyone stops
  const k=S2(t,A('a2'),WIN);dusk();shotRow(t,k,'blink',-33,-30);vil.forEach(s=>{s.aL.rotation.set(0,0,.05);s.aR.rotation.set(0,0,-.05)});
 }else if(t<A('a3')){// we open our windows
  const k=S2(t,WIN,A('a3'));dusk();shotWindow(t,k,'flat','flat',8);shutters(sm(WIN+.2,WIN+1.1,t));inWindow(t,mix(0,.12,sm(WIN+.6,WIN+1.4,t)));
 }else if(t<A('a4')){// goodnight, hill
  const k=S2(t,A('a3'),A('a4'));dusk();shotWindow(t,k,'call','call',6.6);shutters(1);
 }else if(t<GRAN1){// nobody remembers why
  const k=S2(t,A('a4'),GRAN1);dusk();shotWindow(t,k,'flat','flat',7.4);shutters(1);
 }else if(t<RUDE){// my grandma says never skip it
  const k=S2(t,GRAN1,RUDE);dusk();shutters(1);inWindow(t);GRAN.face(natural(t,.3)?'blink':'stern');KAI.face('flat');GRAN.G.updateMatrixWorld(true);const p=GRAN.G.getWorldPosition(V(0,0,0));look(p.x+mix(.4,.1,k),p.y+3.6,p.z-mix(5.6,4.8,k),p.x,p.y+3.4,p.z,44);keyL(p.x-1,p.y+8,p.z-8,p.x,p.y+3.4,p.z,110);
 }else if(t<A('b1')){// and never, ever be rude: the lakes watch
  const k=S2(t,RUDE,A('b1'));dusk();breathe(t,.15);eyes(0,0);look(mix(3,0,k),mix(10,12,k),mix(-4,-14,k),0,13.6,-80,mix(42,38,k));
 }else if(t<A('b2')){// Benji thought it was the dumbest rule
  const k=S2(t,A('b1'),A('b2'));dusk();idle(BEN,t);place(BEN,BX+2.2,-4.4);BEN.face(t<A('b1')+.7?'roll':'smirk');BEN.aL.rotation.set(-1.2,.6,0,'YXZ');BEN.aR.rotation.set(-1.2,-.6,0,'YXZ');front(BEN,mix(6.6,5.6,k),44,-.6,.3);
 }else if(t<NIGHT2){// last night at eight
  const k=S2(t,A('b2'),NIGHT2);breathe(t,.1);shotTownWide(t,k,0);
 }else if(t<A('b3')){// the whole town said goodnight
  const k=S2(t,NIGHT2,A('b3'));shotRow(t,k,'call',-33,-28);
 }else if(t<A('b4')){// Benji climbed on the roof
  const k=S2(t,A('b3'),A('b4'));shotBenjiRoof(t,k,'smirk');BEN.G.position.y=mix(5.6,7.05,sm(0,.75,k));walk(BEN,t,1-sm(.6,.9,k),8);
 }else if(t<A('c1')){// GOOD MORNING!
  const k=S2(t,A('b4'),A('c1'));onRoof(t);BEN.face('cheer');BEN.aL.rotation.set(0,0,2.5+Math.sin(t*10)*.12);BEN.aR.rotation.set(0,0,-2.5-Math.sin(t*10+1)*.12);const p=BEN.G.position;look(p.x+mix(1.6,.9,k),p.y+mix(2.4,3.0,k),p.z-mix(8.4,7,k),p.x,p.y+3.7,p.z,52);keyL(p.x-2,p.y+9,p.z-8,p.x,p.y+3.6,p.z,120);if(t<A('b4')+.3)shake(t,.25);
 }else if(t<DOGT){// every bird stopped singing
  const k=S2(t,A('c1'),DOGT);shotBirds(t,k,t>STOP);birds(t,t>STOP,S2(t,STOP+.6,DOGT+.2));
 }else if(t<A('c2')){// every dog ran inside
  const k=S2(t,DOGT,A('c2'));noBirds();dog(t,S2(t,DOGT+.35,A('c2')-.1));look(DGX-.7,3.2,DGZ-mix(10,9.2,k),DGX-.7,1.4,DGZ+1.6,60);keyL(DGX-3,9,DGZ-6,DGX,1,DGZ,130);
 }else if(t<A('c3')){// my cup slid across the table
  const k=S2(t,A('c2'),A('c3'));cupAt(sm(CUP0,E('c2')-.2,t));KAI.G.visible=GRAN.G.visible=false;shutters(1);const w=KH.localToWorld(V(.4,2.1,-.5));look(mix(-7.6,-7.9,k),4.0,mix(-2.1,-1.8,k),w.x-.3,w.y,w.z,54);if(t>CUP0)shake(t,.05);
 }else if(t<A('c4')){// up and down
  const k=S2(t,A('c3'),A('c4'));shotStreet(t,k,1);
 }else if(t<A('c5')){// like something breathing
  const k=S2(t,A('c4'),A('c5'));shotHillBreath(t,k);
 }else if(t<GRAN2){// Grandma turned off the lights
  const k=S2(t,A('c5'),GRAN2);breathe(t,.4);shutters(1);kitchen(t<OFF?1:0);idle(GRAN,t);GRAN.G.visible=true;GRAN.G.scale.setScalar(.7);GRAN.G.position.copy(KH.localToWorld(V(-1.5,0,1.5)));const cx=KX-2.1,cz=2.0;GRAN.G.rotation.set(0,Math.atan2(cx-GRAN.G.position.x,cz-GRAN.G.position.z),0);GRAN.aR.rotation.set(-2.4*sm(OFF-.5,OFF-.1,t)*(1-sm(OFF+.3,OFF+.7,t)),0,0);GRAN.face('worry');
  const g=GRAN.G.position;look(cx,3.5,cz,g.x,2.9,g.z,58);keyL(cx,6,cz,g.x,3,g.z,t<OFF?50:14);if(t>OFF){th.intensity=.3;R.toneMappingExposure=1.0;post.push(()=>dark(.45*sm(OFF,OFF+.12,t)))}
 }else if(t<A('d1')){// get your friend off that roof... quietly
  const k=S2(t,GRAN2,A('d1'));kitchen(0);shutters(1);inWindow(t,.04);GRAN.face('whisper');KAI.face('worry');GRAN.G.updateMatrixWorld(true);const p=GRAN.G.getWorldPosition(V(0,0,0));look(p.x+mix(.3,0,k),p.y+3.6,p.z-mix(5.4,4.6,k),p.x,p.y+3.4,p.z,44);keyL(p.x-1,p.y+8,p.z-8,p.x,p.y+3.4,p.z,50);post.push(()=>dark(.48));
 }else if(t<A('d2')){// but I was looking at the hill
  const k=S2(t,A('d1'),A('d2'));kitchen(0);shutters(1);inWindow(t,.1);KAI.face('up');GRAN.face('whisper');KAI.G.updateMatrixWorld(true);const p=KAI.G.getWorldPosition(V(0,0,0));look(p.x-mix(.6,.3,k),p.y+3.1,p.z-mix(6.0,5.2,k),p.x,p.y+3.0,p.z,44);keyL(p.x-1,p.y+8,p.z-8,p.x,p.y+3.2,p.z,60);post.push(()=>dark(.48));
 }else if(t<A('d3')){// two round lakes. I learned to swim in one.
  const k=S2(t,A('d2'),A('d3'));breathe(t,.3);eyes(0,0);night();look(mix(4,1,k),mix(9,11.5,k),mix(16,-6,k),0,13.5,-80,mix(46,40,k));if(t>PHOTO)post.push(()=>swimPhoto(t,PHOTO,560,600,-.05));
 }else if(t<A('d4')){// the moon was shining on both: Benji on the roof, the lakes beyond
  const k=S2(t,A('d3'),A('d4'));night();eyes(0,0);onRoof(t);BEN.face('worry');BEN.head.rotation.x=-.2;look(BX+mix(5,3.4,k),mix(12.8,11.6,k),mix(19,12,k),-4,13.5,-80,mix(50,44,k));keyL(BX+2,14,4,BX,8,-1.6,60);LAKES.forEach(L=>{L.glint.position.x=mix(-1.6,1.6,k)});
 }else if(t<A('d5')){// they went dark, and came back
  const k=S2(t,A('d4'),A('d5'));shotEyes(t,k,74,66,42,0,0,0,blinkK(t,SH1,OP1));
 }else if(t<A('e1')){// they weren't lakes. they blinked.
  const k=S2(t,A('d5'),A('e1'));shotEyes(t,k,70,58,42,t>OP2-.07?1:0,0,-.5,blinkK(t,SH2,OP2));if(t>OP2&&t<OP2+.35)shake(t,.35);
 }else if(t<ROW2){// the whole town leaned out and whispered
  const k=S2(t,A('e1'),ROW2);shotRow(t,k,'whisper',-32.5,-29.5);vil.forEach(s=>s.G.rotation.x=.12);
 }else if(t<A('e2')){// please. goodnight.
  const k=S2(t,ROW2,A('e2'));kitchen(0);shotWindow(t,k,'whisper','whisper',6.8);shutters(1);fk.intensity=55;post.push(()=>dark(.45));
 }else if(t<A('e3')){// for a second, everything was still: the eyes look down at Benji
  const k=S2(t,A('e2'),A('e3'));night();eyes(0,1,mix(0,-.9,sm(0,.6,k)),mix(-.5,-1.4,sm(0,.6,k)));onRoof(t);BEN.face('fear');BEN.aL.rotation.set(0,0,.3);BEN.aR.rotation.set(0,0,-.3);look(BX+mix(4.6,3.2,k),mix(12.6,11.2,k),mix(18,11,k),-4,13,-80,mix(52,46,k));keyL(BX+2,14,4,BX,8,-1.6,60);
 }else if(t<A('e4')){// then the hill whispered back
  const k=S2(t,A('e3'),A('e4'));shotEyes(t,k,60,50,44,1,mix(1.2,0,sm(0,.5,k)),mix(-1.2,-.5,sm(0,.5,k)));mouthOpen(sm(0,.8,k)*.85);look(mix(-2,0,k),mix(9,10.8,k),EYEC.z+mix(70,56,k),0,mix(10,11,k),EYEC.z,mix(52,46,k),mix(-.04,0,k));if(t>A('e3')+.15&&t<A('e3')+.5)shake(t,.25);
 }else{// I'm not tired anymore: the hill lifts
  const k=S2(t,A('e4'),FIN);night();eyes(0,1,0,-.4);mouthOpen(.8+.2*sm(0,.6,k));const L=sm(LIFT-.1,FIN,t);hill.position.y=HC.y+L*9;hill.rotation.x=-L*.04;ROCKS.forEach((q,i)=>{const f=cl(L*1.6-h(i)*.4);q.r.position.set(q.p.x,q.p.y+.5-f*f*30,q.p.z+f*8);q.r.rotation.set(f*4,f*3,0)});onRoof(t);BEN.face('fear');
  look(BX+mix(4.4,4,k),mix(12.4,12,k),mix(17,15,k),-4,mix(13,16,k),-80,50);keyL(BX+2,14,4,BX,8,-1.6,60);if(t>LIFT)shake(t,.5*L+.15);if(t>FIN-.3)post.push(()=>dark(.85*sm(FIN-.3,FIN,t)));
 }
