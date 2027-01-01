window.VIG='rgba(4,8,20,.5)';window.MOVE={new:'left',chest:'in',text:'right'};
const R=t=>Math.abs(Math.sin(t*12.9898)*43758.5)%1,B=60/BPM,RED='#ff2438';
const lg=(a,b,y=1900,m)=>{const g=x.createLinearGradient(0,0,0,y);g.addColorStop(0,a);if(m)g.addColorStop(.55,m);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(-1500,-1500,5200,5200)};
const glow=(a,b,r,c,al)=>{const g=x.createRadialGradient(a,b,6,a,b,r);g.addColorStop(0,`rgba(${c},${cl(al)})`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(a-r,b-r,2*r,2*r)};
const line=(p,c,w)=>{x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.strokeStyle=c;x.lineWidth=w;x.lineCap='round';x.lineJoin='round';x.stroke()};
const poly=(p,f,w=11)=>{x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.closePath();x.fillStyle=f;x.fill();x.strokeStyle=INK;x.lineWidth=w;x.lineJoin='round';x.stroke()};
const at=(X,Y,s,f,r=0)=>{x.save();x.translate(X,Y);x.rotate(r);x.scale(s,s);f();x.restore()};
const P=t=>Math.exp(-((t*BPM/60)%1)*3.2),ease=(a,b,e)=>ez((e-a)/(b-a));
function bod(t,Q,X,Y,s,o={}){const H=p=>p?[540+(p[0]-X)/s,1345+(p[1]-Y)/s]:0;x.save();x.translate(X,Y);if(o.rot)x.rotate(o.rot);x.scale(s,s);x.translate(-540,-1345);
 if(o.long){rr(402,1390,276,1500,30,Q.legs||'#2b3050',INK,11);line([[540,1530],[540,2900]],INK,9)}
 if(o.pre)o.pre();kid(t,'bed',{...Q,noglow:1,lip:0,seat:'x',hands:'free',L:H(o.l),R:H(o.r),feel:o.feel,nb:o.nb,look:o.look,lookY:o.lookY,tear:o.tear,droop:o.droop,held:o.held},540);x.restore()}
const YOU=CAST.You,INE=CAST.Ines,WES=CAST.Wes;
const COAT={...YOU,fit:'jacket',in:YOU.top,top:'#2f3f5c',dk:'#202c44'},WET={...INE,fit:'tee',top:'#b9cbd8',dk:'#8aa0b2'},BIG={...INE,top:WES.top,dk:WES.dk},TEE={...WES,fit:'tee',top:'#efe7d6',dk:'#c9bfa8'};
// ---- the three photos of them, and the one of you two. Everything in canvas coordinates
const rain=(t,n,c,skip)=>{for(let i=0;i<n;i++){const a=((i*.618)%1)*1180-50,b=((R(i+3)*1700+t*900)%1700)-100;if(skip&&skip(a,b))continue;line([[a,b],[a-9,b+48]],c,6)}};
function street(t,o={}){lg(o.old?'#232848':'#1f3358',o.old?'#5a5478':'#4f7799',1300);
 for(let i=0;i<5;i++){const X=-60+i*250,h=700+R(i+2)*260;rr(X,1180-h,236,h,6,o.old?['#3a3a5c','#33345a'][i%2]:['#2c4a70','#35577c'][i%2],INK,9);for(let a=0;a<2;a++)for(let b=0;b<5;b++)rr(X+36+a*96,1180-h+40+b*112,62,66,5,R(i*7+a*3+b)>(o.old?.72:.42)?'#ffdf8a':(o.old?'#26284a':'#1f3a5e'),INK,6)}
 rr(-60,850,560,360,6,o.old?'#4b4668':'#3f6a80',INK,11);rr(-20,940,480,220,6,o.old?'#a98f6c':'#ffe6a0',INK,9);line([[220,940],[220,1160]],INK,8);for(let i=0;i<7;i++){x.beginPath();x.roundRect(-70+i*84,836,84,70,[0,0,40,40]);x.fillStyle=i%2?'#f3ead6':'#54779a';x.fill();x.strokeStyle=INK;x.lineWidth=7;x.stroke()}rr(90,764,270,64,12,'#f3ead6',INK,8);txt('CORNER DELI',225,798,34,'#2a3550','center',800);
 line([[960,1200],[960,520]],INK,30);line([[960,1200],[960,520]],'#55688a',14);glow(960,500,260,'255,225,150',o.old?.35:.6);el(960,500,44,44,'#fff0bd',INK,9);
 rr(-200,1190,1500,900,0,o.old?'#383a5a':'#35516e',INK,10);for(let i=0;i<9;i++)rr(40+R(i)*900,1220+R(i+4)*330,90+R(i+2)*150,12,6,o.old?'rgba(220,190,140,.16)':'rgba(255,226,150,.3)');
 if(o.old)for(let i=0;i<9;i++)at(R(i+1)*1080,1230+R(i+6)*260,1,()=>{el(0,0,22,10,'#b98a4a',INK,5)},R(i)*3);rain(t,50,'rgba(200,222,255,.32)')}
function brolly(X,Y,r,hx,hy,c1,c2){const c=Math.cos(r),n=Math.sin(r);for(const[c0,w]of[[INK,24],['#c9d2e2',10]])line([[X,Y],[hx,hy]],c0,w);at(X,Y,1,()=>{const top=()=>{x.beginPath();x.moveTo(-340,70);x.bezierCurveTo(-300,-210,300,-210,340,70);for(let i=0;i<4;i++)x.quadraticCurveTo(340-85-i*170,14,340-170*(i+1),70)};top();x.fillStyle=c1;x.fill();x.save();x.clip();for(const q of[-1,1]){x.beginPath();x.moveTo(0,-150);x.quadraticCurveTo(q*120,-120,q*170,70);x.lineTo(q*340,70);x.lineTo(q*340,-200);x.closePath();x.fillStyle=c2;if(q>0)x.fill()}x.restore();top();x.strokeStyle=INK;x.lineWidth=12;x.lineJoin='round';x.stroke();for(const q of[-1,1]){x.beginPath();x.moveTo(0,-138);x.quadraticCurveTo(q*120,-100,q*170,68);x.strokeStyle=INK;x.lineWidth=7;x.stroke()}line([[0,-140],[0,-176]],INK,14)},r)}
const drips=(t,X,Y,w,n=6)=>{for(let i=0;i<n;i++){const k=(t*.9+R(i))%1,a=X+(R(i+4)-.5)*w;x.globalAlpha=(1-k)*.95;el(a,Y+k*130,8,13,'#c6e6ff',INK,4)}x.globalAlpha=1};
const splash=(t,X,Y)=>{for(let i=0;i<7;i++){const k=(t*1.7+i/7)%1,a=-2.7+R(i)*2.2;x.globalAlpha=1-k;el(X+Math.cos(a)*90*k,Y+Math.sin(a)*80*k+50*k*k,7,9,'#d9f0ff',INK,3)}x.globalAlpha=1};
// 1: rain, his umbrella is all over her
function ph1(t,o={}){street(t);
 bod(t,WES,705,1400,.92,{long:1,feel:FEELS.happy,look:-13,lookY:2,l:[535,1130],r:[860,1390],held:0});
 // wet shoulder
 x.save();x.beginPath();x.roundRect(705-138,1400-271,276,386,80);x.clip();el(835,1170,84,110,'#225842');el(815,1265,46,62,'#225842');x.restore();
 bod(t+.6,INE,375,1410,.92,{long:1,feel:FEELS.joy,look:12,nb:1,l:[260,1400],r:[500,1390]});
 brolly(400,500,-.20,535,1130,'#f4ecd8','#dccfb2');lim([[567,1210],[585,1250],[535,1134]],58,WES.top);el(535,1130,31,31,WES.sk,INK,9);
 rain(t+3,46,'rgba(214,234,255,.75)',(a,b)=>a<745&&b>360);splash(t,848,1165);splash(t+.4,815,1158);drips(t,850,1235,80);}
// 2: rooftop, cold, she has his jacket on
function ph2(t){lg('#101c3c','#3c5f8c',1250);for(let i=0;i<40;i++)el(R(i)*1080,R(i+9)*600,3,3,'rgba(255,255,255,.7)');for(let i=0;i<10;i++){const h=260+R(i+1)*340;rr(-30+i*116,1200-h,108,h,4,'#1c3156',INK,8);for(let k=0;k<6;k++)if(R(i*3+k)>.35)rr(-8+i*116+(k%2)*44,1225-h+(k>>1)*62,22,28,3,'#ffdf8a')}
 x.beginPath();x.moveTo(-40,330);x.quadraticCurveTo(540,500,1120,330);x.strokeStyle=INK;x.lineWidth=7;x.stroke();for(let i=0;i<11;i++){const k=i/10,X=-40+k*1160,Y=330+Math.sin(k*3.14)*85;glow(X,Y+20,70,'255,224,140',.5);el(X,Y+20,15,19,'#ffe79a',INK,5)}
 rr(-200,1160,1500,900,0,'#2a3f60',INK,12);rr(-200,1130,1500,44,10,'#50698c',INK,10);
 const sh=Math.sin(t*50)*2.5;bod(t,TEE,720+sh,1400,.94,{long:1,feel:FEELS.soft,look:-12,l:[655,1290],r:[785,1270]});
 // bare arms hugging himself
 for(const[a,b,c]of[[[582,1215],[590,1330],[745,1268]],[[858,1215],[862,1345],[690,1300]]])lim([[a[0]+sh,a[1]],[b[0]+sh,b[1]],[c[0]+sh,c[1]]],46,WES.sk);for(const q of[-1,1])rr(720+sh+q*134-40,1168,80,76,26,TEE.top,INK,9);
 for(const[a,b]of[[555,1000],[905,1020]])for(let i=0;i<3;i++)line([[a+(a<700?-i*22:i*22),b-26],[a+(a<700?-i*22-10:i*22+10),b],[a+(a<700?-i*22:i*22),b+26]],'#bfe4ff',7);
 bod(t+.5,BIG,350,1420,1.0,{long:1,feel:FEELS.happy,look:12,l:[255,1420],r:[455,1420]});for(const[a,w]of[[1215,0],[1300,0],[1385,0]])for(const q of[-1,1])line([[350+q*62,a],[350+q*136,a+6]],'rgba(0,0,0,.28)',8);
 for(const q of[-1,1]){rr(350+q*100-48,1356,96,74,26,WES.top,INK,10)}
 for(let i=0;i<3;i++){const k=(t*.35+i/3)%1;x.globalAlpha=(1-k)*.45;el(640-k*40,1060-k*90,18+k*34,14+k*24,'#e6f2ff')}x.globalAlpha=1;for(let i=0;i<34;i++)el((R(i)*1200+Math.sin(t+i)*30)%1200-60,(R(i+5)*1400+t*70)%1400,6,6,'rgba(255,255,255,.85)')}
// 3: noodle place, he only looks at her
function ph3(t){lg('#274a6a','#6fa0a8',1300);for(let i=0;i<9;i++)rr(-60+i*136,240,128,760,4,'rgba(255,255,255,.07)');rr(330,300,420,110,16,'#f3ead6',INK,10);txt('NOODLES',540,358,62,'#2a3550','center',800);for(const X of[190,890]){line([[X,100],[X,430]],INK,8);glow(X,500,330,'255,225,140',.55);el(X,490,92,70,'#ffe7a0',INK,10)}
 for(const X of[270,810])rr(X-210,930,420,600,70,'#31587a',INK,12);
 bod(t,TEE,785,1330,.94,{feel:FEELS.soft,look:-14,lookY:2,l:[700,1085],r:[920,1310],nb:1});
 bod(t+.3,INE,300,1330,.94,{feel:FEELS.joy,look:12,l:[130,1040+Math.sin(t*5)*26],r:[480,1060+Math.cos(t*5)*26],nb:1});
 rr(-300,1255,1700,900,20,'#c99a62',INK,12);for(const X of[300,720]){steam(X,1210,t,2,8);el(X,1262,112,30,'#f3ead6',INK,8);x.beginPath();x.moveTo(X-112,1264);x.quadraticCurveTo(X-90,1360,X,1362);x.quadraticCurveTo(X+90,1360,X+112,1264);x.closePath();x.fillStyle='#4f86a8';x.fill();x.strokeStyle=INK;x.lineWidth=9;x.stroke();el(X,1262,84,19,'#e9c56a',INK,6)}
 line([[150,1330],[205,1240]],INK,12)}
// old one: same corner, last November. Umbrella, jacket and phone are all yours
function old(t){street(t,{old:1});
 bod(t,COAT,715,1400,.94,{long:1,feel:FEELS.calm,look:10,lookY:13,l:[478,1185],r:[850,1215]});brolly(690,500,.06,474,1222,'#5b7398','#47597c');el(482,1180,32,32,YOU.sk,INK,9);
 glow(850,1150,170,'170,215,255',.55);at(850,1160,1,()=>{rr(-45,-82,90,160,16,'#10142a',INK,8);rr(-34,-70,68,136,8,'#a9d8ff')},.12);el(858,1222,30,30,YOU.sk,INK,9);
 bod(t+.4,WET,255,1415,.92,{long:1,feel:FEELS.hurt,look:12,nb:1,l:[325,1275],r:[185,1305]});
 rain(t+3,64,'rgba(206,222,250,.75)',(a,b)=>a>420&&b>380);splash(t,145,1190);splash(t+.3,368,1190);for(const X of[62,447])drips(t+X,X,1050,26,4);for(const[a,b,w,h]of[[165,1235,46,60],[345,1235,44,56],[250,1370,70,30]])el(a,b,w,h,'rgba(90,120,145,.4)')}
// ---- the phone with a photo open in the pen tool
const Z=(z,fx,fy)=>({z,fx,fy}),W=(c,p)=>[540+(p[0]-c.fx)*c.z,820+(p[1]-c.fy)*c.z];
const mixZ=(a,b,k)=>Z(a.z+(b.z-a.z)*k,a.fx+(b.fx-a.fx)*k,a.fy+(b.fy-a.fy)*k);
const FULL=Z(.9,540,825),pic=(c,f,dx=0)=>{x.save();x.translate(540+dx,820);x.scale(c.z,c.z);x.translate(-c.fx,-c.fy);f();x.restore()};
function phone(t,f,o={}){lg(TH.bg1,TH.bg2);rr(22,120,1036,2100,96,TH.screen,TH.frame,11);x.save();x.beginPath();x.roundRect(54,350,972,1060,30);x.clip();f();x.restore();rr(54,350,972,1060,30,null,INK,8);
 txt(o.who||'from Tay',80,292,38,'#fff','left',800);txt(o.when||'11:48 PM',80,329,30,'#93a3c2','left',600);
 const u=o.undo||0;x.save();x.translate(890,294);x.scale(1-.1*u,1-.1*u);rr(-118,-36,236,72,36,u?'#fff':'#26324e',INK,6);const c=u?'#16203a':'#fff';x.beginPath();x.arc(-66,4,17,-2.6,2.0);x.strokeStyle=c;x.lineWidth=7;x.lineCap='round';x.stroke();line([[-86,-18],[-82,-4],[-67,-8]],c,7);txt('Undo',26,2,36,c,'center',800);x.restore();
 // pens under the caption
 [['#f4f7ff',0],['#ffe45c',0],[RED,1],['#5ba7ff',0],['#4fc08d',0]].forEach(([c,on],i)=>{const X=240+i*150,Y=1790-(on?50:0);rr(X-34,Y,68,300,12,'#dfe5f2',INK,8);poly([[X-34,Y],[X+34,Y],[X+14,Y-58],[X-14,Y-58]],'#b9c3d8',8);poly([[X-14,Y-58],[X+14,Y-58],[X+5,Y-86],[X-5,Y-86]],c,6);rr(X-34,Y+34,68,26,0,c,INK,6)})}
const hand=(p,lift=0)=>finger(p[0]+lift*150,p[1]+lift*330,YOU.sk,YOU.top,.82);
// ---- your room at night: rain on the glass, phone light from below
function den(t){lg('#131c38','#26365c',1700);rr(560,250,420,560,16,'#2f4870',INK,14);x.save();x.beginPath();x.rect(568,258,404,544);x.clip();glow(860,620,240,'255,224,150',.5);for(let i=0;i<5;i++)rr(560+i*90,620+R(i)*110,84,300,3,'#1d2d4e',INK,6);rain(t,60,'rgba(190,215,255,.4)');x.restore();line([[770,256],[770,804]],INK,12);line([[566,530],[974,530]],INK,12);
 rr(90,420,250,200,10,'#3d5580',INK,10);line([[120,590],[190,500],[240,550],[310,470]],'#8fb0d8',9);rr(-100,1000,1300,500,70,'#33486e',INK,13);for(let i=0;i<5;i++)line([[60+i*240,1040],[60+i*240,1400]],'rgba(0,0,0,.2)',10)}
const mob=(X,Y,s=1)=>{at(X,Y,s,()=>{x.save();x.shadowColor='#a9d4ff';x.shadowBlur=90;rr(-66,-116,132,232,24,'#10142a',INK,9);x.restore();el(0,-82,11,11,'#3a4668')})};
function me(t,o){den(t);glow(540,1260,620,'170,210,255',.35+.18*P(t));bod(t,YOU,540,1400,1.12,{long:1,l:[448,1265],r:[632,1265],nb:o.nb,...o});mob(540,1250,1.05);for(const q of[-1,1])el(540+q*74,1284,35,35,YOU.sk,INK,10);if(!o.nobed)rr(-300,1450,1700,900,70,'#415a86',INK,13)}
// a red scribble that grows: k 0 to 1 = how much is out
function scrib(k,X,Y,r0,r1,col,n=900,w=13,seed=0){const m=Math.floor(n*cl(k));x.beginPath();for(let i=0;i<=m;i++){const q=i/n,r=r0+(r1-r0)*Math.pow(q,1.3),a=i*.1+Math.sin(i*.016+seed)*2.2,d=.55+.45*Math.sin(i*.037+seed*2);x.lineTo(X+Math.cos(a)*r*d,Y+Math.sin(a)*r*d*1.05)}x.strokeStyle=col;x.lineWidth=w;x.lineCap='round';x.lineJoin='round';x.stroke()}
const RING={wes:[705,985,205,225],wet:[848,1215,118,128],arms:[720,1290,205,120],gap:[922,1335,100,72],you:[715,990,205,225]};
const three=()=>{x.save();x.globalAlpha=.42;mark(190,1245,135,120,1,{seed:2});mark(650,1262,122,118,1,{seed:3});mark(852,1170,110,130,1,{seed:4});x.restore()};
const chat=(t,e)=>{if(e<4.3)return cam(1,540,840,()=>shell(t,0,'','12:31',()=>{head('Ines');avatar(540,430,62,INE,'#54779a','smile');txt('Aug 3',540,640,26,'#8f98c4');bub('happy birthday',670,1,9);bub('thank you Malik',800,0,9);txt('Today 12:31 AM',540,950,26,'#8f98c4');bub('can we talk?',990,1,(e-1.5)*6);bub('about what?',1120,0,(e-2.95)*6)}));
 const q=e-4.3;cam(1.62+.12*ez(q/1.2),540,985,()=>me(t,{feel:feel(q,[[0,'hurt'],[.3,'hurt'],[.9,'guard']]),lookY:9,nb:1}))};
window.SC={
hook:(t,u,t0)=>{const e=t-t0,c=mixZ(Z(1.2,640,930),FULL,ease(1.7,2.9,e));phone(t,()=>{pic(c,()=>{ph1(t);SC.tip=mark(...RING.wes,cl(.3+e/1.0),{seed:1})})});hand(W(c,SC.tip),ease(.72,1.25,e))},
pings:(t,u,t0)=>{const e=t-t0;cam(1,540,840,()=>shell(t,0,'','',()=>{lg('#27406b','#0f1830',1400);for(let i=0;i<7;i++)el(300+R(i)*500,420+i*150,90+R(i+2)*90,90+R(i+2)*90,'rgba(140,180,235,.10)');txt(e<.8?'11:48':e<1.5?'11:52':e<2.9?'11:57':'12:03',540,430,120,'#fff','center',800);
 const N=[['Tay','bro is that ines??','#4f86a8'],['Jo','u seen this yet','#3e8f6d'],['Rico','sorry man','#7a6bb0'],['Mom','She looks so happy!','#c99a42']];N.forEach(([n,m,col],i)=>{const a=[.1,.8,1.5,2.2][i]+(i==3?.7:0),k=(e-a)*5;if(k<=0)return;const Y=560+i*190;at(540,Y+80,Math.max(.01,pop(k)),()=>{rr(-312,-80,624,162,34,'rgba(238,243,252,.96)',INK,6);el(-246,0,42,42,col,INK,6);txt(n[0],-246,3,44,'#fff','center',800);txt(n,-184,-32,36,'#131a30','left',800);txt(m,-184,24,34,'#39435e','left',600);x.save();x.beginPath();x.roundRect(206,-56,88,112,14);x.clip();x.translate(250,20);x.scale(.14,.14);x.translate(-540,-1060);[ph1,ph2,ph3,ph1][i](t);x.restore();rr(206,-56,88,112,14,null,INK,5)})})}))},
new:(t,u,t0)=>{const e=t-t0,c=mixZ(Z(1.5,375,960),Z(1.5,690,985),ease(.7,1.4,e));phone(t,()=>pic(mixZ(c,Z(1.05,540,930),ease(2.2,3.0,e)),()=>ph1(t)))},
off:(t,u,t0)=>{const e=t-t0;cam(1.06+.2*ez(u),540,960,()=>me(t,{feel:feel(e,[[0,'hurt'],[.7,'hurt'],[1.7,'guard']]),lookY:10,look:4*Math.sin(e*3),nb:1}))},
wet:(t,u,t0)=>{const e=t-t0,c=mixZ(Z(1.35,800,1120),Z(.98,520,850),ease(1.9,2.9,e));phone(t,()=>pic(c,()=>{ph1(t);SC.tip=mark(...RING.wet,cl((e-.1)/.75),{seed:2})}));hand(W(c,SC.tip),ease(.95,1.6,e))},
coat:(t,u,t0)=>{const e=t-t0,c=mixZ(Z(1.25,740,1130),Z(.98,540,930),ease(2.5,3.2,e));phone(t,()=>pic(c,()=>{ph2(t);SC.tip=mark(...RING.arms,cl((e-1.6)/.75),{seed:3})}),{who:'from Jo',when:'11:52 PM'});hand(W(c,SC.tip),3.6*(1-ease(1.1,1.6,e))+ease(2.4,3,e))},
phone:(t,u,t0)=>{const e=t-t0,c=mixZ(Z(1.25,800,1180),Z(.98,540,880),ease(2.3,3.1,e));phone(t,()=>pic(c,()=>{ph3(t);SC.tip=mark(...RING.gap,cl((e-.3)/.75),{seed:4})}),{who:'from Rico',when:'11:57 PM'});hand(W(c,SC.tip),ease(1.2,1.9,e))},
chest:(t,u,t0)=>{const e=t-t0,k=ease(0,4.3,e);cam(1.18-.16*ez(u),540,960,()=>{me(t,{feel:feel(e,[[0,'guard'],[.8,'hurt'],[2.6,'heavy'],[4.2,'shut']]),lookY:8,droop:.5*k,nb:1});const p=1+.05*P(t);at(540,1180,p,()=>{scrib(.04+.96*k,0,0,10,90+900*k,'rgba(60,0,20,.5)',3200,20);scrib(.04+.96*k,0,0,10,90+900*k,RED,3200,11)});
 // his face stays clear of it
 x.save();x.beginPath();x.ellipse(540,872+34*k,262,232,0,0,7);x.clip();me(t,{feel:feel(e,[[0,'guard'],[.8,'hurt'],[2.6,'heavy'],[4.2,'shut']]),lookY:8,droop:.5*k,nb:1,tear:e>2?1:0});x.restore()})},
fights:(t,u,t0)=>{const e=t-t0,g=ease(2.7,3.1,e);cam(1.0+.08*ez(u),540,900,()=>{lg('#4a3b5e','#a98a86',1600);for(let i=0;i<8;i++)rr(-60+i*160,-100,80,1100,0,'rgba(255,255,255,.05)');rr(40,980,1000,560,90,'#6f5d86',INK,13);rr(-30,1080,150,500,60,'#5f4e76',INK,12);rr(960,1080,150,500,60,'#5f4e76',INK,12);
 bod(t,YOU,290,1420,.9,{feel:feel(e,[[0,'guard'],[2.8,'guard'],[3.6,'hurt']]),look:-12+25*ease(2.9,3.4,e),l:[250,1290],r:[395,1310]});x.save();x.globalAlpha=1-g;if(g<1)bod(t+.5,{...INE,fit:'tee',top:'#7fb0c0',dk:'#5b8c9c'},790,1420,.9,{feel:FEELS.guard,look:12,l:[690,1310],r:[830,1290]});x.restore();
 rr(-100,1400,1300,500,60,'#7d6a95',INK,13);const k=cl(e/2.2),p=1+.06*P(t);at(375,640,p,()=>{scrib(k,0,0,20,200,INK,900,20,1);scrib(k,0,0,20,200,'#9fb8d6',900,11,1)});x.save();x.globalAlpha=1-g;at(705,640,p,()=>{scrib(k,0,0,20,200,INK,900,20,3);scrib(k,0,0,20,200,'#f4c430',900,11,3)});x.restore()});rr(390,262,300,74,37,'#f3ead6',INK,8);txt('a year ago',540,301,42,'#4a3b5e','center',800);},
text:(t,u,t0)=>chat(t,t-t0),
reply:(t,u,t0)=>chat(t,t-t0+2.8),
proof:(t,u,t0)=>{const e=t-t0,o=ease(1.5,2.0,e),A=Z(1.0,540,850),b1=Z(1.35,330,1060),b2=Z(1.35,640,1110),b3=Z(1.5,800,1110),cc=mixZ(mixZ(mixZ(mixZ(A,b1,ease(2.0,2.5,e)),b2,ease(3.7,4.2,e)),b3,ease(5.3,5.8,e)),Z(.98,540,850),ease(7.3,8.1,e));let tp=[190,1245];
 phone(t,()=>{if(o<1){x.fillStyle='#101830';x.fillRect(0,0,1080,1920);const s=900*(1-Math.pow(1-cl(e/1.4),3));for(let i=0;i<24;i++){const X=60+(i%3)*324,Y=360+((i/3)|0)*324-s;if(Y>1420||Y<0)continue;x.save();x.beginPath();x.roundRect(X,Y,312,312,12);x.clip();const r=i%5;x.translate(X+156,Y+156);x.scale(.33,.33);x.translate(-540,-900);if(i==13)old(t);else{lg(['#54779a','#8a7f9c','#c99a62','#5a8f86','#6f5d86'][r],'#dfe5f2',1900);bod(i,i%2?YOU:COAT,330+(i%3)*60,1500,1,{feel:FEELS[['happy','calm','soft'][i%3]],look:0});bod(i+1,{...INE,fit:'tee',top:['#7fb0c0','#f3ead6','#b7a4d6'][i%3]},790,1500,1,{feel:FEELS[['happy','joy','soft'][(i+1)%3]],look:0})}x.restore()}}
  if(o>0){x.save();x.translate(540,960);x.scale(.33+.67*o,.33+.67*o);x.translate(-540,-960);x.beginPath();x.roundRect(54,350,972,1060,30);x.clip();pic(cc,()=>{old(t);if(e>2.0)tp=mark(190,1245,135,120,cl((e-2.5)/.5),{seed:2});if(e>3.7)tp=mark(650,1262,122,118,cl((e-4.1)/.5),{seed:3});if(e>5.3)tp=mark(852,1170,110,130,cl((e-5.7)/.5),{seed:4})});x.restore()}},{who:'your photos',when:'last November'});
 // the matching picture of him, small, in the corner
 const I=[[2.95,4.05,()=>{ph1(t);mark(...RING.wet,1,{seed:2,w:26})},830,1170],[4.55,5.65,()=>{ph2(t);mark(...RING.arms,1,{seed:3,w:26})},640,1130],[6.15,7.5,()=>{x.translate(740,1130);x.scale(.8,.8);x.translate(-740,-1130);ph3(t);mark(...RING.gap,1,{seed:4,w:30})},740,1130]];for(const[a,b,f,fx,fy]of I)if(e>a&&e<b){const k=pop((e-a)*6)*(1-ease(b-.12,b,e)),q=a<3?[830,620]:a<5?[235,560]:[235,1200];at(q[0],q[1],Math.max(.01,k),()=>{rr(-176,-186,352,372,24,'#fff',INK,9);x.save();x.beginPath();x.roundRect(-160,-170,320,340,14);x.clip();x.scale(.55,.55);x.translate(-fx,-fy);f();x.restore();rr(-62,-214,124,58,29,RED,INK,7);txt('HIM',0,-184,34,'#fff','center',800)},a<3?.05:-.05);}
 if(e>2){const lf=e<3.7?1-ease(2.1,2.5,e)+ease(3,3.4,e):e<5.3?1-ease(3.75,4.1,e)+ease(4.6,5,e):1-ease(5.35,5.7,e)+ease(6.2,6.6,e);hand(W(cc,tp),lf*1.5)}},
there:(t,u,t0)=>{const e=t-t0,c=mixZ(Z(.98,540,850),Z(1.2,590,950),ease(.3,1.9,e));phone(t,()=>pic(c,()=>{old(t);three();SC.tip=mark(...RING.you,cl((e-.5)/1.45),{seed:1})}),{who:'your photos',when:'last November'});hand(W(c,SC.tip),1.2*(1-ease(0,.5,e))+ease(2.1,2.6,e)*.9);},
end:(t,u,t0)=>{const e=t-t0;if(e<1.6)return cam(1.36+.22*ez(e/1.6),540,960,()=>me(t,{feel:feel(e,[[0,'stun'],[.3,'awe'],[1.2,'hurt']]),lookY:9,nb:1,tear:e>.5?1:0}));
 if(e<3.6){const un=ease(2.5,3.1,e),dn=e>2.42&&e<3.1?1:0,A=[905,985],U=[968,296],k=ease(1.75,2.35,e);return cam(1.0+.14*ease(1.6,2.4,e),540,840-60*ease(1.6,2.4,e),()=>{phone(t,()=>pic(Z(1.0,540,850),()=>{old(t);three();mark(...RING.you,1-un,{seed:1})}),{who:'your photos',when:'last November',undo:dn});finger(A[0]+(U[0]-A[0])*k,A[1]+(U[1]-A[1])*k+(dn?9:0)+ease(3.1,3.5,e)*60,YOU.sk,YOU.top,.82)})}
 const q=e-3.6,c=mixZ(Z(1.0,540,850),Z(1.3,515,965),ease(2.2,3.6,q)),sc=cl((q-1.75)/.75);phone(t,()=>pic(c,()=>{ph1(t);SC.tip=mark(...RING.wes,cl((q-.1)/1.65),{seed:1,turns:4.2});
  // he scribbles over the new man, but the smile still shows through, and she keeps laughing
  if(sc>0){const N=11,n=Math.max(1,sc*N);for(const[col,w]of[['rgba(60,0,20,.55)',25],[RED,15]]){x.beginPath();for(let i=0;i<=Math.ceil(n);i++){const f=i>n?1-(i-n):1,g=k=>{const y=-172+212*k/N,h=178*Math.sqrt(Math.max(0,1-(y/222)**2));return[705+(k%2?h:-h)+(R(k)-.5)*40,985+y+(k%2?-34:22)+(R(k+30)-.5)*22]},a=g(i),b=g(Math.max(0,i-1));SC.tip=[b[0]+(a[0]-b[0])*f,b[1]+(a[1]-b[1])*f];x.lineTo(...SC.tip)}x.strokeStyle=col;x.lineWidth=w;x.lineCap='round';x.lineJoin='round';x.stroke()}}})); const hx=W(c,SC.tip);hand([hx[0]*.5+W(c,[705,985])[0]*.5*(sc>0?1:0)+(sc>0?0:hx[0]*.5),hx[1]],ease(2.5,2.9,q)*3.4)}
};
