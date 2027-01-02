// Never Sit in the Extra Chair on New Year's Night. New set: a candlelit dining room with a long table, a guest chair at the head, a front door to the snow and a china hutch. New looks: Lena, Nana, Mom, Dad, the Guest (a cracked dinner plate for a face). New overlay: a seating chart whose names change.
const A=k=>at[k].t,E=k=>at[k].t+at[k].d,S2=(t,a,b)=>cl((t-a)/(b-a));
const V=(x,y,z)=>new T.Vector3(x,y,z),DN=V(0,-1,0),_v=V(0,0,0);
const BM=(c,e)=>new T.MeshBasicMaterial({color:c,...(e||{})});
const bs=(...a)=>{const q=box(...a);q.castShadow=false;return q};
const pl=(w,hh,m,x,y,z,rx=0,ry=0)=>{const q=new T.Mesh(new T.PlaneGeometry(w,hh),m);q.position.set(x,y,z);q.rotation.set(rx,ry,0);q.receiveShadow=true;return q};
const put3=(s,c,parts)=>{const m=M(c);s.mats.push(m);parts.forEach(a=>{const b=bs(a[0],a[1],a[2],m,a[3],a[4],a[5],a[7]??.08);if(a[6])b.rotation.z=a[6];if(a[8])b.rotation.x=a[8];s.head.add(b)})};
const shake=(t,a)=>{cam.position.x+=a*(h(t*60)-.5);cam.position.y+=a*(h(t*61)-.5);cam.updateMatrixWorld()};
const armTo=(s,arm,w,k=1)=>{s.G.updateMatrixWorld(true);_v.copy(w);s.G.worldToLocal(_v).sub(arm.position);const L=_v.length();_v.normalize();const q=new T.Quaternion().setFromUnitVectors(DN,_v);arm.quaternion.slerp(q,k);arm.scale.set(1,mix(1,Math.min(1.3,Math.max(.6,(L+.05)/1.95)),k),1)};
const resetArm=a=>{a.quaternion.identity();a.scale.set(1,1,1)};
const FB=(k,f)=>{faces[k]=ctex(512,512,g=>{g.lineCap='round';g.lineJoin='round';f(g)})};
const eyeD=(g,x,y,dx=0,dy=0)=>{g.fillStyle='#17110f';g.beginPath();g.ellipse(x+dx,y+dy,25,35,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+dx+8,y+dy-13,9,0,7);g.fill()};
const eyeW=(g,x,y,r,p,dx=0,dy=0)=>{g.fillStyle='#fff';g.strokeStyle='#17110f';g.lineWidth=9;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.stroke();g.fillStyle='#17110f';g.beginPath();g.arc(x+dx,y+dy,p,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+dx+p*.35,y+dy-p*.4,p*.3,0,7);g.fill()};
const brow=(g,a,b,c,d)=>{g.strokeStyle='#17110f';g.lineWidth=15;g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()};
const mouth=(g,p,w=14)=>{g.strokeStyle='#17110f';g.lineWidth=w;g.beginPath();g.moveTo(p[0],p[1]);g.quadraticCurveTo(p[2],p[3],p[4],p[5]);g.stroke()};
const omouth=(g,y,rx,ry)=>{g.fillStyle='#3b1512';g.strokeStyle='#17110f';g.lineWidth=11;g.beginPath();g.ellipse(256,y,rx,ry,0,0,7);g.fill();g.stroke()};
const chunkAt=(id)=>{const l=at[id],ws=l.cap.split(' ');const ch=[];let c=[];for(const w of ws){if(w=='|'){if(c.length)ch.push(c);c=[];continue}if(c.length&&(c.length>=3||[...c,w].join(' ').length>15)){ch.push(c);c=[]}c.push(w)}ch.push(c);const tot=ws.join('').length+ws.length;let q=l.t;const st=[];ch.forEach(c=>{st.push(q);c.forEach(w=>{q+=(w.length+1)/tot*l.d})});return st};
// ---------- faces (one base face per mood, blinks to match)
FB('happy',g=>{eyeD(g,170,222);eyeD(g,342,222);mouth(g,[190,350,256,410,322,350])});
FB('hblink',g=>{for(const x of[170,342])mouth(g,[x-28,226,x,242,x+28,226],12);mouth(g,[190,350,256,410,322,350])});
FB('talk',g=>{eyeD(g,170,222);eyeD(g,342,222);g.fillStyle='#3b1512';g.strokeStyle='#17110f';g.lineWidth=11;g.beginPath();g.moveTo(196,346);g.quadraticCurveTo(256,350,316,346);g.quadraticCurveTo(256,430,196,346);g.closePath();g.fill();g.stroke()});
FB('smirk',g=>{eyeD(g,170,226);eyeD(g,342,226);brow(g,126,168,196,160);brow(g,388,140,316,150);mouth(g,[206,368,270,386,320,344])});
FB('worry',g=>{eyeD(g,170,226);eyeD(g,342,226);brow(g,124,150,196,124);brow(g,388,150,316,124);mouth(g,[206,372,256,350,306,372])});
FB('wblink',g=>{for(const x of[170,342])mouth(g,[x-28,228,x,242,x+28,228],12);brow(g,124,150,196,124);brow(g,388,150,316,124);mouth(g,[206,372,256,350,306,372])});
FB('worryO',g=>{eyeD(g,170,226);eyeD(g,342,226);brow(g,124,150,196,124);brow(g,388,150,316,124);omouth(g,376,26,22)});
FB('fear',g=>{eyeW(g,170,222,52,15);eyeW(g,342,222,52,15);brow(g,108,128,184,98);brow(g,404,128,328,98);omouth(g,390,40,46)});
FB('fear2',g=>{eyeW(g,170,222,52,15);eyeW(g,342,222,52,15);brow(g,108,128,184,98);brow(g,404,128,328,98);omouth(g,376,34,12)});
FB('side',g=>{eyeW(g,170,222,50,17,26,0);eyeW(g,342,222,50,17,26,0);brow(g,108,128,184,98);brow(g,404,128,328,98);omouth(g,380,22,16)});
FB('sideL',g=>{eyeW(g,170,222,50,17,-26,0);eyeW(g,342,222,50,17,-26,0);brow(g,108,128,184,98);brow(g,404,128,328,98);omouth(g,380,22,16)});
FB('down',g=>{eyeW(g,170,228,46,17,0,20);eyeW(g,342,228,46,17,0,20);brow(g,118,140,190,118);brow(g,394,140,322,118);mouth(g,[214,376,256,370,298,376],13)});
FB('grave',g=>{eyeD(g,170,230);eyeD(g,342,230);brow(g,120,170,200,186);brow(g,392,170,312,186);mouth(g,[210,372,256,366,302,372],14)});
FB('graveO',g=>{eyeD(g,170,230);eyeD(g,342,230);brow(g,120,170,200,186);brow(g,392,170,312,186);omouth(g,374,24,20)});
FB('gblink',g=>{for(const x of[170,342])mouth(g,[x-28,232,x,244,x+28,232],12);brow(g,120,170,200,186);brow(g,392,170,312,186);mouth(g,[210,372,256,366,302,372],14)});
FB('whisp',g=>{eyeW(g,170,232,44,16,0,18);eyeW(g,342,232,44,16,0,18);brow(g,118,156,190,130);brow(g,394,156,322,130);omouth(g,374,18,12)});
FB('sad',g=>{eyeD(g,170,232);eyeD(g,342,232);brow(g,126,160,194,134);brow(g,386,160,318,134);mouth(g,[206,382,256,354,306,382]);g.fillStyle='#8fd8ff';for(const x of[140,372]){g.beginPath();g.ellipse(x,300,11,20,0,0,7);g.fill()}});
FB('sblink',g=>{for(const x of[170,342])mouth(g,[x-28,234,x,246,x+28,234],12);brow(g,126,160,194,134);brow(g,386,160,318,134);mouth(g,[206,382,256,354,306,382])});
FB('glaze',g=>{for(const x of[170,342]){g.fillStyle='#fff';g.strokeStyle='#17110f';g.lineWidth=7;g.beginPath();g.ellipse(x,222,40,36,0,0,7);g.fill();g.stroke();g.fillStyle='#17110f';g.beginPath();g.arc(x,222,8,0,7);g.fill()}mouth(g,[190,350,256,404,322,350])});
// the Guest's face: a cracked china dinner plate
const plateF=(k)=>{faces[k]=ctex(512,512,g=>{g.lineCap='round';g.lineJoin='round';g.fillStyle='#e9e3d6';g.fillRect(0,0,512,512);
 g.strokeStyle='#cfc6b2';g.lineWidth=26;g.beginPath();g.arc(256,256,218,0,7);g.stroke();g.strokeStyle='#3e64a8';g.lineWidth=7;g.beginPath();g.arc(256,256,232,0,7);g.stroke();g.beginPath();g.arc(256,256,200,0,7);g.stroke();
 for(let i=0;i<16;i++){const a=i/16*Math.PI*2;g.fillStyle='#3e64a8';g.beginPath();g.ellipse(256+Math.cos(a)*216,256+Math.sin(a)*216,9,5,a,0,7);g.fill()}
 g.strokeStyle='#201816';g.lineWidth=5;[[[300,40],[286,100],[310,140],[292,196]],[[60,300],[120,292],[150,320],[186,306]],[[420,380],[380,352],[372,400],[340,410]]].forEach(p=>{g.beginPath();g.moveTo(...p[0]);p.slice(1).forEach(q=>g.lineTo(...q));g.stroke()});
 for(const x of[178,334]){g.fillStyle='#0b0706';g.beginPath();g.ellipse(x,226,k=='pltG'?40:34,k=='pltG'?30:48,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+6,k=='pltG'?222:232,7,0,7);g.fill()}
 if(k=='plt'){g.strokeStyle='#0b0706';g.lineWidth=9;g.beginPath();g.moveTo(170,340);g.quadraticCurveTo(256,372,342,340);g.stroke()}
 else{const o_=k=='pltO'?44:18;g.beginPath();g.moveTo(140,326);g.quadraticCurveTo(256,372,372,326);g.quadraticCurveTo(256,404+o_,140,326);g.closePath();g.fillStyle='#0b0706';g.fill();g.save();g.clip();g.fillStyle='#f4efe2';for(let i=0;i<9;i++){const x=158+i*25;g.fillRect(x,330+Math.sin(i/8*Math.PI)*22,16,22);g.fillRect(x,368+Math.sin(i/8*Math.PI)*16+o_,16,24)}g.restore()}})};
