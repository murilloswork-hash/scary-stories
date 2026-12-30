window.VIG='rgba(8,4,26,.5)';window.NOTAG={look:[.3,1.45]};window.SHAKE={move:1.2,pin:1.5};
const R=t=>Math.abs(Math.sin(t*12.9898)*43758.5)%1,Y={...CAST.You,seat:'x'},N={...CAST.Nia,seat:'x'},SHEET='#3a4f9a',BOARD='#5a3a55',B=.75;
const lg=(a,b,y=1900)=>{const g=x.createLinearGradient(0,0,0,y);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(-1500,-1500,5200,5200)};
const glow=(a,b,r,c,al)=>{const g=x.createRadialGradient(a,b,6,a,b,r);g.addColorStop(0,`rgba(${c},${al})`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(a-r,b-r,2*r,2*r)};
const line=(p,c,w)=>{x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.strokeStyle=c;x.lineWidth=w;x.lineCap='round';x.lineJoin='round';x.stroke()};
const clipR=(a,b,w,h,f)=>{x.save();x.beginPath();x.rect(a,b,w,h);x.clip();f();x.restore()};
function rain(t,n=70,al=.45){for(let i=0;i<n;i++){const s=.6+R(i)*.6,X=(R(i+40)*1500-t*170*s)%1500,Q=(R(i+80)*2300+t*1500*s)%2300-150;line([[(X+1500)%1500-200,Q],[(X+1500)%1500-212,Q+52*s]],`rgba(175,205,255,${al*s})`,5)}}
function skyline(X,Q,w,h,t){clipR(X,Q,w,h,()=>{const g=x.createLinearGradient(0,Q,0,Q+h);g.addColorStop(0,'#141238');g.addColorStop(1,'#6a3a78');x.fillStyle=g;x.fillRect(X,Q,w,h);for(let i=0;i<w/52;i++){const H=h*(.25+R(i+3)*.45);x.fillStyle=i%2?'#1c1845':'#251d55';x.fillRect(X+i*54,Q+h-H,50,H);for(let k=0;k<H/34-1;k++)if((i*3+k*5)%4)rr(X+10+i*54+(k%2)*18,Q+h-H+12+k*34,11,15,2,['#ffcf6a','#ff8fb0','#9fe6ff'][(i+k)%3])}for(let i=0;i<20;i++){const a=X+R(i)*w,b=Q+(R(i+9)*h+t*420)%h;line([[a,b],[a-5,b+24]],'rgba(190,215,255,.4)',3)}})}
// broom held upside down: top of the handle at (X,Q)
function broom(X,Q){rr(X-13,Q,26,640,12,'#d9a45c',INK,8);rr(X-56,Q+620,112,44,14,'#d14b5f',INK,8);x.beginPath();x.moveTo(X-52,Q+664);x.lineTo(X+52,Q+664);x.lineTo(X+78,Q+790);x.lineTo(X-78,Q+790);x.closePath();x.fillStyle='#f2cf73';x.fill();x.strokeStyle=INK;x.lineWidth=8;x.stroke();for(let i=-2;i<3;i++)line([[X+i*18,Q+680],[X+i*27,Q+776]],'rgba(120,70,20,.45)',5)}
function dust(e,X,Q,n=9){for(let i=0;i<n;i++){const k=(e*1.1+R(i+X)) %1;x.globalAlpha=1-k;el(X+(R(i+4)-.5)*190*(.5+k),Q+k*k*330,5+R(i)*8,5+R(i)*8,'#d9d3ea')}x.globalAlpha=1}
// your room. sw = how hard the lamp swings, clock = text on the alarm clock
function mine(t,sw,clock,o={}){lg('#25406b','#6b4a86',1700);for(let i=0;i<9;i++)rr(i*140-60,330,64,1300,0,'rgba(255,255,255,.045)');
 rr(620,460,350,400,16,'#141238',INK,14);skyline(627,467,336,386,t);line([[795,460],[795,860]],INK,11);
 rr(70,850,250,24,8,'#8a5a44',INK,9);rr(95,752,200,98,20,'#1b1830',INK,10);txt(clock,195,803,58,'#c9f75a','center',800);
 // ceiling with old dents
 x.fillStyle='#8f84b5';x.fillRect(-900,-1200,3000,1530);x.fillStyle=INK;x.fillRect(-900,324,3000,13);x.fillStyle='rgba(20,12,50,.35)';x.fillRect(-900,-1200,3000,1420);
 for(const[a,b]of[[722,302],[822,292],[772,266],[660,280]]){el(a,b,15,9,'#665b93');for(const[c,d]of[[26,-13],[-25,-9],[9,20]])line([[a+c*.4,b+d*.4],[a+c,b+d]],'#665b93',5)}
 const a=Math.sin(t*5.2)*sw;x.save();x.translate(250,334);x.rotate(a);line([[0,0],[0,130]],INK,9);glow(0,190,330,'255,214,130',.5);x.beginPath();x.moveTo(-34,120);x.lineTo(34,120);x.lineTo(88,206);x.lineTo(-88,206);x.closePath();x.fillStyle='#f2a33d';x.fill();x.strokeStyle=INK;x.lineWidth=10;x.stroke();el(0,212,26,18,'#fff3c4',INK,6);x.restore()}
const hits=(e,ts)=>{let k=0;for(const h of ts){const d=Math.abs(e-h);k=Math.max(k,cl(1-d/.17))}return ez(k)};
function banging(t,e,ts,m,clock,z,u){const k=hits(e,ts),Q=440-k*108,X=762;cam(z+.05*ez(u),540,820-k*8,()=>{mine(t,.2,clock);if(e>ts[0])dust(e,X,340,12);if(k>.75)for(let i=0;i<5;i++){const a=.35+i*.6;line([[X+Math.cos(a)*48,338+Math.sin(a)*40],[X+Math.cos(a)*96,338+Math.sin(a)*82]],'#fff3c4',10)}
 kid(t,m,{...Y,seat:'bed',sheet:SHEET,board:BOARD,hands:'free',L:[X-14,Q+628],R:[X+6,Q+400],held:()=>broom(X,Q)},540)})}
const chatHead=(sub='online')=>{head('Nia',sub);avatar(540,424,62,CAST.Nia,'#7a4a86')};
const note=(s,y)=>txt(s,540,y,26,'#8f86b0','center',600);
// city map seen from above
function map(t,X0,Y0,w,h){clipR(X0,Y0,w,h,()=>{x.fillStyle='#231c40';x.fillRect(X0,Y0,w,h);x.save();x.translate(540,840);x.rotate(-.16);for(let i=-9;i<10;i++)for(let j=-10;j<11;j++){const p=(i*7+j*13)%11;rr(i*150-62,j*130-52,124,104,12,p==0||p==5?'#2f5a4c':(i+j)%2?'#3a3062':'#42376d')}line([[-1400,195],[1400,195]],'#5b4a92',40);line([[-225,-1500],[-225,1500]],'#5b4a92',40);x.beginPath();x.moveTo(-1200,-640);x.bezierCurveTo(-400,-420,100,-620,1200,-330);x.strokeStyle='#2f6f9a';x.lineWidth=92;x.stroke();x.restore()})}
function me(X,Q,t){const p=(t*.8)%1;el(X,Q,34+p*70,34+p*70,`rgba(90,140,255,${.45*(1-p)})`);el(X,Q,30,30,'#fff',INK,6);el(X,Q,20,20,'#3f7bff')}
function pin(X,Q,P,s=1,q=0){x.save();x.translate(X,Q);x.scale(s*(1+q*.25),s*(1-q*.25));x.beginPath();x.moveTo(0,0);x.bezierCurveTo(-26,-60,-96,-96,-96,-176);x.arc(0,-176,96,Math.PI,0);x.bezierCurveTo(96,-96,26,-60,0,0);x.closePath();x.fillStyle=P?'#f0705c':'#6a5a98';x.fill();x.strokeStyle=INK;x.lineWidth=11;x.stroke();if(P)avatar(0,-176,74,P,'#ffd9a8');else txt('?',0,-172,104,'#fff','center',800);x.restore()}
// side view of you, running. G = ground
function runner(t,cx,G,s=1,o={}){const P=CAST.You,p=t*12.6;x.save();x.translate(cx,G);x.scale(s,s);x.rotate(o.rot||0);const bob=-Math.abs(Math.cos(p))*24;
 const leg=(ph,c)=>{const a=Math.sin(p+ph),l=Math.max(0,Math.cos(p+ph))*110,hy=-215+bob,fx=a*165,fy=-24-l-Math.abs(a)*14;lim([[0,hy],[(fx)/2+66+l*.4,(hy+fy)/2-6],[fx,fy]],62,c);x.save();x.translate(fx,fy);x.rotate(a<0?.6:-a*.35);rr(-36,-16,100,48,20,'#f2ead8',INK,9);x.restore()};
 const arm=(ph,c)=>{const a=Math.sin(p+ph);lim([[-4,-425+bob],[a*50-70,-318+bob],[a*110+40,-330-a*40+bob]],56,c);el(a*110+46,-332-a*40+bob,28,28,P.sk,INK,8)};
 leg(Math.PI,'#22284a');arm(0,'#d6cbb2');leg(0,'#2b3260');x.save();x.rotate(.12);x.beginPath();x.roundRect(-92,-478+bob,184,300,74);x.fillStyle=P.top;x.fill();x.save();x.clip();x.fillStyle=P.dk;for(let i=0;i<5;i++)x.fillRect(-100,-430+i*56+bob,200,25);x.restore();x.strokeStyle=INK;x.lineWidth=11;x.stroke();x.restore();arm(Math.PI,P.top);
 x.translate(62,-598+bob*1.1);x.rotate(.06);const C=[[-112,-20,50],[-128,-78,54],[-92,-134,58],[-24,-160,62],[50,-146,56],[98,-104,44]];for(const[a,b,r]of C)el(a,b,r+9,r+9,INK);rr(-112,-126,240,244,100,P.sk,INK,11);for(const[a,b,r]of C)el(a,b,r,r,P.hair);rr(-120,-120,200,76,34,P.hair);for(const[a,b]of[[-90,-130],[-20,-158]]){x.beginPath();x.arc(a,b,24,3.4,5.6);x.strokeStyle=P.hi;x.lineWidth=8;x.stroke()}
 el(-34,20,22,28,P.ear,INK,8);el(78,4,24,30,'#fff',INK,7);el(88,8,12,16,INK);line([[54,-44],[100,-50]],INK,10);line([[-14,2],[40,2]],P.glasses,9);rr(38,-38,84,84,22,'rgba(255,255,255,.14)',P.glasses,10);el(126,30,16,14,P.sk,INK,8);el(84,82,20,16,'#40121f',INK,7);x.restore()}
const brick=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h);clipR(a,b,w,h,()=>{for(let j=0;j<h/46;j++)for(let i=-1;i<w/96;i++)rr(a+i*96+(j%2)*48+4,b+j*46+4,88,38,5,'rgba(255,255,255,.045)')})};
// ---- the building with the front wall off. floors: 3 = Nia 330-850, 2 = you 900-1420, ground 1470-1990
function box(X,G,w,h,s){rr(X,G-h,w,h,6,'#d6a066',INK,8);x.fillStyle='#f0cf98';x.fillRect(X+w/2-13,G-h+4,26,h-8);if(s)txt(s,X+w/2,G-h/2,26,'#4a2a1a','center',800)}
function house(t,o={}){lg('#15113a','#4c2c68',2000);for(let i=0;i<8;i++){const H=500+R(i+2)*600;rr(i*190-300,2000-H,170,H+60,0,'#1d1846')}rain(t,60);
 brick(50,240,980,1760,'#7c3a4c');rr(50,240,980,1760,0,null,INK,14);rr(20,205,1040,60,8,'#5b2a3c',INK,12);
 // Nia's room
 {const g=x.createLinearGradient(0,330,0,850);g.addColorStop(0,'#a8486a');g.addColorStop(1,'#f0996a');x.fillStyle=g;x.fillRect(120,330,840,520);glow(390,400,420,'255,220,150',.45);line([[390,330],[390,372]],INK,7);el(390,392,24,28,'#fff3c4',INK,7);
 rr(700,430,190,180,8,'#15113a',INK,10);skyline(705,435,180,170,t);for(const[a,b]of[[200,470],[290,440]])rr(a,b,64,80,4,'rgba(255,240,215,.28)');rr(120,330,840,520,0,null,INK,13);
 box(150,850,170,130,'BOOKS');box(170,722,130,96);box(790,850,150,150,'KITCHEN');box(660,850,120,84)}
 // your room
 {const g=x.createLinearGradient(0,900,0,1420);g.addColorStop(0,'#25406b');g.addColorStop(1,'#6b4a86');x.fillStyle=g;x.fillRect(120,900,840,520);const a=(o.lamp||0)*Math.sin(t*9);x.save();x.translate(250,904);x.rotate(a);line([[0,0],[0,56]],INK,6);glow(0,90,230,'255,214,130',.5);x.beginPath();x.moveTo(-18,50);x.lineTo(18,50);x.lineTo(46,96);x.lineTo(-46,96);x.closePath();x.fillStyle='#f2a33d';x.fill();x.strokeStyle=INK;x.lineWidth=7;x.stroke();x.restore();
 rr(690,1000,190,180,8,'#15113a',INK,10);skyline(695,1005,180,170,t);rr(120,900,840,520,0,null,INK,13);
 if(o.broom)broomS(o.broom[0],o.broom[1],.52,o.broom[2]||0);
 rr(610,1250,30,170,8,BOARD,INK,8);rr(620,1330,320,60,14,'#dfe3f5',INK,8);rr(690,1322,250,68,16,SHEET,INK,8);rr(632,1300,80,44,18,'#fff',INK,7);}
 // slabs
 for(const q of[850,1420]){rr(50,q,980,50,0,'#5b2a3c',INK,11)}
 brick(60,1470,960,520,'#8a4354');rr(420,1560,240,430,12,'#2b5f63',INK,13);rr(456,1600,168,170,8,'#ffd58a',INK,9);el(628,1800,12,12,'#ffd76a',INK,5);for(const X of[170,760]){rr(X,1610,150,190,8,'#241c4a',INK,11);line([[X+75,1610],[X+75,1800]],INK,8)}rr(380,1510,320,44,10,'#d14b5f',INK,10);txt('214',540,1533,34,'#fff','center',800);
 rr(-900,1985,3000,900,0,'#38305e',INK,12);for(let i=0;i<9;i++)el(i*170-100,2075+(i%2)*60,70,12,'rgba(255,205,130,.18)')}
