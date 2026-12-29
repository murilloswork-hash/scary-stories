
const c=document.getElementById('c'),x=c.getContext('2d'),INK='#0b0d1a';
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ez=t=>{t=cl(t);return t*t*(3-2*t)},pop=t=>{t=cl(t);const k=1.9;return 1+(k+1)*(t-1)**3+k*(t-1)**2};
function rr(a,b,w,h,r,f,s,lw=9){x.beginPath();x.roundRect(a,b,w,h,r);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=lw;x.stroke()}}
function el(a,b,r,q,f,s,lw=9){x.beginPath();x.ellipse(a,b,r,q,0,0,7);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=lw;x.stroke()}}
function lim(p,w,col){for(const[k,l]of[[INK,w+18],[col,w]]){x.beginPath();x.moveTo(...p[0]);x.quadraticCurveTo(...p[1],...p[2]);x.strokeStyle=k;x.lineWidth=l;x.lineCap='round';x.stroke()}}
function txt(s,a,b,sz,col,al='center',w=700){x.font=`${w} ${sz}px Inter`;x.textAlign=al;x.textBaseline='middle';x.fillStyle=col;x.fillText(s,a,b)}
// script: [start,end,text,scene]
function room(t){let g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,'#4a3a63');g.addColorStop(1,'#a8606a');x.fillStyle=g;x.fillRect(-600,-600,2300,3200);
 for(let i=-5;i<14;i++)for(let j=0;j<9;j++)el(i*130+(j%2)*65,-100+j*140,7,7,'rgba(255,220,190,.13)');
 rr(70,300,300,380,18,'#26305c',INK,12);el(270,400,42,42,'#f7e9b0');for(const[a,b]of[[120,370],[160,560],[310,600]])el(a,b,4,4,'#fff');x.fillStyle=INK;x.fillRect(214,300,12,380);x.fillRect(70,484,300,12);
 rr(560,330,190,150,8,'#f3d9a8',INK,10);x.beginPath();x.moveTo(575,465);x.lineTo(625,390);x.lineTo(665,440);x.lineTo(690,410);x.lineTo(735,465);x.closePath();x.fillStyle='#5b9a83';x.fill();
 let h=x.createRadialGradient(900,640,20,900,640,480);h.addColorStop(0,'rgba(255,205,120,.55)');h.addColorStop(1,'rgba(255,205,120,0)');x.fillStyle=h;x.fillRect(300,100,1300,1200);
 x.fillStyle=INK;x.fillRect(891,700,18,640);x.beginPath();x.moveTo(840,560);x.lineTo(960,560);x.lineTo(1020,720);x.lineTo(780,720);x.closePath();x.fillStyle='#ffd98a';x.fill();x.strokeStyle=INK;x.lineWidth=11;x.stroke()}
function kitchen(t,start=0){let g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,'#2f5a5e');g.addColorStop(1,'#73a08a');x.fillStyle=g;x.fillRect(-600,-600,2300,3200);
 for(let i=-5;i<14;i++)for(let j=0;j<8;j++)rr(i*150,560+j*100,142,92,6,'rgba(255,255,255,.06)');
 rr(-100,230,470,250,14,'#d98d5f',INK,12);x.fillStyle=INK;x.fillRect(130,230,10,250);el(105,360,10,10,'#fbe3b2',INK,5);el(165,360,10,10,'#fbe3b2',INK,5);
 el(820,400,110,110,'#fff6e0',INK,14);for(let i=0;i<12;i++){const a=i*Math.PI/6;el(820+Math.cos(a)*84,400+Math.sin(a)*84,5,5,INK)}
 const m=(t-start)*2.2-1.57;for(const[a,l,w]of[[-1.57+(m+1.57)/12,50,13],[m,76,9]]){x.beginPath();x.moveTo(820,400);x.lineTo(820+Math.cos(a)*l,400+Math.sin(a)*l);x.strokeStyle=INK;x.lineWidth=w;x.lineCap='round';x.stroke()}
 // hanging lamp
 x.fillStyle=INK;x.fillRect(484,-600,10,820);let h=x.createRadialGradient(489,330,20,489,330,600);h.addColorStop(0,'rgba(255,220,140,.5)');h.addColorStop(1,'rgba(255,220,140,0)');x.fillStyle=h;x.fillRect(-300,200,1700,1100);x.beginPath();x.arc(489,310,92,Math.PI,0);x.closePath();x.fillStyle='#ef6f5e';x.fill();x.strokeStyle=INK;x.lineWidth=11;x.stroke()}
