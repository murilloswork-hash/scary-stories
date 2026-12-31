
const c=document.getElementById('c'),x=c.getContext('2d'),INK='#0b0d1a';
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ez=t=>{t=cl(t);return t*t*(3-2*t)},pop=t=>{t=cl(t);const k=1.9;return 1+(k+1)*(t-1)**3+k*(t-1)**2};
function rr(a,b,w,h,r,f,s,lw=9){x.beginPath();x.roundRect(a,b,w,h,r);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=lw;x.stroke()}}
function el(a,b,r,q,f,s,lw=9){x.beginPath();x.ellipse(a,b,r,q,0,0,7);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=lw;x.stroke()}}
function lim(p,w,col){for(const[k,l]of[[INK,w+18],[col,w]]){x.beginPath();x.moveTo(...p[0]);x.quadraticCurveTo(...p[1],...p[2]);x.strokeStyle=k;x.lineWidth=l;x.lineCap='round';x.stroke()}}
function txt(s,a,b,sz,col,al='center',w=700){x.font=`${w} ${sz}px Inter`;x.textAlign=al;x.textBaseline='middle';x.fillStyle=col;x.fillText(s,a,b)}
// how open someone's mouth is right now (0 to 1), read from their real voice. Pass it as P.lip: kid(t,m,{...CAST.Name,lip:lip(NOW,'Name')},x). Use NOW, not t: a shifted t (kid(t+1,...)) puts the mouth out of sync
function lip(t,who){for(const[w,a,e]of window.LIP||[]){if(w!=who||t<a||t>=a+e.length/30)continue;const f=(t-a)*30,i=f|0;return(e[i]||0)*(1-f+i)+(e[i+1]||0)*(f-i)}return 0}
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
function kid(t,m,P=KID,cx=430){const cy=900+Math.sin(t*2)*5,sh=m=='fear'?Math.sin(t*55)*3:0;x.save();x.translate(sh,0);if(P.size){x.translate(cx,1345);x.scale(P.size,P.size);x.translate(-cx,-1345)}
 if(P.seat=='car'){rr(cx-120,690,240,260,70,'#2b2f45',INK,12);rr(cx-230,900,460,620,90,'#353a55',INK,12)}else if(P.seat=='desk'){rr(cx-215,860,430,520,90,'#2d3350',INK,12)}else if(P.seat=='bed'){rr(cx-420,900,840,520,60,P.board||'#5b3b63',INK,12);rr(cx-280,985,560,270,90,'#dfe3f5',INK)}else if(P.seat=='table'){rr(cx-230,980,460,460,80,P.chair||'#8c4a4a',INK,12)}else if(P.seat){}else if(!P.mom){rr(cx-410,1000,820,460,90,'#3f8f8a',INK,12);x.fillStyle=INK;x.fillRect(cx-5,1010,9,300)}else el(cx,-265+cy,84,78,P.hair,INK,10);
 // body
 rr(cx-150,1050,300,420,90,P.top,INK,11);x.beginPath();x.moveTo(cx-60,1062);x.quadraticCurveTo(cx,1150,cx+60,1062);x.strokeStyle=P.dk;x.lineWidth=16;x.stroke();
 const fit=P.fit||'hoodie';if(fit=='hoodie'){lim([[cx-40,1110],[cx-44,1150],[cx-38,1190]],7,'#e8efe9');lim([[cx+40,1110],[cx+44,1150],[cx+38,1190]],7,'#e8efe9');}
 else{x.save();x.beginPath();x.roundRect(cx-145,1055,290,410,86);x.clip();if(fit=='stripes'){x.fillStyle=P.dk;for(let i=0;i<6;i++)x.fillRect(cx-150,1130+i*62,300,28)}if(fit=='jacket'){x.fillStyle=P.in||'#f3ead6';x.beginPath();x.moveTo(cx-54,1040);x.lineTo(cx+54,1040);x.lineTo(cx+40,1480);x.lineTo(cx-40,1480);x.fill();x.strokeStyle=INK;x.lineWidth=8;for(const q of[-1,1]){x.beginPath();x.moveTo(cx+q*56,1040);x.lineTo(cx+q*41,1480);x.stroke()}}if(fit=='overall'){x.fillStyle=P.in||'#f0e4cc';x.fillRect(cx-150,1050,300,110);x.fillStyle=P.top;for(const q of[-1,1])x.fillRect(cx+q*84-22,1050,44,120);x.strokeStyle=INK;x.lineWidth=7;x.beginPath();x.moveTo(cx-150,1164);x.lineTo(cx+150,1164);x.stroke()}x.restore();
  if(fit=='turtle')rr(cx-74,1030,148,62,28,P.dk,INK,9);else{x.beginPath();x.moveTo(cx-66,1056);x.quadraticCurveTo(cx,1122,cx+66,1056);x.closePath();x.fillStyle=P.sk;x.fill();x.strokeStyle=INK;x.lineWidth=8;x.stroke()}
  if(fit=='logo')heart(cx,1180,26,1)}
 if(P.chain){x.beginPath();x.moveTo(cx-72,1062);x.quadraticCurveTo(cx,1200,cx+72,1062);x.strokeStyle=INK;x.lineWidth=15;x.stroke();x.strokeStyle='#ffd76a';x.lineWidth=8;x.stroke();el(cx,1136,15,15,'#ffd76a',INK,6)}
 // head
 if(P.style=='long')rr(cx-208,cy-170,416,470,170,P.hair,INK,11);
 if(P.style=='bob')rr(cx-214,cy-176,428,336,150,P.hair,INK,11);
 if(P.style=='afro'){for(const o of[11,0])for(let i=0;i<13;i++){const a=Math.PI*(.93+i*1.14/12);el(cx+Math.cos(a)*186,cy-62+Math.sin(a)*150,74+o,74+o,o?INK:P.hair)}el(cx,cy-90,190,160,P.hair)}
 if(P.style=='pony'){const w=Math.sin(t*2)*8;lim([[cx+90,cy-170],[cx+300+w,cy-190],[cx+250+w,cy+110]],84,P.hair);x.beginPath();x.moveTo(cx+150,cy-168);x.quadraticCurveTo(cx+272+w,cy-140,cx+248+w,cy+60);x.strokeStyle=P.hi;x.lineWidth=9;x.stroke()}
 if(P.style=='buns')for(const q of[-1,1]){el(cx+q*128,cy-196,76,74,P.hair,INK,11);x.beginPath();x.arc(cx+q*128,cy-196,40,3.4,5.4);x.strokeStyle=P.hi;x.lineWidth=8;x.stroke()}
 if(P.style=='long'){rr(cx-150,1050,300,420,90,P.top,INK,11)}
 x.save();x.translate(cx,cy);x.rotate(m=='laugh'?Math.sin(t*9)*.035:Math.sin(t*1.4)*.015);if(P.hw||P.hh)x.scale(P.hw||1,P.hh||1);
 el(-172,20,34,42,P.ear,INK);el(172,20,34,42,P.ear,INK);
 rr(-172,-170,344,340,150,P.sk,INK,11);
 x.save();x.beginPath();x.roundRect(-166,-164,332,328,146);x.clip();let g=x.createRadialGradient(60,240,20,60,240,330);g.addColorStop(0,P.hands||P.noglow?'rgba(150,215,255,0)':'rgba(150,215,255,.32)');g.addColorStop(1,'rgba(150,215,255,0)');x.fillStyle=g;x.fillRect(-200,-200,400,400);x.restore();
 if(P.style=='long'){x.beginPath();x.moveTo(-186,30);x.bezierCurveTo(-215,-250,215,-250,186,30);x.bezierCurveTo(170,-60,90,-96,30,-104);x.bezierCurveTo(-30,-60,-150,-60,-186,30);x.closePath();x.fillStyle=P.hair;x.fill();x.strokeStyle=INK;x.lineWidth=10;x.stroke();x.beginPath();x.arc(-54,-88,60,3.5,4.9);x.strokeStyle=P.hi;x.lineWidth=9;x.stroke()}else if(P.style=='fade'){x.beginPath();x.moveTo(-172,-40);x.lineTo(-168,-110);x.quadraticCurveTo(-150,-226,0,-228);x.quadraticCurveTo(150,-226,168,-110);x.lineTo(172,-40);x.lineTo(146,-84);x.lineTo(-146,-84);x.closePath();x.fillStyle=P.hair;x.fill();x.strokeStyle=INK;x.lineWidth=11;x.stroke();for(let i=0;i<4;i++){x.beginPath();x.arc(-84+i*56,-176+(i%3?-10:0),20,3.4,5.8);x.strokeStyle=P.hi;x.lineWidth=7;x.stroke()}}
 else if(P.style=='swoop'){x.beginPath();x.moveTo(-180,-10);x.bezierCurveTo(-200,-190,-110,-262,40,-248);x.bezierCurveTo(170,-240,214,-150,178,-20);x.bezierCurveTo(160,-80,130,-104,96,-108);x.bezierCurveTo(20,-60,-70,-66,-120,-110);x.bezierCurveTo(-150,-90,-164,-60,-180,-10);x.closePath();x.fillStyle=P.hair;x.fill();x.strokeStyle=INK;x.lineWidth=11;x.stroke();x.beginPath();x.moveTo(-90,-196);x.quadraticCurveTo(10,-230,110,-170);x.strokeStyle=P.hi;x.lineWidth=9;x.stroke()}
 else if(P.style=='bob'){x.beginPath();x.moveTo(-190,40);x.bezierCurveTo(-214,-240,214,-240,190,40);x.lineTo(160,-54);x.lineTo(-160,-54);x.closePath();x.fillStyle=P.hair;x.fill();x.strokeStyle=INK;x.lineWidth=10;x.stroke();for(let i=0;i<5;i++){x.beginPath();x.moveTo(-104+i*52,-68);x.lineTo(-98+i*49,-120);x.strokeStyle=P.hi;x.lineWidth=7;x.stroke()}}
 else if(P.style=='afro'){x.beginPath();x.moveTo(-176,-10);x.bezierCurveTo(-190,-230,190,-230,176,-10);x.bezierCurveTo(150,-104,-150,-104,-176,-10);x.closePath();x.fillStyle=P.hair;x.fill();for(let i=0;i<7;i++){x.beginPath();x.arc(-120+i*40,-196-(i%2)*34,17,3.4,5.8);x.strokeStyle=P.hi;x.lineWidth=7;x.stroke()}}
 else if(P.style=='pony'||P.style=='buns'){x.beginPath();x.moveTo(-180,0);x.bezierCurveTo(-196,-232,196,-232,180,0);x.bezierCurveTo(150,-92,70,-112,0,-112);x.bezierCurveTo(-70,-112,-150,-92,-180,0);x.closePath();x.fillStyle=P.hair;x.fill();x.strokeStyle=INK;x.lineWidth=10;x.stroke();x.beginPath();x.moveTo(-60,-146);x.quadraticCurveTo(0,-160,60,-146);x.strokeStyle=P.hi;x.lineWidth=8;x.stroke()}
 else if(P.style=='braids'){el(0,-136,176,84,P.hair,INK,10);for(let i=-3;i<4;i++){x.beginPath();x.moveTo(i*44,-206+Math.abs(i)*13);x.quadraticCurveTo(i*50,-160,i*46,-78+Math.abs(i)*-10);x.strokeStyle=P.hi;x.lineWidth=7;x.stroke()}for(const q of[-1,1])for(let i=0;i<7;i++)el(q*(178+Math.sin(t*2+i*.5)*3),-52+i*44,28,27,i%2?P.hair:P.hi,INK,8);for(const q of[-1,1])el(q*178,262,16,16,P.top,INK,7)}
 else if(P.style=='bald'){x.beginPath();x.arc(-60,-92,46,3.5,4.9);x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=11;x.lineCap='round';x.stroke()}
 else if(P.style=='locs'){for(const q of[-1,1])for(let i=0;i<4;i++)lim([[q*(110+i*22),-120+i*12],[q*(165+i*14),-20],[q*(168+i*13)+Math.sin(t*2+i)*3,70+(i%2)*46]],27,i%2?P.hi:P.hair);el(0,-120,176,92,P.hair,INK,10);for(let i=0;i<6;i++)lim([[-20+i*8,-196],[-120+i*48,-190],[-140+i*56,-88-(i%2)*14]],24,i%2?P.hi:P.hair)}else{
 const cur=[[-160,-70,48],[-140,-130,58],[-80,-178,64],[0,-196,68],[80,-178,64],[140,-130,58],[160,-70,48]];for(const[a,b,r]of cur)el(a,b,r+9,r+9,INK);for(const[a,b,r]of cur)el(a,b,r,r,P.hair);rr(-140,-165,280,72,36,P.hair);
 for(const[a,b]of[[-95,-185],[0,-205],[90,-185]]){x.beginPath();x.arc(a,b,26,3.4,5.6);x.strokeStyle=P.hi;x.lineWidth=8;x.stroke()}}
 if(P.hat=='beanie'){x.beginPath();x.moveTo(-186,-92);x.bezierCurveTo(-190,-300,190,-300,186,-92);x.closePath();x.fillStyle=P.hatc||'#c8445c';x.fill();x.strokeStyle=INK;x.lineWidth=11;x.stroke();rr(-198,-138,396,66,30,P.hatc2||'#8f2c44',INK,10)}
 if(P.hat=='party'){x.beginPath();x.moveTo(-78,-196);x.lineTo(0,-400);x.lineTo(78,-196);x.closePath();x.fillStyle='#ff6f9c';x.fill();x.save();x.clip();x.fillStyle='#ffd76a';for(let i=0;i<4;i++)x.fillRect(-90,-370+i*58,180,22);x.restore();x.strokeStyle=INK;x.lineWidth=10;x.stroke();el(0,-404,22,22,'#fff',INK,8)}
 const bl=(t%2.7<.12&&m!='fear')||m=='sleep',lk=P.look!=null?P.look:m=='mom'?Math.sin(t*1.5)*11:m=='side'||m=='smirk'?13:0;
 for(const e of[-68,68]){if(m=='laugh'||bl){x.beginPath();x.arc(e,12,24,m=='laugh'?3.5:.3,m=='laugh'?5.9:2.8);x.strokeStyle=INK;x.lineWidth=11;x.stroke()}else{const R=m=='fear'?42:32;el(e,0,R,R*1.12,'#fff',INK,7);el(e+lk,m=='fear'?0:8,m=='fear'?13:19,m=='fear'?15:22,INK);el(e+lk-5,m=='fear'?-6:0,6,6,'#fff');if(m=='side'||m=='smirk'){x.save();x.beginPath();x.ellipse(e,0,R+4,R*1.12+4,0,0,7);x.clip();x.fillStyle=P.sk;x.fillRect(e-50,-60,100,48);x.restore();x.beginPath();x.moveTo(e-R-2,-12);x.lineTo(e+R+2,-12);x.strokeStyle=INK;x.lineWidth=10;x.stroke()}}
  x.beginPath();const u=m=='fear'||m=='sad'?-1:0,s=Math.sign(e);x.moveTo(e-34*s,-58+u*22);x.lineTo(e+34*s,-58-u*4);x.strokeStyle=INK;x.lineWidth=12;x.stroke()}
 if(P.beard){x.beginPath();x.moveTo(-168,24);x.bezierCurveTo(-176,208,176,208,168,24);x.bezierCurveTo(158,74,120,62,86,58);x.bezierCurveTo(50,40,-50,40,-86,58);x.bezierCurveTo(-120,62,-158,74,-168,24);x.closePath();x.fillStyle=P.hair;x.fill();rr(-66,64,132,m=='laugh'?76:56,28,P.sk)}
 if(P.lip>.08){const o=Math.min(1,P.lip);x.beginPath();x.ellipse(0,94,33-o*5,7+o*25,0,0,7);x.fillStyle='#40121f';x.fill();if(o>.45){x.save();x.clip();el(0,94+8+o*22,20,12,'#d9606a');x.restore()}x.strokeStyle=INK;x.lineWidth=8;x.stroke()}
 else if(m=='laugh'){x.beginPath();x.moveTo(-52,66);x.quadraticCurveTo(0,74,52,66);x.quadraticCurveTo(38,132,0,132);x.quadraticCurveTo(-38,132,-52,66);x.fillStyle='#5d1a2a';x.fill();x.strokeStyle=INK;x.lineWidth=8;x.stroke()}
 else if(m=='talk'){const o=Math.abs(Math.sin(t*7.3)*Math.sin(t*3.1));el(0,96,30-o*4,9+o*26,'#40121f',INK,8)} else if(m=='fear')el(0,98,24,32,'#40121f',INK,8);else if(m=='sad'){x.beginPath();x.moveTo(-36,106);x.quadraticCurveTo(0,72,36,106);x.strokeStyle=INK;x.lineWidth=10;x.stroke();const q=(t*.55)%1;x.save();x.globalAlpha=Math.min(1,(1-q)*3);x.beginPath();x.moveTo(74,44+q*84);x.quadraticCurveTo(94,74+q*84,74,80+q*84);x.quadraticCurveTo(54,74+q*84,74,44+q*84);x.fillStyle='#9fdcff';x.fill();x.strokeStyle=INK;x.lineWidth=5;x.stroke();x.restore()}else if(m=='smirk'){x.beginPath();x.moveTo(-34,96);x.quadraticCurveTo(14,108,50,72);x.strokeStyle=INK;x.lineWidth=10;x.stroke()}else if(m=='smile'){x.beginPath();x.moveTo(-42,78);x.quadraticCurveTo(0,122,42,78);x.strokeStyle=INK;x.lineWidth=10;x.stroke()}else{x.beginPath();x.moveTo(-28,92);x.lineTo(26,88);x.strokeStyle=INK;x.lineWidth=10;x.stroke()}
 if(P.freckles)for(const[a,b]of[[-126,48],[-104,60],[-88,46],[88,46],[104,60],[126,48]])el(a,b,6,6,'rgba(120,60,30,.55)');
 if(P.lashes&&m!='laugh'&&m!='sleep')for(const e of[-68,68])for(let i=0;i<2;i++){const s=Math.sign(e);x.beginPath();x.moveTo(e+s*(24+i*8),-20+i*12);x.lineTo(e+s*(44+i*8),-32+i*14);x.strokeStyle=INK;x.lineWidth=7;x.stroke()}
 if(P.studs)for(const q of[-1,1])el(q*178,56,13,13,P.studs===1?'#ffd76a':P.studs,INK,6);
 if(P.glasses){for(const e of[-68,68])rr(e-54,-42,108,94,P.round?47:22,'rgba(255,255,255,.14)',P.glasses,10);x.fillStyle=P.glasses;x.fillRect(-15,-4,30,10)}
 if(P.band){x.beginPath();x.moveTo(-178,-76);x.quadraticCurveTo(0,-150,178,-76);x.strokeStyle=INK;x.lineWidth=52;x.stroke();x.strokeStyle=P.band;x.lineWidth=34;x.stroke()}
 if(P.hat=='cap'){x.beginPath();x.moveTo(-184,-84);x.bezierCurveTo(-186,-286,186,-286,184,-84);x.closePath();x.fillStyle=P.hatc||'#3a6fb8';x.fill();x.strokeStyle=INK;x.lineWidth=11;x.stroke();rr(-120,-112,330,46,23,P.hatc2||'#274d85',INK,10);el(0,-238,14,10,P.hatc2||'#274d85',INK,7)}
 if(P.shades){for(const e of[-68,68])rr(e-60,-40,120,88,26,'#14162a',INK,9);x.fillStyle=INK;x.fillRect(-14,-22,28,12);x.save();x.globalAlpha=.5;for(const e of[-68,68]){x.beginPath();x.moveTo(e-36,-14);x.lineTo(e-6,-26);x.strokeStyle='#fff';x.lineWidth=8;x.stroke()}x.restore()}
 if(P.mom){for(const e of[-68,68])rr(e-52,-42,104,96,40,'rgba(255,255,255,.12)','#e5b94e',9);x.beginPath();x.moveTo(-16,0);x.lineTo(16,0);x.strokeStyle='#e5b94e';x.lineWidth=9;x.stroke()}else for(const e of[-112,112])el(e,70,26,15,'rgba(235,90,80,.35)');
 x.restore();
 // front
 if(P.mom){rr(-600,1330,2300,1400,20,'#b9774c',INK,12);x.fillStyle='rgba(60,25,15,.25)';for(let i=0;i<5;i++)x.fillRect(-600,1420+i*110,2300,8);
  rr(700,1210,130,140,22,'#fff6e0',INK,10);x.beginPath();x.arc(838,1278,34,-1.4,1.4);x.strokeStyle=INK;x.lineWidth=16;x.stroke();for(let i=0;i<2;i++){x.beginPath();for(let q=0;q<9;q++)x.lineTo(742+i*46+Math.sin(q*.9+t*3+i)*11,1180-q*13);x.strokeStyle='rgba(255,255,255,.45)';x.lineWidth=9;x.stroke()}}
 else if(P.seat=='bed'){rr(-600,1300,2300,1400,80,P.sheet||'#5a4bb0',INK,12);for(let i=0;i<9;i++){x.beginPath();x.moveTo(-200+i*180,1340);x.quadraticCurveTo(-150+i*180,1500,-230+i*180,1900);x.strokeStyle='rgba(0,0,0,.16)';x.lineWidth=12;x.stroke()}}
 else if(P.seat=='table'){rr(-600,1330,2300,1400,20,P.table||'#d9925a',INK,12)}
 else if(!P.seat){rr(cx-600,1330,1200,1300,70,'#4aa39c',INK,12);for(const q of[-1,1])rr(cx+q*400-90,1150,180,900,80,'#3f8f8a',INK,12)}
 // phone + arms
 if(P.hands=='wheel'){x.restore();return}
 // hands:'free' = arms that reach: L and R are [x,y] hand positions, held() draws what they hold (behind the hands)
 if(P.hands=='free'){if(P.held)P.held();for(const[q,h]of[[1,P.R],[-1,P.L]]){if(!h)continue;const X=cx+q*150;lim([[X,1140],[(X+h[0])/2+q*70,(1140+h[1])/2+70],h],64,P.top);el(h[0],h[1],32,32,P.sk,INK)}x.restore();return}
 if(P.hands=='none'){lim([[cx-150,1140],[cx-215,1260],[cx-150,1345]],64,P.top);lim([[cx+150,1140],[cx+215,1260],[cx+150,1345]],64,P.top);el(cx-140,1345,32,32,P.sk,INK);el(cx+140,1345,32,32,P.sk,INK);x.restore();return}
 if(P.hands=='mug'){lim([[cx-150,1140],[cx-215,1260],[cx-150,1345]],64,P.top);el(cx-140,1345,32,32,P.sk,INK);lim([[cx+150,1140],[cx+240,1290],[cx+110,1190]],64,P.top);rr(cx+22,1090,110,120,20,'#fff6e0',INK,9);el(cx+112,1190,32,32,P.sk,INK);for(let i=0;i<2;i++){x.beginPath();for(let q=0;q<8;q++)x.lineTo(cx+56+i*42+Math.sin(q*.9+t*3+i)*9,1070-q*11);x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=8;x.stroke()}x.restore();return}
 x.save();x.shadowColor='#8fd6ff';x.shadowBlur=80;rr(cx-58,1120,116,190,20,'#10142a',INK,8);x.restore();
 lim([[cx-150,1140],[cx-190,1330],[cx-62,1250]],64,P.top);lim([[cx+150,1140],[cx+190,1330],[cx+62,1250]],64,P.top);el(cx-60,1246,32,32,P.sk,INK);el(cx+60,1246,32,32,P.sk,INK);
 x.restore()}
