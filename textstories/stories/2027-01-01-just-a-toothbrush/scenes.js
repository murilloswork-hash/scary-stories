window.VIG='rgba(20,6,26,.5)';window.MOVE={two:'in',sleep:'left'};
const R=t=>Math.abs(Math.sin(t*12.9898)*43758.5)%1,B=60/BPM;
const lg=(a,b,y=1900,m)=>{const g=x.createLinearGradient(0,0,0,y);g.addColorStop(0,a);if(m)g.addColorStop(.55,m);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(-1500,-1500,5200,5200)};
const glow=(a,b,r,c,al)=>{const g=x.createRadialGradient(a,b,6,a,b,r);g.addColorStop(0,`rgba(${c},${cl(al)})`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(a-r,b-r,2*r,2*r)};
const line=(p,c,w)=>{x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.strokeStyle=c;x.lineWidth=w;x.lineCap='round';x.lineJoin='round';x.stroke()};
const poly=(p,f,w=11)=>{x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.closePath();x.fillStyle=f;x.fill();x.strokeStyle=INK;x.lineWidth=w;x.lineJoin='round';x.stroke()};
const at=(X,Y,s,f,r=0)=>{x.save();x.translate(X,Y);x.rotate(r);x.scale(s,s);f();x.restore()};
const P=t=>Math.exp(-((t*BPM/60)%1)*3.2),ease=(a,b,e)=>ez((e-a)/(b-a));
function bod(t,Q,X,Y,s,o={}){const c=Math.cos(o.rot||0),n=Math.sin(o.rot||0),H=p=>{if(!p)return 0;const a=(p[0]-X)/s,b=(p[1]-Y)/s;return[540+a*c+b*n,1345-a*n+b*c]};x.save();x.translate(X,Y);x.rotate(o.rot||0);x.scale(s,s);x.translate(-540,-1345);
 if(o.long){rr(402,1390,276,1500,30,Q.legs||'#2b3050',INK,11);line([[540,1530],[540,2900]],INK,9)}
 if(o.pre)o.pre();kid(t,'bed',{...Q,noglow:1,lip:o.who?lip(NOW,o.who):0,seat:'x',hands:'free',L:H(o.l),R:H(o.r),feel:o.feel,nb:o.nb,look:o.look,lookY:o.lookY,tear:o.tear,droop:o.droop,held:o.held},540);x.restore()}
const YOU=CAST.You,TES=CAST.Tess,SOL=CAST.Sol,PINK='#ff6f9f',GRN='#4fb765',YEL='#ffc21f',BLU='#3f78e8';
const YP={...YOU,top:'#e9dcc2',dk:'#bda985',fit:'jacket',in:'#7a4a5e'},YT=YOU;
// ---- props
// toothbrush: X,Y = the head, handle runs down (+y); r turns it
function brush(X,Y,s,r,col,o={}){at(X,Y,s,()=>{const w=o.w||0;for(let i=0;i<5;i++)rr(-72+(o.worn?(i%2?-10:8):0),-46+i*20,54,20,4,i%2?'#fff':o.tip||'#bfe6ff',INK,5);
 x.beginPath();x.moveTo(-22,-56);x.quadraticCurveTo(26,-64,26,-20);x.lineTo(22,70);x.quadraticCurveTo(20,120,30,170);x.lineTo(34,430);x.quadraticCurveTo(32,470,0,470);x.quadraticCurveTo(-32,470,-34,430);x.lineTo(-30,170);x.quadraticCurveTo(-20,120,-22,60);x.closePath();x.fillStyle=col;x.fill();x.strokeStyle=INK;x.lineWidth=10;x.lineJoin='round';x.stroke();
 line([[14,190],[16,410]],'rgba(255,255,255,.45)',9);if(o.name){x.save();x.translate(-3,o.nx||272);x.rotate(1.5708);txt(o.name,0,2,o.ns||54,INK,'center',800);x.restore()}
 if(o.foam)for(let i=0;i<7;i++)el(-62-R(i)*26,-40+i*16,15+R(i+4)*10,14+R(i+4)*10,'#fff',INK,4);
 if(w)for(let i=0;i<3;i++){const k=(NOW*.8+i/3)%1;x.globalAlpha=1-k;el(-50+i*30,60+k*150,8,12,'#c6ecff',INK,4)}x.globalAlpha=1},r)}
const star=(X,Y,s)=>{if(s<=.02)return;at(X,Y,s,()=>{x.beginPath();for(let i=0;i<8;i++){const a=i*.7854,r=i%2?13:60;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.closePath();x.fillStyle='#fff';x.fill();x.strokeStyle='#ffd84a';x.lineWidth=6;x.stroke()})};
// sneaker from the side, toe left, sole at Y
function shoe(X,Y,s,o={}){at(X,Y,s,()=>{const c=o.c||'#fbfbff';x.beginPath();x.moveTo(-292,-50);x.bezierCurveTo(-318,-150,-240,-176,-170,-186);x.bezierCurveTo(-100,-200,-50,-262,-6,-318);x.quadraticCurveTo(40,-352,74,-316);x.quadraticCurveTo(100,-250,170,-262);x.quadraticCurveTo(220,-272,246,-324);x.quadraticCurveTo(290,-330,288,-250);x.quadraticCurveTo(284,-150,296,-50);x.closePath();x.fillStyle=c;x.fill();x.save();x.clip();
  x.fillStyle=o.ac||'#b7a4e6';x.beginPath();x.moveTo(196,-350);x.lineTo(320,-350);x.lineTo(320,-40);x.lineTo(226,-40);x.quadraticCurveTo(190,-170,196,-350);x.fill();x.strokeStyle=INK;x.lineWidth=7;x.stroke();x.beginPath();x.moveTo(-170,-190);x.quadraticCurveTo(-120,-120,-150,-40);x.stroke();
  x.beginPath();x.moveTo(-96,-70);x.quadraticCurveTo(40,-90,130,-190);x.lineTo(176,-170);x.quadraticCurveTo(70,-50,-96,-70);x.closePath();x.fillStyle=o.ac||'#b7a4e6';x.fill();x.stroke();
  if(o.dirt>0){x.globalAlpha=o.dirt;for(let i=0;i<13;i++)el(-250+R(i+2)*400,-70-R(i+9)*120,18+R(i)*36,13+R(i+5)*22,'#8a6440');x.globalAlpha=1}x.fillStyle='rgba(60,40,100,.10)';x.beginPath();x.ellipse(60,-20,320,60,0,0,7);x.fill();x.restore();
  x.beginPath();x.moveTo(-292,-50);x.bezierCurveTo(-318,-150,-240,-176,-170,-186);x.bezierCurveTo(-100,-200,-50,-262,-6,-318);x.quadraticCurveTo(40,-352,74,-316);x.quadraticCurveTo(100,-250,170,-262);x.quadraticCurveTo(220,-272,246,-324);x.quadraticCurveTo(290,-330,288,-250);x.quadraticCurveTo(284,-150,296,-50);x.strokeStyle=INK;x.lineWidth=12;x.lineJoin='round';x.stroke();
  for(let i=0;i<4;i++){const a=-128+i*36,b=-184-i*34;line([[a,b],[a+62,b+30]],INK,20);line([[a,b],[a+62,b+30]],'#fff',10)}
  rr(-312,-62,622,64,30,'#fff',INK,12);line([[-280,-28],[280,-28]],o.dirt>0?'#a98a66':'#d5cdea',8);
  if(o.sh)for(const[a,b,p]of[[-250,-210,0],[120,-112,.33],[330,-90,.66]])star(a,b,o.sh*Math.max(0,Math.sin((NOW*BPM/60/2+p)*6.283)))})}
const suds=(t,X,Y,n,w,h,s=1)=>{for(let i=0;i<n;i++){const r=(16+R(i+1)*26)*s*(1+.1*Math.sin(t*6+i));el(X+(R(i+3)-.5)*w,Y+(R(i+8)-.5)*h,r,r,'#fff',INK,5);el(X+(R(i+3)-.5)*w-r*.3,Y+(R(i+8)-.5)*h-r*.3,r*.22,r*.22,'#d5ecff')}};
const bubbles=(t,n,X,Y)=>{for(let i=0;i<n;i++){const k=(t*.35+R(i))%1,r=9+R(i+6)*17;x.globalAlpha=.9*(1-k);el(X+(R(i+2)-.5)*420+Math.sin(t*2+i)*18,Y-k*460,r,r,'rgba(225,240,255,.35)','#fff',4)}x.globalAlpha=1};
// cactus spikes: f(i) gives 0 hidden to 1 out; drop(i) 0 on, to 1 fallen. Drawn in body space
const SPK=(()=>{const o=[];for(let i=0;i<11;i++){const a=-2.95+i*.276;o.push([540+Math.cos(a)*262,842+Math.sin(a)*232,a])}for(const q of[-1,1])for(let i=0;i<4;i++)o.push([540+q*(118+i*13),1062+i*28,q>0?-.9+i*.3:-2.24-i*.3]);return o})();
const spikes=(f,drop)=>()=>SPK.forEach(([X,Y,a],i)=>{const k=f(i),d=drop?drop(i):0;if(k<=.01||d>=1)return;x.save();x.globalAlpha=d>.8?(1-d)*5:1;at(X+Math.cos(a)*d*90,Y+d*d*900-Math.sin(d*3)*50,1,()=>poly([[-34,-25],[78*k,0],[-34,25]],'#f7f0c4',9),a+d*5*(i%2?1:-1));x.restore()});
const needles=f=>()=>{for(const[a,b]of[[-88,1190],[84,1230],[-64,1300],[70,1350],[0,1260]]){const k=f(0);if(k>.1)for(const q of[-1,0,1])line([[540+a,b],[540+a+q*20*k,b-26*k]],'#f7f0c4',7)}};
// arm and fingers for close-ups (tips at X,Y, coming from the top right)
function arm(a,b,Q,sl){const w=(c,k,p)=>{x.beginPath();x.moveTo(...p);x.lineTo(...b);x.strokeStyle=c;x.lineWidth=k;x.lineCap='butt';x.stroke()};line([a,b],INK,150);line([a,b],Q.sk,130);const L=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L],q=d=>[a[0]+u[0]*d,a[1]+u[1]*d];w(INK,212,q(150));w(sl,190,q(161));w('rgba(0,0,0,.16)',190,q(161));w(INK,190,q(210));w(sl,190,q(218))}
function pinch(X,Y,q,Q,sl,s=1){at(X,Y,1,()=>{x.scale(q*s,s);arm([130,-10],[960,-440],Q,sl);for(const[a,b]of[[96,64],[60,46]]){line([[150,20],[a,b]],INK,62);line([[150,20],[a,b]],Q.sk,44)}line([[140,-50],[60,-74],[14,-22]],INK,60);line([[140,-50],[60,-74],[14,-22]],Q.sk,42);line([[150,10],[70,40],[16,20]],INK,60);line([[150,10],[70,40],[16,20]],Q.sk,42);line([[140,-16],[170,-30]],Q.sk,124)})}
// ---- places
// the shoe room: shelves of spotless white sneakers, a bench, a lamp, a door on the right
function den(t,o={}){lg('#2c1a4a','#7a3f6e',1500,'#54306a');for(let i=0;i<9;i++)rr(-40+i*135,-300,66,1700,0,'rgba(255,255,255,.035)');
 for(let r=0;r<3;r++){const y=470+r*225;for(let i=0;i<4;i++)shoe(105+i*205,y,.28,{ac:['#b7a4e6','#f0a6b8','#9fd0c0','#f3cf8a'][(i+r)%4]});rr(-40,y,880,26,8,'#c98a55',INK,9)}
 glow(540,420,620,'255,205,140',.28+.1*P(t));if(!o.nodoor)door(t,o.open||0)}
function door(t,k){rr(880,360,420,1000,10,'#5a2f52',INK,13);if(k)rr(906,386,400,980,6,'#ffdcae',INK,9);else{rr(906,386,400,980,6,'#a8627e',INK,10);rr(950,440,260,360,8,'#96526e',INK,8);rr(950,850,260,420,8,'#96526e',INK,8);el(940,850,18,18,'#ffd27a',INK,7)}}
const bench=(Y=1290)=>{rr(-300,Y,1700,900,16,'#b9744a',INK,13);for(let i=0;i<4;i++)line([[-200,Y+70+i*90],[1300,Y+80+i*90]],'rgba(70,25,20,.16)',8)};
// him at the bench, scrubbing on the beat
function scrubber(t,o){const a=o.stop?0:Math.sin(t*BPM/60*6.283),v=o.hard||1,hx=322+a*46*v,hy=1142+Math.abs(a)*6,r=-1.86,tl=[hx-Math.sin(r)*400*.95,hy+Math.cos(r)*400*.95];
 bod(t,o.P||YOU,560,1318,1.0,{feel:o.feel,lookY:o.lookY??12,look:o.look??-6,nb:1,tear:o.tear,who:o.who,droop:(o.droop||0)+(o.stop?0:.12*Math.abs(a)),l:[215,1190],r:tl,pre:o.pre,held:o.held});bench();
 shoe(440,1300,.76,{dirt:o.dirt||0,sh:o.sh||0});el(222,1196,34,34,YOU.sk,INK,10);
 if(o.foam!==0){suds(t,345,1186,9,190,56,.72);if(!o.stop)bubbles(t,9,300,1130)}
 brush(hx,hy,.95,r,o.col,{name:o.name,foam:1,worn:o.worn,ns:58});el(tl[0],tl[1],36,36,YOU.sk,INK,10);
 if(o.jar)brush(918,930,.68,-.14,PINK,{name:'TESS',ns:60});rr(870,1200,150,100,16,'#8fd0e8',INK,10);suds(t,955,1196,6,120,30,.7)}
// bathroom wall and shelf
function bath(t,o={}){lg(...(o.past?['#b5654a','#f0b57a',1700]:o.day?['#6fb0c0','#d8efe2',1700]:['#2f5f78','#5f9a9a',1700]));for(let i=-3;i<14;i++)for(let j=-3;j<13;j++)rr(i*124,j*124,116,116,10,`rgba(255,255,255,${.06+.05*R(i*7+j)})`);glow(760,420,700,o.past?'255,225,150':'255,245,215',.45)}
const ledge=(Y,c='#f3ead8')=>{rr(-300,Y,1700,1300,20,c,INK,13);rr(-300,Y,1700,46,20,'#fffaf0',INK,10)};
function cup(X,Y,s,bs,o={}){at(X,Y,s,()=>{for(const b of bs)if(b){x.save();x.globalAlpha=b.al??1;const r=b.r,L=440;brush(b.X+Math.sin(r)*L,-30-Math.cos(r)*L+(b.dy||0),1,r,b.c,{nx:308,...b});x.restore()}
 x.beginPath();x.moveTo(-150,-260);x.lineTo(150,-260);x.lineTo(128,0);x.lineTo(-128,0);x.closePath();x.fillStyle=o.past?'rgba(255,240,220,.62)':'rgba(225,246,255,.62)';x.fill();x.strokeStyle=INK;x.lineWidth=12;x.lineJoin='round';x.stroke();line([[-112,-220],[-98,-50]],'rgba(255,255,255,.9)',14);rr(-166,-280,332,36,18,'rgba(255,255,255,.75)',INK,10)})}
const TAG=(s,X=540)=>{x.save();x.translate(X-540,0);x.font='800 42px Inter';const w=x.measureText(s).width+60;rr(540-w/2,262,w,74,37,'#fff3dc',INK,8);txt(s,540,301,42,'#7a3a3a','center',800);x.restore()};
function mirror(f){rr(120,330,840,960,60,'#f2c46a',INK,14);x.save();x.beginPath();x.roundRect(152,362,776,896,40);x.clip();f();x.globalAlpha=.16;x.fillStyle='#fff';x.beginPath();x.moveTo(230,300);x.lineTo(380,300);x.lineTo(160,900);x.lineTo(40,900);x.fill();x.beginPath();x.moveTo(430,300);x.lineTo(480,300);x.lineTo(220,1000);x.lineTo(170,1000);x.fill();x.restore();rr(152,362,776,896,40,null,INK,10)}
const tulip=(X,Y,s,r)=>at(X,Y,s,()=>{for(const[a,b,q]of[[-70,-210,-.3],[0,-250,0],[70,-210,.3]]){line([[0,40],[a,b]],INK,20);line([[0,40],[a,b]],'#5fae62',10);at(a,b,1,()=>{poly([[-34,-52],[-14,-26],[0,-60],[14,-26],[34,-52],[32,10],[0,30],[-32,10]],PINK,8)},q)}poly([[-80,-100],[80,-100],[22,70],[-22,70]],'#f6e3c0',9);line([[-26,40],[26,40]],'#d9446a',12)},r);
// shoebox with a shoe on the label and cash on top
function box(X,Y,s,i,o={}){at(X,Y,s,()=>{const c=['#e58a5a','#8f7fd6','#58b0a8','#e8b84a'][i%4];rr(-170,-150,340,150,8,c,INK,11);rr(-182,-176,364,52,8,c,INK,11);x.fillStyle='rgba(0,0,0,.14)';x.fillRect(-164,-124,328,14);rr(-70,-102,140,80,8,'#fff',INK,7);shoe(0,-34,.19);if(o.cash)for(let k=0;k<3;k++){rr(-96+k*4,-204-k*26,190,28,5,'#7fc98a',INK,7);rr(-20+k*4,-204-k*26,38,28,0,'#fff6e0',INK,6)}})}
function couch(t){lg('#1b1740','#4a3470',1700);rr(650,260,330,420,14,'#2c3f86',INK,13);for(let i=0;i<14;i++)el(670+R(i)*290,280+R(i+5)*240,4,4,'#fff');el(880,370,38,38,'#f8efcf');line([[815,262],[815,678]],INK,10);
 const f=.5+.2*Math.sin(t*5)+.15*Math.sin(t*8.3);glow(250,1500,1100,'130,190,255',.35*f);rr(-120,890,1320,700,110,'#8a4560',INK,14);rr(-160,1060,190,700,80,'#763a52',INK,13);rr(1050,1060,190,700,80,'#763a52',INK,13)}
// little sofa person: Sol asleep, head tilted onto him
const Z2=(t,X,Y)=>{for(let i=0;i<3;i++){const k=(t*.4+i/3)%1;x.globalAlpha=Math.sin(k*3.14);txt('z',X+k*80+Math.sin(k*6)*14,Y-k*190,44+k*46,'#fff','center',800)}x.globalAlpha=1};
const ALL=()=>1;
window.SC={
hook:(t,u,t0)=>{const e=t-t0,k=ease(1.0,2.1,e);cam(1.75-.72*k,455+85*k,1085-225*k,()=>{den(t);scrubber(t,{col:PINK,name:'TESS',dirt:1-.55*u,feel:FEELS.guard,hard:1.25})})},
jobs:(t,u,t0)=>{const e=t-t0,i=Math.min(1,Math.floor(e/(2*B)+.001)),q=e-i*2*B;
 if(i==0)return cam(1.02+.07*ez(q/1.43),540,900,()=>{den(t,{nodoor:1});bench(1260);const k=ease(.05,.45,q);
  for(const[a,b,r]of[[-70,-380,-.2],[10,-420,.05],[78,-370,.25],[-20,-350,-.06]])at(540+a*.9,1250+b*1.25,1.15,()=>{rr(-9,0,18,230,4,'#b9c0d6',INK,8);rr(-30,-16,60,24,8,'#dfe4f2',INK,8)},r);
  if(q<.45)at(650,560+280*k,1.1,()=>{rr(-9,0,18,200,4,'#b9c0d6',INK,8);rr(-30,-16,60,24,8,'#dfe4f2',INK,8)},.3*k);
  x.beginPath();x.arc(770,1060,92,-1.5,1.5);x.strokeStyle=INK;x.lineWidth=60;x.stroke();x.strokeStyle=PINK;x.lineWidth=38;x.stroke();rr(330,890,430,380,46,PINK,INK,14);rr(330,880,430,44,22,'#ff9cbd',INK,11);txt('TESS’S',545,1030,76,'#fff','center',800);txt('MUG',545,1120,76,'#fff','center',800);
  pinch(665,540-190*ease(.2,.6,q),1,YOU,YOU.top,1)});
 if(i==1)return cam(1.05+.06*ez(q/1.43),540,960,()=>{lg('#54306a','#8a4a6e',1300);rr(-300,1290,1700,900,0,'#9a5f48',INK,12);for(let j=0;j<5;j++)line([[-100+j*300,1300],[-240+j*330,1900]],'rgba(60,20,20,.2)',8);
  const k=1-Math.pow(1-cl(q/.28),1),dy=-170*(1-k);// the frame lies flat under the table leg
  at(540,1180,1,()=>{rr(-330,-210,660,420,16,'#f2c46a',INK,14);x.save();x.beginPath();x.rect(-292,-172,584,344);x.clip();x.translate(-540,-900);glowbg();bod(1,YP,400,1235,.72,{feel:FEELS.happy,look:10});bod(1.4,TES,690,1235,.7,{feel:FEELS.joy,look:-10});x.restore();rr(-292,-172,584,344,0,null,INK,9);
   if(k>=1){for(const p of[[[20,-60],[-90,-120],[-180,-160]],[[20,-60],[90,20],[60,110],[120,170]],[[20,-60],[170,-90],[290,-60]],[[20,-60],[-70,30],[-200,70],[-290,60]]])line(p,'#fff',7)}},-.04);
  rr(486,-300+dy,140,1410,16,'#c98a55',INK,14);line([[590,-200],[590,1060+dy]],'rgba(70,25,20,.2)',14);rr(-200,330+dy,1500,110,20,'#d99a62',INK,14);shoe(260,332+dy,.5);shoe(860,332+dy,.5,{ac:'#f0a6b8'})});},
home:(t,u,t0)=>{const e=t-t0,k=ease(0,.9,e),b=Math.abs(Math.sin(t*6))*16*(1-k);cam(1.0+.14*ease(1.6,3.5,e),540,900,()=>{lg('#a8553f','#f4b978',1600);for(let i=0;i<9;i++)rr(-40+i*135,-300,66,1700,0,'rgba(255,255,255,.06)');rr(90,330,430,1100,10,'#6a3030',INK,13);rr(116,356,378,1080,4,'#ffd9a0',INK,9);glow(300,800,420,'255,240,190',.7);rr(740,420,320,960,10,'#6a3030',INK,13);rr(764,444,272,940,4,'#d98a5e',INK,9);rr(802,500,196,300,8,'#c4764c',INK,7);el(792,900,15,15,'#ffd27a',INK,6);
  at(630,490,1.2,()=>{rr(-72,-96,144,182,8,'#fff3dc',INK,10);rr(-56,-80,112,112,4,'#9fd0e8',INK,6);avatar(-24,-18,33,YP,'#9fd0e8','laugh');avatar(28,-18,33,CAST.Jay,'#9fd0e8','laugh');txt('me + jay',0,58,27,'#5a3a30','center',800)},.05);
  // light under the other door
  glow(900,1372,210,'255,240,170',.5+.3*Math.sin(t*3));rr(768,1366,264,18,4,'#fff3b8');rr(-300,1385,1700,900,0,'#8a4a3a',INK,12);
  bod(t,YP,300+180*k,1340-b,.98,{long:1,feel:feel(e,[[0,'joy'],[1.9,'joy'],[2.7,'soft'],[3.3,'calm']]),look:13*ease(1.9,2.4,e),lookY:2,l:[115+180*k,1225-b],r:[640+k*40,1175-b],nb:1});
  at(115+180*k,1245-b,1,()=>{rr(-34,-26,68,40,10,null,INK,22);rr(-130,6,260,170,26,'#58b0a8',INK,12);line([[-66,26],[-66,160]],'rgba(0,0,0,.2)',9);line([[66,26],[66,160]],'rgba(0,0,0,.2)',9)});el(115+180*k,1227-b,32,32,YOU.sk,INK,9);
  tulip(660+40*k,1140-b,.86,.12+Math.sin(t*6)*.05*(1-k));el(642+k*40,1176-b,32,32,YOU.sk,INK,9)});if(e<3.3)TAG('last spring',250)},
two:(t,u,t0)=>{const e=t-t0;cam(1.22,505-20*u,880,()=>{bath(t,{past:1});ledge(1330);cup(390,1350,1.15,[{X:-20,r:-.17,c:GRN,name:'YOU'},{X:30,r:.10,c:PINK,name:'TESS'}],{past:1})});if(e>.25)TAG('last spring')},
three:(t,u,t0)=>{const e=t-t0;if(e<2.14){const k=1-Math.pow(1-cl(e/.34),3),w=Math.exp(-e*3)*Math.sin(e*22)*.07;cam(1.22-.24*k,485+65*k,880,()=>{bath(t,{past:1});glow(760,800,520,'255,255,255',.5*Math.exp(-e*3));ledge(1330);cup(390+60*k,1350,1.15,[{X:-56,r:-.24,c:GRN,name:'YOU'},{X:52,r:.30+w,c:BLU,name:'JAY',w:1,tip:'#ffe08a'},{X:0,r:.06,c:PINK,name:'TESS'}],{past:1});el(840,1392,70,14,'rgba(120,190,230,.65)')});TAG('last spring');return}
 const q=e-2.14;cam(1.0+.16*ez(q/2.8),540,860,()=>{bath(t,{past:1});mirror(()=>{lg('#8f4c3c','#d99564',1300);rr(620,420,330,1000,8,'#ffdca0',INK,11);
   bod(t+1,{...TES,fit:'tee',top:'#fff1e4',dk:'#dcc4b0'},755,1230,.62,{long:1,feel:feel(q,[[0,'stun'],[.5,'stun'],[1.2,'hurt'],[2.2,'shut']]),look:-10+24*ease(.6,1.1,q),lookY:10*ease(.6,1.1,q),l:[690,1180],r:[820,1180],nb:1});
   const d=ease(1.45,1.9,q);bod(t,YP,395,1340,.98,{l:[255,1330],r:[548,1215],feel:feel(q,[[0,'stun'],[.7,'stun'],[2.0,'hurt']]),look:12*(1-ease(1.2,1.8,q)),lookY:9*ease(1.2,1.8,q),nb:1,tear:q>1.7?1:0});tulip(560,1180+420*d*d,.8,.15+d*.9);el(548,1215,31,31,YOU.sk,INK,10)});ledge(1340)})},
chorus:(t,u,t0)=>{const e=t-t0;if(e<2.95){const k=cl((e-.72)/1.95);cam(1.0+.05*u,540,900,()=>{
  bath(t,{past:1});mirror(()=>{lg('#c4704e','#ffd08f',1300);const a=Math.sin(t*BPM/60*6.283)*16;bod(t,YP,345,1340,.86,{feel:FEELS.happy,look:11,r:[486,1102],rot:.05});bod(t+.5,TES,725,1340,.84,{feel:FEELS.joy,look:-11,l:[610,1158],rot:-.05});
   for(const[X,c,Q,d,V]of[[378+a*.7,GRN,YP,1,1022],[718-a*.7,PINK,TES,-1,1078]]){suds(t,X-d*14,V+14,4,46,22,.45);brush(X,V,.42,d>0?-.95:.95,c,{foam:0});const hx=X+d*135*.8,hy=V+.58*330*.42;el(hx,hy,30,30,Q.sk,INK,9)}});
  // a giant toothbrush wipes the memory off the screen
  const pts=[[1150,330],[-60,470],[1140,760],[-60,990],[1140,1260],[-60,1500],[1150,1720]],N=pts.length-1,f=k*N,path=[pts[0]];for(let i=0;i<Math.floor(f);i++)path.push(pts[i+1]);const i=Math.min(N-1,Math.floor(f)),q=Math.min(1,f-i),tip=[pts[i][0]+(pts[i+1][0]-pts[i][0])*q,pts[i][1]+(pts[i+1][1]-pts[i][1])*q];if(k>0){path.push(tip);line(path,INK,442);line(path,'#fff',420);
   for(let j=0;j<150;j++){const w=j/150*N;if(w>f)break;const a=Math.floor(w),b=w-a,X=pts[a][0]+(pts[a+1][0]-pts[a][0])*b,Y=pts[a][1]+(pts[a+1][1]-pts[a][1])*b,r=26+R(j)*40;el(X+(R(j+2)-.5)*90,Y+(j%2?1:-1)*(120+R(j+5)*55),r,r,'#fff','#d9c8ee',5)}}
  if(k>0&&k<1)brush(tip[0]+30,tip[1]-10,1.7,-.5+.12*Math.sin(t*9),PINK,{name:'TESS',ns:58});
  if(k>=1){x.fillStyle=`rgba(255,255,255,${ease(2.6,2.9,e)})`;x.fillRect(-500,-500,2200,3000)}});if(e<.95)TAG('the good part');return}
 const q=e-2.95;cam(1.24-.14*ez(q/2),540,920,()=>{den(t);scrubber(t,{col:PINK,name:'TESS',dirt:0,sh:ease(.6,1.2,q),hard:1.35,feel:feel(q,[[0,'hurt'],[.8,'heavy'],[1.7,'shut']])})});x.fillStyle=`rgba(255,255,255,${1-ease(0,.45,q)})`;x.fillRect(0,0,1080,1920)},
wall:(t,u,t0)=>{const e=t-t0;cam(1.0,540,880,()=>{den(t,{nodoor:1});bod(t,YOU,540,1330,.95,{long:1,l:[400,1290],r:[680,1290],feel:feel(e,[[0,'guard'],[2.2,'guard'],[3.1,'heavy']]),look:0,lookY:4,nb:1});bench(1438);wallup(t,e)})},
sol:(t,u,t0)=>{const e=t-t0;if(e<2.14){const k=ease(.28,.72,e);return cam(1.12+.1*ez(e/2.14),540,800,()=>{den(t,{nodoor:1});
  // his side of the wall, she pulls a box out and looks in
  rr(-200,200,1500,1400,0,'#3a2150');for(let j=0;j<6;j++)for(let i=0;i<4;i++){if(j==2&&(i==1||i==2))continue;box(60+i*330,1456-j*174,.97,i+j)}
  const X0=390,Y0=865,W=660,H=230;x.save();x.beginPath();x.rect(222,870,678,206);x.restore();
  rr(212,882,686,226,10,'#ffcf8a',INK,13);x.save();x.beginPath();x.rect(218,886,674,214);x.clip();glow(555,990,420,'255,240,190',.7);if(k>0)bod(t,SOL,555+300*(1-k),1338,.86,{feel:FEELS.joy,look:0,nb:1});x.restore();
  if(k<1)for(const i of[1,2])box(60+i*330+900*k*k,1108,.97,i+2)})}
 const q=e-2.14;// outside: laugh, hug, spikes, fist bump
 const ln=ease(1.0,1.75,q)-.75*ease(1.95,2.3,q),sp=q>1.78?pop((q-1.78)*5):0,fb=ease(2.75,3.15,q);cam(1.0+.06*ez(q/4.3),540,900,()=>{lg('#3b2468','#e08a6a',1500,'#8a4680');for(let i=0;i<16;i++){const X=-30+i*76,Y=350+Math.sin(i*.62)*60;glow(X,Y,70,'255,220,130',.35+.4*P(t+i*.1));el(X,Y,13,17,'#ffe79a',INK,5)}rr(-300,1330,1700,900,0,'#5a2f5e',INK,12);
  bod(t,YOU,290,1410,.96,{long:1,feel:feel(q,[[0,'happy'],[1.0,'happy'],[1.7,'stun'],[2.3,'guard'],[3.3,'soft']]),look:12,nb:1,l:[170,1380],r:fb>0?[410+118*fb,1380-178*fb]:[400,1390],pre:spikes(i=>sp),held:needles(()=>sp)});
  bod(t+.4,SOL,800-130*ln,1400,.94,{long:1,rot:-.10*ln,feel:feel(q,[[0,'joy'],[1.78,'joy'],[1.95,'stun'],[2.6,'stun'],[3.1,'happy']]),look:-12,nb:1,l:fb>0?[640-ln*20-35*fb,1330-130*fb]:[620-170*ln,1290-70*ln],r:[930-120*ln,1300-60*ln]});
  if(fb>.95&&q<3.6)for(let i=0;i<6;i++){const a=i*1.047,k=cl((q-3.13)/.35);line([[566+Math.cos(a)*(44+40*k),1200+Math.sin(a)*(44+40*k)],[566+Math.cos(a)*(60+66*k),1200+Math.sin(a)*(60+66*k)]],`rgba(255,240,170,${1-k})`,9)}})},
sleep:(t,u,t0)=>{const e=t-t0,d=i=>cl((e-2.14-(i%7)*B/2)/.9),k=ease(3.5,4.5,e),br=Math.sin(t*1.6)*5;cam(1.0+.15*ez(u),540,890,()=>{couch(t);
  rr(90,330,300,120,22,'#140f2a',INK,11);txt('2:14',240,394,84,'#ffd84a','center',800);
  bod(t*.7,YOU,385,1425,.98,{rot:.07*k,feel:feel(e,[[0,'stun'],[1.3,'guard'],[2.6,'guard'],[3.5,'soft'],[4.5,'rest']]),look:13,lookY:2,nb:1,l:[300,1440],r:[470,1440],pre:spikes(()=>1,d),held:needles(()=>1-ease(2.4,4.4,e))});
  bod(t*.7,SOL,800,1440+br,.9,{rot:-.2,feel:FEELS.rest,nb:1,l:[640,1420],r:[820,1430]});
  rr(-200,1390,1500,800,70,'#5f78c8',INK,13);for(let i=0;i<8;i++)line([[-40+i*170,1430],[-70+i*170,1900]],'rgba(0,0,0,.14)',11);Z2(t,800,930)})},
note:(t,u,t0)=>{const e=t-t0;if(e<2.5){const k=ease(.1,.72,e),n=pop((e-.95)*5);return cam(1.0+.1*ez(e/2.5),540,900,()=>{bath(t,{day:1});ledge(1330);const X=580,w=e>.72?Math.exp(-(e-.72)*4)*Math.sin((e-.72)*24)*.06:0;cup(X,1350,1.15,[{X:-50,r:-.2,c:GRN,name:'YOU'},{X:44,r:.26+w,c:YEL,name:'SOL',dy:-560*(1-k)}]);
   const hx=X+1.15*(44+Math.sin(.26)*280),hy=1350+1.15*(-30-Math.cos(.26)*280-560*(1-k));if(e<1.3)pinch(hx+20+420*ease(.8,1.25,e),hy-330*ease(.8,1.25,e),1,SOL,SOL.top,1);
   if(e>.95)at(218,1130,Math.max(.01,n),()=>{rr(-130,-120,260,240,6,'#fff0a0',INK,9);txt('just in',0,-34,50,'#5a3a20','center',800);txt('case',0,24,50,'#5a3a20','center',800);heart(0,76,15,1)},-.07)})}
 const me=(z,f,o={})=>cam(z,540,870,()=>{bath(t,{day:1});mirror(()=>{lg('#9ccfd0','#dff2e4',1300);bod(t,YT,540,1340,1.02,{feel:f,nb:1,lookY:o.ly||8,look:o.lk||0,pre:o.pre,held:o.held})});ledge(1340)});
 if(e<4.28)return me(1.05+.06*ez((e-2.5)/1.78),feel(e,[[2.5,'awe'],[2.8,'awe'],[3.6,'happy']]));
 if(e<5.72){const q=e-4.28,fl=q<1.25?(.72+.28*P(t))*(.85+.15*Math.sin(t*40)):0;cam(1.1+.16*ez(q/1.4),560,860,()=>{bath(t);x.fillStyle=`rgba(50,10,40,${.5})`;x.fillRect(-500,-500,2200,3000);ledge(1330,'#a89ab8');cup(470,1350,1.15,[{X:-56,r:-.24,c:GRN,name:'YOU'},{X:56,r:.31,c:BLU,name:'???',al:fl,w:1,tip:'#ffe08a'},{X:4,r:.06,c:YEL,name:'SOL'}])});return TAG('what if')}
 const q=e-5.72;me(1.2+.2*ez(q/1.4),feel(q,[[0,'stun'],[.5,'stun'],[1.2,'guard']]),{pre:spikes(i=>q>.55?pop((q-.55-i*.012)*5):0),held:needles(()=>q>.55?pop((q-.55)*5):0)})},
go:(t,u,t0)=>{const e=t-t0;cam(1.7-.62*ease(.9,2.3,e),455+85*ease(.9,2.3,e),1085-205*ease(.9,2.3,e),()=>{den(t);scrubber(t,{jar:1,col:YEL,name:'SOL',dirt:0,hard:1.5,worn:1,feel:feel(e,[[0,'guard'],[2.2,'guard'],[3.6,'hurt']]),pre:spikes(ALL),held:needles(ALL)})})},
door:(t,u,t0)=>{const e=t-t0;const her=(q,z)=>cam(z,540,880,()=>{lg('#54306a','#7a3f6e',1500);rr(150,250,780,1300,14,'#5a2f52',INK,15);rr(190,290,700,1300,6,'#ffdcae',INK,11);glow(540,700,520,'255,250,220',.8);rr(-300,1400,1700,900,0,'#8a4a5a',INK,12);
   bod(t,SOL,540,1400,1.02,{long:1,feel:feel(e,[[0,'joy'],[.72,'joy'],[1.25,'awe'],[3.9,'awe'],[4.5,'hurt']]),nb:1,look:-9*ease(.5,.8,e),lookY:10*ease(.5,.8,e)*(1-ease(4.3,4.7,e)),l:[350,1230+q],r:[730,1230+q],held:0});for(const X of[350,730])at(X,1230+q,1,()=>{steam(0,-110,t,2,8);poly([[-52,-92],[52,-92],[40,70],[-40,70]],'#fff6e0',10);rr(-60,-110,120,30,10,'#a8627e',INK,9);rr(-50,-46,100,62,4,'#e0a07a',INK,7);txt(X<540?'YOU':'SOL',0,-13,36,INK,'center',800);el(X<540?-68:68,-8,30,30,SOL.sk,INK,9)})});
 if(e<1.43)return her(0,1.0+.12*ez(e/1.43));
 if(e<4.0){const sp=e>2.68?pop((e-2.68)*5):0;return cam(1.12+.1*ez((e-1.43)/2.5),540,900,()=>{den(t,{open:1});scrubber(t,{jar:1,stop:1,col:YEL,name:'SOL',worn:1,who:'You',look:13,lookY:0,feel:feel(e,[[1.43,'stun'],[2.3,'stun'],[2.85,'guard']]),pre:spikes(()=>Math.max(.0,sp)),held:needles(()=>sp)});const k=(e-1.5)%1;el(300,1172+k*100,9,14*(1-k*.3),'#fff',INK,4)})}
 her(30*ease(4.1,4.8,e),1.2+.08*ez(e-4))},
end:(t,u,t0)=>{const e=t-t0,z1=ease(2.45,3.1,e),z2=ease(3.9,4.7,e),z=.9+.52*z1-.47*z2,fx=715-235*z1+280*z2,fy=900+120*z1-110*z2;cam(z,fx,fy,()=>{den(t,{open:1});
  const pl=ease(0,.35,e),bk=ease(.75,1.15,e),go=ease(1.35,2.35,e),cy=1164+48*pl;
  x.save();x.beginPath();x.rect(906,386,394,1000);x.clip();bod(t,SOL,1106+450*go,1262,.84,{long:1,rot:.06*go,nb:1,feel:feel(e,[[0,'hurt'],[1.0,'hurt'],[1.5,'heavy']]),look:-12+26*ease(1.15,1.5,e),lookY:10*ease(.1,.4,e)*(1-bk),l:[1062-40*bk+450*go,cy-36+70*bk],r:[1172+30*bk+450*go,cy-36+70*bk]});x.restore();
  const KF=[[4.0,322,1142,-1.86,.95,400],[4.35,690,1075,-1.25,.82,360],[4.72,1000,730,.13,.68,230],[5.0,1000,938,.13,.68,230]];let a=KF[0],b=a;for(const k of KF)if(k[0]<=e){a=k;b=k}else{b=k;break}
  const kk=a===b?0:ez((e-a[0])/(b[0]-a[0])),mx=n=>a[n]+(b[n]-a[n])*kk,bx=mx(1),by=mx(2),ro=mx(3),bs=mx(4),hl=[bx-Math.sin(ro)*mx(5)*bs,by+Math.cos(ro)*mx(5)*bs],br=e>=5?1:0,bq=ease(5.02,5.4,e),hand=[hl[0]+(800-hl[0])*bq,hl[1]+(1210-hl[1])*bq-60*Math.sin(bq*3.14)],lo=ease(5.1,5.7,e);
  bod(t,YOU,560,1318,1.0,{feel:feel(e,[[0,'guard'],[1.3,'guard'],[2.3,'hurt'],[4.6,'hurt'],[5.4,'heavy']]),nb:1,look:12-18*ease(2.5,2.9,e)+20*lo,lookY:10*z1,tear:e>3?1:0,droop:.35*z1,l:[215,1190],r:hand,pre:spikes(()=>1-.45*z1),held:needles(()=>1-.6*z1)});bench();
  const fo=ease(2.5,2.95,e);shoe(440,1300,.76,{sh:1.2*ease(2.8,3.1,e)*(1-ease(3.9,4.3,e))});el(222,1196,34,34,YOU.sk,INK,10);if(fo<1){x.save();x.globalAlpha=1-fo;suds(t,345,1186+60*fo,9,190,56,.72);x.restore()}
  if(br<1)brush(bx,by,bs,ro,YEL,{name:'SOL',worn:1,ns:58,foam:e<2.6?1:0});
  brush(918,930,.68,-.14,PINK,{name:'TESS',ns:60});if(br>=1)brush(1000,938,.68,.13,YEL,{name:'SOL',worn:1,ns:60});
  el(hand[0],hand[1],35,35,YOU.sk,INK,10);rr(870,1200,150,100,16,'#8fd0e8',INK,10);suds(t,955,1196,6,120,30,.7);
  for(const[X,n]of[[1080,'YOU'],[1190,'SOL']])at(X,cy,1,()=>{steam(0,-120,t,1,5+4*go);poly([[-50,-92],[50,-92],[38,84],[-38,84]],'#fff6e0',10);rr(-58,-110,116,30,10,'#a8627e',INK,9);rr(-50,-46,100,62,4,'#e0a07a',INK,7);txt(n,0,-13,36,INK,'center',800)});if(bk<1){x.globalAlpha=1;for(const q of[-1,1])el(1135+q*(124+16*bk),cy-10-20*bk,28,28,SOL.sk,INK,9)}})}
};
function glowbg(){lg('#e88a6a','#ffd9a0',1300)}
// boxes land on every half beat, from the bottom up
function wallup(t,e){const seq=[[0,0],[2,0],[1,0],[0,1],[2,1],[1,1],[0,2],[2,2],[1,2]];seq.forEach(([c,r],i)=>{const a=i*B/2,k=(e-a+.16)/.16;if(k<=0)return;const q=1-cl(k),Y=1440-r*178-(c==1?60*q:0);box(200+c*340+(c-1)*600*q,Y,1,c+r,{cash:r==2&&c!=1})})}
