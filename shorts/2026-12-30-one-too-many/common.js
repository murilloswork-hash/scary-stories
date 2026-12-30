// One Too Many (Kai & Benji, user-approved script). Shared sets, cast and overlays for short/ and tiktok/.
// New sets: a walled treeless town square at night (ring of 12 blocky houses, stone wall, iron portcullis gate,
// a big POPULATION sign, streetlights that turn red), a sunny treehouse memory that dissolves, a dark kitchen with two plates.
// New looks: the Mayor (top hat, purple coat, gold sash), the Baker (chef hat, apron), the twins (orange stripes, braids),
// seven villagers. Kai and Benji keep their usual look. Colour scheme: cold blue night, red lock-down, warm sepia memory.
const A=k=>at[k].t,E=k=>at[k].t+at[k].d,S2=(t,a,b)=>cl((t-a)/(b-a));
const V=(x,y,z)=>new T.Vector3(x,y,z),DN=V(0,-1,0),_v=V(0,0,0);
const BM=(c,e)=>new T.MeshBasicMaterial({color:c,...(e||{})});
const bs=(...a)=>{const q=box(...a);q.castShadow=false;return q};
const pl=(w,hh,m,x,y,z,rx=0,ry=0)=>{const q=new T.Mesh(new T.PlaneGeometry(w,hh),m);q.position.set(x,y,z);q.rotation.set(rx,ry,0);q.receiveShadow=true;return q};
const put3=(s,c,parts)=>{const m=M(c);s.mats.push(m);parts.forEach(a=>{const b=bs(a[0],a[1],a[2],m,a[3],a[4],a[5],a[7]??.08);if(a[6])b.rotation.z=a[6];s.head.add(b)})};
const natural=(t,o=0)=>{const n=Math.floor((t+o)/2.6);const b=n*2.6+h(n+o)*1.8-o;return t>=b&&t<b+.13};
const shake=(t,a)=>{cam.position.x+=a*(h(t*60)-.5);cam.position.y+=a*(h(t*61)-.5);cam.updateMatrixWorld()};
R.toneMappingExposure=1.25;
// ---------- faces (one base eye style, so expressions swap cleanly)
const FB=(k,f)=>{faces[k]=ctex(512,512,g=>{g.lineCap='round';g.lineJoin='round';f(g)})};
const eyeD=(g,x,y,dx=0,dy=0)=>{g.fillStyle='#17110f';g.beginPath();g.ellipse(x+dx,y+dy,25,35,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+dx+8,y+dy-13,9,0,7);g.fill()};
const eyeW=(g,x,y,r,p,dx=0,dy=0)=>{g.fillStyle='#fff';g.strokeStyle='#17110f';g.lineWidth=9;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.stroke();g.fillStyle='#17110f';g.beginPath();g.arc(x+dx,y+dy,p,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+dx+p*.35,y+dy-p*.4,p*.3,0,7);g.fill()};
const brow=(g,a,b,c,d)=>{g.strokeStyle='#17110f';g.lineWidth=15;g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()};
const mouth=(g,p,w=14)=>{g.strokeStyle='#17110f';g.lineWidth=w;g.beginPath();g.moveTo(p[0],p[1]);g.quadraticCurveTo(p[2],p[3],p[4],p[5]);g.stroke()};
const omouth=(g,y,rx,ry)=>{g.fillStyle='#3b1512';g.strokeStyle='#17110f';g.lineWidth=11;g.beginPath();g.ellipse(256,y,rx,ry,0,0,7);g.fill();g.stroke()};
FB('happy',g=>{eyeD(g,170,222);eyeD(g,342,222);mouth(g,[190,350,256,410,322,350])});
FB('blink',g=>{for(const x of[170,342])mouth(g,[x-28,226,x,242,x+28,226],12);mouth(g,[200,356,256,384,312,356])});
FB('flat',g=>{eyeD(g,170,222);eyeD(g,342,222);brow(g,130,140,196,132);brow(g,382,140,316,132);mouth(g,[210,368,256,362,302,368])});
FB('worry',g=>{eyeD(g,170,226);eyeD(g,342,226);brow(g,124,150,196,124);brow(g,388,150,316,124);mouth(g,[206,372,256,350,306,372])});
FB('up',g=>{eyeW(g,170,222,46,19,0,-17);eyeW(g,342,222,46,19,0,-17);brow(g,118,132,190,108);brow(g,394,132,322,108);omouth(g,384,22,20)});
FB('fear',g=>{eyeW(g,170,222,52,15);eyeW(g,342,222,52,15);brow(g,108,128,184,98);brow(g,404,128,328,98);omouth(g,390,40,46)});
FB('sideL',g=>{eyeW(g,170,222,48,18,-24,0);eyeW(g,342,222,48,18,-24,0);brow(g,116,134,188,112);brow(g,396,134,324,112);mouth(g,[210,370,256,356,302,370])});
FB('sideR',g=>{eyeW(g,170,222,48,18,24,0);eyeW(g,342,222,48,18,24,0);brow(g,116,134,188,112);brow(g,396,134,324,112);mouth(g,[210,370,256,356,302,370])});
FB('stern',g=>{eyeD(g,170,226);eyeD(g,342,226);brow(g,124,160,200,180);brow(g,388,160,312,180);mouth(g,[214,374,256,366,298,374])});
FB('brave',g=>{eyeD(g,170,226);eyeD(g,342,226);brow(g,126,158,198,170);brow(g,386,158,314,170);mouth(g,[198,358,256,388,314,352])});
FB('cheer',g=>{for(const x of[170,342])mouth(g,[x-30,236,x,206,x+30,236],13);g.fillStyle='#3b1512';g.strokeStyle='#17110f';g.lineWidth=11;g.beginPath();g.moveTo(180,340);g.quadraticCurveTo(256,350,332,340);g.quadraticCurveTo(256,450,180,340);g.fill();g.stroke()});
FB('smirk',g=>{eyeD(g,170,222);eyeD(g,342,222);brow(g,130,146,196,140);brow(g,382,136,316,146);mouth(g,[206,368,280,374,318,340])});
// ---------- town scene TN
const TN=new T.Scene();
TN.background=ctex(256,512,g=>{const q=g.createLinearGradient(0,0,0,512);q.addColorStop(0,'#03050f');q.addColorStop(.55,'#0d1838');q.addColorStop(1,'#26365e');g.fillStyle=q;g.fillRect(0,0,256,512);for(let i=0;i<70;i++){g.fillStyle=`rgba(255,255,255,${.3+rnd()*.6})`;g.fillRect(rnd()*256,rnd()*300,rnd()<.2?2:1,rnd()<.2?2:1)}g.fillStyle='#f3efd6';g.beginPath();g.arc(190,80,20,0,7);g.fill();g.fillStyle='rgba(243,239,214,.12)';g.beginPath();g.arc(190,80,38,0,7);g.fill()});
TN.fog=new T.Fog(0x141d36,34,120);
const stoneT=ctex(512,512,(g,w)=>{g.fillStyle='#4c4f5a';g.fillRect(0,0,w,w);for(let y=0;y<8;y++)for(let x=0;x<8;x++){const v=rnd();g.fillStyle=`hsl(225,${6+v*6}%,${30+v*12}%)`;g.fillRect(x*64+(y%2)*32+3,y*64+3,58,58)}});stoneT.wrapS=stoneT.wrapT=T.RepeatWrapping;
const brickT=ctex(512,256,(g)=>{g.fillStyle='#2e2f38';g.fillRect(0,0,512,256);for(let y=0;y<8;y++)for(let x=0;x<9;x++){const v=rnd();g.fillStyle=`hsl(220,${5+v*6}%,${34+v*12}%)`;g.fillRect(x*64-(y%2)*32+3,y*32+3,58,26)}});brickT.wrapS=brickT.wrapT=T.RepeatWrapping;
const dirt=ctex(512,512,(g,w)=>{g.fillStyle='#2b3140';g.fillRect(0,0,w,w);for(let i=0;i<500;i++){g.fillStyle=`rgba(${rnd()<.5?20:70},${rnd()<.5?24:76},${rnd()<.5?32:90},.35)`;g.fillRect(rnd()*w,rnd()*w,4+rnd()*14,4+rnd()*14)}});dirt.wrapS=dirt.wrapT=T.RepeatWrapping;dirt.repeat.set(30,30);
{const gr=pl(400,400,M(0xffffff,{map:dirt}),0,0,0,-Math.PI/2);TN.add(gr);
 const st=stoneT.clone();st.needsUpdate=true;st.repeat.set(5,5);const pz=new T.Mesh(new T.CircleGeometry(13,48),M(0xb8bccb,{map:st}));pz.rotation.x=-Math.PI/2;pz.position.y=.02;pz.receiveShadow=true;TN.add(pz);
 const rg=new T.Mesh(new T.RingGeometry(12.6,13.4,48),M(0x6a6f80));rg.rotation.x=-Math.PI/2;rg.position.y=.03;TN.add(rg);
 const road=pl(6,90,M(0x9aa0b0,{map:st}),0,.025,-70,-Math.PI/2);TN.add(road);}