function bub(s,y,me,k){if(k<=0)return;x.font='600 46px Inter';const ls=s.split('/'),w=Math.max(...ls.map(l=>x.measureText(l).width))+72,h=ls.length*58+44;x.save();const ax=me?830:250;x.translate(ax,y+h);x.scale(pop(k),pop(k));x.translate(-ax,-y-h);rr(me?830-w:250,y,w,h,38,me?TH.me:TH.them);ls.forEach((l,i)=>txt(l,(me?830-w:250)+36,y+22+29+i*58,46,'#fff','left',600));x.restore()}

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
// story colors: "theme" in story.json changes any of these
const TH=new Proxy({me:'#e07a4f',them:'#4a4270',bg1:'#12162f',bg2:'#3a3563',screen:'#0f1226',frame:'#6a719c',glow:'rgba(120,150,255,.35)',hi:'#ffcf5c'},{get:(d,k)=>(window.THEME&&THEME[k])||d[k]});
// full-body person standing at X with feet on G. o.up = [left,right] foot lift in px (kid scale)
function folk(t,m,P,X,G,s,o={}){const up=o.up||[0,0];x.save();x.translate(X,G);x.scale(s,s);x.translate(-540,-1668);[-1,1].forEach((q,i)=>{const X=540+q*66,l=up[i];lim([[X,1420],[X+q*l*.5,1530-l*.4],[X,1632-l]],76,P.legs||'#2b2f4c');rr(X-44+q*8,1618-l,88,44,20,P.shoe||'#f2ead8',INK,9)});kid(t,m,{...P,seat:'x'},540);x.restore()}
// profile picture that always matches the character
function avatar(cx,cy,rad,P,bg='#28335f',m='smile'){x.save();x.beginPath();x.arc(cx,cy,rad,0,7);x.fillStyle=bg;x.fill();x.clip();const k=rad/250;x.translate(cx,cy+22*k);x.scale(k,k);x.translate(-540,-900);kid(.6,m,{...P,seat:'x',hands:'none',size:0},540);x.restore()}
function shell(t,e,name,time,f){let g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,TH.bg1);g.addColorStop(1,TH.bg2);x.fillStyle=g;x.fillRect(0,0,1080,1920);
 for(let i=0;i<22;i++){const a=(i*397)%1080,b=(i*733)%1920+Math.sin(t+i)*14;el(a,b,26+i%5*14,26+i%5*14,['rgba(255,179,92,.10)','rgba(127,180,255,.10)','rgba(255,106,94,.08)'][i%3])}
 const z=1+.012*e;x.save();x.translate(540,840);x.scale(z,z);x.translate(-540,-840);x.save();x.shadowColor=TH.glow;x.shadowBlur=80;rr(190,270,700,1120,74,TH.screen,TH.frame,10);x.restore();
 x.save();x.beginPath();x.roundRect(196,276,688,1108,70);x.clip();f();x.restore();
 txt(time,262,322,32,'#dfe4ff','left');rr(770,308,56,28,8,null,'#dfe4ff',4);rr(775,313,30,18,3,'#8ee0a0');x.restore()}
