// ---- YouTube Short timeline
const FLIP1=.38,FLIP2=A('a3')+.55,SLAM=A('b1')+.42,MEM=A('c1')+.8,NOTREE=E('c3')-.25,CARD=A('c4')+.85,VOID=A('c4')+1.32,GRAB=A('d1')+.55,ON12=A('e1')+1.05,FIN=E('e3')+.35;
const FLASH=[FLIP1,FLIP2,SLAM,VOID];
const END={t:FIN,lines:[['WHO IS','#fff'],['MISSING?','#ff3b30'],['FOLLOW FOR MORE','#ffd91a',54]]};
window.TOTAL=TL.total;
window.frame=t=>{let sc=TN,blur=0,black=0;const post=[];resetAll(t);
 if(t<.95){// HOOK: the sign flips to 13
  const k=t/.95;setSign(t<FLIP1?12:13,t>=FLIP1,t>FLIP1-.06&&t<FLIP1+.14?1:0);if(t>FLIP1)redNight();crowd(t);
  look(mix(-1.8,-.6,k),mix(7.0,7.6,k),mix(-1.5,-4,k),SX,11,SZ,mix(34,29,k),mix(-.05,.02,k));if(t>FLIP1&&t<FLIP1+.3)shake(t,.5);
 }else if(t<A('a2')){// faces looking up at it
  const k=S2(t,.95,A('a2'));setSign(13,1);redNight();crowd(t,-.32);CAST.forEach(s=>s!==mayor&&s.face('up'));KAI.face(natural(t)?'blink':'up');
  look(mix(-3.2,.4,k),3.2,-20.5,mix(-2,.8,k),5.0,-10,58);keyL(0,9,-21,-.5,4.4,-10,90);
 }else if(t<A('a3')){// every other night: warm, calm, 12
  const k=S2(t,A('a2'),A('a3'));crowd(t,-.15);CAST.forEach((s,i)=>s.face(natural(t,i)?'blink':'happy'));CAST.forEach((s,i)=>{if(s!==mayor&&i%2==0)cheer(s,t,.35,i)});
  look(mix(1,3,k),mix(13,11.5,k),mix(7,4.5,k),mix(4,5,k),7.5,-22,58);keyL(0,14,4,0,3,-9,30);
 }else if(t<A('b1')){// tonight: 13
  const k=S2(t,A('a3'),A('b1'));crowd(t,-.35);setSign(t<FLIP2?12:13,t>=FLIP2,t>FLIP2-.08&&t<FLIP2+.16?1:0);if(t>FLIP2){rimR.intensity=12}
  look(mix(SX-1.6,SX-.4,k),mix(10,11,k),mix(SZ+16,SZ+12,sm(0,1,k)),SX,11.2,SZ,mix(56,50,k),mix(.05,-.02,k));if(t>FLIP2&&t<FLIP2+.3)shake(t,.35);
 }else if(t<A('b2')){// the gates lock
  const k=S2(t,A('b1'),A('b2'));setSign(13,1);crowd(t,0);gateAt(sm(SLAM-.22,SLAM,t));if(t>SLAM)redNight();CAST.forEach(s=>s.face('fear'));
  look(-2.4,4.4,mix(-12.5,-13.6,k),0,4.2,GZ,56);if(t>SLAM&&t<SLAM+.35)shake(t,.6);
 }else if(t<A('b3')){// one of us isn't real
  const k=S2(t,A('b2'),A('b3'));setSign(13,1);redNight();crowd(t,0);mayor.G.visible=false;CAST.forEach((s,i)=>{s.head.rotation.y=Math.sin(t*2.2+i*1.7)*.45;s.face(Math.sin(t*2.2+i*1.7)>0?'sideR':'sideL')});KAI.head.rotation.y=Math.sin(t*1.6)*.3;KAI.face(KAI.head.rotation.y>0?'sideR':'sideL');
  look(mix(-6.2,-1.4,sm(0,1,k)),4.9,-16.8,mix(-6,-1.5,sm(0,1,k)),4.6,-11,56);keyL(-3,9,-21,-3,4.5,-11,90);
 }else if(t<A('c1')){// everyone shares a memory
  const k=S2(t,A('b3'),A('c1'));setSign(13,1);redNight();ring(t);RING.forEach(s=>s.face('worry'));mayor.aR.rotation.set(0,0,-2.3*sm(A('b3'),A('b3')+.4,t));
  const a=mix(-.35,.25,k);look(Math.sin(a)*13,mix(17,15.5,k),-3+Math.cos(a)*13,0,1.5,-3,50);keyL(0,16,8,0,2,-3,50);
 }else if(t<MEM){// Kai: easy
  setSign(13,1);redNight();ring(t);KAI.face(natural(t)?'blink':'happy');front(KAI,6.4,44,.6,.5);
 }else if(t<A('c2')){// treehouse memory
  sc=TR;const k=S2(t,MEM,A('c2'));tk.G.position.set(1.4,.2,1.2);tb.G.position.set(-1.6,.2,1.4);tk.aR.rotation.set(0,0,-2.4+Math.sin(t*8)*.25);tb.aL.rotation.set(0,0,2.3+Math.sin(t*8+1)*.25);tk.face(natural(t)?'blink':'happy');
  look(mix(5,4,k),mix(11,11.3,k),mix(12.5,11,k),0,mix(10.6,10.8,k),0,52);post.push(()=>sepia(1));
 }else if(t<A('c3')){// Benji goes quiet
  setSign(13,1);redNight();ring(t);const q=A('c2')+.45;BEN.face(t<q?'happy':natural(t)?'blink':'sideR');if(t>q)BEN.head.rotation.y=.2*sm(q,q+.4,t);front(BEN,mix(6.2,5.6,S2(t,A('c2'),A('c3'))),44,-.4,.35);
 }else if(t<NOTREE){// no trees: the memory falls apart
  sc=TR;const k=S2(t,A('c3'),NOTREE);treeK(k*1.15);tk.G.position.set(1.4,.2,1.2);tb.G.position.set(-1.6,.2,1.4);tk.face('flat');tb.face('flat');
  look(4,11.3,11,0,mix(10.8,10,k),0,mix(52,56,k));post.push(()=>{sepia(1-k*.6);glitch(t,k*k*1.2)});
 }else if(t<A('c4')){// the real town: bare hills, no trees
  const k=S2(t,NOTREE,A('c4'));setSign(13,1);redNight();crowd(t);look(mix(-6,6,k),46,mix(34,30,k),0,0,-6,52);moon.intensity=2.2;th.intensity=1.3;
 }else if(t<A('d1')){// no yesterday
  const k=S2(t,A('c4'),A('d1'));setSign(13,1);redNight();ring(t,6.4,{back:(s,i)=>s===KAI||s===BEN?0:2.4*sm(VOID,VOID+.9,t)});mayor.G.visible=false;KAI.face(t<VOID?'worry':'fear');
  if(t>VOID){const g=h(Math.floor(t*20))>.6;KAI.G.position.x+=g?(h(t*33)-.5)*.35:0;KAI.G.position.y+=g?.12:0}
  front(KAI,mix(6.6,6,k),46,.4,.5,4.95);post.push(()=>{memCard(t,CARD,540,470,'static','YESTERDAY',-.05,sm(VOID,VOID+.15,t));if(t>VOID)glitch(t,.5+.5*(h(Math.floor(t*12))>.6))});
 }else if(t<A('d2')){// Benji grabs my hand
  const k=S2(t,A('d1'),A('d2'));setSign(13,1);redNight();ring(t,9);mayor.G.visible=false;KAI.G.visible=BEN.G.visible=true;idle(KAI,t);idle(BEN,t);place(KAI,-1.9,1.6,Math.PI);place(BEN,1.9,2.4,Math.PI);
  const g=sm(GRAB-.25,GRAB,t),m=V(0,2.35,2.0);armTo(KAI,KAI.aR,m,g*.9);armTo(BEN,BEN.aL,m,g);KAI.face('fear');BEN.face('brave');if(g>.5)KAI.head.rotation.y=-.35;
  look(mix(-.6,0,k),mix(4.6,4.3,k),mix(-9.2,-8.4,k),0,3.7,1.6,60);keyL(0,8,-8,0,4,1.6,85);if(t>GRAB&&t<GRAB+.2)shake(t,.2);
 }else if(t<A('e1')){// he's right. I was there.
  const k=S2(t,A('d2'),A('e1'));setSign(13,1);redNight();ring(t);BEN.face(natural(t)?'blink':'brave');mayor.aR.rotation.set(0,0,-2.3*(1-sm(A('d2')+.6,E('d2'),t)));front(BEN,mix(5.6,5,k),44,.7,.1);
 }else if(t<A('e2')){// the next night: twelve
  const k=S2(t,A('e1'),A('e2'));crowd(t,-.35);scarf.G.visible=false;setLamps(0xbcd2ff,.9);const fl=t<ON12?(h(Math.floor(t*14))>.7?1:0):(t<ON12+.3&&h(Math.floor(t*30))>.5?0:1);setSign(12,0,0,fl);
  look(mix(-2,-1,k),mix(8.6,7.6,k),mix(-6,-4,k),SX,mix(10.8,11.2,k),SZ,mix(42,46,k),mix(.04,0,k));
 }else if(t<A('e3')){// still here
  const k=S2(t,A('e2'),A('e3'));setLamps(0xbcd2ff,.9);[[old,-6,7],[baker,-3,9],[pony,4,8],[teen,6.5,10],[farm,1,11]].forEach(([s,x,z],i)=>{idle(s,t+i);walk(s,t+i*.3,1,8);place(s,x+i*.2*k,z+k*2.2,0)});idle(KAI,t);idle(BEN,t);place(KAI,-1.9,1.6,Math.PI+.25);place(BEN,1.9,2.4,Math.PI-.2);
  KAI.face(t<A('e2')+.9?'worry':'sideL');BEN.face(natural(t,.4)?'blink':'smirk');look(mix(-.3,.2,k),mix(4.8,4.6,k),mix(-9.4,-8,k),0,4.2,1.8,60);keyL(0,8,-8,0,4,1.6,80);
 }else{// one house is dark. who's missing?
  const k=S2(t,A('e3'),TL.total);setLamps(0xbcd2ff,.8);houses[DK].on(0);th.intensity=.45;moon.intensity=.5;const H_=houses[DK],dx=-H_.x/18.5,dz=-H_.z/18.5;const d=mix(19,7.5,sm(0,1,k));
  look(H_.x+dx*d+dz*1.5,mix(5,4,k),H_.z+dz*d-dx*1.5,H_.x,3.4,H_.z,52);keyL(H_.x+dx*8,8,H_.z+dz*8,H_.x,3,H_.z,12);if(t>FIN)post.push(()=>dark(.72*sm(FIN,FIN+.3,t)));
 }