const KID={sk:'#bd7b52',ear:'#a86a45',top:'#e8a33d',dk:'#b87420',hair:'#33223a',hi:'#5a3f63'},MOM={mom:1,sk:'#c98a60',ear:'#b57648',top:'#7a5bb0',dk:'#553c85',hair:'#5c4a55',hi:'#8d7a86'};
function kid(t,m,P=KID,cx=430){const cy=900+Math.sin(t*2)*5,sh=m=='fear'?Math.sin(t*55)*3:0;x.save();x.translate(sh,0);
 if(P.seat=='car'){rr(cx-120,690,240,260,70,'#2b2f45',INK,12);rr(cx-230,900,460,620,90,'#353a55',INK,12)}else if(P.seat=='desk'){rr(cx-215,860,430,520,90,'#2d3350',INK,12)}else if(!P.mom){rr(cx-410,1000,820,460,90,'#3f8f8a',INK,12);x.fillStyle=INK;x.fillRect(cx-5,1010,9,300)}else el(cx,-265+cy,84,78,P.hair,INK,10);
 // body
 rr(cx-150,1050,300,420,90,P.top,INK,11);x.beginPath();x.moveTo(cx-60,1062);x.quadraticCurveTo(cx,1150,cx+60,1062);x.strokeStyle=P.dk;x.lineWidth=16;x.stroke();
 lim([[cx-40,1110],[cx-44,1150],[cx-38,1190]],7,'#e8efe9');lim([[cx+40,1110],[cx+44,1150],[cx+38,1190]],7,'#e8efe9');
 // head
 x.save();x.translate(cx,cy);x.rotate(m=='laugh'?Math.sin(t*9)*.035:Math.sin(t*1.4)*.015);
 el(-172,20,34,42,P.ear,INK);el(172,20,34,42,P.ear,INK);
 rr(-172,-170,344,340,150,P.sk,INK,11);
 x.save();x.beginPath();x.roundRect(-166,-164,332,328,146);x.clip();let g=x.createRadialGradient(60,240,20,60,240,330);g.addColorStop(0,'rgba(150,215,255,.6)');g.addColorStop(1,'rgba(150,215,255,0)');x.fillStyle=g;x.fillRect(-200,-200,400,400);x.restore();
 // curly hair
 const cur=[[-160,-70,48],[-140,-130,58],[-80,-178,64],[0,-196,68],[80,-178,64],[140,-130,58],[160,-70,48]];for(const[a,b,r]of cur)el(a,b,r+9,r+9,INK);for(const[a,b,r]of cur)el(a,b,r,r,P.hair);rr(-140,-165,280,72,36,P.hair);
 for(const[a,b]of[[-95,-185],[0,-205],[90,-185]]){x.beginPath();x.arc(a,b,26,3.4,5.6);x.strokeStyle=P.hi;x.lineWidth=8;x.stroke()}
 const bl=t%2.7<.12&&m!='fear',lk=m=='mom'?Math.sin(t*1.5)*11:0;
 for(const e of[-68,68]){if(m=='laugh'||bl){x.beginPath();x.arc(e,12,24,m=='laugh'?3.5:.3,m=='laugh'?5.9:2.8);x.strokeStyle=INK;x.lineWidth=11;x.stroke()}else{const R=m=='fear'?42:32;el(e,0,R,R*1.12,'#fff',INK,7);el(e+lk,m=='fear'?0:8,m=='fear'?13:19,m=='fear'?15:22,INK);el(e+lk-5,m=='fear'?-6:0,6,6,'#fff')}
  x.beginPath();const u=m=='fear'?-1:0,s=Math.sign(e);x.moveTo(e-34*s,-58+u*22);x.lineTo(e+34*s,-58-u*4);x.strokeStyle=INK;x.lineWidth=12;x.stroke()}
 if(m=='laugh'){x.beginPath();x.moveTo(-52,66);x.quadraticCurveTo(0,74,52,66);x.quadraticCurveTo(38,132,0,132);x.quadraticCurveTo(-38,132,-52,66);x.fillStyle='#5d1a2a';x.fill();x.strokeStyle=INK;x.lineWidth=8;x.stroke()}
 else if(m=='fear')el(0,98,24,32,'#40121f',INK,8);else if(m=='smile'){x.beginPath();x.moveTo(-42,78);x.quadraticCurveTo(0,122,42,78);x.strokeStyle=INK;x.lineWidth=10;x.stroke()}else{x.beginPath();x.moveTo(-28,92);x.lineTo(26,88);x.strokeStyle=INK;x.lineWidth=10;x.stroke()}
 if(P.mom){for(const e of[-68,68])rr(e-52,-42,104,96,40,'rgba(255,255,255,.12)','#e5b94e',9);x.beginPath();x.moveTo(-16,0);x.lineTo(16,0);x.strokeStyle='#e5b94e';x.lineWidth=9;x.stroke()}else for(const e of[-112,112])el(e,70,26,15,'rgba(235,90,80,.35)');
 x.restore();
 // front
 if(P.mom){rr(-600,1330,2300,1400,20,'#b9774c',INK,12);x.fillStyle='rgba(60,25,15,.25)';for(let i=0;i<5;i++)x.fillRect(-600,1420+i*110,2300,8);
  rr(700,1210,130,140,22,'#fff6e0',INK,10);x.beginPath();x.arc(838,1278,34,-1.4,1.4);x.strokeStyle=INK;x.lineWidth=16;x.stroke();for(let i=0;i<2;i++){x.beginPath();for(let q=0;q<9;q++)x.lineTo(742+i*46+Math.sin(q*.9+t*3+i)*11,1180-q*13);x.strokeStyle='rgba(255,255,255,.45)';x.lineWidth=9;x.stroke()}}
 else if(!P.seat){rr(cx-600,1330,1200,1300,70,'#4aa39c',INK,12);for(const q of[-1,1])rr(cx+q*400-90,1150,180,900,80,'#3f8f8a',INK,12)}
 // phone + arms
 x.save();x.shadowColor='#8fd6ff';x.shadowBlur=80;rr(cx-58,1120,116,190,20,'#10142a',INK,8);x.restore();
 lim([[cx-150,1140],[cx-190,1330],[cx-62,1250]],64,P.top);lim([[cx+150,1140],[cx+190,1330],[cx+62,1250]],64,P.top);el(cx-60,1246,32,32,P.sk,INK);el(cx+60,1246,32,32,P.sk,INK);
 x.restore()}
