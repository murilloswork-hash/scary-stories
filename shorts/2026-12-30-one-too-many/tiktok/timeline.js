// ---- TikTok timeline (same story told longer)
const FLIP1=.38,FLIP2=A('a3')+.55,SLAM=A('b1')+1.0,RED=A('b1')+1.85,LAMPCUT=A('b1')+1.45,MAY2=A('b2')+1.75,CIR2=A('b3')+1.7,CAKE=A('b4')+.55,BIKE=A('b5')+.55,POINT=A('c0')+.55,MEM=A('c1')+.95,LOOK2=A('c3')+1.0,NOTREE=A('c3')+2.05,
 C1=A('c4')+1.85,C2=A('c4')+2.6,C3=A('c4')+3.25,VOID=A('c5')+.35,GRAB=A('d1')+.55,UP=A('d3')+.15,LIED=A('d3')+1.6,ON12=A('e2')+1.05,CHEER=A('e2')+1.35,FIN=E('f3')+1.35;
const FLASH=[FLIP1,FLIP2,SLAM,VOID];
const END={t:FIN,lines:[['WHO IS','#fff'],['MISSING?','#ff3b30'],['FOLLOW FOR MORE','#ffd91a',54]]};
window.TOTAL=TL.total;
const night1=()=>{setSign(13,1);redNight()};
window.frame=t=>{let sc=TN,blur=0,black=0;const post=[];resetAll(t);
 if(t<.95){// HOOK
  const k=t/.95;setSign(t<FLIP1?12:13,t>=FLIP1,t>FLIP1-.06&&t<FLIP1+.14?1:0);if(t>FLIP1)redNight();crowd(t);
  look(mix(-1.8,-.6,k),mix(7.0,7.6,k),mix(-1.5,-4,k),SX,11,SZ,mix(34,29,k),mix(-.05,.02,k));if(t>FLIP1&&t<FLIP1+.3)shake(t,.5);
 }else if(t<A('a2')){
  const k=S2(t,.95,A('a2'));night1();crowd(t,-.32);CAST.forEach(s=>s!==mayor&&s.face('up'));KAI.face(natural(t)?'blink':'up');
  look(mix(-3.2,.4,k),3.2,-20.5,mix(-2,.8,k),5.0,-10,58);keyL(0,9,-21,-.5,4.4,-10,90);
 }else if(t<A('a3')){// every other night: 12, warm
  const k=S2(t,A('a2'),A('a3'));crowd(t,-.15);CAST.forEach((s,i)=>s.face(natural(t,i)?'blink':'happy'));CAST.forEach((s,i)=>{if(s!==mayor&&i%2==0)cheer(s,t,.35,i)});
  look(mix(0,3,k),mix(14,11,k),mix(8,4,k),mix(3,5,k),7.5,-22,58);keyL(0,14,4,0,3,-9,30);
 }else if(t<A('b1')){// tonight: 13
  const k=S2(t,A('a3'),A('b1'));crowd(t,-.35);setSign(t<FLIP2?12:13,t>=FLIP2,t>FLIP2-.08&&t<FLIP2+.16?1:0);if(t>FLIP2)rimR.intensity=12;
  look(mix(SX-1.6,SX-.4,k),mix(10,11,k),mix(SZ+16,SZ+12,sm(0,1,k)),SX,11.2,SZ,mix(56,50,k),mix(.05,-.02,k));if(t>FLIP2&&t<FLIP2+.3)shake(t,.35);
 }else if(t<LAMPCUT){// gates slam
  const k=S2(t,A('b1'),LAMPCUT);setSign(13,1);rimR.intensity=12;crowd(t,0);gateAt(sm(SLAM-.22,SLAM,t));CAST.forEach(s=>s.face(t>SLAM?'fear':'worry'));
  look(-2.4,4.4,mix(-12.2,-13.8,k),0,4.2,GZ,56);if(t>SLAM&&t<SLAM+.35)shake(t,.6);
 }else if(t<A('b2')){// streetlights turn red, on our faces
  const k=S2(t,LAMPCUT,A('b2'));setSign(13,1);gateAt(1);crowd(t,0);mayor.G.visible=false;CAST.forEach(s=>s.face('fear'));if(t>RED)redNight();else rimR.intensity=8;
  look(mix(5.5,2.5,k),mix(5.2,5.6,k),-19.5,mix(4,1.5,k),5.4,-9,60,.03);keyL(2,9,-21,2,4.5,-10,85);if(t>RED&&t<RED+.25)shake(t,.25);
}else if(t<MAY2){// MAYOR: one of you isn't real
  const k=S2(t,A('b2'),MAY2);night1();crowd(t,0);place(mayor,0,-15.5,0);idle(mayor,t);mayor.face('stern');mayor.aR.rotation.set(-.4,0,-.3);front(mayor,mix(6.6,6,k),44,-.5,.2,4.9,80);
 }else if(t<A('b3')){// and it doesn't know
  const k=S2(t,MAY2,A('b3'));night1();crowd(t,0);mayor.G.visible=false;CAST.forEach((s,i)=>{if(s===mayor)return;s.head.rotation.y=Math.sin(t*2.2+i*1.7)*.45;s.face(Math.sin(t*2.2+i*1.7)>0?'sideR':'sideL')});
  look(mix(6,1.5,sm(0,1,k)),4.9,-16.8,mix(5.8,1.2,sm(0,1,k)),4.6,-11,56);keyL(3,9,-21,3,4.5,-11,90);
 }else if(t<CIR2){// a circle
  const k=S2(t,A('b3'),CIR2);night1();ring(t);RING.forEach(s=>s.face('worry'));const a=mix(-.4,.1,k);look(Math.sin(a)*13,mix(17,15.5,k),-3+Math.cos(a)*13,0,1.5,-3,50);keyL(0,16,8,0,2,-3,50);
 }else if(t<A('b4')){// share a memory: inside the circle
  const k=S2(t,CIR2,A('b4'));night1();ring(t);mayor.G.visible=false;RING.forEach((s,i)=>s.face(natural(t,i)?'blink':'worry'));const a=mix(2.2,3.6,k);
  look(CC.x+Math.sin(a+Math.PI)*1.2,4.9,CC.z+Math.cos(a+Math.PI)*1.2,CC.x+Math.sin(a)*6,4.5,CC.z+Math.cos(a)*6,60);keyL(CC.x,9,CC.z,CC.x+Math.sin(a)*6,4.5,CC.z+Math.cos(a)*6,70);
 }else if(t<A('b5')){// the baker: wedding day
  const k=S2(t,A('b4'),A('b5'));night1();ring(t);baker.face(natural(t)?'blink':'happy');front(baker,mix(6.4,6,k),46,.3,.4,4.95,75);post.push(()=>memCard(t,CAKE,560,460,'cake','WEDDING DAY',.05));
 }else if(t<A('c0')){// the twins: first bike
  const k=S2(t,A('b5'),A('c0'));night1();ring(t,10);mayor.G.visible=false;KAI.G.visible=BEN.G.visible=false;idle(twA,t);idle(twB,t+.5);place(twA,-1.65,2,Math.PI);place(twB,1.65,2,Math.PI);twA.face(natural(t)?'blink':'happy');twB.face(natural(t,.3)?'blink':'happy');
  look(mix(-.4,.3,k),4.3,mix(-7.6,-7,k),0,3.6,2,58);keyL(0,9,-7,0,3.6,2,85);post.push(()=>memCard(t,BIKE,540,450,'bike','FIRST BIKE',-.05));
}else if(t<A('c1')){// the mayor points at me
  const k=S2(t,A('c0'),A('c1'));night1();ring(t);mayor.face('stern');mayor.aR.rotation.set(-1.45*sm(POINT-.3,POINT,t),0,0);front(mayor,mix(7.4,6.6,sm(0,1,k)),50,-3.2,.1,4.4,80);if(t>POINT&&t<POINT+.15)shake(t,.15);
 }else if(t<MEM){// easy
  night1();ring(t);KAI.face(natural(t)?'blink':'happy');front(KAI,6.4,44,.6,.5);
 }else if(t<A('c2')){// treehouse
  sc=TR;const k=S2(t,MEM,A('c2'));tk.G.position.set(1.4,.2,1.2);tb.G.position.set(-1.6,.2,1.4);tk.aR.rotation.set(0,0,-2.4+Math.sin(t*8)*.25);tb.aL.rotation.set(0,0,2.3+Math.sin(t*8+1)*.25);tk.face(natural(t)?'blink':'happy');
  look(mix(5.5,3.5,k),mix(11,11.3,k),mix(13,10.5,k),0,mix(10.6,10.8,k),0,52);post.push(()=>sepia(1));
 }else if(t<A('c3')){// Benji goes quiet
  night1();ring(t);const q=A('c2')+.45;BEN.face(t<q?'happy':natural(t)?'blink':'sideR');if(t>q)BEN.head.rotation.y=.2*sm(q,q+.4,t);front(BEN,mix(6.2,5.6,S2(t,A('c2'),A('c3'))),44,-.4,.35);
 }else if(t<LOOK2){// I looked around
  night1();ring(t);KAI.face(KAI.head.rotation.y>0?'sideL':'sideR');KAI.head.rotation.y=Math.sin((t-A('c3'))*5)*.55;front(KAI,6.2,46,-.6,.4);
 }else if(t<NOTREE){// the memory falls apart
  sc=TR;const k=S2(t,LOOK2,NOTREE);treeK(k*1.15);tk.G.position.set(1.4,.2,1.2);tb.G.position.set(-1.6,.2,1.4);tk.face('flat');tb.face('flat');
  look(4,11.3,11,0,mix(10.8,10,k),0,mix(52,56,k));post.push(()=>{sepia(1-k*.6);glitch(t,k*k*1.2)});
 }else if(t<A('c4')){// no trees anywhere
  const k=S2(t,NOTREE,A('c4'));night1();crowd(t);look(mix(-6,6,k),46,mix(34,30,k),0,0,-6,52);moon.intensity=2.2;th.intensity=1.3;
 }else if(t<A('c5')){// birthday, room, yesterday
  const k=S2(t,A('c4'),A('c5'));night1();ring(t);mayor.G.visible=false;KAI.face(t<C1?(Math.sin(t*3)>0?'sideL':'sideR'):'fear');if(t<C1)KAI.head.rotation.y=Math.sin(t*3)*.35;front(KAI,mix(8.2,6.2,k),46,mix(1.6,-.4,k),.5,4.95);
  post.push(()=>{memCard(t,C1,250,500,'static','MY BIRTHDAY',-.07,0,.62);memCard(t,C2,540,470,'static','MY ROOM',.03,0,.62);memCard(t,C3,830,500,'static','YESTERDAY',.08,0,.62)});
 }else if(t<A('d0')){// there wasn't a yesterday
  const k=S2(t,A('c5'),A('d0'));night1();ring(t);mayor.G.visible=false;KAI.face('fear');if(t>VOID){const g=h(Math.floor(t*20))>.6;KAI.G.position.x+=g?(h(t*33)-.5)*.35:0;KAI.G.position.y+=g?.12:0}front(KAI,mix(6.2,5.6,k),46,.4,.5,4.95);
  post.push(()=>{const d=sm(VOID,VOID+.15,t);memCard(t,-1,250,500,'static','MY BIRTHDAY',-.07,d,.62);memCard(t,-1,540,470,'static','MY ROOM',.03,d,.62);memCard(t,-1,830,500,'static','YESTERDAY',.08,d,.62);if(t>VOID)glitch(t,.5+.5*(h(Math.floor(t*12))>.6))});
 }else if(t<A('d1')){// the mayor walks toward me; everyone steps back
  const k=S2(t,A('d0'),A('d1'));night1();const bk=sm(A('d0')+1.25,A('d0')+2.2,t);ring(t,6.4,{back:(s)=>s===KAI||s===BEN?0:3*bk});RING.forEach(s=>{if(s!==KAI&&s!==BEN){s.face('fear');if(bk>0&&bk<1)walk(s,t,.8,10)}});BEN.face('worry');
  const mz=mix(CC.z-1.2,1.0,sm(A('d0')+.1,A('d0')+2.0,t));place(mayor,0,mz,0);if(mz<.95)walk(mayor,t,1,7);mayor.face('stern');KAI.face('fear');
  look(mix(2.2,1.4,k),mix(12.5,11.5,k),mix(13,12,k),0,3.2,-2.5,50);keyL(0,12,10,0,4,-1,80);
 }else if(t<A('d2')){// Benji grabs my hand
  const k=S2(t,A('d1'),A('d2'));night1();ring(t,9);mayor.G.visible=false;idle(KAI,t);idle(BEN,t);place(KAI,-1.9,1.6,Math.PI);place(BEN,1.9,2.4,Math.PI);
  const g=sm(GRAB-.25,GRAB,t),m=V(0,2.35,2.0);armTo(KAI,KAI.aR,m,g*.9);armTo(BEN,BEN.aL,m,g);KAI.face('fear');BEN.face('brave');if(g>.5)KAI.head.rotation.y=-.35;
  look(mix(-.6,0,k),mix(4.6,4.3,k),mix(-9.2,-8.4,k),0,3.7,1.6,60);keyL(0,8,-8,0,4,1.6,85);if(t>GRAB&&t<GRAB+.2)shake(t,.2);
 }else if(t<A('d3')){// we built it
  const k=S2(t,A('d2'),A('d3'));night1();ring(t);BEN.face(natural(t)?'blink':'brave');front(BEN,mix(5.6,5,k),44,.7,.1);
 }else if(t<LIED){// the gates open
  const k=S2(t,A('d3'),LIED);setSign(13,1);const u=sm(UP,LIED,t);gateAt(1-u);if(u>.35)setLamps(0xffb060,1);else redNight(1-u);crowd(t,0);CAST.forEach(s=>s.face('worry'));look(2.6,4.6,mix(-13,-14.4,k),0,4.6,GZ,56);
 }else if(t<A('e1')){// my best friend lied for me
  const k=S2(t,LIED,A('e1'));setSign(13,1);ring(t,9);mayor.G.visible=false;idle(KAI,t);idle(BEN,t);place(KAI,-1.7,1.6,Math.PI/2+.55);place(BEN,1.7,1.6,-Math.PI/2-.55);KAI.face('worry');BEN.face(t>LIED+.9?'smirk':'happy');BEN.head.rotation.y=-.6*sm(LIED+.8,LIED+1.3,t);
  look(mix(-1.8,.8,k),mix(5.6,5.3,k),mix(-9,-7.8,k),0,4.3,1.6,58);keyL(0,8,-7,0,4.5,1.6,80);
 }else if(t<A('e2')){// the next night: holding our breath
  const k=S2(t,A('e1'),A('e2'));setLamps(0xbcd2ff,.9);setSign(12,0,0,0);crowd(t,-.32);scarf.G.visible=false;CAST.forEach((s,i)=>{if(s!==mayor)s.face(natural(t,i)?'blink':'flat')});KAI.face('worry');
  look(mix(1.8,-1.8,k),3.3,-20.5,mix(1,-1.2,k),5.0,-10,58);keyL(0,9,-21,0,4.4,-10,85);
 }else if(t<CHEER){// the sign flickers: twelve
  const k=S2(t,A('e2'),CHEER);setLamps(0xbcd2ff,.9);crowd(t,-.35);scarf.G.visible=false;const fl=t<ON12?(h(Math.floor(t*14))>.7?1:0):(t<ON12+.3&&h(Math.floor(t*30))>.5?0:1);setSign(12,0,0,fl);
  look(mix(-2,-1,k),mix(8.6,7.6,k),mix(-6,-4,k),SX,mix(10.8,11.2,k),SZ,mix(42,46,k),mix(.04,0,k));
 }else if(t<A('e3')){// everybody cheered
  const k=S2(t,CHEER,A('e3'));setLamps(0xbcd2ff,.9);setSign(12,0);crowd(t,-.1);scarf.G.visible=false;CAST.forEach((s,i)=>{if(s===mayor)return;s.face('cheer');if(![pony,baker,teen,BEN].includes(s))cheer(s,t,1,i)});KAI.face('happy');
  look(mix(-2,1.5,k),mix(3.6,4.2,k),-20.5,mix(-1,1,k),5.2,-10,60);keyL(0,9,-21,0,4.4,-10,85);
 }else if(t<A('f1')){// but I was still here
  const k=S2(t,A('e3'),A('f1'));setLamps(0xbcd2ff,.9);[[old,-6,7],[baker,-3,9],[pony,4,8],[teen,6.5,10],[farm,1,11]].forEach(([s,x,z],i)=>{idle(s,t+i);walk(s,t+i*.3,1,8);place(s,x+i*.2*k,z+k*2.2,0)});idle(KAI,t);idle(BEN,t);place(KAI,-1.9,1.6,Math.PI+.25);place(BEN,1.9,2.4,Math.PI-.2);
  KAI.face(t<A('e3')+.9?'worry':'sideL');BEN.face(natural(t,.4)?'blink':'smirk');look(mix(-.3,.2,k),mix(4.8,4.6,k),mix(-9.4,-8,k),0,4.2,1.8,60);keyL(0,8,-8,0,4,1.6,80);
 }else if(t<A('f2')){// I counted the houses
  const k=S2(t,A('f1'),A('f2'));setLamps(0xbcd2ff,.8);houses[DK].on(0);setSign(12,0);moon.intensity=2.0;th.intensity=1.2;const a=mix(Math.PI+.45,Math.PI-.35,k);look(Math.sin(a)*mix(14,11,k),mix(70,64,k),-2+Math.cos(a)*mix(14,11,k),0,0,-2,64);post.push(()=>tags(t,A('f1')+.35,.17));
 }else if(t<A('f3')){// two plates on the table
  sc=KI;const k=S2(t,A('f2'),A('f3'));look(mix(-.6,.2,k),mix(6.4,5.6,k),mix(6.5,3.8,k),0,3,-1.2,52);
 }else{// nobody could remember who lived there
  sc=KI;const k=S2(t,A('f3'),TL.total);look(mix(1.2,2.5,sm(0,.7,k)),mix(5.8,6.1,k),mix(2.5,-1.9,sm(0,.75,k))+Math.sin(t*1.3)*.08,2.6,6.1,-5.9,mix(52,44,k),Math.sin(t*.9)*.03);kfk.intensity=4+(h(Math.floor(t*10))>.93?6:0);if(t>FIN)post.push(()=>dark(.62*sm(FIN,FIN+.3,t)));
 }