function head(name,sub){x.fillStyle=TH.screen;x.fillRect(196,276,688,324);txt(name,540,530,44,'#fff','center',800);if(sub)txt(sub,540,574,27,'#8f98c4');rr(240,600,600,3,1,'#2b3156')}
function face(cx,cy,r,skin,hair,bg,st){x.save();x.beginPath();x.arc(cx,cy,r,0,7);x.fillStyle=bg;x.fill();x.clip();const k=r/64;x.translate(cx,cy+14*k);x.scale(.25*k,.25*k);
 if(st==2)el(0,-205,84,70,hair,INK);if(st==3||st==5)rr(-215,-120,430,420,120,hair,INK,11);if(st==6)for(const q of[-1,1])for(let i=0;i<3;i++)rr(q*(176+i*24)-17,-100,34,190+(i%2)*40,17,hair,INK,8);rr(-172,-150,344,320,150,skin,INK,11);if(st==1)rr(-180,-190,360,110,50,hair,INK,11);else if(st==5){x.beginPath();x.moveTo(-186,30);x.bezierCurveTo(-215,-250,215,-250,186,30);x.bezierCurveTo(170,-60,90,-96,30,-104);x.bezierCurveTo(-30,-60,-150,-60,-186,30);x.closePath();x.fillStyle=hair;x.fill();x.strokeStyle=INK;x.lineWidth=10;x.stroke()}else if(st==6)el(0,-110,190,92,hair,INK,10);else for(const[a,b]of[[-140,-110],[-70,-150],[0,-160],[70,-150],[140,-110]])el(a,b,60,60,hair);
 for(const q of[-68,68]){el(q,10,20,24,INK);if(st==2)rr(q-52,-38,104,96,40,null,'#e5b94e',14)}x.beginPath();x.arc(0,60,42,.3,2.8);x.strokeStyle=INK;x.lineWidth=12;x.stroke();x.restore()}