function bub(s,y,me,k){if(k<=0)return;x.font='600 46px Inter';const ls=s.split('/'),w=Math.max(...ls.map(l=>x.measureText(l).width))+72,h=ls.length*58+44;x.save();const ax=me?830:250;x.translate(ax,y+h);x.scale(pop(k),pop(k));x.translate(-ax,-y-h);rr(me?830-w:250,y,w,h,38,me?'#e07a4f':'#4a4270');ls.forEach((l,i)=>txt(l,(me?830-w:250)+36,y+22+29+i*58,46,'#fff','left',600));x.restore()}

const CAR={...KID,top:'#3d4a6b',dk:'#28324d',seat:'car'},DESK={...CAR,seat:'desk'};
function city(t){let g=x.createLinearGradient(0,0,0,1400);g.addColorStop(0,'#0c1128');g.addColorStop(1,'#2a2f58');x.fillStyle=g;x.fillRect(-600,-600,2300,3200);for(let i=0;i<30;i++){const a=(i*211)%1500-200,b=420+(i*137)%620,R=22+i%5*13;x.globalAlpha=.22+.1*Math.sin(t*1.3+i);el(a,b,R,R,['#ffb35c','#ff6a5e','#7fb4ff','#ffe0a0'][i%4])}x.globalAlpha=1}
function car(t,m,glow){city(t);kid(t,m,CAR,540);
 // windshield frame
 x.save();x.strokeStyle='#11152a';x.lineWidth=150;x.beginPath();x.moveTo(-60,1500);x.lineTo(110,330);x.quadraticCurveTo(540,240,970,330);x.lineTo(1140,1500);x.stroke();x.restore();x.fillStyle='#11152a';x.fillRect(-600,-600,2300,860);
 rr(440,300,200,70,24,'#1c2240',INK,8);
 x.beginPath();x.moveTo(-600,1420);x.quadraticCurveTo(540,1330,1700,1420);x.lineTo(1700,2700);x.lineTo(-600,2700);x.closePath();x.fillStyle='#1a1f38';x.fill();x.strokeStyle=INK;x.lineWidth=12;x.stroke();
 x.beginPath();x.arc(540,1790,330,0,7);x.strokeStyle=INK;x.lineWidth=74;x.stroke();x.strokeStyle='#39405f';x.lineWidth=52;x.stroke();
 x.lineCap='round';for(let i=0;i<46;i++){const a=(i*173)%900+90,sp=i%3?90:260,b=330+((i*271+t*sp)%1050),l=i%3?0:26;x.strokeStyle='rgba(190,215,255,.42)';x.lineWidth=i%3?9:6;x.beginPath();x.moveTo(a,b);x.lineTo(a-2,b+l+1);x.stroke()}}