function drips(t,cx,top,n=6){for(let i=0;i<n;i++){const k=(t*.9+R(i+3))%1;x.globalAlpha=1-k*.7;const a=cx+(i%2?1:-1)*(196+R(i)*26),b=top+k*k*420;x.beginPath();x.moveTo(a,b-22);x.quadraticCurveTo(a+15,b+4,a,b+9);x.quadraticCurveTo(a-15,b+4,a,b-22);x.fillStyle='#9fdcff';x.fill();x.strokeStyle=INK;x.lineWidth=4;x.stroke()}x.globalAlpha=1}
function broomS(X,Q,s,r){x.save();x.translate(X,Q);x.rotate(r);x.scale(s,s);broom(0,0);x.restore()}
const talkEnd=s=>L.find(l=>l[3]==s)[5];
window.SC={
hook:(t,u,t0)=>banging(t,t-t0,[0,.375,.75,1.5,2.25],'side','1:12',1.0,u),
never:(t,u,t0)=>{const e=t-t0;cam(1.02+.06*u,540,840,()=>{mine(t,.13,'1:13');const st=e/.375,i=Math.floor(st),q=st-i;
 // footsteps you can only hear: rings on the ceiling that cross the room
 for(let j=0;j<3;j++){const n=i-j;if(n<0)continue;const k=(st-n)/3,X=150+n*125;x.globalAlpha=(1-k);for(const w of[1,.6]){x.beginPath();x.ellipse(X,336,150*k*w+34,58*k*w+16,0,0,Math.PI);x.strokeStyle='#fff3c4';x.lineWidth=11;x.stroke()}x.globalAlpha=1;dust(k*.8,X,350,5)}
 kid(t,'side',{...Y,seat:'bed',sheet:SHEET,board:BOARD,hands:'none'},540)})},
nia:(t,u,t0)=>{const e=t-t0;cam(1.1+.08*ez(u),540,930,()=>{mine(t,.03,'1:20');x.fillStyle='rgba(16,8,50,.38)';x.fillRect(-900,-1200,3000,4000);kid(t,e<.7?'bed':'smile',{...Y,seat:'bed',sheet:SHEET,board:BOARD},540);glow(540,1190,430,'150,190,255',.33);
 const k=pop((e-.35)/.35);if(e>.35){x.save();x.translate(540,520);x.scale(k,k);rr(-330,-74,660,148,40,'#1d1738','#a98ad6',7);avatar(-250,0,50,CAST.Nia,'#7a4a86');txt('Nia',-176,-26,42,'#fff','left',800);txt("you up? i can't sleep",-176,28,38,'#cfc4ec','left',500);x.restore()}})},
met:(t,u,t0)=>{const e=t-t0;shell(t,e,'','1:46',()=>{rr(196,360,688,330,0,'#2c2350');txt("CAN'T SLEEP?",540,470,50,'#ffd58a','center',800);txt('part 9',540,540,38,'#cfc4ec','center',600);for(let i=0;i<5;i++)el(484+i*28,625,7,7,i==2?'#ffd58a':'#6a5a98');txt('88 comments',250,742,34,'#8f86b0','left',700);
 const c=(P,bg,n,s,y,k,ind=0)=>{if(k<=0)return;x.save();x.globalAlpha=cl(k*2);x.translate(0,30*(1-ez(k)));avatar(286+ind,y,44,P,bg);txt(n,350+ind,y-24,32,'#a99ccc','left',700);txt(s,350+ind,y+24,42,'#fff','left',600);heart(838,y,17,1);x.restore()};
 c(CAST.You,'#3f8791','you','who else is still up',840,(e-.1)*4);c(CAST.Nia,'#7a4a86','nia','unfortunately me',990,(e-1.25)*4,50);c(CAST.You,'#3f8791','you','ok best answer',1140,(e-2.1)*4,50)})},
chat:(t,u,t0)=>{const e=t-t0;shell(t,e,'','2:07',()=>{chatHead();note('Oct 14',640);bub('upstairs is/stomping again',672,1,(e-.1)*5);bub("lol mine's worse/he's SO angry",846,0,(e-1.0)*5);bub("couldn't be me",1020,1,(e-2.2)*5);bub('haha go to sleep',1136,0,(e-3.0)*5)})},
bang:(t,u,t0)=>banging(t,t-t0,[0,.375,.75,1.5,1.875,2.25],'side','1:52',1.06,u),
quiet:(t,u,t0)=>{const e=t-t0;shell(t,e,'','1:52',()=>{chatHead(e>1?'away':'online');note('Nov 21',640);bub('ok so then my boss',680,0,1);bub('omg what',796,1,1);bub('ugh hold on',912,0,(e-.1)*5);bub('you ok??',1028,1,(e-1.5)*5);if(e>2)txt('Delivered',826,1144,26,'#8f86b0','right',600)})},
same:(t,u,t0)=>{const e=t-t0;cam(1.0+.1*ez(u),540,840,()=>{map(t,-300,-300,1700,2600);[[250,560,.4],[830,640,.8],[300,1220,1.2],[800,1180,1.6]].forEach(([X,Q,s])=>{if(e>s){const k=cl((e-s)/.25);pin(X,Q-(1-k)*180,null,.85*(.6+.4*k))}});me(540,900,t);rr(470,944,140,54,20,'#3f66e0',INK,6);txt('you',540,972,34,'#fff','center',800)})},
move:(t,u,t0)=>{const e=t-t0;shell(t,e,'','11:48',()=>{chatHead();note('Today',640);bub("what's wrong",672,1,1);bub('nothing',788,0,1);bub("i'm moving/tomorrow",904,0,(e-1.2)*5);bub('wanted u to/know first',1078,0,(e-2.3)*5)})},
far:(t,u,t0)=>{const e=t-t0,d=e<1.4?cl((e-.2)/1):1+cl((e-1.6)/1.1),on=(e>.2&&e<1.2)||(e>1.6&&e<2.7);cam(1.08+.1*ez(u),540,860,()=>{mine(t,on?.16:.06,'11:49');const X=140+d*400;if(on){dust(e,X,340,12);for(let i=0;i<3;i++)line([[X-60-i*46,352+i*5],[X-92-i*46,356+i*5]],'#fff3c4',9)}kid(t,'mom',{...Y,seat:'bed',sheet:SHEET,board:BOARD},540)})},
almost:(t,u,t0)=>{const e=t-t0;cam(1.0+.05*u,540,840,()=>typer(t,e,{name:'Nia',P:CAST.Nia,bg:'#7a4a86',sub:'online',time:'11:50',skin:CAST.You.sk,msgs:[["i'm moving tomorrow",0,-1],['wanted u to know first',0,-1]],ops:[{a:.2,b:1.5,to:'good luck'}],hover:[1.7,9]}))},
ask:(t,u,t0)=>{const e=t-t0;shell(t,e,'','11:51',()=>{chatHead();bub('where are you/right now',640,1,(e-.4)*5);bub('home. why',814,0,(e-1.9)*5);bub('drop me a pin',930,1,(e-2.7)*5);const k=(e-3.5)*5;if(k>0){x.save();x.translate(250,1290);x.scale(pop(k),pop(k));x.translate(-250,-1290);rr(250,1050,400,240,34,TH.them);clipR(268,1068,364,150,()=>{x.fillStyle='#2c2350';x.fillRect(268,1068,364,150)});for(let i=0;i<8;i++){const a=i*Math.PI/4;x.globalAlpha=((i+8-Math.floor(t*10)%8)%8)/8*.8+.2;line([[450+Math.cos(a)*24,1143+Math.sin(a)*24],[450+Math.cos(a)*44,1143+Math.sin(a)*44]],'#fff',9)}x.globalAlpha=1;txt('Loading map',450,1254,34,'#fff','center',600);x.restore()}})},
run:(t,u,t0)=>{const e=t-t0;cam(1.0+.03*u,540,840,()=>{lg('#3a2a5c','#7a4260',1900);for(let i=-3;i<16;i++)for(let j=0;j<3;j++)rr(i*120,980+j*0,110,900,0,'rgba(255,255,255,.02)');
 x.save();x.translate(85-e*25,20-e*14);rr(700,420,240,240,24,'#c9f75a',INK,13);txt('FLOOR',820,488,44,'#1a1430','center',800);txt('2',820,582,130,'#1a1430','center',800);x.restore();glow(250,360,420,'255,214,130',.4);rr(180,300,150,44,12,'#fff3c4',INK,8);
 // stairs go down to the right
 const S=170,H=96,off=(e*720)%S,k=off/S;x.save();x.translate(-off,-off*H/S);for(let i=-3;i<11;i++){const X=i*S-100,Q=770+i*H;x.fillStyle='#8f5a4a';x.fillRect(X,Q,S+4,2200);x.fillStyle='#d99a68';x.fillRect(X,Q,S+4,46);line([[X,Q],[X+S,Q],[X+S,Q+H]],INK,11);x.fillStyle='rgba(255,235,200,.35)';x.fillRect(X+6,Q+7,S-10,13)}x.restore();
 line([[-200,390],[1400,1294]],INK,34);line([[-200,390],[1400,1294]],'#d14b5f',18);
 runner(t,420,1075,.92,{rot:.10});for(let i=0;i<5;i++)line([[40+i*18,520+i*110],[190+i*10,600+i*110]],'rgba(255,255,255,.28)',9)})},
rain:(t,u,t0)=>{const e=t-t0;cam(1.0+.06*ez(u),540,860,()=>{lg('#15113a','#5a3270',1500);brick(-400,-400,1050,1650,'#7c3a4c');rr(-400,-400,1050,1650,0,null,INK,13);rr(130,520,360,730,14,'#ffd58a',INK,15);x.fillStyle='#e8b86a';x.fillRect(140,1180,340,64);rr(60,500,70,750,8,'#2b5f63',INK,12);rr(90,410,440,74,14,'#d14b5f',INK,13);txt('214',310,449,52,'#fff','center',800);glow(310,880,520,'255,214,130',.42);
 line([[890,1250],[890,470],[800,430]],INK,30);line([[890,1250],[890,470],[800,430]],'#5b4a92',15);el(780,440,44,28,'#ffe9a8',INK,9);glow(780,470,360,'255,226,150',.42);
 rr(-700,1245,2800,1500,0,'#38305e',INK,13);for(let i=0;i<7;i++){el(120+i*170,1330+(i%3)*36,86,13,'rgba(255,205,130,.22)');const q=(t*1.7+R(i))%1;el(80+i*160,1290+(i%3)*50,34*q,9*q,null,`rgba(210,225,255,${.7*(1-q)})`,5)}
 runner(t,260+Math.min(e,2.6)*165,1330,.98);rain(t,90,.6)})},
pin:(t,u,t0)=>{const e=t-t0,k=cl((e-1.12)/.38),D=e>=1.5,q=D?Math.exp(-(e-1.5)*7)*Math.abs(Math.cos((e-1.5)*16)):0,z=1+(D?.05*ez((e-1.5)/.4):0);lg(TH.bg1,TH.bg2);cam(z,540,840,()=>{shell(t,0,'','11:54',()=>{map(t,190,360,700,1040);me(540,960,t);if(e>1.12)pin(540,960-(1-k*k)*900,CAST.Nia,1,q);if(e<1.12){rr(330,1140,420,84,42,'#1d1738','#a98ad6',5);txt('Finding Nia'+'.'.repeat(1+Math.floor(t*3)%3),390,1183,40,'#fff','left',700)}
 if(D){const m=pop((e-1.6)/.3);if(e>1.6){x.save();x.translate(540,1190);x.scale(m,m);rr(-240,-66,480,132,40,'#c9f75a',INK,9);txt('0 ft away',0,3,76,'#1a1430','center',800);x.restore()}}rr(196,276,688,92,0,TH.screen);txt('11:54',262,322,32,'#dfe4ff','left')});rain(t,40,.4)})},
look:(t,u,t0)=>{const e=t-t0,k=ez((e-.3)/1.15),fy=1720+(800-1720)*k;cam(1.12-.04*k,540,fy,()=>{house(t,{broom:[918,1010,.05]});folk(t,'fear',{...Y,hands:undefined},300,2040,.5);clipR(-200,1476,1500,900,()=>rain(t,0));for(let i=0;i<40;i++){const a=R(i)*1300-100,b=1480+(R(i+7)*700+t*1300)%700;line([[a,b],[a-9,b+44]],'rgba(185,210,255,.45)',5)}
 folk(t,'mom',{...N,noglow:1},500,846,.44)})},
listen:(t,u,t0)=>{const e=t-t0;cam(1.06+.06*ez(u),540,900,()=>{mine(t,.05,'11:57');x.save();x.translate(930,640);x.rotate(.07);broom(0,0);x.restore();rr(-900,1600,3000,1500,0,'#4a3563',INK,12);rr(690,1150,56,470,16,BOARD,INK,12);rr(720,1400,1000,190,40,'#dfe3f5',INK,12);rr(745,1335,170,96,40,'#fff',INK,10);rr(880,1385,1000,215,50,SHEET,INK,12);folk(t,e<1.6?'mom':'smile',{...Y,hands:undefined},500,1712,1);drips(t,500,800);
 if(e>1.75){const k=pop((e-1.75)/.3);x.save();x.translate(740,560);x.scale(k,k);rr(-250,-85,400,150,56,TH.me,INK,9);txt('listen',-50,-8,88,'#fff','center',700);x.restore()}})},
end:(t,u,t0)=>{const e=t-t0,H=[.375,.75,1.125],k=hits(e,H),S=[3.75,4.125,4.5],st=(()=>{for(const s of S)if(e>s-.24&&e<s)return Math.sin((e-s+.24)/.24*Math.PI)*80;return 0})(),z=1.1+.14*ez((e-1.4)/.6);
 cam(z,545,858,()=>{const X=430,G=1416,s=.46,Q=946-k*42;house(t,{lamp:e>3.75&&e<5.2?.12:0});
 const loc=(a,b)=>[540+(a-X)/s,1668+(b-G)/s];
 folk(t,e<1.9?'bed':e<3.75?'smile':'laugh',{...Y,hands:'free',L:loc(494,Q+235),R:loc(502,Q+150),held:()=>{const[a,b]=loc(500,Q);x.save();x.translate(a,b);x.scale(1.12,1.0);broom(0,0);x.restore()}},X,G,s);
 if(k>.7)for(let i=0;i<4;i++){const a=.5+i*.72;line([[500+Math.cos(a)*26,906+Math.sin(a)*20],[500+Math.cos(a)*56,906+Math.sin(a)*46]],'#fff3c4',7)}
 for(const q of S)if(e>=q&&e<q+.25){const p=(e-q)/.25;for(const d of[-1,1])line([[530+d*(50+p*30),842],[530+d*(80+p*50),830]],'#fff3c4',8);dust(p*.6,530,908,7)}
 folk(t,e<.375?'mom':e<1.9?'fear':t<talkEnd('end')?'talk':e<4.6?'smirk':'laugh',{...N,hands:e<1.6?undefined:'none',noglow:1},530,846,.44,{up:[0,st]});
 x.save();x.translate(X,G);x.scale(s,s);x.translate(-540,-1668);drips(t,540,770);x.restore();
 if(e<1.25){x.save();x.translate(650,500);rr(0,-46,176,84,34,TH.me,INK,7);txt('listen',88,-3,44,'#fff','center',700);x.restore()}
 if(e>4.95){const p=pop((e-4.95)/.3);x.save();x.translate(650,520);x.scale(p,p);rr(0,-130,290,124,44,TH.hi,INK,9);txt('come up',145,-67,54,'#1a1430','center',800);x.restore()}
 if(e>1.85&&e<3.7){const p=pop((e-1.85)/.3);x.save();x.translate(622,520);x.scale(p,p);x.beginPath();x.moveTo(0,14);x.lineTo(34,-34);x.lineTo(34,-124);x.quadraticCurveTo(34,-160,70,-160);x.lineTo(286,-160);x.quadraticCurveTo(322,-160,322,-124);x.lineTo(322,-44);x.quadraticCurveTo(322,-8,286,-8);x.lineTo(74,-8);x.closePath();x.fillStyle='#fff6e6';x.fill();x.strokeStyle=INK;x.lineWidth=8;x.lineJoin='round';x.stroke();txt("wait. YOU'RE",178,-111,38,'#1a1430','center',800);txt('broom guy?',178,-58,38,'#1a1430','center',800);x.restore()}
 if(e>5.25){const p=pop((e-5.25)/.35);heart(560,878,Math.max(1,54*p*(1+.05*Math.sin(t*9))),1)}})}
};