// bedroom with a big city window; day 0 = night, 1 = morning
function loft(t,day=0){const p=q=>[1,3,5].map(i=>parseInt(q.substr(i,2),16)),mx=(a,b)=>{const A=p(a),B=p(b);return`rgb(${A.map((v,i)=>v+(B[i]-v)*day|0)})`};x.fillStyle=mx('#2a1f4a','#e9b7a0');x.fillRect(-600,-600,2300,3200);
 x.save();x.beginPath();x.roundRect(70,270,940,760,20);x.clip();let g=x.createLinearGradient(0,270,0,1030);g.addColorStop(0,mx('#120f33','#7fc0ee'));g.addColorStop(1,mx('#5a2f7a','#ffd9a8'));x.fillStyle=g;x.fillRect(70,270,940,760);
 el(800,430-day*20,58,58,mx('#f3ecc8','#fff1b8'));for(let i=0;i<22;i++){x.globalAlpha=(1-day)*(.4+.6*Math.abs(Math.sin(t*1.2+i)));el(90+(i*197)%900,290+(i*83)%260,4,4,'#fff')}x.globalAlpha=1;
 for(const[k,c1,c2]of[[0,'#2c1f55','#c99bb0'],[1,'#17123a','#8a6f9a']])for(let i=0;i<11;i++){const h=170+((i*97+k*53)%5)*66-k*50,X=60+i*92+k*30;x.fillStyle=mx(c1,c2);x.fillRect(X,1030-h,84,h);if(k)for(let a=0;a<2;a++)for(let b=0;b<h/46-1;b++)if((i*5+a*3+b*7)%4){x.globalAlpha=1-day*.75;x.fillStyle=['#ffcf6a','#ff7fb0','#7fe0ff'][(i+b)%3];x.fillRect(X+16+a*32,1050-h+b*46,18,20);x.globalAlpha=1}}
 x.restore();rr(70,270,940,760,20,null,INK,16);x.fillStyle=INK;x.fillRect(376,270,14,760);x.fillRect(690,270,14,760);
 for(const q of[0,1]){const X=q?930:-20;rr(X,230,170,860,30,mx('#6b3f8f','#f4d6c8'),INK,11);for(let i=1;i<3;i++){x.fillStyle='rgba(0,0,0,.14)';x.fillRect(X+i*55,240,10,840)}}
 rr(-60,215,1200,30,15,mx('#c08a4a','#c08a4a'),INK,9)}