function office(t,u){const n=u%1,mix=(a,b)=>{const p=q=>[1,3,5].map(i=>parseInt(q.substr(i,2),16)),A=p(a),B=p(b);return`rgb(${A.map((v,i)=>v+(B[i]-v)*n|0)})`};let g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,'#1d2140');g.addColorStop(1,'#3a3558');x.fillStyle=g;x.fillRect(-600,-600,2300,3200);
 x.save();x.beginPath();x.roundRect(90,300,440,480,18);x.clip();g=x.createLinearGradient(0,300,0,780);g.addColorStop(0,mix('#0b1030','#7fb7e8'));g.addColorStop(1,mix('#1b2350','#ffb988'));x.fillStyle=g;x.fillRect(90,300,440,480);const sy=860-n*380;el(400,sy,54,54,'#ffe3a0');if(n<.4){x.globalAlpha=1-n*2.5;el(210,390+n*200,34,34,'#f3efcf');x.globalAlpha=1}for(let i=0;i<7;i++){const h=90+(i*67)%150;x.fillStyle=mix('#090d22','#4a4670');x.fillRect(90+i*64,780-h,58,h);x.fillStyle='rgba(255,215,130,.7)';for(let k=0;k<4;k++)if((i*3+k*5)%4)x.fillRect(102+i*64+k%2*22,795-h+(k>>1)*34,10,14)}x.restore();rr(90,300,440,480,18,null,INK,14);x.fillStyle=INK;x.fillRect(304,300,12,480);
 el(810,460,115,115,'#fff6e0',INK,14);for(const[a,l,w]of[[-1.57+u*6.28,54,13],[-1.57+u*75,84,9]]){x.beginPath();x.moveTo(810,460);x.lineTo(810+Math.cos(a)*l,460+Math.sin(a)*l);x.strokeStyle=INK;x.lineWidth=w;x.lineCap='round';x.stroke()}
 kid(t*1.6,'bed',DESK,540);
 rr(-600,1345,2300,1400,10,'#6b4a3c',INK,12);
 // laptop back
 rr(335,1085,410,270,24,'#aab4cc',INK,11);el(540,1215,24,24,'#7f8aa8');rr(290,1345,500,28,12,'#8590ad',INK,8);
 // lamp + mug
 lim([[960,1345],[1010,1120],[900,980]],14,'#e07a4f');el(960,1348,70,18,'#e07a4f',INK,9);x.save();x.translate(890,975);x.rotate(.5);x.beginPath();x.moveTo(-34,-50);x.lineTo(34,-50);x.lineTo(80,40);x.lineTo(-80,40);x.closePath();x.fillStyle='#e07a4f';x.fill();x.strokeStyle=INK;x.lineWidth=10;x.stroke();x.restore();let h=x.createRadialGradient(850,1080,10,850,1080,380);h.addColorStop(0,'rgba(255,210,130,.4)');h.addColorStop(1,'rgba(255,210,130,0)');x.fillStyle=h;x.fillRect(400,700,900,800);
 for(let i=0;i<=Math.floor(u*1.99);i++)rr(50+i*90,1262,80,88,14,'#fff6e0',INK,8)}
function shell(t,e,name,time,f){let g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,'#12162f');g.addColorStop(1,'#3a3563');x.fillStyle=g;x.fillRect(0,0,1080,1920);
 for(let i=0;i<22;i++){const a=(i*397)%1080,b=(i*733)%1920+Math.sin(t+i)*14;el(a,b,26+i%5*14,26+i%5*14,['rgba(255,179,92,.10)','rgba(127,180,255,.10)','rgba(255,106,94,.08)'][i%3])}
 const z=1+.012*e;x.save();x.translate(540,840);x.scale(z,z);x.translate(-540,-840);x.save();x.shadowColor='rgba(120,150,255,.35)';x.shadowBlur=80;rr(190,270,700,1120,74,'#0f1226','#6a719c',10);x.restore();
 x.save();x.beginPath();x.roundRect(196,276,688,1108,70);x.clip();f();x.restore();
 txt(time,262,322,32,'#dfe4ff','left');rr(770,308,56,28,8,null,'#dfe4ff',4);rr(775,313,30,18,3,'#8ee0a0');x.restore()}