// wall ring with a gate gap at -z
const wallM=M(0xffffff,{map:brickT});
for(let i=0;i<44;i++){const a=i/44*Math.PI*2;if(Math.abs(a-Math.PI)<.12)continue;const q=box(3.95,6,1.3,wallM,Math.sin(a)*26,3,Math.cos(a)*26,.05);q.rotation.y=a;TN.add(q);const c=bs(4.1,.6,1.6,M(0x5d6170),Math.sin(a)*26,6.2,Math.cos(a)*26,.05);c.rotation.y=a;TN.add(c)}
const GZ=-25.6;
TN.add(box(2.4,10,2.4,wallM,-4.2,5,GZ,.08),box(2.4,10,2.4,wallM,4.2,5,GZ,.08),box(11.2,1.8,2.6,M(0x5d6170),0,10.4,GZ,.08));
const gate=new T.Group();{const im=M(0x26262e);for(let x=-2.7;x<=2.75;x+=.6)gate.add(bs(.22,8.6,.22,im,x,4.3,0,.04));for(let y=.8;y<8.6;y+=1.6)gate.add(bs(6,.22,.22,im,0,y,0,.04));for(let x=-2.7;x<=2.75;x+=.6)gate.add(bs(.26,.5,.26,im,x,-.1,0,.02));}
gate.position.set(0,0,GZ);TN.add(gate);const gateAt=k=>gate.position.y=mix(8.4,0,k);
// hills, no trees anywhere
[[-50,-80,40,.32],[10,-95,55,.28],[60,-70,38,.36],[95,-10,45,.3],[70,60,40,.3],[0,95,60,.26],[-70,55,45,.3],[-95,-15,42,.34],[-30,-120,60,.3]].forEach(([x,z,r,s],i)=>{const q=new T.Mesh(new T.IcosahedronGeometry(r,1),M(i%2?0x34405a:0x3c4964,{flatShading:true}));q.scale.y=s;q.position.set(x,0,z);TN.add(q)});
// sign
const signC={};function signTex(n,red,gl=0){const k=n+(red?'r':'w')+gl;return signC[k]??=ctex(800,450,g=>{g.fillStyle='#07090e';g.fillRect(0,0,800,450);g.strokeStyle=red?'#7a1a16':'#3c4a66';g.lineWidth=14;g.strokeRect(10,10,780,430);g.font='800 64px Montserrat';g.textAlign='center';g.fillStyle=red?'#ff7a70':'#a9bde6';g.fillText('POPULATION',400,100);const c=red?'#ff2a22':'#f6f7ff';g.shadowColor=c;g.shadowBlur=40;g.font='900 290px Montserrat';g.fillStyle=c;g.fillText(String(n),400,395);g.shadowBlur=0;if(gl){for(let i=0;i<9;i++){const y=rnd()*450,hh=8+rnd()*40;g.drawImage(g.canvas,0,y,800,hh,(rnd()-.5)*80,y,800,hh)}}})}
const SX=10.2,SZ=-24.2;TN.add(box(.6,11,.6,M(0x3a3d46),SX-3.4,5.5,SZ-.4,.05),box(.6,11,.6,M(0x3a3d46),SX+3.4,5.5,SZ-.4,.05),box(8.6,5,.6,M(0x1a1c22),SX,11.6,SZ-.4,.06));
const signM=new T.MeshBasicMaterial({map:signTex(12,0)});const signP=new T.Mesh(new T.PlaneGeometry(8,4.5),signM);signP.position.set(SX,11.6,SZ-.08);TN.add(signP);
const sH=halo(0xffffff,14);sH.position.set(SX,11.6,SZ+.4);TN.add(sH);const sL=new T.PointLight(0xc8d8ff,20,30,1.2);sL.position.set(SX,11,SZ+3);TN.add(sL);
const setSign=(n,red,gl=0,on=1)=>{signM.map=on?signTex(n,red,gl):signTex(' ',0);signM.color.set(on?0xffffff:0x333333);sH.material.color.set(red?0xff3020:0x9fb8ff);sH.visible=!!on;sL.color.set(red?0xff4030:0xc8d8ff);sL.intensity=on?(red?16:14):0};
// houses
const HC=[[0xc8b48a,0x7a2e2a],[0x7fa3b8,0x2f3b52],[0xd9a46a,0x4a2c1a],[0xa7c08a,0x3a4a2a],[0xc98a8a,0x4a2a3a],[0x9a8fc4,0x2e2850],[0xe0d2b0,0x6a3a22],[0x8ab4a4,0x24403a],[0xd6b85a,0x5a3a1a],[0xb89cc8,0x3a2a4a],[0xc0a894,0x3a3030],[0x8aa0c8,0x1e2a44]];
const DK=6;const houses=HC.map(([bc,rc],i)=>{const a=Math.PI+.62+i*(2*Math.PI-1.24)/11,R0=18.5,x=Math.sin(a)*R0,z=Math.cos(a)*R0;const g=new T.Group();g.position.set(x,0,z);g.rotation.y=Math.atan2(-x,-z);
 g.add(box(6,5,5.5,M(bc),0,2.5,0,.08));const rf=new T.Mesh(new T.ConeGeometry(4.7,3.2,4),M(rc,{flatShading:true}));rf.rotation.y=Math.PI/4;rf.position.y=6.6;rf.scale.z=.92;rf.castShadow=true;g.add(rf);g.add(box(.8,2,.8,M(0x55505a),1.8,7.4,-.6,.05));
 g.add(box(1.7,3.1,.25,M(0x5a3a24),0,1.55,2.8,.05),box(.22,.22,.2,M(0xe0b040),.55,1.5,2.98,.05),box(2.2,.3,.6,M(0x6a6f80),0,.15,3.1,.03));
 const wm=BM(0xffd27a);const wins=[-1.95,1.95].map(x=>{const w=new T.Mesh(new T.PlaneGeometry(1.3,1.3),wm);w.position.set(x,3.05,2.77);g.add(w);g.add(bs(1.6,.16,.18,M(0xeee6d6),x,3.75,2.82,.02),bs(1.6,.16,.18,M(0xeee6d6),x,2.35,2.82,.02),bs(.12,1.3,.16,M(0xeee6d6),x,3.05,2.83,.02),bs(1.3,.12,.16,M(0xeee6d6),x,3.05,2.83,.02));const ha=halo(0xffb860,3.2);ha.position.set(x,3.05,3.2);g.add(ha);return ha});
 const pt=new T.PointLight(0xffb060,3,9,1.2);pt.position.set(0,3,4.2);g.add(pt);TN.add(g);
 return{g,a,x,z,on:k=>{wm.color.set(k?0xffd27a:0x0b0f1c);wins.forEach(w=>w.visible=!!k);pt.intensity=k?3:0}}});