plateF('plt');plateF('pltG');plateF('pltO');
// ---------- set: dining room
const X=new T.Scene();X.background=new T.Color(0x050407);
const wpT=ctex(256,256,g=>{g.fillStyle='#24443a';g.fillRect(0,0,256,256);g.fillStyle='#2c5045';g.fillRect(0,0,128,256);g.fillStyle='rgba(214,176,96,.45)';for(let y=0;y<256;y+=64)for(const x of[64,192]){g.beginPath();g.moveTo(x,y+8);g.lineTo(x+14,y+32);g.lineTo(x,y+56);g.lineTo(x-14,y+32);g.closePath();g.fill()}});wpT.wrapS=wpT.wrapT=T.RepeatWrapping;wpT.repeat.set(.25,.25);
const wpM=M(0xffffff,{map:wpT});
const night=ctex(512,320,g=>{const q=g.createLinearGradient(0,0,0,320);q.addColorStop(0,'#081430');q.addColorStop(1,'#2b4f86');g.fillStyle=q;g.fillRect(0,0,512,320);g.fillStyle='#e8efff';for(let i=0;i<60;i++)g.fillRect(h(i)*512,h(i+9)*200,2,2);g.fillStyle='#0a1324';for(let i=0;i<14;i++){const x=i*40+h(i)*20,hh=70+h(i+3)*60;g.beginPath();g.moveTo(x,320);g.lineTo(x+18,320-hh);g.lineTo(x+36,320);g.fill()}g.fillStyle='#cfe0ff';g.fillRect(0,296,512,24)});
const dawn=ctex(512,320,g=>{const q=g.createLinearGradient(0,0,0,320);q.addColorStop(0,'#2a3a66');q.addColorStop(.6,'#7f86b0');q.addColorStop(1,'#e3a9a0');g.fillStyle=q;g.fillRect(0,0,512,320);g.fillStyle='#2a3048';for(let i=0;i<14;i++){const x=i*40+h(i)*20,hh=70+h(i+3)*60;g.beginPath();g.moveTo(x,320);g.lineTo(x+18,320-hh);g.lineTo(x+36,320);g.fill()}g.fillStyle='#eef0ff';g.fillRect(0,296,512,24)});
const outM=BM(0xffffff,{map:night});X.add(pl(60,30,outM,0,10,-24));
const snowG=pl(60,20,M(0xd8e4ff),0,.01,-19,-Math.PI/2);X.add(snowG);
{const f=new T.Mesh(new T.PlaneGeometry(28,24),M(0xffffff,{map:plank}));f.rotation.x=-Math.PI/2;f.position.set(0,0,1.5);f.receiveShadow=true;X.add(f);
 X.add(bs(14,.04,9,M(0x6a1c26),0,.03,0,0),bs(13.4,.05,8.4,M(0x8a2a32),0,.04,0,0));
 // back wall with a window and a front door cut out
 const sh=new T.Shape();sh.moveTo(-14,0);sh.lineTo(14,0);sh.lineTo(14,12);sh.lineTo(-14,12);sh.closePath();
 const w1=new T.Path();w1.moveTo(-7,3.6);w1.lineTo(-3,3.6);w1.lineTo(-3,8.6);w1.lineTo(-7,8.6);w1.closePath();const d1=new T.Path();d1.moveTo(6.85,0);d1.lineTo(10.25,0);d1.lineTo(10.25,7.3);d1.lineTo(6.85,7.3);d1.closePath();sh.holes.push(w1,d1);
 const bw=new T.Mesh(new T.ShapeGeometry(sh),wpM);bw.position.z=-9;bw.receiveShadow=true;X.add(bw);
 const wl=(w,x,z,r)=>{const q=new T.Mesh(new T.PlaneGeometry(w,12),wpM);q.position.set(x,6,z);q.rotation.y=r;q.receiveShadow=true;X.add(q)};wl(24,-14,3,Math.PI/2);wl(24,14,3,-Math.PI/2);wl(28,0,14,Math.PI);
 const ce=new T.Mesh(new T.PlaneGeometry(28,24),M(0x3a2c24));ce.rotation.x=Math.PI/2;ce.position.set(0,12,3);X.add(ce);
 const wd=M(0x3a2416),tr=M(0xc8a060);
 X.add(bs(28,2.6,.2,wd,0,1.3,-8.9,.02),bs(28,.16,.3,tr,0,2.62,-8.85,.02));X.add(bs(.2,2.6,24,wd,-13.9,1.3,3,.02),bs(.2,2.6,24,wd,13.9,1.3,3,.02),bs(28,2.6,.2,wd,0,1.3,13.9,.02));
 // window frame
 const fr=M(0xe4dccb);[[4.5,.3,-5,3.45],[4.5,.3,-5,8.75],[.3,5.4,-7.15,6.1],[.3,5.4,-2.85,6.1],[.16,5,-5,6.1],[4,.16,-5,6.1]].forEach(a=>X.add(bs(a[0],a[1],.35,fr,a[2],a[3],-8.9,.03)));X.add(bs(5,.3,.8,fr,-5,3.35,-8.6,.03));
 // door frame
 [[.4,7.9,6.65,3.9],[.4,7.9,10.45,3.9],[4.2,.4,8.55,7.5]].forEach(a=>X.add(bs(a[0],a[1],.5,fr,a[2],a[3],-8.9,.04)));
 // left wall: sideboard and frames; right wall: coat hooks; front: china hutch
 X.add(box(1.8,3,8,M(0x4a2c1a),-13,1.5,0,.05),bs(1.9,.15,8.2,M(0x5c3822),-13,3.05,0,.03));
 [[2.2,2.8,-13.85,7,-2,0xb0563a],[1.6,1.6,-13.85,6.6,2.2,0x3f6f8f],[1.2,1.6,-13.85,8.6,.2,0xc9a13b]].forEach(a=>{const g=new T.Group();g.position.set(a[2],a[3],a[4]);g.rotation.y=Math.PI/2;g.add(bs(a[0]+.25,a[1]+.25,.12,M(0x2b2018),0,0,0,.03),bs(a[0],a[1],.16,M(a[5]),0,0,.02,.03));X.add(g)});
 const hu=new T.Group();hu.position.set(0,0,13.4);hu.rotation.y=Math.PI;X.add(hu);hu.add(box(9,3.2,1.6,M(0x4a2c1a),0,1.6,0,.05),box(8.6,5,.9,M(0x3c2414),0,5.7,-.3,.05),bs(8.8,.2,1.2,M(0x5c3822),0,8.3,-.2,.02));
 for(let i=0;i<5;i++){if(i==3)continue;const p=new T.Mesh(new T.CylinderGeometry(.7,.7,.08,24),[M(0xe9e3d6),M(0xe9e3d6,{map:faces.plt}),M(0xe9e3d6)]);p.rotation.x=Math.PI/2-.2;p.position.set(-3.2+i*1.6,6,.25);hu.add(p);const p2=p.clone();p2.position.y=4.2;hu.add(p2)}
 for(let i=0;i<4;i++)X.add(bs(.15,.15,.6,M(0xc8a060),13.8,5.4,-4+i*1.5,.05));
 [[0x2f3a5c,-4],[0x7a3a2a,-2.5]].forEach(a=>X.add(bs(.6,3.4,1.1,M(a[0]),13.5,3.9,a[1],.2)));}