function head(name,sub){x.fillStyle='#0f1226';x.fillRect(196,276,688,324);txt(name,540,530,44,'#fff','center',800);if(sub)txt(sub,540,574,27,'#8f98c4');rr(240,600,600,3,1,'#2b3156')}
function face(cx,cy,r,skin,hair,bg,st){x.save();x.beginPath();x.arc(cx,cy,r,0,7);x.fillStyle=bg;x.fill();x.clip();const k=r/64;x.translate(cx,cy+14*k);x.scale(.25*k,.25*k);
 if(st==2)el(0,-205,84,70,hair,INK);if(st==3)rr(-215,-120,430,420,120,hair,INK,11);rr(-172,-150,344,320,150,skin,INK,11);if(st==1)rr(-180,-190,360,110,50,hair,INK,11);else for(const[a,b]of[[-140,-110],[-70,-150],[0,-160],[70,-150],[140,-110]])el(a,b,60,60,hair);
 for(const q of[-68,68]){el(q,10,20,24,INK);if(st==2)rr(q-52,-38,104,96,40,null,'#e5b94e',14)}x.beginPath();x.arc(0,60,42,.3,2.8);x.strokeStyle=INK;x.lineWidth=12;x.stroke();x.restore()}
const F=[['#e0ab7e','#2a1c18','#5a78b8',1],['#8a5a3c','#1d1720','#b86a5a',3],['#f0c8a0','#a8562c','#5a9a83',0],['#a06a45','#2b2030','#8a6bb8',1]];
function heart(a,b,r,al){x.save();x.globalAlpha=al;x.translate(a,b);x.beginPath();x.moveTo(0,r*.9);x.bezierCurveTo(-r*1.7,-r*.2,-r*.7,-r*1.3,0,-r*.4);x.bezierCurveTo(r*.7,-r*1.3,r*1.7,-r*.2,0,r*.9);x.fillStyle='#ff6f7d';x.fill();x.strokeStyle=INK;x.lineWidth=7;x.stroke();x.restore()}
function cam(z,fx,fy,f){x.save();x.translate(540,840);x.scale(z,z);x.translate(-fx,-fy);f();x.restore()}
function cap(t){const l=L.find(l=>t>=l[0]&&t<l[1]);if(!l)return;const ph=l[2].split('|'),W=ph.join(' ').split(' '),wt=W.map(w=>w.length+2+(/[.,]"?$/.test(w)?5:0)),tot0=wt.reduce((a,b)=>a+b),at=[0];wt.forEach((w,q)=>at.push(at[q]+w/tot0*(l[5]-l[4])));let i=0,b=0,p=0;while(i<W.length-1&&t-l[4]>=at[i+1])i++;while(i>=b+ph[p].split(' ').length){b+=ph[p].split(' ').length;p++}
 const ws=ph[p].split(' ');x.font='800 72px Montserrat';const sw=x.measureText(' ').width,ms=ws.map(w=>x.measureText(w).width),tot=ms.reduce((a,b)=>a+b)+sw*(ws.length-1);const k=.9+.1*pop((t-(b?l[4]+at[b]:l[0]))*8);x.save();x.translate(540,1500);x.scale(k,k);rr(-tot/2-38,-66,tot+76,132,30,'rgba(6,8,20,.93)');let a=-tot/2;ws.forEach((w,j)=>{x.font='800 72px Montserrat';x.textAlign='left';x.textBaseline='middle';x.fillStyle=j+b==i?'#ffcf5c':j+b<i?'#fff':'#9aa3cc';x.fillText(w,a,4);a+=ms[j]+sw});x.restore()}

// ---- main: scenes come from SC in the story's scenes.js, timing from tl.js ----
window.draw=t=>{x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;const l=L.find(l=>t<l[1]);
 if(!l){x.fillStyle='#000';x.fillRect(0,0,1080,1920);return}
 const t0=l[0],u=(t-t0)/(l[1]-t0);SC[l[3]](t,u,t0);
 const g=x.createRadialGradient(540,860,420,540,900,1250);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,window.VIG||'rgba(3,4,18,.6)');x.fillStyle=g;x.fillRect(0,0,1080,1920);cap(t)};
window.capWidths=()=>L.flatMap(l=>l[2].split('|').map(p=>{x.font='800 72px Montserrat';return[p,Math.round(x.measureText(p).width+76)]}));