// streetlights
const lamps=[[.8,10],[2.35,10],[3.93,10],[5.5,10]].map(([a,r])=>{const x=Math.sin(a)*r,z=Math.cos(a)*r-2;TN.add(box(.35,7,.35,M(0x24262e),x,3.5,z,.05),box(1.1,.25,1.1,M(0x24262e),x,7.75,z,.04));const hb_=new T.Mesh(new T.BoxGeometry(.8,.8,.8),BM(0xffe0a0));hb_.position.set(x,7.2,z);TN.add(hb_);const ha=halo(0xffb860,6);ha.position.set(x,7.2,z);TN.add(ha);const l=new T.PointLight(0xffb060,10,22,1.1);l.position.set(x,6.6,z);TN.add(l);return{hb_,ha,l}});
const setLamps=(c,k=1)=>lamps.forEach(q=>{q.hb_.material.color.set(c);q.ha.material.color.set(c);q.l.color.set(c);q.l.intensity=10*k;q.ha.visible=k>.1});
const th=new T.HemisphereLight(0x8a9ccc,0x1c1e28,.75);TN.add(th);
const moon=new T.DirectionalLight(0x9fb4ff,.9);moon.position.set(-30,50,25);moon.castShadow=true;moon.shadow.mapSize.set(2048,2048);moon.shadow.normalBias=.04;Object.assign(moon.shadow.camera,{left:-32,right:32,top:32,bottom:-32,far:120});TN.add(moon);
const fk=new T.SpotLight(0xfff0e0,70,40,.55,.7,1);TN.add(fk,fk.target);// neutral face key, aimed per shot
const rimR=new T.PointLight(0xff3020,0,40,1);rimR.position.set(0,9,GZ+3);TN.add(rimR);
const keyL=(x,y,z,tx,ty,tz,i=70)=>{fk.position.set(x,y,z);fk.target.position.set(tx,ty,tz);fk.intensity=i};
// ---------- cast
const mk=(p,hair,extra)=>{const s=avatar({kind:'bare',...p});s.G.rotation.order='YXZ';if(hair)put3(s,hair[0],hair[1]);if(extra)extra(s);return s};
const KAI=avatar(KP),BEN=avatar({...BP,pack:0});KAI.G.rotation.order=BEN.G.rotation.order='YXZ';
const mayor=mk({skin:0xd9a57a,top:0x4b2a7a,pant:0x22222a,shoe:0x111111},[0xcfcfd6,[[1.6,.5,.4,0,1.05,-.6],[.2,.55,1.0,.78,.95,-.15],[.2,.55,1.0,-.78,.95,-.15]]],s=>{const b=M(0x15151a);s.head.add(bs(1.3,1.5,1.3,b,0,2.15,0,.06),bs(2.1,.14,2.1,b,0,1.45,0,.04),bs(1.34,.3,1.34,M(0x9a1c2a),0,1.65,0,.04),bs(.72,.13,.07,M(0xcfcfd6),0,.56,.74,.03));const sa=bs(.42,2.7,.06,M(0xe5b23a),0,3.05,.53,.03);sa.rotation.z=.62;s.G.add(sa,bs(.34,.34,.08,M(0xf6d36a),-.55,3.55,.56,.05));s.G.scale.setScalar(1.06)});
const baker=mk({skin:0x8d5a3b,top:0xe57a94,pant:0x5a4a6a,shoe:0xf5f0e8},[0x241410,[[1.6,.4,.4,0,1.0,-.6],[.2,.5,1.0,.78,.95,-.15],[.2,.5,1.0,-.78,.95,-.15]]],s=>{const w=M(0xf7f5f0);s.head.add(bs(1.32,1.0,1.32,w,0,1.85,0,.1),bs(1.7,.62,1.7,w,0,2.55,0,.26),bs(1.56,.24,1.5,w,0,1.42,0,.06));s.G.add(bs(1.7,2.0,.08,w,0,2.7,.53,.03));});
const twin=()=>mk({skin:0xf1c7a0,top:0xf07c2a,pant:0x2f6c8f,shoe:0xf2f2f2},[0x8a3b1a,[[1.62,.45,1.54,0,1.44,-.03,0,.14],[1.6,1.0,.32,0,.95,-.67],[.2,.6,1.1,.78,1.1,-.12],[.2,.6,1.1,-.78,1.1,-.12],[.34,1.3,.34,.84,.35,-.35],[.34,1.3,.34,-.84,.35,-.35],[.4,.2,.4,.84,-.35,-.35],[.4,.2,.4,-.84,-.35,-.35],[.7,.28,.22,-.3,1.3,.7,.16],[.7,.28,.22,.3,1.3,.7,-.16]]],s=>{s.G.add(bs(2.04,.32,1.04,M(0xffffff),0,3.3,0,.03),bs(2.04,.32,1.04,M(0xffffff),0,2.7,0,.03));s.G.scale.setScalar(.82)});
const twA=twin(),twB=twin();
const vil=[
 mk({skin:0xe8c3a0,top:0x7a5232,pant:0x55565e,shoe:0x2a1a12},[0xeeeeee,[[1.6,.5,.4,0,.95,-.6],[.2,.6,1.0,.78,.95,-.15],[.2,.6,1.0,-.78,.95,-.15]]],s=>{const gm=M(0x6a4a2a);for(const x of[-.215,.215]){const r=new T.Mesh(new T.TorusGeometry(.19,.03,8,24),gm);r.position.set(x,.8,.76);s.head.add(r)}s.head.add(bs(.08,.05,.05,gm,0,.83,.76,.01))}),
 mk({skin:0xc68a5e,top:0x2f6f5a,pant:0x3a3046,shoe:0x1a1a1a},[0x111015,[[1.62,.42,1.54,0,1.45,-.03,0,.14],[1.62,1.9,.32,0,.5,-.67],[.2,1.3,1.1,.78,.7,-.12],[.2,1.3,1.1,-.78,.7,-.12],[.9,.3,.22,-.3,1.3,.7,.12]]],s=>{s.G.add(bs(1.7,.5,1.2,M(0x9adf8f),0,4.05,0,.15),bs(.45,1.1,.12,M(0x9adf8f),.45,3.5,.56,.05))}),
 mk({skin:0xf0d0b0,top:0x6e7888,pant:0x2a2e3a,shoe:0xd03a3a},[0x2a4fa0,[[1.64,.75,1.56,0,1.42,0,0,.2],[1.68,.3,1.6,0,1.08,0,0,.1],[.4,.4,.4,0,1.92,0,0,.18]]],s=>{s.G.add(bs(1.5,.5,.5,M(0x5f6876),0,3.95,-.55,.15))}),
 mk({skin:0xa8714a,top:0xb33a3a,pant:0x3a5f9a,shoe:0x3a2414},[0x3a2414,[[1.6,.4,1.5,0,1.35,-.05,0,.12],[1.6,.7,.32,0,.95,-.67]]],s=>{const st=M(0xd9b866);s.head.add(bs(2.6,.14,2.5,st,0,1.55,0,.05),bs(1.5,.6,1.4,st,0,1.85,0,.12));s.G.add(bs(.2,1.6,.08,M(0x3a5f9a),.55,3.2,.53,.02),bs(.2,1.6,.08,M(0x3a5f9a),-.55,3.2,.53,.02))}),
 mk({skin:0x5a3826,top:0xe8c547,pant:0x473a6a,shoe:0xeeeeee},[0x16100c,[[1.75,.7,1.65,0,1.5,-.05,0,.3],[1.7,1.0,.4,0,.95,-.65,0,.2],[.24,.8,1.2,.8,1.0,-.1],[.24,.8,1.2,-.8,1.0,-.1]]]),
 mk({skin:0xe2b48f,top:0x7b3a8f,pant:0x2a2a30,shoe:0x3a2a1a},[0x5a3418,[[1.6,.42,1.5,0,1.42,-.05,0,.12],[1.6,.8,.32,0,.95,-.66],[.2,.5,1.0,.78,1.0,-.15],[.2,.5,1.0,-.78,1.0,-.15],[1.3,.32,.2,0,.12,.72,0,.08],[.24,.5,.2,.55,.3,.72],[.24,.5,.2,-.55,.3,.72]]]),
 mk({skin:0xf3d2b8,top:0x3d8fc2,pant:0x5a5a64,shoe:0x7a4a3a},[0xd8c08a,[[1.62,.42,1.54,0,1.45,-.03,0,.14],[1.6,1.1,.32,0,.92,-.67],[.2,.7,1.2,.78,1.08,-.1],[.2,.7,1.2,-.78,1.08,-.1],[.5,1.4,.5,0,.2,-1.0,0,.2]]]),
];
const [old,scarf,teen,farm,curly,beard,pony]=vil;
const CAST=[KAI,BEN,mayor,baker,twA,twB,...vil];CAST.forEach(s=>TN.add(s.G));
const place=(s,x,z,yaw=Math.PI,y=0)=>{s.G.position.set(x,y,z);s.G.rotation.set(0,yaw,0);s.G.visible=true};
const faceTo=(s,x,z)=>s.G.rotation.y=Math.atan2(x-s.G.position.x,z-s.G.position.z);
const walk=(s,t,k=1,f=9)=>{const w=Math.sin(t*f)*.5*k;s.lL.rotation.x=w;s.lR.rotation.x=-w;s.aL.rotation.x=-w*.7;s.aR.rotation.x=w*.7;s.G.position.y=Math.abs(Math.sin(t*f))*.06*k};
const armTo=(s,arm,w,k=1)=>{s.G.updateMatrixWorld(true);_v.copy(w);s.G.worldToLocal(_v).sub(arm.position);const L=_v.length();_v.normalize();const q=new T.Quaternion().setFromUnitVectors(DN,_v);arm.quaternion.slerp(q,k);arm.scale.set(1,mix(1,Math.min(1.25,Math.max(.6,(L+.05)/1.95)),k),1)};
const resetArm=a=>{a.quaternion.identity();a.scale.set(1,1,1)};
const cheer=(s,t,k,o=0)=>{s.aL.rotation.set(0,0,(2.5+Math.sin(t*9+o)*.18)*k);s.aR.rotation.set(0,0,-(2.5+Math.sin(t*9+o+1)*.18)*k);s.G.position.y=Math.abs(Math.sin(t*7+o))*.35*k};
// formations. NIGHT crowd faces the sign (-z). Circle is around the mayor.
const CROWD=[[twA,-7.6,-11],[curly,-4.8,-11],[KAI,-1.6,-11],[BEN,1.6,-11],[scarf,4.8,-11],[twB,7.6,-11],[old,-6.2,-8.1],[baker,-3.1,-8.1],[pony,0,-8.1],[teen,3.1,-8.1],[beard,6.2,-8.1],[farm,-1.4,-5.4],[mayor,-7.5,-15.5]];
const crowd=(t,look=-.28)=>{CROWD.forEach(([s,x,z],i)=>{idle(s,t+i);place(s,x,z,Math.PI+(s===mayor?Math.PI+.5:0));s.head.rotation.x=s===mayor?0:look;s.head.rotation.y=Math.sin(t*.7+i)*.06})};
const RING=[KAI,BEN,old,baker,twA,twB,teen,curly,farm,beard,pony,scarf];const CC=V(0,0,-3);
const ring=(t,r=6.4,o={})=>{RING.forEach((s,i)=>{const a=i/12*Math.PI*2;const rr=r+(o.back?o.back(s,i):0);idle(s,t+i);place(s,CC.x+Math.sin(a)*rr,CC.z+Math.cos(a)*rr,0);faceTo(s,CC.x,CC.z)});idle(mayor,t);place(mayor,CC.x,CC.z-1.2,0)};
// ---------- treehouse memory TR
const TR=new T.Scene();TR.background=ctex(64,256,g=>{const q=g.createLinearGradient(0,0,0,256);q.addColorStop(0,'#5fa8e8');q.addColorStop(1,'#cfe8f5');g.fillStyle=q;g.fillRect(0,0,64,256)});TR.fog=new T.Fog(0xcfe8f5,40,120);
TR.add(pl(300,300,M(0x63b04a),0,0,0,-Math.PI/2));[[-30,-60,25],[40,-70,30],[0,-90,40]].forEach(([x,z,r])=>{const q=new T.Mesh(new T.IcosahedronGeometry(r,1),M(0x4f9a3c,{flatShading:true}));q.scale.y=.3;q.position.set(x,0,z);TR.add(q)});
const tree=new T.Group();TR.add(tree);const trunkM=M(0x7a4a26);const trunk=[box(2.2,11,2.2,trunkM,0,5.5,0,.1),box(1,4,1,trunkM,2,11,0,.1),box(1,4,1,trunkM,-2,11.5,.5,.1)];trunk[1].rotation.z=-.6;trunk[2].rotation.z=.6;tree.add(...trunk);
const leaves=[...Array(46)].map((_,i)=>{const a=rnd()*7,r=1+rnd()*5,q=box(2.2,2.2,2.2,M(new T.Color().setHSL(.28+rnd()*.06,.55,.32+rnd()*.12)),Math.cos(a)*r,14.8+rnd()*4,Math.sin(a)*r*.8-1,.2);q.userData.k=rnd();tree.add(q);return q});
const rungs=[...Array(5)].map((_,i)=>{const q=box(1.4,.25,.3,M(0x9a6a3a),0,1.5+i*1.4,1.25,.04);tree.add(q);return q});
const plat=new T.Group();plat.position.set(0,8,0);TR.add(plat);{const w=M(0xb07a44),d=M(0x8a5a30);plat.add(box(8,.4,6,w,0,0,0,.04));for(const x of[-3.8,3.8])plat.add(box(.3,1.6,6,d,x,.9,0,.04));plat.add(box(8,1.6,.3,d,0,.9,-2.9,.04),box(4,3.4,.3,w,-1.5,1.9,-2.6,.04),box(.3,3.4,2.6,w,-3.4,1.9,-1.4,.04));const rf=box(5,.3,3.2,M(0xc0402a),-1.4,3.8,-1.4,.05);rf.rotation.z=.12;plat.add(rf);plat.add(box(2.2,.6,.1,M(0xf2e2c0),1.6,1.2,3.02,.03))}
const tk=avatar(KP),tb=avatar({...BP,pack:0});tk.G.rotation.order=tb.G.rotation.order='YXZ';plat.add(tk.G,tb.G);
TR.add(new T.HemisphereLight(0xcfe8ff,0x6a8a40,1.1));const sun=new T.DirectionalLight(0xffe2b0,2.2);sun.position.set(20,30,25);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-15,right:15,top:20,bottom:-5});TR.add(sun);const trf=new T.PointLight(0xfff0dc,60,40,1);trf.position.set(4,13,12);TR.add(trf);
const treeK=k=>{leaves.forEach(q=>{const v=cl((k-q.userData.k*.6)/.25);q.scale.setScalar(Math.max(.001,1-v));q.visible=v<1});const v=sm(.45,.95,k);trunk.forEach(q=>q.scale.set(1,Math.max(.001,1-v),1));trunk.forEach(q=>q.visible=v<.99);rungs.forEach((q,i)=>q.visible=k<.3+i*.08)};
// ---------- kitchen KI
const KI=new T.Scene();KI.background=new T.Color(0x020306);
{KI.add(pl(20,20,M(0x6a6a80,{map:plank}),0,0,0,-Math.PI/2));const wm=M(0xffffff,{map:wallT('#3f4a5e','#39435a')});KI.add(pl(20,10,wm,0,5,-6),pl(20,10,wm,-7,5,0,0,Math.PI/2),pl(20,10,wm,7,5,0,0,-Math.PI/2));
 const tb_=M(0x5a3a24);KI.add(box(6,.3,3.6,tb_,0,2.7,-1.5,.04));for(const[x,z]of[[-2.7,-3],[2.7,-3],[-2.7,0],[2.7,0]])KI.add(box(.3,2.6,.3,tb_,x,1.3,z-0,.03));KI.add(box(6.3,.06,3.9,M(0xd8d0c0),0,2.87,-1.5,.02),box(6.3,.9,.06,M(0xd8d0c0),0,2.45,.45,.02));
 const ch=(x,z,r)=>{const g=new T.Group();g.position.set(x,0,z);g.rotation.y=r;g.add(box(1.8,.25,1.8,tb_,0,1.7,0,.03),box(1.8,2.2,.25,tb_,0,2.8,-.8,.03));for(const[a,b]of[[-.75,-.75],[.75,-.75],[-.75,.75],[.75,.75]])g.add(box(.2,1.7,.2,tb_,a,.85,b,.02));KI.add(g)};ch(-1.6,1.4,Math.PI);ch(1.9,1.8,Math.PI+.35);
 for(const x of[-1.5,1.5]){const p=new T.Mesh(new T.CylinderGeometry(.75,.6,.1,28),M(0xf4f4f0));p.position.set(x,2.95,-.9);p.castShadow=true;KI.add(p,bs(.1,.04,1,M(0xc0c4cc),x+.95,2.92,-.9,.01),new T.Mesh(new T.CylinderGeometry(.42,.42,.06,20),M(0xc8a060)));KI.children[KI.children.length-1].position.set(x,3.02,-.9)}
 const cup=box(.4,.5,.4,M(0x7aa0d0),-.2,3.15,-2.4,.08);KI.add(cup);
 const win=new T.Mesh(new T.PlaneGeometry(3,3.4),BM(0x2a3a66));win.position.set(-6.95,5.2,-2);win.rotation.y=Math.PI/2;KI.add(win);for(const a of[[0,1.75,3.4,.2],[0,-1.75,3.4,.2],[1.6,0,.2,3.7],[-1.6,0,.2,3.7],[0,0,.15,3.4],[0,0,3.2,.15]]){const q=bs(.2,a[3],a[2],M(0xbfc6d6),-6.9,5.2+a[1],-2+a[0],.02);KI.add(q)}}