// chandelier
const chand=new T.Group();chand.position.set(0,9.6,0);X.add(chand);chand.add(bs(.1,2.2,.1,M(0x222222),0,1.2,0,0));{const br=M(0xb08a40);const ring=new T.Mesh(new T.TorusGeometry(1.6,.09,6,24),br);ring.rotation.x=Math.PI/2;chand.add(ring);for(let i=0;i<6;i++){const a=i/6*Math.PI*2;const b=new T.Mesh(new T.BoxGeometry(.2,.35,.2),BM(0xffe2a8));b.position.set(Math.cos(a)*1.6,.25,Math.sin(a)*1.6);chand.add(b);const hh=halo(0xffb060,1.6);hh.position.copy(b.position);chand.add(hh)}}
const chL=new T.PointLight(0xffb468,6,22,1);chL.position.set(0,8.8,0);X.add(chL);
// table
const cloth=M(0xf1e8d6);X.add(box(15.2,.3,5.8,M(0x5a3420),0,2.85,0,.05),bs(15.4,.1,6.0,cloth,0,3.04,0,.03),bs(15.3,1.5,5.9,cloth,0,2.28,0,.03),bs(3.2,.06,6.02,M(0x8a1f2a),0,3.06,0,.01));
for(const[x,z]of[[-7,-2.5],[7,-2.5],[-7,2.5],[7,2.5]])X.add(bs(.4,1.6,.4,M(0x5a3420),x,.8,z,.05));
const chairs={};
const mkChair=(x,z,yaw,tall)=>{const g=new T.Group();g.position.set(x,0,z);g.rotation.y=yaw;const wm=M(tall?0x2a140c:0x5a3420);g.add(box(2.3,.3,2.3,wm,0,1.45,0,.05));for(const[a,b]of[[-.95,-.95],[.95,-.95],[-.95,.95],[.95,.95]])g.add(bs(.25,1.35,.25,wm,a,.68,b,.04));
 if(tall){const rv=M(0x7a1224);g.add(box(2.5,5.6,.35,wm,0,4.3,-1.2,.08),box(2.0,4.6,.2,rv,0,4.2,-.98,.06),box(.5,.5,.5,M(0xc8a060),1.2,7.3,-1.2,.2),box(.5,.5,.5,M(0xc8a060),-1.2,7.3,-1.2,.2),box(1.2,.7,.3,M(0xc8a060),0,7.3,-1.2,.1),box(2.1,.2,2.1,rv,0,1.65,0,.05))}
 else{g.add(box(2.2,3.0,.25,wm,0,3.0,-1.15,.06));g.add(bs(1.6,.25,.3,M(0x7a4a2c),0,4.0,-1.05,.04))}X.add(g);return g};
const SEAT={nana:[-8.4,0,Math.PI/2],mom:[-2.6,-3.6,0],dad:[2.6,-3.6,0],lena:[0,3.6,Math.PI],guest:[8.4,0,-Math.PI/2]};
const chairOff=1.0;for(const k in SEAT){const[x,z,y]=SEAT[k];chairs[k]=mkChair(x-Math.sin(y)*.2,z-Math.cos(y)*.2,y,k=='guest')}
// plates, food, place cards
const plates={},food={},cards={};const plM=[M(0xf4f0e8),M(0xf4f0e8),M(0xf4f0e8)];
const cardT={};const cardTex=(s,red)=>cardT[s+red]??=ctex(256,128,g=>{g.fillStyle='#fbf6ea';g.fillRect(0,0,256,128);g.strokeStyle='#b8902f';g.lineWidth=8;g.strokeRect(8,8,240,112);g.fillStyle=red?'#a01818':'#2a1a10';g.font='900 64px Montserrat';g.textAlign='center';g.textBaseline='middle';g.fillText(s,128,70)});
const mkCard=(x,z,yaw,s)=>{const g=new T.Group();g.position.set(x,3.38,z);g.rotation.y=yaw;const m1=new T.MeshLambertMaterial({map:cardTex(s),emissive:0xffffff,emissiveMap:cardTex(s),emissiveIntensity:.15});const m2=m1.clone();const a=new T.Mesh(new T.PlaneGeometry(1.1,.55),m1);a.position.z=.12;a.rotation.x=-.25;const b=new T.Mesh(new T.PlaneGeometry(1.1,.55),m2);b.position.z=-.12;b.rotation.set(.25,Math.PI,0);g.add(a,b);X.add(g);g.set=(s,red,al=1)=>{for(const m of[m1,m2]){m.map=cardTex(s,red);m.emissiveMap=m.map;m.opacity=al;m.transparent=al<1;m.needsUpdate=true}};return g};
for(const k in SEAT){const[x,z,y]=SEAT[k];const px=x+Math.sin(y)*1.9,pz=z+Math.cos(y)*1.9;const p=new T.Mesh(new T.CylinderGeometry(.85,.75,.12,24),plM);p.position.set(px,3.15,pz);p.receiveShadow=true;X.add(p);plates[k]=p;
 const f=[bs(.7,.32,.5,M(0x7a3a1c),px-.15,3.35,pz-.1,.08),bs(.3,.3,.3,M(0xe6c15a),px+.35,3.33,pz+.2,.08),bs(.26,.26,.26,M(0xe6c15a),px+.1,3.33,pz+.38,.08),bs(.5,.12,.14,M(0x3f8a3a),px+.3,3.28,pz-.35,.04)];f.forEach(q=>X.add(q));food[k]=f;
 const fk=bs(.08,.04,1.0,M(0xc8c8d0),px+Math.cos(y)*1.1,3.12,pz-Math.sin(y)*1.1,.01);fk.rotation.y=y;X.add(fk);if(k=='guest')food.fork=fk;
 cards[k]=mkCard(x+Math.sin(y)*3.0,z+Math.cos(y)*3.0,y,k=='guest'?'GUEST':k.toUpperCase())}