// apartment dinner table. fn draws people between the chairs and the table; o.pot, o.steam, o.candle, o.empty (empty chair on the right)
function plate(X,Y,food=1){el(X,Y,120,30,'#fff6e0',INK,8);el(X,Y-3,80,18,'#e9dcc0');if(food){el(X,Y-16,66,26,'#e8b04a',INK,7);for(let i=0;i<4;i++)el(X-36+i*24,Y-30+(i%2)*8,11,9,['#d9434f','#5aa34e'][i%2],INK,4)}}
function steam(X,Y,t,n=3,h=13){for(let i=0;i<n;i++){x.beginPath();for(let q=0;q<11;q++)x.lineTo(X+(i-(n-1)/2)*46+Math.sin(q*.8+t*3+i*1.7)*13,Y-q*h);x.strokeStyle='rgba(255,255,255,.4)';x.lineWidth=10;x.lineCap='round';x.stroke()}}
function dinner(t,o,fn){let g=x.createLinearGradient(0,0,0,1500);g.addColorStop(0,'#3a2458');g.addColorStop(1,'#a85a5e');x.fillStyle=g;x.fillRect(-600,-600,2300,3200);
 rr(110,420,290,330,16,'#141a40',INK,13);el(300,520,38,38,'#f3ecc8');for(let i=0;i<8;i++)el(135+Math.abs(Math.sin(i*12.9)*43758)%240,445+Math.abs(Math.sin(i*78.2)*12543)%220,4,4,'#fff');x.fillStyle=INK;x.fillRect(249,420,12,330);x.fillRect(110,579,290,12);
 rr(690,430,270,210,12,'#f0dcc0','#8a5a34',15);x.beginPath();x.arc(825,640,86,Math.PI,0);x.closePath();x.fillStyle='#ff9d5c';x.fill();rr(705,600,240,30,0,'#5b86a8');
 x.beginPath();x.moveTo(-100,250);for(let i=0;i<4;i++)x.quadraticCurveTo(50+i*320,390,220+i*320,250);x.strokeStyle=INK;x.lineWidth=6;x.stroke();for(let i=0;i<13;i++){const X=-40+i*96,ph=((X+100)%320)/320,Y=258+Math.sin(ph*Math.PI)*66,f=.7+.3*Math.sin(t*2+i*1.9);x.save();x.shadowColor='#ffcf5c';x.shadowBlur=30*f;el(X,Y+16,13,17,`rgba(255,${190+30*f|0},110,${.6+.4*f})`,INK,4);x.restore()}
 for(const X of(o.chairs||[300,780]))rr(X-170,960,340,520,70,'#7a3f4a',INK,12);
 if(fn)fn();
 rr(-600,1365,2300,1400,18,'#8a5638',INK,12);x.fillStyle='rgba(50,20,10,.22)';for(let i=0;i<6;i++)x.fillRect(-600,1470+i*110,2300,8);
 if(o.pot){if(!o.lid)steam(540,1190,t,3,15);rr(420,1210,240,150,30,'#d9534a',INK,11);for(const q of[-1,1])rr(540+q*142-24,1250,48,34,14,'#a83a34',INK,8);rr(405,1196,270,34,16,'#b8423b',INK,10);if(o.lid)rr(515,1168,50,34,14,'#a83a34',INK,8)}
 for(const X of(o.plates||[]))plate(X,1410,o.food!==0);if(o.steam)for(const X of(o.plates||[]))steam(X,1350,t,2,9);
 if(o.candle){rr(522,1300,36,84,8,'#fff6e0',INK,8);x.save();x.translate(540,1290);x.scale(1+.08*Math.sin(t*17),1+.12*Math.sin(t*13));x.beginPath();x.moveTo(0,-44);x.quadraticCurveTo(24,-6,0,8);x.quadraticCurveTo(-24,-6,0,-44);x.fillStyle='#ffc94a';x.fill();x.strokeStyle='#ff8a3a';x.lineWidth=5;x.stroke();x.restore()}}