const frameTex=ctex(300,240,g=>{g.fillStyle='#d9d2c0';g.fillRect(0,0,300,240);const q=g.createLinearGradient(0,0,0,240);q.addColorStop(0,'rgba(140,130,120,.25)');q.addColorStop(1,'rgba(90,80,70,.3)');g.fillStyle=q;g.fillRect(0,0,300,240);g.filter='blur(14px)';g.fillStyle='rgba(70,60,55,.5)';for(const x of[150]){g.beginPath();g.ellipse(x,95,32,38,0,0,7);g.fill();g.fillRect(x-48,140,96,120)}g.filter='none'});
const pic=new T.Group();pic.position.set(2.6,6.1,-5.9);pic.add(box(3.4,2.8,.2,M(0x3a2414),0,0,0,.04));{const p=new T.Mesh(new T.PlaneGeometry(2.9,2.3),M(0xffffff,{map:frameTex,emissive:0x555555,emissiveMap:frameTex}));p.position.z=.12;pic.add(p)}KI.add(pic);
KI.add(new T.HemisphereLight(0x7080b0,0x202030,1.1));const km=new T.SpotLight(0x8fa8ff,80,40,.5,.6,1);km.position.set(-9,7,-2);km.target.position.set(0,2.8,-1.2);km.castShadow=true;km.shadow.mapSize.set(1024,1024);KI.add(km,km.target);const kfk=new T.PointLight(0xffe8d0,4,16,1.1);kfk.position.set(1,7,4);const kps=new T.SpotLight(0xd8e0ff,40,20,.35,.6,1);kps.position.set(1,9,2);kps.target.position.set(2.6,6.1,-5.9);KI.add(kps,kps.target);KI.add(kfk);
// ---------- overlays
const glitch=(t,a)=>{const f=Math.floor(t*30);for(let i=0;i<7;i++){const y=h(f*7+i)*1700+60,hh=20+h(f*3+i)*90,dx=(h(f*5+i)-.5)*a*140;o.drawImage(o.canvas,0,y,W,hh,dx,y,W,hh)}o.globalCompositeOperation='lighter';o.globalAlpha=.25*Math.min(1,a);o.drawImage(o.canvas,8*a,0);o.globalAlpha=1;o.globalCompositeOperation='source-over'};
const sepia=(k)=>{o.save();o.globalCompositeOperation='color';o.fillStyle=`rgba(190,140,80,${.22*k})`;o.fillRect(0,0,W,H);o.restore();o.save();const g=o.createRadialGradient(540,900,380,540,900,1100);g.addColorStop(0,'rgba(255,240,210,0)');g.addColorStop(1,`rgba(255,236,200,${.75*k})`);o.fillStyle=g;o.fillRect(0,0,W,H);o.restore()};
const statC=document.createElement('canvas');statC.width=320;statC.height=300;const sg=statC.getContext('2d'),sd=sg.createImageData(320,300);
function memCard(t,t0,cx,cy,kind,label,rot=0,dead=0,sz=1){const s=pop(t,t0,.25)*sz;if(s<=0)return;scaled(cx,cy,s,()=>{o.save();o.translate(cx,cy);o.rotate(rot+Math.sin(t*1.3+cx)*.015);o.shadowColor='rgba(0,0,0,.6)';o.shadowBlur=40;o.fillStyle='#f6f1e6';o.fillRect(-190,-215,380,450);o.shadowBlur=0;
 o.save();o.beginPath();o.rect(-160,-185,320,300);o.clip();
 if(kind=='static'){const f=Math.floor(t*24);for(let i=0;i<sd.data.length;i+=4){const v=h(i*.013+f*1.7)*255;sd.data[i]=sd.data[i+1]=sd.data[i+2]=v;sd.data[i+3]=255}sg.putImageData(sd,0,0);o.drawImage(statC,-160,-185);if(dead){o.fillStyle=`rgba(0,0,0,${dead})`;o.fillRect(-160,-185,320,300)}}
 else{const q=o.createLinearGradient(0,-185,0,115);q.addColorStop(0,'#ffd8a0');q.addColorStop(1,'#e89a6a');o.fillStyle=q;o.fillRect(-160,-185,320,300);
  if(kind=='cake'){o.fillStyle='#fffaf0';o.strokeStyle='#c8a080';o.lineWidth=5;[[-110,20,220,80],[-80,-50,160,72],[-50,-110,100,62]].forEach(r=>{o.fillRect(...r);o.strokeRect(...r)});o.fillStyle='#e0405a';o.beginPath();o.moveTo(0,-122);o.bezierCurveTo(-30,-160,-55,-122,0,-90);o.bezierCurveTo(55,-122,30,-160,0,-122);o.fill();o.fillStyle='#8a5a3a';o.fillRect(-160,100,320,20)}
  if(kind=='bike'){o.strokeStyle='#2a2a33';o.lineWidth=12;for(const x of[-80,80]){o.beginPath();o.arc(x,40,52,0,7);o.stroke()}o.strokeStyle='#d93a2a';o.lineWidth=12;o.beginPath();o.moveTo(-80,40);o.lineTo(-10,-30);o.lineTo(60,-30);o.lineTo(80,40);o.moveTo(-10,-30);o.lineTo(0,40);o.lineTo(-80,40);o.moveTo(60,-30);o.lineTo(52,-62);o.stroke();o.fillStyle='#2a2a33';o.fillRect(-34,-52,50,16);o.fillRect(36,-72,40,14)}}
 o.restore();o.globalAlpha=1;F(40,800);o.textAlign='center';o.fillStyle='#2a2420';o.fillText(label,0,196);o.restore()})}