// glasses
for(const k in SEAT){const[x,z,y]=SEAT[k];const gx=x+Math.sin(y)*1.6-Math.cos(y)*1.2,gz=z+Math.cos(y)*1.6+Math.sin(y)*1.2;X.add(bs(.36,.7,.36,new T.MeshLambertMaterial({color:0xcfe6ff,transparent:true,opacity:.45}),gx,3.45,gz,.08))}
// centerpiece: roast on a platter, potato bowl
X.add(bs(2.2,.12,1.4,M(0xe9e3d6),-.2,3.12,.6,.05),box(1.5,.8,1.0,M(0x8a4a1e),-.2,3.55,.6,.35));
const bowl=new T.Group();bowl.add(box(1.0,.5,1.0,M(0x3e64a8),0,0,0,.2),bs(.8,.2,.8,M(0xe6c15a),0,.28,0,.1));X.add(bowl);const BOWL0=V(-1.0,3.35,-1.2);
// candles
const cands=[-4.2,0,4.2].map((x,i)=>{const g=new T.Group();g.position.set(x,3.1,-.2);X.add(g);g.add(box(.6,.12,.6,M(0xc8a060),0,.06,0,.05),bs(.18,.5,.18,M(0xc8a060),0,.35,0,.04));const wax=bs(.26,1.3,.26,M(0xf6efdc,{emissive:0x302010}),0,1.25,0,.06);g.add(wax);const fl=new T.Group();fl.position.y=1.92;g.add(fl);const cone=new T.Mesh(new T.ConeGeometry(.1,.38,8),BM(0xffc35a));cone.position.y=.19;fl.add(cone);const core=new T.Mesh(new T.ConeGeometry(.05,.18,6),BM(0xfff6d8));core.position.y=.1;fl.add(core);const ha=halo(0xffa040,2.2);ha.position.y=.25;fl.add(ha);const L=new T.PointLight(0xffa04a,4,16,1);L.position.set(0,2.3,0);g.add(L);return{g,wax,fl,L,ha,x}});
const candle=(t,tgt,lean=0,low=0,k=1)=>cands.forEach((c,i)=>{const f=.82+.18*h(Math.floor(t*14)+i*7);c.fl.scale.set(1,f*(.8+.2*k),1);c.L.intensity=(3.2+1.2*f)*k;c.ha.material.opacity=k;c.wax.scale.y=1-low*.6;c.wax.position.y=1.25-low*.39;c.fl.position.y=1.92-low*.78;c.L.position.y=2.3-low*.78;
 if(tgt&&lean>0){const dx=tgt.x-c.x,dz=tgt.z+.2;const L=Math.hypot(dx,dz)||1;c.fl.rotation.set(dz/L*lean*1.0,0,-dx/L*lean*1.0);c.g.rotation.set(dz/L*lean*.28,0,-dx/L*lean*.28)}else{c.fl.rotation.set(.04*Math.sin(t*3+i),0,.05*Math.sin(t*2.3+i*2));c.g.rotation.set(0,0,0)}});
// door to the snow
const dhg=new T.Group();dhg.position.set(6.9,0,-9);X.add(dhg);{const dm=M(0x5a2a1a);dhg.add(box(3.3,7.15,.25,dm,1.65,3.6,0,.04));const p=M(0x46200f);[[.85,5.4],[2.45,5.4],[.85,2.3],[2.45,2.3]].forEach(a=>dhg.add(box(1.2,2.3,.1,p,a[0],a[1],.15,.04),box(1.2,2.3,.1,p,a[0],a[1],-.15,.04)));dhg.add(box(.28,.28,.3,M(0xe0b040),2.95,3.6,.3,.1));const wr=new T.Mesh(new T.TorusGeometry(.6,.2,6,16),M(0x2f6a3a));wr.position.set(1.65,5.3,.32);dhg.add(wr);[0,1,2,3,4].forEach(i=>{const a=i/5*7;dhg.add(bs(.14,.14,.1,M(0xd8262e),1.65+Math.cos(a)*.6,5.3+Math.sin(a)*.6,.45,.05))})}
const dL=new T.PointLight(0x8fb4ff,0,22,1);dL.position.set(8.5,4,-7);X.add(dL);
const doorOpen=k=>{dhg.rotation.y=-k*1.5;dL.intensity=k*14};
// snow falling outside and blowing in
const SN=420,snP=new Float32Array(SN*3),snB=[...Array(SN)].map((_,i)=>({x:(h(i)-.5)*34,y:h(i+.3)*13,z:-10-h(i+.7)*12,v:.8+h(i+.9)*.8}));const snG=new T.BufferGeometry();snG.setAttribute('position',new T.BufferAttribute(snP,3));
const snow=new T.Points(snG,new T.PointsMaterial({color:0xeef4ff,size:.13,transparent:true,opacity:.9,depthWrite:false}));snow.frustumCulled=false;X.add(snow);
const BL=90,blP=new Float32Array(BL*3);const blG=new T.BufferGeometry();blG.setAttribute('position',new T.BufferAttribute(blP,3));const blow=new T.Points(blG,new T.PointsMaterial({color:0xeef4ff,size:.1,transparent:true,opacity:.85,depthWrite:false}));blow.frustumCulled=false;X.add(blow);
const snowAt=(t,bk=0,t0=0)=>{snB.forEach((p,i)=>{snP[i*3]=p.x+Math.sin(t*.7+i)*.3;snP[i*3+1]=((p.y-t*p.v)%13+13)%13;snP[i*3+2]=p.z});snG.attributes.position.needsUpdate=true;
 for(let i=0;i<BL;i++){const a=((t-t0)*.9+h(i))%1.6/1.6;const on=bk>.35&&t>t0;blP[i*3]=8.5+(h(i+2)-.5)*3+a*(h(i+5)-.7)*5;blP[i*3+1]=on?.3+h(i+4)*6.5-a*1.2:-50;blP[i*3+2]=-9+a*8*bk}blG.attributes.position.needsUpdate=true};
// lights
const hemiX=new T.HemisphereLight(0x6a7ab0,0x2a1a14,.55);X.add(hemiX);
const keyX=new T.SpotLight(0xffe4c4,34,48,.8,.6,1);keyX.position.set(0,14,13);keyX.castShadow=true;keyX.shadow.mapSize.set(1024,1024);keyX.shadow.bias=-.002;keyX.shadow.normalBias=.03;X.add(keyX,keyX.target);keyX.target.position.set(0,3,-1);
const rimX=new T.DirectionalLight(0x7fa0ff,1.0);rimX.position.set(-5,8,-14);X.add(rimX);
const fl2=new T.PointLight(0xfff0dc,0,12,1);X.add(fl2);
const fillAt=(x,y,z,k=6)=>{fl2.position.set(x,y,z);fl2.intensity=k};
// ---------- people
const hairShort=(s,c)=>put3(s,c,[[1.62,.5,1.54,0,1.3,-.03,0,.14],[1.6,.8,.3,0,1.0,-.67],[.2,.5,1,.78,1.15,-.2],[.2,.5,1,-.78,1.15,-.2]]);
const hairLong=(s,c)=>put3(s,c,[[1.66,.44,1.58,0,1.36,-.03,0,.16],[1.7,1.7,.36,0,.6,-.7],[.26,1.3,1.1,.82,.7,-.2],[.26,1.3,1.1,-.82,.7,-.2],[1.5,.26,.26,0,1.28,.7,0,.08]]);
const band=(s,c)=>{const g=new T.Group();const w=M(c);s.mats.push(w);for(let i=0;i<7;i++){const q=bs(.3,.3,.05,w,-.9+i*.3,3.35,.53,.02);q.rotation.z=.785;g.add(q)}g.add(bs(2.02,.1,.05,w,0,3.62,.52,.01),bs(2.02,.1,.05,w,0,3.08,.52,.01));s.G.add(g);g.sl=[s.aL,s.aR].map(a=>{const q=bs(.96,.14,.96,w,0,-.5,0,.02);a.add(q);return q});return g};
const mkLena=()=>{const s=avatar({kind:'bare',skin:0xf1c7a0,top:0x27a69a,pant:0x373c66,shoe:0xffffff});hairShort(s,0x4a2816);put3(s,0x4a2816,[[.5,.32,.26,-.42,1.24,.72,.2],[.5,.36,.26,.1,1.26,.72,-.1],[.4,.3,.26,.55,1.2,.7,-.35],[.34,1.5,.34,.66,.1,-.5,0,.14],[.34,1.5,.34,-.66,.1,-.5,0,.14]]);put3(s,0xffd23a,[[.3,.3,.12,.62,1.42,.6,.78,.05]]);put3(s,0xe05a7a,[[.38,.2,.38,.66,-.62,-.5,0,.06],[.38,.2,.38,-.66,-.62,-.5,0,.06]]);s.G.add(bs(1.5,.5,.5,M(0x1f8a80),0,3.95,-.55,.15));return s};
const mkNana=()=>{const s=avatar({kind:'bare',skin:0xeac3a4,top:0x9a7ac6,pant:0x5a4a6a,shoe:0x5a3a2a});hairShort(s,0xd4d4dc);put3(s,0xd4d4dc,[[.8,.7,.7,0,1.62,-.5,0,.3],[1.5,.3,.3,0,1.3,.68,0,.1]]);const pm=M(0xfaf6ee);for(let i=0;i<7;i++)s.G.add(bs(.16,.16,.16,pm,-.5+i*.166,3.72-Math.sin(i/6*Math.PI)*.35,.56,.08));s.G.add(bs(.14,1.9,.06,M(0x7a5aa6),.35,3,.53,.02),bs(.14,1.9,.06,M(0x7a5aa6),-.35,3,.53,.02));return s};
const mkMom=()=>{const s=avatar({kind:'bare',skin:0xc68a64,top:0x2f8a5a,pant:0x2f8a5a,shoe:0x2a2a2a});hairLong(s,0x2a1710);put3(s,0x2a1710,[[.6,.34,.26,-.4,1.22,.74,.35],[.6,.34,.26,.36,1.22,.74,-.35]]);s.G.add(bs(.5,.5,.1,M(0xffd23a),.5,3.6,.54,.05));return s};
const mkDad=()=>{const s=avatar({kind:'bare',skin:0xd9a27a,top:0xb8262e,pant:0x3a3a48,shoe:0x2a1a12});hairShort(s,0x3a2418);put3(s,0x3a2418,[[1.5,.34,.2,0,.15,.68,0,.08],[.2,.6,.5,.76,.45,.4],[.2,.6,.5,-.76,.45,.4],[.6,.14,.16,0,.5,.74,0,.05]]);band(s,0xf4f0e8);return s};
const lena=mkLena(),nana=mkNana(),mom=mkMom(),dad=mkDad();[lena,nana,mom,dad].forEach(s=>X.add(s.G));
// the Guest: tall, dark, long arms, a plate for a face. After it takes Dad's seat it wears his sweater.
const mkGuest=()=>{const s=avatar({kind:'bare',skin:0xd8d4cc,top:0x1d1b24,pant:0x1d1b24,shoe:0x0c0a10});s.head.children.forEach(q=>q.visible=false);s.aL.scale.set(.8,1.35,.8);s.aR.scale.set(.8,1.35,.8);
 const pm=new T.MeshLambertMaterial({map:faces.plt,emissive:0xffffff,emissiveMap:faces.plt,emissiveIntensity:.18});s.mats.push(pm);const side=M(0xe9e3d6);s.mats.push(side);const p=new T.Mesh(new T.CylinderGeometry(1.0,.92,.16,32),side);p.rotation.x=Math.PI/2;p.position.set(0,.8,.15);s.head.add(p);s.plate=p;const fc_=new T.Mesh(new T.CircleGeometry(.99,40),pm);fc_.position.set(0,.8,.235);s.head.add(fc_);s.head.add(bs(.35,.6,.35,M(0x1d1b24),0,.05,0,.08));
 s.pf=k=>{pm.map=faces[k];pm.emissiveMap=faces[k];pm.needsUpdate=true};s.suitP=[bs(.5,1.7,.06,M(0xece6da),0,3.1,.52,.02),bs(.16,.9,.08,M(0x7a1224),0,3.3,.56,.02)];s.suitP.forEach(q=>s.G.add(q));s.sw=band(s,0xf4f0e8);
 s.sweater=k=>{s.mats[1].color.set(k?0xb8262e:0x1d1b24);s.sw.visible=!!k;s.sw.sl.forEach(q=>q.visible=!!k);s.suitP.forEach(q=>q.visible=!k)};s.G.scale.setScalar(1.1);return s};