// driving at night, seen through the windshield. off = streetlight sweep
function drive(t,m,P,sp=1){let g=x.createLinearGradient(0,0,0,1400);g.addColorStop(0,'#0d0a26');g.addColorStop(1,'#46285e');x.fillStyle=g;x.fillRect(-600,-600,2300,3200);
 for(let i=0;i<26;i++){const q=((t*sp*.55+i*.137)%1),s=i%2?1:-1,a=540+s*(620-q*470),b=700-(1-q)*330+((i*61)%90),R=30*(1-q)+5;x.globalAlpha=.75*Math.min(1,(1-q)*3,q*6);el(a,b,R,R,['#ffb35c','#ff5e8a','#7fb4ff','#ffe0a0'][i%4])}x.globalAlpha=1;
 kid(t,m,{...P,seat:'car',hands:'wheel'},540);
 const sw=(t*sp*.7)%1;x.save();x.globalAlpha=.30*Math.sin(sw*Math.PI);x.fillStyle='#ffc46a';x.beginPath();x.moveTo(sw*1500-400,300);x.lineTo(sw*1500-150,300);x.lineTo(sw*1500-350,1450);x.lineTo(sw*1500-700,1450);x.fill();x.restore();
 x.save();x.strokeStyle='#120d28';x.lineWidth=150;x.beginPath();x.moveTo(-60,1500);x.lineTo(110,330);x.quadraticCurveTo(540,240,970,330);x.lineTo(1140,1500);x.stroke();x.restore();x.fillStyle='#120d28';x.fillRect(-600,-600,2300,860);
 rr(440,300,200,70,24,'#241b46',INK,8);lim([[540,370],[545,400],[540,430]],5,'#c9b8ff');x.save();x.translate(540,430);x.rotate(Math.sin(t*2.2)*.18);el(0,36,26,34,'#ff7fb0',INK,6);x.restore();
 x.beginPath();x.moveTo(-600,1400);x.quadraticCurveTo(540,1310,1700,1400);x.lineTo(1700,2700);x.lineTo(-600,2700);x.closePath();x.fillStyle='#1c1538';x.fill();x.strokeStyle=INK;x.lineWidth=12;x.stroke();
 x.save();x.translate(540,1640);const wr=Math.sin(t*1.3)*.07*sp;x.rotate(wr);x.beginPath();x.arc(0,0,330,0,7);x.strokeStyle=INK;x.lineWidth=74;x.stroke();x.strokeStyle='#4a3f78';x.lineWidth=52;x.stroke();x.rotate(-wr);for(const q of[-1,1]){const A=-Math.PI/2+q*.86+wr,hx=330*Math.cos(A),hy=330*Math.sin(A);lim([[q*150,-490],[q*330,-400],[hx,hy]],64,P.top);el(hx,hy,42,42,P.sk,INK)}x.restore()}