function tags(t,t0,step){for(let i=0;i<12;i++){const tt=t0+i*step;if(t<tt)continue;const H_=houses[i];const p=V(H_.x,9.6,H_.z).project(cam);if(p.z>1)continue;let x=(p.x+1)/2*W,y=(1-p.y)/2*H;if(y<120||y>1500||x<-60||x>W+60)continue;x=cl(x,74,W-74);y=cl(y,260,1220);const d=i==DK;scaled(x,y,pop(t,tt,.2),()=>{o.save();rr(x-56,y-56,112,112,30,d?'rgba(160,20,20,.92)':'rgba(14,18,28,.9)');o.lineWidth=5;o.strokeStyle=d?'#ff6a5e':'#ffd91a';o.stroke();F(64);tx(d?'?':String(i+1),x,y+23,d?'#fff':'#ffd91a','center');o.restore()})}}
function popBadge(t,t0,n,red){scaled(540,330,pop(t,t0),()=>{rr(250,240,580,170,44,'rgba(10,12,18,.92)');o.lineWidth=6;o.strokeStyle=red?'#ff3b30':'#6f8fd0';o.stroke();F(44,800);tx('COUNT',540,300,red?'#ff8a80':'#9fb6e8','center');F(84);tx(String(n),540,388,red?'#ff3b30':'#fff','center')})}
const resetAll=t=>{CAST.forEach((s,i)=>{s.G.visible=false;resetArm(s.aL);resetArm(s.aR);idle(s,t+i);s.op(1);s.G.scale.setScalar(s===mayor?1.06:(s===twA||s===twB)?.82:1);s.face(natural(t,i*.7)?'blink':'flat');s.G.position.y=0});
 KAI.face(natural(t)?'blink':'worry');BEN.face(natural(t,.9)?'blink':'worry');mayor.face('stern');gateAt(0);setLamps(0xffb060,1);houses.forEach(q=>q.on(1));setSign(12,0);th.intensity=.75;moon.intensity=.9;rimR.intensity=0;fk.intensity=0;tk.face('happy');tb.face('happy');treeK(0);idle(tk,t);idle(tb,t)};
const redNight=(k=1)=>{setLamps(0xff3a2a,.9);rimR.intensity=18*k;th.color.set(0x9a8cc0)};
const calmNight=()=>{th.color.set(0x8a9ccc)};
const front=(s,d=5.6,f=44,sd=0,dy=.25,ty=4.75,ki=60)=>{const y=s.G.rotation.y,p=s.G.position,hy=ty*s.G.scale.x,cx=p.x+Math.sin(y)*d+Math.cos(y)*sd,cz=p.z+Math.cos(y)*d-Math.sin(y)*sd;look(cx,hy+dy,cz,p.x,hy,p.z,f);keyL(cx+Math.cos(y)*1.5,hy+3.5,cz-Math.sin(y)*1.5,p.x,hy,p.z,ki)};