const gst=mkGuest();X.add(gst.G);
// poses
const P={};const place=(s,k,dz=0)=>{const[x,z,y]=SEAT[k];s.G.position.set(x-Math.sin(y)*dz,0,z-Math.cos(y)*dz);s.G.rotation.set(0,y,0)};
const sit=(s,k,t,ph=0)=>{place(s,k);s.G.visible=true;s.lL.rotation.set(-Math.PI/2,0,0);s.lR.rotation.set(-Math.PI/2,0,0);s.G.position.y=-.35;s.aL.rotation.set(-.9+Math.sin(t*1.3+ph)*.03,0,.1,'XYZ');s.aR.rotation.set(-.9-Math.sin(t*1.3+ph)*.03,0,-.1,'XYZ');s.head.rotation.set(Math.sin(t*.9+ph)*.02,Math.sin(t*.6+ph)*.04,0)};
const stand=(s,x,z,yaw,t)=>{s.G.visible=true;s.G.position.set(x,0,z);s.G.rotation.set(0,yaw,0);idle(s,t);resetArm(s.aL);resetArm(s.aR)};
const walk=(s,t,k,sp=7)=>{const a=Math.sin(t*sp)*.55*k;s.lL.rotation.x=a;s.lR.rotation.x=-a;s.aL.rotation.x=-a*.7;s.aR.rotation.x=a*.7;s.G.position.y=Math.abs(Math.sin(t*sp))*.08*k};
const blinkF=(t,o=0)=>{const n=Math.floor((t+o)/2.7);const b=n*2.7+h(n+o)*1.9-o;return t>=b&&t<b+.13};
const fc=(s,t,k,o=0)=>{const bl={happy:'hblink',worry:'wblink',grave:'gblink',sad:'sblink',smirk:'hblink'}[k];s.face(bl&&blinkF(t,o)?bl:k)};
const talk=(s,t,id,a,b)=>s.face(t<E(id)&&t>A(id)&&Math.sin(t*23)+.6*Math.sin(t*37)>-.1?a:b);
const gTalk=(t,id)=>gst.pf(t<E(id)&&t>A(id)&&Math.sin(t*19)+.6*Math.sin(t*31)>-.2?'pltO':'pltG');
function reset(t){[lena,nana,mom,dad,gst].forEach(s=>{s.G.visible=false;s.G.position.y=0;idle(s,t);resetArm(s.aL);resetArm(s.aR);s.op(1)});gst.G.scale.setScalar(1.1);gst.pf('plt');gst.sweater(0);
 for(const k in chairs){const[x,z,y]=SEAT[k];chairs[k].position.set(x-Math.sin(y)*.2,0,z-Math.cos(y)*.2)}bowl.position.copy(BOWL0);food.guest.forEach(q=>q.visible=true);food.fork.position.y=3.12;food.fork.rotation.set(0,-Math.PI/2,0);
 for(const k in cards)cards[k].set(k=='guest'?'GUEST':k.toUpperCase());doorOpen(0);outM.map=night;hemiX.color.set(0x6a7ab0);hemiX.intensity=.55;keyX.intensity=34;keyX.color.set(0xffe4c4);chL.intensity=6;fl2.intensity=0;snowAt(t)}
const family=(t,skip=[])=>{if(!skip.includes('nana')){sit(nana,'nana',t,1);fc(nana,t,'happy',1)}if(!skip.includes('mom')){sit(mom,'mom',t,2);fc(mom,t,'happy',2)}if(!skip.includes('dad')){sit(dad,'dad',t,3);fc(dad,t,'happy',3)}if(!skip.includes('lena')){sit(lena,'lena',t,4);fc(lena,t,'happy',4)}};
// ---------- seating chart overlay
const DADSIT=chunkAt('b1')[2],BLANK=chunkAt('c2')[3],REVEAL=chunkAt('d2')[1],NEXT=A('g3');
function chart(t){const st={nana:['NANA'],mom:['MOM'],dad:['DAD'],lena:['LENA'],guest:['GUEST',1]};
 if(t>DADSIT)st.guest=['DAD',2];if(t>BLANK)st.dad=['???',3];if(t>REVEAL)st.dad=['IT',3];
 if(t>A('e1'))st.guest=['DAD',4];if(t>A('f2')+2.4)st.guest=['',1];if(t>chunkAt('g3')[1])st.guest=['DAD',4];
 const y0=236,al=sm(A('a2')-.1,A('a2')+.2,t);if(al<=0)return;o.save();o.globalAlpha=al;o.translate(540,236);o.scale(1.22,1.22);o.translate(-540,-236);rr(150,y0,780,196,34,'rgba(16,12,10,.9)');o.lineWidth=5;o.strokeStyle='#b8902f';o.stroke();F(30,900);tx('SEATING',540,y0+40,'#d8b870','center');
 rr(382,y0+88,316,60,14,'#e9dcc4');
 const chip=(s,x,y,kind)=>{const c=kind==2?'#d8262e':kind==3?'#7a0f0f':kind==4?'rgba(130,170,255,'+(.55+.25*Math.sin(t*5))+')':kind==1?'#b8902f':'#2f4f48';F(s.length>4?30:34,900);const w=Math.max(96,o.measureText(s).width+34);const j=kind==3?(h(Math.floor(t*20))-.5)*6:0;rr(x-w/2+j,y-26,w,52,16,c);tx(s,x+j,y+11,'#fff','center')};
 chip(st.mom[0],470,y0+70,st.mom[1]);chip(st.dad[0],612,y0+70,st.dad[1]);chip(st.nana[0],300,y0+118,st.nana[1]);chip(st.guest[0]||'  ',786,y0+118,st.guest[1]);chip(st.lena[0],540,y0+168,st.lena[1]);o.restore()}