// daytime cafe
function cafe(t){x.fillStyle='#f0a35e';x.fillRect(-600,-600,2300,3200);x.fillStyle='rgba(255,255,255,.13)';for(let i=-4;i<12;i++)x.fillRect(i*150,-600,70,2000);rr(110,330,500,420,20,'#a8def0',INK,14);el(500,430,46,46,'#fff3b0');for(const[a,b]of[[210,480],[380,600]]){const X=110+((a-110+t*14)%500);x.save();x.beginPath();x.rect(118,338,484,404);x.clip();for(const[d,r]of[[-40,30],[0,42],[42,30]])el(X+d,b,r,r,'#fff');x.restore()}x.fillStyle=INK;x.fillRect(354,330,12,420);
 rr(700,360,270,330,14,'#2c4a3f','#8a5a34',16);txt('LUNCH',835,430,48,'#fff','center',800);for(let i=0;i<4;i++){rr(740,490+i*44,120,9,4,'#cfe5d8');rr(890,490+i*44,40,9,4,'#ffd76a')}
 for(const X of[250,830]){x.fillStyle=INK;x.fillRect(X-4,-600,8,830);x.beginPath();x.arc(X,290,70,Math.PI,0);x.closePath();x.fillStyle='#d9534a';x.fill();x.strokeStyle=INK;x.lineWidth=10;x.stroke()}}