// ---------- timing
const FLASH=[DADSIT+.15];const END={t:999,lines:[]};window.TOTAL=TL.total;R.toneMappingExposure=1.3;cam.near=.15;cam.far=120;
const HOOKOFF=chunkAt('a1')[4],K3=chunkAt('b2')[1],NOB=chunkAt('b2')[3],CARD=chunkAt('c2')[3],SWT=chunkAt('d2')[4],ONLY=chunkAt('d4')[2],THRU=chunkAt('e1')[2],DGU=chunkAt('f2')[0];
window.frame=t=>{const sc=X;let blur=0,black=0;const post=[];reset(t);
 if(t<HOOKOFF-.03){ // hook: the Guest sitting in the guest chair, candlelight, head tilting toward us
  const u=S2(t,0,HOOKOFF);family(t,['lena','dad','mom']);sit(gst,'guest',t);gst.G.position.y=-.4;gst.head.rotation.set(.05,mix(.3,0,sm(0,.5,u)),mix(.12,-.06,sm(.1,.7,u)));gst.pf('pltG');
  candle(t,{x:8.4,z:0},.5*sm(0,.3,u));fillAt(5.5,5.6,1.5,5);look(mix(-.4,.8,u),mix(5.5,5.4,u),mix(2.6,1.9,u),8.4,mix(4.4,4.5,u),0,mix(48,42,u),.02);
  if(Math.floor(t*12)%17==0)post.push(()=>dark(.35));
 }else if(t<A('a2')-.05){ // never sit in it: the candles gutter, it's gone, the fork drops
  const u=S2(t,HOOKOFF,A('a2'));family(t,['lena','dad','mom']);candle(t,null,0,0,u<.12?.15:1);if(u<.12)post.push(()=>dark(.6));const fd=sm(.15,.45,u);food.fork.position.y=mix(3.9,3.12,fd*fd);food.fork.rotation.x=mix(.9,0,fd);
  fillAt(5.5,5.6,1.5,5);look(mix(.8,.4,u),mix(5.4,5.8,u),mix(1.9,2.8,u),8.0,mix(4.5,3.9,u),0,mix(42,50,u),0);
 }else if(t<A('a3')-.05){ // Nana says the new year sends a guest: the whole table
  const u=S2(t,A('a2')-.05,A('a3'));family(t,['nana']);sit(nana,'nana',t,1);talk(nana,t,'a2','graveO','grave');nana.head.rotation.y=.35;candle(t);fillAt(-2,6,5,4);
  if(u<.45)look(mix(-1.0,-1.3,u),5.0,mix(3.9,3.6,u),-8.4,4.05,0,44,0);else look(mix(-.6,.6,u),mix(13.6,13.0,u),mix(8.6,8.0,u),0,2.8,-1.4,62,0);
 }else if(t<A('a4')-.05){ // it eats with you: the guest plate empties by itself
  const u=S2(t,A('a3')-.05,A('a4'));family(t);lena.head.rotation.y=-.6;fc(lena,t,'worry',4);
  const n=Math.floor(sm(.1,.85,u)*4.9);food.guest.forEach((q,i)=>q.visible=i>=n);food.fork.position.y=3.12+.5*Math.abs(Math.sin(u*9))*(u<.9);food.fork.rotation.x=.4*Math.sin(u*9);
  candle(t,{x:8.4,z:0},.45);fillAt(4,5.5,3,4);look(mix(3.2,3.8,u),mix(7.2,6.8,u),mix(6.0,5.2,u),8.2,4.1,0,mix(56,52,u),0);
 }else if(t<chunkAt('a4')[6]-.05){ // if you're in its chair: Nana, serious
  const u=S2(t,A('a4')-.05,chunkAt('a4')[6]);family(t,['nana']);sit(nana,'nana',t,1);talk(nana,t,'a4','graveO','grave');armTo(nana,nana.aL,V(-6.4,5.3,-.6),sm(.1,.35,u));candle(t);fillAt(-4.6,5.8,2.2,7);
  look(mix(-.8,-1.2,u),5.0,mix(4.0,3.6,u),-8.4,4.0,0,mix(46,44,u),0);
 }else if(t<A('b0')-.05){ // for the whole year: Dad rolls his eyes
  const u=S2(t,chunkAt('a4')[6]-.05,A('b0'));family(t,['dad']);sit(dad,'dad',t,3);fc(dad,t,'smirk',3);dad.head.rotation.set(-.12*sm(.2,.6,u),.15,0);candle(t);fillAt(2.6,5.6,1,7);
  look(mix(3.0,2.8,u),5.0,mix(5.6,5.0,u),2.6,4.0,-3.6,44,0);
 }else if(t<A('b1')-.05){ // Relax, it's just a chair: Dad gets up
  const u=S2(t,A('b0')-.05,A('b1'));family(t,['dad']);const up=sm(0,.35,u);stand(dad,2.6,mix(-3.6,-4.0,up),0,t);dad.G.position.y=mix(-.35,0,up);dad.lL.rotation.x=dad.lR.rotation.x=mix(-Math.PI/2,0,up);talk(dad,t,'b0','talk','happy');
  mom.head.rotation.y=-.4;fc(mom,t,'worry',2);candle(t);fillAt(2.6,6,1,7);look(mix(2.0,2.3,u),mix(5.4,5.7,u),mix(5.4,4.9,u),2.3,mix(4.0,4.4,up),-3.8,mix(50,48,u),0);
 }else if(t<A('b2')-.05){ // Dad sat in it, for a photo
  const u=S2(t,A('b1')-.05,A('b2'));family(t,['dad','nana']);const dn=sm(0,.35,u);sit(dad,'guest',t,3);dad.G.position.y=mix(0,-.35,dn);dad.lL.rotation.x=dad.lR.rotation.x=mix(0,-Math.PI/2,dn);if(t>DADSIT-.2){fc(dad,t,'happy',3);dad.head.rotation.y=-.35}else dad.face('smirk');
  sit(nana,'nana',t,1);nana.face(t>DADSIT?'fear':'worry');mom.face('happy');armTo(mom,mom.aR,V(-.2,5.2,-1.6),sm(0,.3,u));kph.parent!==X&&X.add(kph);
  candle(t,{x:8.4,z:0},.3*sm(.6,1,u));fillAt(5.5,5.8,1.2,6);look(mix(1.0,1.3,u),5.4,mix(3.4,3.0,u),8.4,4.1,0,50,0);
  if(t>DADSIT+.15&&t<DADSIT+.35)shake(t,.25);
 }else if(t<NOB-.05){ // three knocks at the door
  const u=S2(t,A('b2')-.05,NOB);family(t,['dad']);sit(dad,'guest',t,3);dad.head.rotation.y=-.9*sm(.2,.5,u);dad.face(u>.4?'fear2':'worry');mom.head.rotation.y=.6*sm(.2,.5,u);mom.face('worry');
  const kk=[K3,K3+.38,K3+.76].some(x=>t>x&&t<x+.12);dhg.position.x=6.9+(kk?.05*Math.sin(t*140):0);candle(t);fillAt(7.4,5.8,-1,6);look(mix(3.2,3.6,u),mix(5.6,5.3,u),mix(4.2,3.4,u),8.4,mix(4.4,4.2,u),-8,mix(52,48,u),0);if(kk)shake(t,.08);
 }else if(t<A('c1')-.05){ // nobody was there: the door swings open by itself
  const u=S2(t,NOB-.05,A('c1'));family(t,['dad']);sit(dad,'guest',t,3);dad.head.rotation.y=-.9;dad.face('fear2');mom.head.rotation.y=.6;mom.face('fear2');const op=sm(.05,.5,u);doorOpen(op);snowAt(t,op,NOB);
  candle(t,{x:8.4,z:-9},.5*op);fillAt(7.4,5.8,-1,6);look(mix(3.6,4.2,u),5.3,mix(3.4,2.6,u),8.5,mix(4.2,4.0,u),-8.5,mix(48,44,u),0);
 }else if(t<A('c2')-.05){ // every candle leaned toward Dad's empty chair
  const u=S2(t,A('c1')-.05,A('c2'));family(t,['dad']);sit(dad,'guest',t,3);doorOpen(1);snowAt(t,1,NOB);mom.face(u>.5?'side':'fear2');mom.head.rotation.y=.2;
  candle(t,{x:2.6,z:-3.6},mix(.05,1.0,sm(.1,.5,u)));fillAt(0,5.2,3,3);look(mix(-3.8,-3.3,u),mix(8.6,8.3,u),mix(2.6,2.3,u),1.5,3.4,-2.2,mix(54,50,u),0);
 }else if(t<CARD-.05){ // it slid out by itself
  const u=S2(t,A('c2')-.05,CARD);family(t,['dad']);sit(dad,'guest',t,3);doorOpen(1);snowAt(t,1,NOB);mom.head.rotation.y=.55;mom.face('fear');
  const sl=sm(.1,.55,u);chairs.dad.position.z=-3.8-1.5*sl;chairs.dad.rotation.y=.15*sl;candle(t,{x:2.6,z:-3.6},.75);fillAt(1,5.5,1,6);look(mix(.8,1.1,u),mix(7.4,7.2,u),mix(1.0,.7,u),2.6,2.6,-4.6,50,0);if(sl>0&&sl<1)shake(t,.02);
 }else if(t<A('c3')-.05){ // his name card went blank
  const u=S2(t,CARD-.05,A('c3'));family(t,['dad']);sit(dad,'guest',t,3);doorOpen(1);snowAt(t,1,NOB);chairs.dad.position.z=-5.3;chairs.dad.rotation.y=.15;const f=sm(.15,.7,u);cards.dad.set(f<.5?'DAD':'',0,f<.5?1-f*1.6:1);
  candle(t,{x:2.6,z:-3.6},.75);fillAt(2.6,4.4,1.4,6);look(mix(2.8,2.7,u),mix(4.7,4.5,u),mix(3.2,2.8,u),2.6,3.4,-.6,mix(40,36,u),0);
 }else if(t<A('d1')-.05){ // Nana: don't look at it. Just eat.
  const u=S2(t,A('c3')-.05,A('d1'));family(t,['dad','nana']);sit(dad,'guest',t,3);sit(nana,'nana',t,1);nana.head.rotation.x=.18;talk(nana,t,'c3','whisp','down');doorOpen(1);snowAt(t,1,NOB);chairs.dad.position.z=-5.3;chairs.dad.rotation.y=.15;cards.dad.set('');
  candle(t,{x:2.6,z:-3.6},.75);fillAt(-4.6,5.8,2.2,7);look(mix(-1.0,-1.4,u),5.0,mix(3.9,3.5,u),-8.4,4.05,0,mix(44,42,u),0);
 }else if(t<A('d2')-.05){ // I looked
  const u=S2(t,A('d1')-.05,A('d2'));family(t,['dad','lena']);sit(dad,'guest',t,3);sit(lena,'lena',t,4);lena.face(u<.35?'down':'sideL');lena.head.rotation.y=-.25*sm(.35,.7,u);doorOpen(1);snowAt(t,1,NOB);chairs.dad.position.z=-5.3;chairs.dad.rotation.y=.15;cards.dad.set('');
  candle(t,{x:2.6,z:-3.6},.75);fillAt(.8,5.6,.5,7);look(mix(1.9,1.7,u),5.1,mix(-4.2,-3.6,u),0,4.05,3.6,44,0);
 }else if(t<A('d3')-.05){ // the reveal: a cracked plate for a face, in Dad's seat, in Dad's sweater
  const u=S2(t,A('d2')-.05,A('d3'));family(t,['dad']);sit(dad,'guest',t,3);sit(gst,'dad',t);gst.G.position.y=-.4;gst.sweater(1);chairs.dad.position.z=-3.8;cards.dad.set('');doorOpen(1);snowAt(t,1,NOB);mom.face('glaze');mom.head.rotation.y=-.25;
  const r=sm(REVEAL-.1,REVEAL+.9,t);gst.head.rotation.set(mix(.45,0,r),mix(-.5,0,r),0);gst.pf(t>REVEAL+.5?'pltG':'plt');
  candle(t,{x:2.6,z:-3.6},.6);fillAt(2.6,6,.5,7);const w=sm(SWT-.1,SWT+.6,t);if(t>REVEAL&&t<REVEAL+.3)shake(t,.2);
  look(2.6,mix(5.3,5.0,w),mix(mix(6.8,4.6,r),6.8,w),2.6,mix(4.45,3.9,w),-3.6,mix(mix(48,40,r),50,w),0);
 }else if(t<ONLY-.05){ // Here you go, honey: Mom hands it the potatoes
  const u=S2(t,A('d3')-.05,ONLY);family(t,['dad','mom']);sit(dad,'guest',t,3);sit(mom,'mom',t,2);talk(mom,t,'d3','talk','glaze');mom.head.rotation.y=.45;sit(gst,'dad',t);gst.G.position.y=-.4;gst.sweater(1);gst.pf('pltG');gst.head.rotation.y=-.35;doorOpen(1);snowAt(t,1,NOB);cards.dad.set('');
  const b=sm(.05,.8,u);bowl.position.set(mix(-1.0,1.3,b),3.35+Math.sin(b*Math.PI)*.5,mix(-1.2,-1.5,b));armTo(mom,mom.aR,bowl.position,1-sm(.5,.7,b));armTo(gst,gst.aL,bowl.position,sm(.35,.6,b));
  candle(t,{x:2.6,z:-3.6},.5);fillAt(0,6,2,7);look(0,mix(9.3,9.5,u),mix(10.2,9.8,u),0,4.2,-3.4,mix(58,56,u),0);
 }else if(t<A('e1')-.05){ // only Nana and I could see it
  const u=S2(t,ONLY-.05,A('e1'));family(t,['dad','lena','nana']);sit(dad,'guest',t,3);sit(gst,'dad',t);gst.G.position.y=-.4;gst.sweater(1);gst.pf('pltG');gst.head.rotation.y=-.2;bowl.position.set(1.3,3.35,-1.5);armTo(gst,gst.aL,V(1.5,3.6,-1.5),1);doorOpen(1);snowAt(t,1,NOB);cards.dad.set('');
  sit(lena,'lena',t,4);lena.face(u<.5?'fear2':'sideL');lena.head.rotation.y=-.4*sm(.4,.7,u);sit(nana,'nana',t,1);nana.face('fear2');nana.head.rotation.y=.35*sm(.1,.3,u);mom.face('glaze');
  candle(t,{x:2.6,z:-3.6},.4);fillAt(-2,6,1,7);if(t<chunkAt('d4')[4]-.05)look(mix(-1.0,-1.3,u),5.0,mix(3.9,3.6,u),-8.4,4.05,0,44,0);else look(mix(.9,1.0,u),5.5,mix(-1.8,-1.5,u),0,4.15,3.6,54,0);
 }else if(t<THRU-.05){ // Dad waved at Mom: real Dad is fading in the guest chair
  const u=S2(t,A('e1')-.05,THRU);family(t,['dad']);sit(dad,'guest',t,3);dad.op(mix(.6,.35,u));dad.face('worryO');const wv=Math.sin(t*9);dad.aL.rotation.set(-2.0,0,.25+.25*wv);dad.head.rotation.y=.25;sit(gst,'dad',t);gst.G.position.y=-.4;gst.sweater(1);gst.pf('pltG');doorOpen(1);snowAt(t,1,NOB);cards.dad.set('');mom.face('glaze');mom.head.rotation.y=.3;
  candle(t,{x:2.6,z:-3.6},.4);fillAt(5.5,5.8,1.2,6);look(mix(1.6,2.0,u),5.5,mix(4.6,4.2,u),8.2,4.5,.5,mix(60,56,u),0);
 }else if(t<A('f1')-.05){ // she looked right through him
  const u=S2(t,THRU-.05,A('f1'));family(t,['dad','mom']);sit(dad,'guest',t,3);dad.op(.55);dad.face('sad');dad.aL.rotation.set(-2.0,0,.25+.25*Math.sin(t*9));sit(mom,'mom',t,2);mom.face('glaze');mom.head.rotation.y=-.5*sm(.1,.5,u);sit(gst,'dad',t);gst.G.position.y=-.4;gst.sweater(1);gst.pf('pltG');doorOpen(1);snowAt(t,1,NOB);cards.dad.set('');
  candle(t,{x:2.6,z:-3.6},.4);fillAt(-1.5,5.6,1,7);look(mix(-2.0,-2.1,u),5.0,mix(5.0,4.4,u),-2.4,4.0,-3.6,mix(46,44,u),0);
 }else if(t<A('f2')-.05){ // before sunrise, the front door opened by itself (dawn colours)
  const u=S2(t,A('f1')-.05,A('f2'));outM.map=dawn;hemiX.color.set(0x8a90c0);hemiX.intensity=.8;keyX.color.set(0xcfd8ff);keyX.intensity=24;chL.intensity=1.5;family(t,['dad','lena']);sit(dad,'guest',t,3);dad.op(.5);dad.face('sad');sit(gst,'dad',t);gst.G.position.y=-.4;gst.sweater(1);gst.pf('plt');gst.head.rotation.x=.3;
  nana.face('down');mom.face('glaze');sit(lena,'lena',t,4);lena.face('worry');const op=sm(.35,.8,u);doorOpen(op);snowAt(t,op,A('f1'));cards.dad.set('');
  candle(t,{x:8.4,z:-9},.4*op,1,.6);fillAt(2,6,6,4);look(mix(-2.0,2.2,u),mix(7.4,6.4,u),mix(12,7.5,u),mix(2.5,7.6,u),4.0,mix(-4.5,-8,u),mix(56,48,u),0);
 }else if(t<A('f3')-.05){ // Dad got up from the guest chair and walked out into the snow
  const u=S2(t,A('f2')-.05,A('f3'));outM.map=dawn;hemiX.color.set(0x8a90c0);hemiX.intensity=.8;keyX.color.set(0xcfd8ff);keyX.intensity=24;chL.intensity=1.5;family(t,['dad']);lena.face('sad');lena.head.rotation.y=.5;sit(gst,'dad',t);gst.G.position.y=-.4;gst.sweater(1);gst.pf('plt');doorOpen(1-sm(.9,1,u));snowAt(t,1,A('f1'));cards.dad.set('');
  const up=sm(0,.18,u),wk=S2(u,.18,.92);if(u<.18){sit(dad,'guest',t,3);dad.G.position.y=mix(-.35,0,up);dad.lL.rotation.x=dad.lR.rotation.x=mix(-Math.PI/2,0,up)}else{const x=mix(9.6,8.5,sm(0,.3,wk)),z=mix(.2,-13,wk);stand(dad,x,z,mix(-Math.PI/2,Math.PI,sm(0,.2,wk)),t);walk(dad,t,wk<1?1:0,6.5);dad.head.rotation.y=-2.6*sm(.45,.6,wk)*(1-sm(.75,.9,wk))}
  dad.op(mix(.5,.25,u));dad.face('sad');candle(t,{x:8.4,z:-9},.4,1,.6);fillAt(6,6,0,4);look(mix(2.6,3.0,u),mix(6.0,5.8,u),mix(5.8,5.2,u),mix(8.4,8.6,u),4.2,mix(-2,-9,sm(.1,.7,u)),54,0);
 }else if(t<A('g1')-.05){ // the thing in his seat smiled at me
  const u=S2(t,A('f3')-.05,A('g1'));outM.map=dawn;hemiX.color.set(0x8a90c0);hemiX.intensity=.8;keyX.color.set(0xcfd8ff);keyX.intensity=24;chL.intensity=1.5;family(t,['dad']);sit(gst,'dad',t);gst.G.position.y=-.4;gst.sweater(1);gst.pf(u>.4?'pltG':'plt');gst.head.rotation.set(mix(.2,0,sm(0,.4,u)),0,mix(0,.18,sm(.3,.9,u)));cards.dad.set('');
  candle(t,null,0,1,.6);fillAt(2.6,5.8,.8,8);look(2.6,5.3,mix(4.8,4.2,u),2.6,4.45,-3.6,mix(44,41,u),0);
 }else if(t<A('g2')-.05){ // See you next year, kiddo (it waves the way Dad waved)
  const u=S2(t,A('g1')-.05,A('g2'));outM.map=dawn;hemiX.color.set(0x8a90c0);hemiX.intensity=.8;keyX.color.set(0xcfd8ff);keyX.intensity=24;chL.intensity=1.5;family(t,['dad']);sit(gst,'dad',t);gst.G.position.y=-.4;gst.sweater(1);gTalk(t,'g1');gst.head.rotation.z=.18;gst.aL.rotation.set(-2.5,0,.35+.3*Math.sin(t*9));cards.dad.set('');
  candle(t,null,0,1,.6);fillAt(2.6,5.8,.8,8);look(mix(2.5,2.6,u),5.2,mix(4.0,3.2,u),2.6,4.45,-3.6,mix(42,40,u),.02*Math.sin(t*2));post.push(()=>dark(.08+.06*Math.sin(t*6),'120,0,0'));
 }else if(t<A('g3')-.05){ // next year, we'll set an extra chair again: Lena
  const u=S2(t,A('g2')-.05,A('g3'));outM.map=dawn;hemiX.color.set(0x8a90c0);hemiX.intensity=.8;keyX.color.set(0xcfd8ff);keyX.intensity=24;chL.intensity=1.5;family(t,['dad','lena']);sit(gst,'dad',t);gst.G.position.y=-.4;gst.sweater(1);gst.pf('pltG');sit(lena,'lena',t,4);fc(lena,t,'sad',4);lena.head.rotation.y=.5*sm(.3,.7,u);cards.dad.set('');
  candle(t,null,0,1,.6);fillAt(.8,5.6,.5,7);look(mix(.9,1.0,u),5.5,mix(-1.9,-1.5,u),0,4.05,3.6,mix(52,48,u),0);
 }else if(t<chunkAt('g3')[1]+.9){ // the guest card turns into DAD
  const u=S2(t,A('g3')-.05,chunkAt('g3')[1]+.9);outM.map=dawn;hemiX.color.set(0x8a90c0);hemiX.intensity=.8;keyX.color.set(0xcfd8ff);keyX.intensity=24;chL.intensity=1.5;family(t,['dad']);sit(gst,'dad',t);gst.G.position.y=-.4;gst.sweater(1);cards.dad.set('');
  const c0=chunkAt('g3')[1];const f=sm(c0-.2,c0+.4,t);cards.guest.set(f<.5?'GUEST':'DAD',f>=.5,f<.5?1-f*1.4:.3+f*.7);candle(t,{x:8.4,z:0},.5,1,.6);fillAt(5.4,4.4,1,6);look(mix(1.9,2.3,u),4.3,mix(.4,.3,u),5.4,3.45,0,mix(38,34,u),0);
 }else{ // the guest chair slides out by itself; behind, the thing turns its head
  const u=S2(t,chunkAt('g3')[1]+.9,TOTAL);outM.map=dawn;hemiX.color.set(0x8a90c0);hemiX.intensity=.8;keyX.color.set(0xcfd8ff);keyX.intensity=24;chL.intensity=1.5;family(t,['dad']);sit(gst,'dad',t);gst.G.position.y=-.4;gst.sweater(1);gst.pf(u>.4?'pltG':'plt');gst.head.rotation.y=mix(-.5,0,sm(.35,.6,u));gst.head.rotation.z=.15*sm(.6,.9,u);gst.pf(u>.5?'pltG':'plt');cards.dad.set('');cards.guest.set('DAD',1);
  const sl=sm(0,.2,u);chairs.guest.position.x=8.2+1.3*sl;chairs.guest.rotation.y=-Math.PI/2+.12*sl;candle(t,{x:8.4,z:0},.8*sm(0,.3,u),1,.6);fillAt(6.5,6,3,10);
  const pn=sm(.15,.45,u);look(mix(4.3,4.6,u),6.0,mix(6.8,6.4,u),mix(9.0,2.6,pn),mix(3.6,4.5,pn),mix(0,-3.6,pn),mix(52,46,pn),0);
  const F0=TOTAL-2.2;if(t>F0)post.push(()=>{scaled(540,1560,pop(t,F0),()=>{F(84);o.textAlign='center';o.lineJoin='round';o.lineWidth=22;o.strokeStyle='#000';o.strokeText('FOLLOW FOR MORE',540,1585);tx('FOLLOW FOR MORE',540,1585,'#ffd23a','center')})});
 }
 kph.visible=t>A('b1')-.05&&t<A('b2')-.05;if(kph.visible){mom.G.updateMatrixWorld(true);const v=V(0,-1.9,0);mom.aR.localToWorld(v);kph.position.copy(v);kph.lookAt(8.4,4.8,0);kph.rotateY(Math.PI)}
 post.unshift(()=>chart(t));