const F=[['#e0ab7e','#2a1c18','#5a78b8',1],['#8a5a3c','#1d1720','#b86a5a',3],['#f0c8a0','#a8562c','#5a9a83',0],['#a06a45','#2b2030','#8a6bb8',1]];
function heart(a,b,r,al){x.save();x.globalAlpha=al;x.translate(a,b);x.beginPath();x.moveTo(0,r*.9);x.bezierCurveTo(-r*1.7,-r*.2,-r*.7,-r*1.3,0,-r*.4);x.bezierCurveTo(r*.7,-r*1.3,r*1.7,-r*.2,0,r*.9);x.fillStyle='#ff6f7d';x.fill();x.strokeStyle=INK;x.lineWidth=7;x.stroke();x.restore()}
function cam(z,fx,fy,f){x.save();x.translate(540,840);x.scale(z,z);x.translate(-fx,-fy);f();x.restore()}
function cap(t){const l=L.find(l=>t>=l[0]&&t<l[1]);if(!l||(l[6]&&t<l[4]-.05)||(l[7]&&t>=l[0]+l[7]))return;const ph=l[2].split('|'),W=ph.join(' ').split(' '),wt=W.map(w=>w.length+2+(/[.,]"?$/.test(w)?5:0)),tot0=wt.reduce((a,b)=>a+b),at=[0];wt.forEach((w,q)=>at.push(at[q]+w/tot0*(l[5]-l[4])));let i=0,b=0,p=0;while(i<W.length-1&&t-l[4]>=at[i+1])i++;while(i>=b+ph[p].split(' ').length){b+=ph[p].split(' ').length;p++}
 const ws=ph[p].split(' ');x.font='800 72px Montserrat';const sw=x.measureText(' ').width,ms=ws.map(w=>x.measureText(w).width),tot=ms.reduce((a,b)=>a+b)+sw*(ws.length-1);const k=.9+.1*pop((t-(b?l[4]+at[b]:l[0]))*8);x.save();x.translate(540,1500);x.scale(k,k);rr(-tot/2-38,-66,tot+76,132,30,'rgba(6,8,20,.93)');let a=-tot/2;ws.forEach((w,j)=>{x.font='800 72px Montserrat';x.textAlign='left';x.textBaseline='middle';x.fillStyle=j+b==i?TH.hi:j+b<i?'#fff':'#9aa3cc';x.fillText(w,a,4);a+=ms[j]+sw});x.restore()}

// close-up phone with a keyboard and two thumbs that type and delete letter by letter.
// o: name, P (profile look), bg, sub, time, skin, msgs [[text,me,second]], label, ops [{a,b,to}|{a,b,del}] in order (seconds), keep (text already in the box), hover [from,press] = right thumb on send
const KEYS={};['qwertyuiop','asdfghjkl','zxcvbnm'].forEach((r,j)=>[...r].forEach((k,i)=>KEYS[k]=[540+(i-(r.length-1)/2)*88,1010+j*108]));KEYS[' ']=[540,1334];KEYS.del=[930,1226];KEYS.send=[925,866];KEYS['.']=KEYS["'"]=KEYS[',']=KEYS['?']=[840,1334];
function wrapT(s,w){const o=[''];for(const k of s.split(' ')){const q=o.at(-1);if(q&&x.measureText(q+' '+k).width>w)o.push(k);else o[o.length-1]=q?q+' '+k:k}if(s.endsWith(' '))o[o.length-1]+=' ';return o}
function typer(t,e,o){let g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,TH.bg1);g.addColorStop(1,TH.bg2);x.fillStyle=g;x.fillRect(-300,-300,1700,2600);
 let s=o.keep||'',key=null,fr=1,H=[];const side=k=>KEYS[k]&&KEYS[k][0]<520?0:1,rest=[[300,1240],[770,1240]],pos=[rest[0],rest[1]],prev=[rest[0],rest[1]];
 for(const p of o.ops||[]){if(e<p.a)break;const k=cl((e-p.a)/(p.b-p.a));if(p.del!=null){const full=s,n=full.length-p.del;const c0=Math.min(n,Math.floor(k*n+1e-6));s=full.slice(0,full.length-c0);prev[1]=pos[1];pos[1]=KEYS.del;fr=k<1?cl((e-p.a)/.12):1;key=k<1&&(e*11%1<.6)?'del':null}
  else{const c=k*p.to.length,n=Math.min(p.to.length,Math.floor(c)+1);for(let i=0;i<n;i++){const q=side(p.to[i]);prev[0]=pos[0];prev[1]=pos[1];pos[q]=KEYS[p.to[i]]||pos[q]}fr=k<1?cl((c%1)/.6):1;key=k<1&&c%1>.3?p.to[n-1]:null;s+=p.to.slice(0,k<1?n-(c%1<.3?1:0):n)}}
 let press=0;if(o.hover&&e>=o.hover[0]){const k=ez((e-o.hover[0])/.35),A=pos[1],tr=Math.sin(t*31)*4;pos[1]=[A[0]+(KEYS.send[0]-A[0])*k,A[1]+(KEYS.send[1]+18-A[1])*k+tr];prev[1]=pos[1];press=e>=o.hover[1];key=null}
 x.save();x.shadowColor=TH.glow;x.shadowBlur=90;rr(70,262,940,1500,84,TH.screen,TH.frame,11);x.restore();
 txt(o.time,150,322,o.tc?50:38,o.tc||'#eaf6ff','left',800);rr(866,302,64,34,9,null,'#eaf6ff',4);rr(872,308,o.bat||40,22,4,'#8ee0a0');
 avatar(200,430,58,o.P,o.bg,o.pm||'smile');txt(o.name,284,412,46,'#fff','left',800);if(o.sub){el(294,462,9,9,'#5fe08a');txt(o.sub,314,462,31,'#a9c4d6','left',500)}rr(110,508,860,3,1,'rgba(255,255,255,.14)');
 let y=540;if(o.label){txt(o.label,540,556,27,'#8fb0c4');y=590}
 for(const[m,me,at]of o.msgs||[]){const k=(e-at)*6;if(k<=0)continue;x.font='600 48px Inter';const w=x.measureText(m).width+72;x.save();const ax=me?960:120;x.translate(ax,y+92);x.scale(pop(k),pop(k));x.translate(-ax,-y-92);rr(me?960-w:120,y,w,92,42,me?TH.me:TH.them);txt(m,(me?960-w:120)+36,y+48,48,'#fff','left',600);x.restore();y+=108}
 // text box grows upward
 x.font='500 44px Inter';let ls=wrapT(s,650);const mx=o.lines||3;if(ls.length>mx)ls=ls.slice(-mx);const h=52+ls.length*54,by=916;rr(110,by-h,740,h,44,'rgba(255,255,255,.10)','rgba(255,255,255,.30)',3);
 if(s)ls.forEach((l,i)=>txt(l,146,by-h+26+27+i*54,44,'#fff','left',500));else txt('Message',146,by-h/2,44,'#7f9db0','left',500);
 if(e%1<.55||key){x.font='500 44px Inter';const w=s?x.measureText(ls.at(-1)).width:0;x.fillStyle=TH.hi;x.fillRect(150+w,by-26-50,5,46)}
 const on=s.length>0;x.save();if(press){x.translate(925,866);x.scale(.86,.86);x.translate(-925,-866)}el(925,866,44,44,on?TH.me:'#33475a',INK,6);x.strokeStyle='#fff';x.lineWidth=9;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(925,888);x.lineTo(925,846);x.moveTo(908,862);x.lineTo(925,845);x.lineTo(942,862);x.stroke();x.restore();
 rr(82,940,916,820,0,'rgba(0,0,0,.28)');
 const cap1=(a,b,w,q,l,sz=44)=>{const d=q===key;rr(a-w/2,b-45+(d?5:0),w,90,16,d?TH.hi:'#3b5166',INK,5);txt(l,a,b+(d?7:2),sz,d?'#10202c':'#fff','center',600)};
 for(const k of 'qwertyuiopasdfghjklzxcvbnm')cap1(...KEYS[k],78,k,k);cap1(150,1226,100,'x1','⇧');cap1(930,1226,100,'del','⌫',46);cap1(180,1334,150,'x2','123',38);cap1(540,1334,500,' ','space',34);cap1(880,1334,150,'.','. ?',38);
 for(const q of[0,1]){const f=ez(fr),a=prev[q][0]+(pos[q][0]-prev[q][0])*f,b=prev[q][1]+(pos[q][1]-prev[q][1])*f+34-(press&&q?6:0),TX=a+(q?8:-8),TY=b+22,BX=q?985:95,BY=2060,L0=Math.hypot(BX-TX,BY-TY),ux=(BX-TX)/L0,uy=(BY-TY)/L0,nx=-uy,ny=ux,P2=(d,w)=>[TX+ux*d+nx*w,TY+uy*d+ny*w];x.beginPath();x.moveTo(...P2(0,54));x.bezierCurveTo(...P2(110,70),...P2(170,58),...P2(250,82));x.bezierCurveTo(...P2(360,120),...P2(480,170),...P2(L0,210));x.lineTo(...P2(L0,-210));x.bezierCurveTo(...P2(480,-170),...P2(360,-120),...P2(250,-82));x.bezierCurveTo(...P2(170,-58),...P2(110,-70),...P2(0,-54));x.bezierCurveTo(...P2(-72,-52),...P2(-72,52),...P2(0,54));x.closePath();x.fillStyle=o.skin;x.fill();x.strokeStyle=INK;x.lineWidth=10;x.stroke();for(const d of[150,172]){x.beginPath();x.moveTo(...P2(d,30));x.quadraticCurveTo(...P2(d+10,0),...P2(d,-30));x.strokeStyle='rgba(0,0,0,.28)';x.lineWidth=6;x.stroke()}x.save();x.translate(a+(q?6:-6),b+16);x.rotate(q?-.28:.28);rr(-28,-36,56,62,26,'rgba(255,235,225,.72)');x.restore()}}
// ---- main: scenes come from SC in the story's scenes.js, timing from tl.js ----
window.draw=t=>{window.NOW=t;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;const l=L.find(l=>t<l[1]);
 if(!l){x.fillStyle='#000';x.fillRect(0,0,1080,1920);return}
 const t0=l[0],u=(t-t0)/(l[1]-t0);{const e=t-t0,z=1+.07*(1-ez(e/.22))+(window.BPM?.007*Math.exp(-((t*BPM/60)%1)*5):0),sh=(window.SHAKE&&SHAKE[l[3]]!=null&&e>=SHAKE[l[3]]&&e<SHAKE[l[3]]+.5)?Math.sin(e*95)*9:0;x.save();x.translate(540+sh,840);x.scale(z,z);x.translate(-540,-840);SC[l[3]](t,u,t0);x.restore()}
 const g=x.createRadialGradient(540,860,420,540,900,1250);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,window.VIG||'rgba(3,4,18,.6)');x.fillStyle=g;x.fillRect(0,0,1080,1920);cap(t);
 // account name
 // window.NOTAG={scene:[from,to]} hides it for a moment, so it never slides over a face in a pan
 const nt=window.NOTAG&&NOTAG[l[3]];if(nt&&t-t0>nt[0]&&t-t0<nt[1])return;
 x.font='800 34px Inter';const nw=x.measureText('unsent.stories').width+52;x.save();x.globalAlpha=.92;rr(540-nw/2,158,nw,60,30,'#ffcf5c',INK,6);txt('unsent.stories',540,190,34,'#1a1430','center',800);x.restore()};
window.capWidths=()=>L.flatMap(l=>l[2].split('|').map(p=>{x.font='800 72px Montserrat';return[p,Math.round(x.measureText(p).width+76)]}));
