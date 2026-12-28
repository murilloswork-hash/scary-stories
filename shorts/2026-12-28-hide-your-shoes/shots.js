// Hide Your Shoes. New sets: night street with ice cream truck (ST), entry hall with stairs (IN), closet (CL), curtained window (WN). New looks: June (red buns, pajamas), Grandpa (moustache, robe), the Driver (swirl eyes, tall, paper hat).
const A=k=>at[k].t,E=k=>at[k].t+at[k].d;
const FLASH=[.02,A('d3')-.02,A('e5')-.1];
const END={t:73.0,lines:[['COUNT','#fff'],['YOUR SHOES','#ff3b30'],['FOLLOW FOR MORE','#ffd91a',54]]};
window.TOTAL=TL.total;
const BM=(c,e)=>new T.MeshBasicMaterial({color:c,...(e||{})});
const sign=(s,bg,fg,w=1024,hh=256,sz=150)=>ctex(w,hh,g=>{g.fillStyle=bg;g.fillRect(0,0,w,hh);g.fillStyle=fg;g.font=`900 ${sz}px Montserrat`;g.textAlign='center';g.textBaseline='middle';g.fillText(s,w/2,hh/2+6)});
const pl=(w,hh,m,x,y,z,rx=0,ry=0)=>{const q=new T.Mesh(new T.PlaneGeometry(w,hh),m);q.position.set(x,y,z);q.rotation.set(rx,ry,0);q.receiveShadow=true;return q};
// fill the unpainted strip in the engine's plank texture (it shows as black gaps between boards)
{const g=plank.image.getContext('2d');for(let i=1;i<8;i+=2){g.fillStyle='#5d412d';g.fillRect(i*128+4,0,124,100)}plank.needsUpdate=true}
// ---------- faces
const ink='#17110f';
const mkf=f=>ctex(512,512,g=>{g.lineCap='round';g.lineJoin='round';f(g)});
const swirl=(g,x,y,r)=>{g.fillStyle='#fff';g.strokeStyle=ink;g.lineWidth=10;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.stroke();g.strokeStyle='#d6246e';g.lineWidth=11;g.beginPath();for(let a=0;a<17;a+=.15){const q=a/17*(r-12);const X=x+Math.cos(a)*q,Y=y+Math.sin(a)*q;a?g.lineTo(X,Y):g.moveTo(X,Y)}g.stroke();g.fillStyle=ink;g.beginPath();g.arc(x,y,13,0,7);g.fill()};
faces.driver=mkf(g=>{swirl(g,146,200,82);swirl(g,366,200,82);
 g.beginPath();g.moveTo(84,330);g.quadraticCurveTo(256,412,428,330);g.quadraticCurveTo(256,540,84,330);g.closePath();g.fillStyle='#fbf6e6';g.fill();g.save();g.clip();g.strokeStyle='#5a4640';g.lineWidth=6;for(let i=0;i<13;i++){g.beginPath();g.moveTo(84+i*28.6,300);g.lineTo(84+i*28.6,500);g.stroke()}g.restore();g.strokeStyle=ink;g.lineWidth=13;g.beginPath();g.moveTo(84,330);g.quadraticCurveTo(256,412,428,330);g.quadraticCurveTo(256,540,84,330);g.closePath();g.stroke()});
const gp=(g,k)=>{g.strokeStyle='rgba(90,50,30,.55)';g.lineWidth=7;for(const[a,b,c]of[[120,70,390],[150,40,360]]){g.beginPath();g.moveTo(a,b);g.quadraticCurveTo(256,b-14,c,b);g.stroke()}for(const s of[-1,1]){g.beginPath();g.moveTo(256+s*150,300);g.quadraticCurveTo(256+s*178,322,256+s*172,350);g.stroke()}
 if(k=='calm')for(const x of[168,344]){g.fillStyle=ink;g.beginPath();g.ellipse(x,222,22,31,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+7,210,8,0,7);g.fill()}
 if(k=='scared')for(const x of[162,350]){g.fillStyle='#fff';g.strokeStyle=ink;g.lineWidth=9;g.beginPath();g.arc(x,222,50,0,7);g.fill();g.stroke();g.fillStyle=ink;g.beginPath();g.arc(x,222,15,0,7);g.fill()}
 g.strokeStyle='#f0ece2';g.lineWidth=26;const u=k=='scared'?1:0;g.beginPath();g.moveTo(108,u?146:152);g.lineTo(208,u?116:150);g.moveTo(404,u?146:152);g.lineTo(304,u?116:150);g.stroke();
 g.strokeStyle=ink;g.fillStyle='#3b1512';g.lineWidth=11;g.beginPath();if(k=='scared'){g.ellipse(256,436,34,28,0,0,7);g.fill();g.stroke()}else{g.moveTo(216,432);g.quadraticCurveTo(256,446,296,432);g.stroke()}};
faces.gcalm=mkf(g=>gp(g,'calm'));faces.gscared=mkf(g=>gp(g,'scared'));
// ---------- avatars with a waist. legK stretches the legs, armK the arms.
const mk=(p,legK=1,armK=1)=>{const s=avatar({...p,kind:'bare'});const U=new T.Group();[...s.G.children].forEach(c=>{if(c!==s.lL&&c!==s.lR){c.position.y-=2;U.add(c)}});s.hip=2*legK;U.position.y=s.hip;s.G.add(U);s.U=U;for(const l of[s.lL,s.lR]){l.position.y=s.hip;l.scale.y=legK}s.aL.scale.y=s.aR.scale.y=armK;
 s.add=(par,...a)=>a.forEach(b=>par.add(b));s.G.rotation.order='YXZ';return s};
const hb=(s,c,parts)=>{const m=M(c);parts.forEach(a=>{const b=box(a[0],a[1],a[2],m,a[3],a[4],a[5],.08);if(a[6])b.rotation.z=a[6];b.castShadow=false;s.head.add(b)})};
const mkJune=()=>{const s=mk({skin:0xf2c4a2,top:0x3fa7a0,pant:0x3fa7a0,shoe:0xffffff});
 hb(s,0xc2481f,[[1.62,.42,1.55,0,1.44,-.03],[1.6,1.1,.32,0,.9,-.67],[.2,.9,1.1,.79,1.0,-.14],[.2,.9,1.1,-.79,1.0,-.14],[.95,.3,.26,-.3,1.31,.66,.14],[.6,.28,.26,.5,1.33,.66,-.2],[.75,.72,.75,.72,1.95,-.15,.2],[.75,.72,.75,-.72,1.95,-.15,-.2]]);
 hb(s,0xffd34d,[[1.68,.16,.22,0,1.62,.35]]);
 const st=M(0xfff3b0);s.U.add(box(.5,.5,.05,st,0,1.15,.51,.04),box(.12,1.5,.06,M(0x2c7b76),.55,1,.5,.02),box(.12,1.5,.06,M(0x2c7b76),-.55,1,.5,.02));return s};
const mkGramps=()=>{const s=mk({skin:0xe6b592,top:0x7a2f3a,pant:0x4a5568,shoe:0xd9d4c4});
 hb(s,0xf0ece2,[[.22,.6,1.0,.8,.95,-.2],[.22,.6,1.0,-.8,.95,-.2],[1.56,.6,.26,0,.92,-.68],[.52,.2,.2,-.25,.42,.76,.16],[.52,.2,.2,.25,.42,.76,-.16]]);
 s.U.add(box(.5,1.9,.06,M(0xf4efe0),0,1.05,.5,.02),box(2.1,.26,1.2,M(0x5a1f29),0,.5,0,.04),box(.3,1.9,.1,M(0x5a1f29),.4,1.05,.52,.02),box(.3,1.9,.1,M(0x5a1f29),-.4,1.05,.52,.02));return s};
const mkDriver=socks=>{const s=mk({skin:0xe9d9d2,top:0xf3eff0,pant:0x4c3a5c,shoe:socks?0xf3eff0:0x15151c},1.75,1.45);
 hb(s,0xf7f3ee,[[1.3,.55,1.15,0,1.68,0]]);hb(s,0xe0317f,[[1.34,.16,1.19,0,1.52,0]]);
 const pk=M(0xf08ab4);for(const x of[-.75,-.38,.38,.75])s.U.add(box(.14,1.96,.05,pk,x,1,.5,.01));
 s.U.add(box(.42,.34,.16,M(0xd0202f),-.24,1.82,.56,.06),box(.42,.34,.16,M(0xd0202f),.24,1.82,.56,.06),box(.18,.2,.2,M(0x8f1220),0,1.82,.6,.04));
 if(socks)for(const l of[s.lL,s.lR])for(let i=0;i<4;i++)l.add(box(1.02,.13,1.02,M(i%2?0xffffff:0xe0317f),0,-1.22-i*.16,0,.02));
 // foot
 const c=M(socks?0xf3eff0:0x1c1c26);for(const l of[s.lL,s.lR]){const f=box(.95,.34,socks?1.0:1.5,c,0,-1.86,socks?.75:1.0,.12);l.add(f);if(socks)l.add(box(.97,.36,.3,M(0xe0317f),0,-1.86,1.15,.08))}
 s.face('driver',.35);return s};
// ---------- shoes
const shoe=(kind,c)=>{const g=new T.Group();const m=M(c);
 if(kind=='sneak')g.add(box(.78,.2,1.5,M(0xf4f4f0),0,.1,0,.08),box(.7,.42,1.35,m,0,.38,-.02,.14),box(.7,.42,.66,m,0,.72,-.34,.12),box(.4,.06,.5,M(0xffffff),0,.62,.2,.02),box(.42,.1,.42,M(0x1a1512),0,.92,-.32,.03));
 if(kind=='boot')g.add(box(.84,.2,1.6,M(0x1d1410),0,.1,0,.06),box(.76,.5,1.45,m,0,.42,0,.16),box(.74,1.3,.8,m,0,1.1,-.3,.12),box(.78,.16,.84,M(0xd8c29a),0,1.72,-.3,.05));
 if(kind=='slip')g.add(box(.82,.16,1.55,M(0x3b2618),0,.08,0,.07),box(.8,.46,.85,m,0,.36,.32,.18),box(.84,.2,.24,M(0xf3ead6),0,.52,-.12,.09),box(.6,.06,.62,M(0xe9dcc0),0,.19,-.42,.03));
 if(kind=='long')g.add(box(.92,.16,2.9,M(0x050506),0,.08,0,.05),box(.84,.46,2.2,m,0,.36,-.3,.16),box(.7,.32,.95,m,0,.3,1.05,.14),box(.8,.5,1.1,m,0,.72,-.75,.12),box(.5,.12,.7,M(0x3a0a18),0,.96,-.78,.03),box(.5,.05,.08,M(0x55555f),0,.62,.25,.01),box(.5,.05,.08,M(0x55555f),0,.62,.45,.01));
 return g};
const pair=(par,kind,c,x,y,z,ry=0,gap=.5)=>{const g=new T.Group();for(const k of[-1,1]){const q=shoe(kind,c);q.position.x=k*gap;q.rotation.y=k*.06;g.add(q)}g.position.set(x,y,z);g.rotation.y=ry;par.add(g);return g};
const matT=ctex(512,256,g=>{g.fillStyle='#8a6a3c';g.fillRect(0,0,512,256);g.strokeStyle='#4d3a1f';g.lineWidth=14;g.strokeRect(18,18,476,220);g.fillStyle='#3a2a14';g.font='900 92px Montserrat';g.textAlign='center';g.fillText('WELCOME',256,162)});
const mat=(par,x,y,z)=>{par.add(box(4.6,.1,2.5,M(0x6d5430),x,y+.05,z,.03));par.add(pl(4.5,2.4,M(0xffffff,{map:matT}),x,y+.106,z,-Math.PI/2))};
// ========== STREET
const ST=new T.Scene();ST.background=new T.Color(0x0a1230);ST.fog=new T.Fog(0x0d1636,30,95);
const grassT=ctex(256,256,g=>{g.fillStyle='#29503a';g.fillRect(0,0,256,256);for(let i=0;i<500;i++){g.fillStyle=rnd()>.5?'#336145':'#214330';g.fillRect(rnd()*256,rnd()*256,6,6)}});grassT.wrapS=grassT.wrapT=T.RepeatWrapping;grassT.repeat.set(16,10);
ST.add(pl(180,140,M(0xffffff,{map:grassT}),0,0,20,-Math.PI/2),pl(180,12,M(0x3a3d4a),0,.03,19,-Math.PI/2));
for(const z of[11.7,26.3])ST.add(box(180,.24,2.4,M(0x8b8f99),0,.08,z,0));for(let x=-60;x<60;x+=5)ST.add(pl(2.4,.35,M(0xd9c77a),x,.06,19,-Math.PI/2));
ST.add(pl(3,8,M(0x8b8f99),0,.04,8,-Math.PI/2));
for(let i=0;i<70;i++){const q=new T.Mesh(new T.PlaneGeometry(.35,.35),BM(0xffffff,{fog:false}));const a=rnd()*6.28;q.position.set(Math.cos(a)*88,16+rnd()*45,19+Math.sin(a)*88);q.lookAt(0,5,19);ST.add(q)}
const moon=new T.Mesh(new T.CircleGeometry(4,32),BM(0xf6f0d2,{fog:false}));moon.position.set(-26,40,80);moon.lookAt(0,5,0);ST.add(moon);
const sidingT=(a,b)=>{const t=ctex(64,256,g=>{g.fillStyle=a;g.fillRect(0,0,64,256);g.fillStyle=b;for(let i=0;i<8;i++)g.fillRect(0,i*32,64,4)});t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1,2);return t};
const houses=[];
function house(x,z,ry,a,b,dc){const H=new T.Group();H.position.set(x,0,z);H.rotation.y=ry;const wm=M(0xffffff,{map:sidingT(a,b)});H.add(box(17,13,10,wm,0,6.5,-5,0));
 const rs=new T.Shape();rs.moveTo(-10,0);rs.lineTo(10,0);rs.lineTo(0,7);const rg=new T.Mesh(new T.ExtrudeGeometry(rs,{depth:12,bevelEnabled:false}),M(0x3b2f3e));rg.position.set(0,12.9,-11);rg.castShadow=true;H.add(rg);
 H.add(box(11,.5,5.4,M(0x77604a),0,.25,2.6,.03),box(11.6,.5,5.8,M(0x3b2f3e),0,10.2,2.7,.05));const w=M(0xe6e0d2);for(const k of[-5,5])H.add(box(.45,10,.45,w,k,5,5,.03));H.add(box(3,.25,1.2,w,0,.12,5.8,.03));
 const d=new T.Group();d.position.y=.5;door(d,0,.12,dc);H.add(d);const ws=[];for(const[u,v]of[[-5.6,5],[5.6,5],[-5,11.4+.2],[5,11.6]]){if(v>9)continue;const m=BM(0xffcf7a);H.add(pl(2.8,3.4,m,u,v,.06));for(const q of[[3.2,.26,0,1.8],[3.2,.26,0,-1.8],[.26,3.8,1.5,0],[.26,3.8,-1.5,0],[.14,3.4,0,0]])H.add(box(q[0],q[1],.2,w,u+q[2],v+q[3],.1,.02));ws.push(m)}
 const l=new T.Mesh(new T.BoxGeometry(.6,.7,.6),BM(0xffe0a0));l.position.set(3,8,.5);H.add(l);ST.add(H);const o={H,ws,l,lit:k=>{ws.forEach(m=>m.color.set(k?0xffcf7a:0x10162a));l.material.color.set(k?0xffe0a0:0x222430)}};houses.push(o);return o}
const home=house(0,0,0,'#5b7fa3','#4a6a8a',0xa8402f);house(-24,0,0,'#a58a5c','#8d754c',0x2f5d4c);house(24,0,0,'#94606a','#7d4f58',0x3a3f6e);
house(-24,38,Math.PI,'#7a9a6a','#678558',0x8a3a2c);house(0,38,Math.PI,'#b08a5a','#96744a',0x2d4a78);house(24,38,Math.PI,'#7d74a0','#696088',0x7a5a2c);
for(const[x,z]of[[-12.5,4],[12.5,5],[-36,3],[36,34],[-12,34],[12.5,35]]){ST.add(box(1,4,1,M(0x4a3524),x,2,z,.1));for(const q of[[4.6,3,4.6,5],[3.4,2.6,3.4,7.4]])ST.add(box(q[0],q[1],q[2],M(0x1f4a38),x,q[3],z,.4))}
const lampP=(x,z)=>{ST.add(box(.35,11,.35,M(0x23262e),x,5.5,z,.05),box(.9,.4,.9,M(0x23262e),x,11.2,z,.05));const b=new T.Mesh(new T.BoxGeometry(.7,.5,.7),BM(0xfff0c0));b.position.set(x,10.8,z);ST.add(b);const q=halo(0xffd080,7);q.position.set(x,10.8,z);ST.add(q);const l=new T.PointLight(0xffc878,26,24,1);l.position.set(x,10,z+.2);ST.add(l)};lampP(9,12);lampP(-16,26);
const mailb=new T.Group();mailb.add(box(.25,2.6,.25,M(0xe6e0d2),0,1.3,0,.03),box(.9,.9,1.5,M(0xb0392c),0,2.9,0,.2));mailb.position.set(8,0,9.6);ST.add(mailb);
const sh=new T.HemisphereLight(0x7f98dd,0x24304a,1.35);ST.add(sh);const ml=new T.DirectionalLight(0x9db8ff,1.7);ml.position.set(-18,30,34);ml.target.position.set(0,0,10);ml.castShadow=true;ml.shadow.mapSize.set(2048,2048);ml.shadow.normalBias=.06;Object.assign(ml.shadow.camera,{left:-32,right:32,top:32,bottom:-32,far:90});ST.add(ml,ml.target);
const porchL=new T.PointLight(0xffc070,0,16,1);porchL.position.set(3,7.8,2.5);ST.add(porchL);const fl=new T.PointLight(0xffffff,0,14,1);ST.add(fl);
mat(ST,0,.5,2.3);
const pSneak=pair(ST,'sneak',0xe85c9a,-1.2,.6,2.4,0,.45),pBoot=pair(ST,'boot',0x7a4d2a,1.2,.6,2.3,0,.45),pSlip=pair(ST,'slip',0x9c3b34,-3.6,.5,2.9,.35,.48);
// ---------- TRUCK (serving side faces -z, drives toward +x)
const TR=new T.Group();ST.add(TR);const shut=new T.Group();const wheels=[];let pile;let trL,trP,signH;
{const c=M(0xf6e3cf),p=M(0xe86a9c),dk=M(0x17141c),mint=M(0x7fd0bd);const z=-2.4;
 TR.add(box(9.2,3,.2,c,-1.1,2.6,z,.03),box(9.2,1.5,.2,p,-1.1,7.75,z,.03),box(1.7,3.2,.2,c,-4.85,5.5,z,.03),box(1.9,3.2,.2,c,2.55,5.5,z,.03));
 TR.add(box(9.2,7.4,.2,c,-1.1,4.8,2.4,.03),box(.2,7.4,4.8,c,-5.7,4.8,0,.03),box(.2,7.4,4.8,c,3.5,4.8,0,.03),box(9.4,.3,5.1,p,-1.1,8.6,0,.08),box(9.2,.2,4.8,dk,-1.1,1.2,0,0));
 TR.add(box(9.24,.4,.24,mint,-1.1,1.9,z-.02,.03),box(9.24,.3,.24,p,-1.1,3.6,z-.02,.03));
 TR.add(box(3.2,3,4.7,c,5,2.6,0,.25),box(2.6,2.6,4.5,M(0x1a2436),4.7,5.2,0,.25),box(3,.4,4.7,p,4.8,6.6,0,.15),box(.3,.7,4.8,M(0x9aa0aa),6.6,1.5,0,.1));
 for(const k of[-1.6,1.6]){const hl=new T.Mesh(new T.BoxGeometry(.15,.7,.8),BM(0xfff2c0));hl.position.set(6.62,2.8,k);TR.add(hl);const q=halo(0xfff0b0,4);q.position.set(6.9,2.8,k);TR.add(q)}
 for(const x of[-3.6,4.4])for(const k of[-2.2,2.2]){const w=new T.Group();const cy=new T.Mesh(new T.CylinderGeometry(1.1,1.1,.7,20),M(0x111114));cy.rotation.x=Math.PI/2;cy.castShadow=true;w.add(cy,box(1,1,.76,M(0xc9ccd2),0,0,0,.2));w.position.set(x,1.1,k);TR.add(w);wheels.push(w)}
 const sg=new T.Mesh(new T.PlaneGeometry(6.4,1.2),BM(0xffffff,{map:sign('ICE CREAM','#e86a9c','#fffbe8',1024,192,150)}));sg.position.set(-1.1,7.78,z-.12);sg.rotation.y=Math.PI;TR.add(sg);signH=halo(0xff7ab0,11);signH.position.set(-1.1,7.8,z-.8);signH.material.opacity=.45;TR.add(signH);
 const aw=new T.Group();for(let i=0;i<9;i++)aw.add(box(.64,.12,2,i%2?p:M(0xfffaf0),-2.56+i*.64,0,0,.01));aw.position.set(-1.2,7.15,z-1);aw.rotation.x=-.3;TR.add(aw);TR.add(box(5.9,.2,1.3,M(0xc9ccd2),-1.2,3.85,z-.5,.04));
 TR.add(box(.1,5.6,.08,M(0x9a8a90),-5.82,4.7,0,.01),box(.1,.5,3.6,p,-5.82,7.6,0,.02),box(.14,1.0,.12,M(0x8a8f9a),-5.86,4.4,.35,.02));for(const k of[-1.25,1.25]){TR.add(box(.1,2,1.6,M(0x1a2436),-5.82,6,k,.05));const q=new T.Mesh(new T.BoxGeometry(.14,.6,.6),BM(0xff3020));q.position.set(-5.84,2,k*1.45);TR.add(q);const y=halo(0xff3020,3);y.position.set(-6.1,2,k*1.45);TR.add(y)}
 // cone on the roof
 const cn=new T.Mesh(new T.ConeGeometry(1,2.6,10),M(0xd59a4e));cn.rotation.x=Math.PI;cn.position.set(-1,10.1,0);TR.add(cn);for(const[y,r,k]of[[11.6,1.25,0xf4b6cf],[12.6,1,0xfff3dd],[13.4,.65,0xf4b6cf]]){const s=new T.Mesh(new T.SphereGeometry(r,14,10),M(k));s.position.set(-1,y,0);TR.add(s)}
 const hn=new T.Mesh(new T.CylinderGeometry(.5,.15,1.1,12),M(0x5a4a66));hn.rotation.z=-Math.PI/2;hn.position.set(2.6,9.1,0);TR.add(hn);
 // inside: shelves crammed with shoes
 TR.add(box(9,7.2,.1,M(0x3a2030),-1.1,4.8,2.2,0));for(let r=0;r<5;r++)TR.add(box(8.6,.1,1.6,M(0x7a5a66),-1.1,3+r*.92,1.4,.02));
 const NS=40,N=NS+24;const im=[[.52,.13,1.04,0,.065,0],[.46,.24,.94,0,.24,0],[.46,.36,.5,0,.5,-.22],[.48,.2,.26,0,.23,.4],[.3,.07,.34,0,.37,.12],[.32,.04,.3,0,.68,-.22]].map(a=>{const g=new T.BoxGeometry(a[0],a[1],a[2]);g.translate(a[3],a[4],a[5]);const q=new T.InstancedMesh(g,new T.MeshLambertMaterial({color:0xffffff}),N);q.frustumCulled=false;TR.add(q);return q});pile=k=>im.forEach(q=>q.count=k?N:NS);
 const pal=[0xe8504a,0x3f86d8,0xf2c038,0x4fae5e,0xf08ab4,0x8a5a34,0xf0f0ea,0x7a55b8,0x2c2c34,0xf07a30];const mt=new T.Matrix4(),e=new T.Euler(),q4=new T.Quaternion(),one=new T.Vector3(1,1,1);
 for(let i=0;i<N;i++){let x,y,zz,ry,rz=0,rx=0;const pr=i<NS;if(pr){const r=Math.floor(i/8),k=i%8;x=-4.9+k*1.09;y=3.06+r*.92;zz=.85;ry=Math.PI/2+(r%2?Math.PI:0)+(rnd()-.5)*.25}else{const k=i-NS,r=Math.floor(k/6);x=-3.4+(k%6)*.88+(r%2)*.4;y=[3.75,3.95,4.25,4.7][r];zz=-1.45+r*.55;ry=(k%2?1:-1)*Math.PI/2+(rnd()-.5)*.5;rz=(rnd()-.5)*.2;rx=(rnd()-.5)*.2}one.setScalar(pr?1:1.1);
  e.set(rx,ry,rz);q4.setFromEuler(e);mt.compose(new T.Vector3(x,y,zz),q4,one);const c2=pal[Math.floor(rnd()*10)%10];im.forEach((g,j)=>{g.setMatrixAt(i,mt);g.setColorAt(i,new T.Color(j==5?0x14100e:j==1||j==2?c2:0xf4f4ee))})}
 trL=new T.PointLight(0xffd0a8,0,13,1);trL.position.set(-1.1,6.6,-1.4);TR.add(trL);trP=new T.PointLight(0xff6aa0,10,16,1);trP.position.set(-1.1,7.6,-4.6);TR.add(trP);
 for(let i=0;i<7;i++)shut.add(box(5.8,.44,.12,M(i%2?0xb9bcc6:0xa7abb6),0,.23+i*.46,0,.03));shut.position.set(-1.2,3.9,z+.02);TR.add(shut)}
const blk=box(5.4,3.2,.05,BM(0x07060b),-1.2,5.3,-2.26,0);blk.castShadow=false;TR.add(blk);const shutter=k=>{shut.position.y=3.9+k*3.2;shut.scale.y=Math.max(.03,1-k)};
const dr=mkDriver(0);ST.add(dr.G);const nb=[0,1,2].map(i=>{const s=mk({skin:[0x7a4a30,0xe8b890,0xc08a5e][i],top:[0x4f7fd0,0xd08a3a,0x9a5ac0][i],pant:[0x30405a,0x554433,0x40304a][i],shoe:0xf0f0f0});hb(s,[0x17100c,0x5a3a1c,0x2a1a10][i],[[1.62,.45,1.55,0,1.42,-.03],[1.6,.9,.3,0,1,-.67],[.2,.6+i*.3,1,.79,1.05-i*.1,-.15],[.2,.6+i*.3,1,-.79,1.05-i*.1,-.15]]);ST.add(s.G);const sp=pair(ST,'sneak',[0xf2c038,0x4fae5e,0xe8504a][i],0,0,0);return{s,sp}});
const jS=mkJune(),gS=mkGramps();ST.add(jS.G,gS.G);
// cone with a sneaker in it (hook)
const coneS=new T.Group();{const c=new T.Mesh(new T.ConeGeometry(.62,1.7,10),M(0xe0a050,{emissive:0x3a2208}));c.rotation.x=Math.PI;coneS.add(c);const s=shoe('sneak',0xff4f8f);s.position.set(0,.72,0);s.rotation.set(-.25,1.35,0,'YXZ');s.scale.setScalar(1.12);coneS.add(s)}ST.add(coneS);
// ========== ENTRY HALL: front door at z=-8, stairs climb toward +z from z=6
const IN=new T.Scene();IN.background=new T.Color(0x05070f);
const iw=M(0xffffff,{map:wallT('#6f8a63','#637d58')});
{IN.add(pl(16,40,M(0xffffff,{map:plank}),0,0,8,-Math.PI/2));
 const bw=(w,hh,x,y)=>IN.add(pl(w,hh,iw,x,y,-8));bw(6,20,-5,10);bw(6,20,5,10);bw(4,12,0,13.8);IN.add(pl(40,20,iw,-8,10,8,0,Math.PI/2),pl(40,20,iw,8,10,8,0,-Math.PI/2),pl(16,20,M(0x2a3328),0,10,24,0,Math.PI));
 IN.add(pl(16,14,M(0x596055),0,12,-1,Math.PI/2),box(16,3,.4,M(0x596055),0,13.4,6,0));
 const t=M(0xe2dccb);for(const k of[-5.1,5.1])IN.add(box(5.8,.7,.2,t,k,.35,-7.9,.03));IN.add(box(.45,7.9,.5,t,-2,3.9,-7.9,.04),box(.45,7.9,.5,t,2,3.9,-7.9,.04),box(4.5,.45,.5,t,0,7.75,-7.9,.04));
 // window with curtains
 IN.add(pl(2.6,3.8,BM(0x2a4078),5.1,5.4,-7.94));for(const q of[[3,.25,0,2],[3,.25,0,-2],[.25,4.2,1.4,0],[.25,4.2,-1.4,0],[.12,3.8,0,0]])IN.add(box(q[0],q[1],.25,t,5.1+q[2],5.4+q[3],-7.85,.02));for(const k of[-1,1])IN.add(box(.9,4.8,.25,M(0xb8503f),5.1+k*1.5,5.3,-7.6,.1));
 // left: hooks, coat, clock; right: rack
 IN.add(box(.3,.4,5,M(0x5b3a22),-7.8,6.4,-3,.05),box(.7,3,1.5,M(0xc9973a),-7.4,4.8,-4.2,.2),box(.7,3.4,1.5,M(0x34507a),-7.4,4.6,-2,.2));
 IN.add(box(1.5,.2,5.5,M(0x5b3a22),7.1,1.6,-2.5,.04),box(1.5,.2,5.5,M(0x5b3a22),7.1,.5,-2.5,.04),box(1.5,1.7,.2,M(0x5b3a22),7.1,.85,-5.2,.03),box(1.5,1.7,.2,M(0x5b3a22),7.1,.85,.2,.03));
 [[7.9,7.4,-4,1.8,2.2,0xc9a13b],[7.9,7,-1,1.4,1.6,0xb0563a]].forEach(a=>IN.add(box(.14,a[4]+.3,a[3]+.3,M(0x2b2018),a[0],a[1],a[2],.03),box(.18,a[4],a[3],M(a[5]),a[0],a[1],a[2],.02)));
 IN.add(box(5,.07,8,M(0x8a3b44),0,.04,-2.4,.03),box(4.2,.08,7.2,M(0xc9a56a),0,.05,-2.4,.03));
 // stairs
 for(let i=0;i<9;i++)IN.add(box(6,.82*(i+1),1.2,M(0xd8d0bd),0,.41*(i+1),6.6+i*1.2,0),box(6.05,.14,1.3,M(0x6b4327),0,.82*(i+1),6.55+i*1.2,.03),box(3,.05,1.22,M(0x8a3b44),0,.82*(i+1)+.08,6.53+i*1.2,0));
 IN.add(box(16,.4,8,M(0x6b4327),0,7.36,20.6,0),box(5,7.4,17,iw,-5.5,3.7,15,0),box(5,7.4,17,iw,5.5,3.7,15,0));
 for(const k of[-3.1,3.1]){IN.add(box(.6,5,.6,M(0x6b4327),k,2.5,5.9,.06),box(.8,.4,.8,M(0x8a5a38),k,5.1,5.9,.08));const r=box(.35,.35,13.6,M(0x6b4327),k,8.4,11.9,.05);r.rotation.x=-.597;IN.add(r)}
 // porch and night outside the door
 IN.add(box(16,.4,7,M(0x77604a),0,-.2,-11.6,.02));IN.add(pl(60,40,BM(0x101b3e),0,10,-40),pl(60,30,M(0x223a30),0,-.3,-28,-Math.PI/2),box(60,.02,7,M(0x3a3d4a),0,-.25,-26,0));
 for(const x of[-9,9])IN.add(box(9,8,4,M(0x1b2748),x,4,-38,0),box(1.6,2,.1,BM(0x24315a),x,4.5,-35.9,0));const hl=halo(0xffc878,9);hl.position.set(3.4,8,-22);IN.add(hl,box(.3,9,.3,M(0x23262e),3.4,4.4,-22,.02));
 mat(IN,0,0,-10.6)}
{const g=new T.Group();window_(g,0,0,0);g.position.set(0,13.6,23.9);g.rotation.y=Math.PI;IN.add(g)}
const fd=new T.Group();fd.position.set(-1.75,0,-7.95);IN.add(fd);{const q=door(fd,1.75,0,0xa8402f);fd.children.filter(c=>c!==q).forEach(c=>fd.remove(c));}
const knob=new T.Group();knob.position.set(3.05,3.6,.42);{const g=M(0xf0c050);knob.add(box(.6,.6,.16,g,0,0,-.12,.08),box(1.15,.26,.26,g,-.42,0,.14,.08))}fd.add(knob);
// inside face of the front door
const iSlip=pair(IN,'slip',0x9c3b34,-1.15,.1,-10.6,Math.PI+.12,.5),iLong=pair(IN,'long',0x262632,1.25,.1,-10.5,0,.54);
const iBoot=pair(IN,'boot',0x7a4d2a,7,1.7,-1.4,-Math.PI/2,.45),iSneak=pair(IN,'sneak',0xe85c9a,7,1.7,-3.8,-Math.PI/2,.45);
const steam=[...Array(7)].map(()=>{const q=halo(0xcfe0ff,1.4);q.material.opacity=0;IN.add(q);return q});
const ih=new T.HemisphereLight(0x93a6d8,0x2a2430,1.05);IN.add(ih);const ik=new T.SpotLight(0xffd3a0,55,40,.9,.7,1);ik.position.set(1,11.6,2);ik.target.position.set(0,1,-5);ik.castShadow=true;ik.shadow.mapSize.set(1024,1024);ik.shadow.normalBias=.04;IN.add(ik,ik.target);
const im2=new T.SpotLight(0x9db8ff,30,40,.6,.6,1);im2.position.set(3,9,-22);im2.target.position.set(0,0,-6);im2.castShadow=true;im2.shadow.mapSize.set(1024,1024);im2.shadow.normalBias=.04;IN.add(im2,im2.target);
const up=new T.SpotLight(0xff9ac0,0,30,.5,.6,1);up.position.set(0,15.5,9);up.target.position.set(0,9,17.5);IN.add(up,up.target);const ifl=new T.PointLight(0xffe0c8,0,14,1);IN.add(ifl);
const jI=mkJune(),gI=mkGramps(),dI=mkDriver(1);IN.add(jI.G,gI.G,dI.G);
const thumb=new T.Group();{const m=M(0xe6b592);thumb.add(box(.95,.24,.2,m,-.62,-1.5,.6,.08),box(.95,.24,.2,m,-.62,-1.78,.6,.08));gI.aR.add(thumb)}
// ========== CLOSET
const CL=new T.Scene();CL.background=new T.Color(0x040508);
{const w=M(0x5d4a3c);CL.add(pl(12,14,w,0,5,-2.4),pl(8,14,w,-3.4,5,0,0,Math.PI/2),pl(8,14,w,3.4,5,0,0,-Math.PI/2),pl(12,8,M(0x4a3b30),0,0,0,-Math.PI/2));CL.add(box(7,.2,.2,M(0x9aa0aa),0,8.4,-1.2,.05));[[-2.6,0xc9973a],[-1.5,0x34507a],[1.4,0x7a3f6a],[2.5,0x3f7a5a]].forEach(a=>CL.add(box(.9,4.6,1.3,M(a[1]),a[0],6,-2.0,.2)))}
const slats=new T.Group();for(let i=0;i<26;i++){const q=box(9,.16,.06,M(0xb79a72),0,i*.62-1,0,0);q.rotation.x=.5;slats.add(q)}slats.position.z=7.4;CL.add(slats);
CL.add(new T.HemisphereLight(0x8a9ee0,0x3c3440,1.7));const cs=new T.SpotLight(0xffc890,120,40,.6,.4,1);cs.position.set(2.5,11,15);cs.target.position.set(0,3.8,0);cs.castShadow=true;cs.shadow.mapSize.set(2048,2048);cs.shadow.normalBias=.03;CL.add(cs,cs.target);
const jC=mkJune(),gC=mkGramps();CL.add(jC.G,gC.G);
// ========== WINDOW (June looks out)
const WN=new T.Scene();WN.background=new T.Color(0x05070f);
{const wm=M(0xffffff,{map:sidingT('#5b7fa3','#4a6a8a')});WN.add(box(20,8,.4,wm,0,-2.6,0,0),box(20,12,.4,wm,0,12.4,0,0),box(8,6,.4,wm,-6.2,3.9,0,0),box(8,6,.4,wm,6.2,3.9,0,0));const t=M(0xe6e0d2);WN.add(box(5.2,.45,.7,t,0,1.4,.2,.05),box(5.2,.45,.6,t,0,6.5,.2,.05),box(.4,5.2,.6,t,-2.3,4,.2,.05),box(.4,5.2,.6,t,2.3,4,.2,.05));WN.add(pl(12,14,M(0x5f7a55,{emissive:0x141c12}),0,4,-5))}
const curt=[-1,1].map(k=>{const g=new T.Group();for(let i=0;i<4;i++)g.add(box(.42,5.2,.3+(i%2)*.14,M(i%2?0xb8503f:0xa24435),i*.4-.6,0,0,.1));g.position.set(k*1.6,4,-.5);WN.add(g);return g});
WN.add(new T.HemisphereLight(0x8fa6e8,0x2a2430,1.1));const wl2=new T.PointLight(0xff8ab4,14,20,1);wl2.position.set(1.5,5.5,6);WN.add(wl2);const wm3=new T.DirectionalLight(0xa9c0ff,1.4);wm3.position.set(-4,8,9);WN.add(wm3);
const jW=mkJune();WN.add(jW.G);
// ---------- helpers
const rest=(s,t)=>{idle(s,t);s.U.rotation.set(0,0,0);s.U.position.y=s.hip;s.G.visible=true};
const put=(s,x,y,z,ry)=>{s.G.position.set(x,y,z);s.G.rotation.set(0,ry,0)};
const walk=(s,t,f=9,a=.6)=>{const w=Math.sin(t*f)*a;s.lL.rotation.x=w;s.lR.rotation.x=-w;s.aL.rotation.x=-w*.8;s.aR.rotation.x=w*.8;s.U.position.y=s.hip+Math.abs(Math.cos(t*f))*.1};
const carry=(p,s,dy=1.0)=>{s.aL.rotation.set(-1.3,0,-.15);s.aR.rotation.set(-1.3,0,.15);const v=new T.Vector3(0,s.hip+dy,1.55).applyEuler(s.G.rotation).add(s.G.position);p.position.copy(v);p.rotation.set(0,s.G.rotation.y,0)};
const hw=(s,dy=0)=>s.head.localToWorld(new T.Vector3(0,.72+dy,0));
const K=(a,b,t)=>cl((t-a)/(b-a));
const note=(t,t0,n)=>scaled(540,330,pop(t,t0),()=>{rr(270,240,540,190,44,'rgba(24,10,20,.9)');o.lineWidth=6;o.strokeStyle='#e86a9c';o.stroke();F(42,700);tx('PAIRS COUNTED',540,300,'#f6b6cf','center');F(108);tx(String(n),540,408,'#fff','center')});

window.frame=t=>{let sc=ST,blur=0,black=0;const post=[];
 for(const s of[dr,jS,gS,jI,gI,dI,jC,gC,jW]){rest(s,t);s.G.rotation.set(0,0,0)}for(const s of[dr,jS,gS,dI])s.G.visible=false;nb.forEach(n=>{rest(n.s,t);n.s.G.visible=n.sp.visible=false});
 pBoot.scale.setScalar(1);pSneak.scale.setScalar(1);pSneak.position.set(-1.2,.6,2.4);pBoot.position.set(1.2,.6,2.3);pSneak.rotation.y=pBoot.rotation.y=0;dr.face('driver',.35);dI.face('driver',.35);coneS.visible=false;pSneak.visible=pBoot.visible=pSlip.visible=false;pSlip.position.set(-3.6,.5,2.9);pSlip.rotation.y=.35;shutter(0);blk.visible=false;pile(1);trL.intensity=0;trP.intensity=10;TR.position.set(1,0,16.4);TR.visible=true;wheels.forEach(w=>w.rotation.z=0);
 houses.forEach(q=>{q.lit(0);q.H.visible=true});porchL.intensity=0;fl.intensity=0;sh.intensity=1.35;home.H.visible=mailb.visible=true;thumb.visible=false;fd.rotation.y=0;knob.rotation.z=0;iLong.visible=iSlip.visible=false;steam.forEach(q=>q.material.opacity=0);ih.intensity=1.05;ik.intensity=55;up.intensity=0;ifl.intensity=0;im2.intensity=30;IN.fog=null;signH.visible=true;
 const drive=x=>{TR.position.x=x;wheels.forEach(w=>w.rotation.z=-x/1.1);TR.position.y=Math.abs(Math.sin(x*1.3))*.06};
 const glow=(s,k=3,d=3)=>{const v=hw(s);const c=cam.position.clone().sub(v).setLength(d);fl.position.copy(v).add(c);fl.intensity=k};
 if(t<A('a2')){ // HOOK: he leans out of a truck full of shoes and offers a cone
  shutter(1);pile(0);trL.intensity=7;trP.intensity=4;dr.face('driver',.12);dr.G.visible=true;const k=sm(0,2.8,t);put(dr,-.6,.3,15.3,Math.PI);dr.U.rotation.x=mix(.12,.4,sm(.1,1.2,t));dr.head.rotation.x=-.3*k;dr.head.rotation.z=mix(.05,-.3,sm(1.1,1.5,t));
  dr.aR.rotation.set(mix(-1.28,-1.45,sm(.1,1.2,t)),0,.2);dr.aL.rotation.set(-.8,0,.1);
  look(mix(-.5,-.4,k),mix(5.6,5.3,k),mix(6.0,7.0,k),mix(-.15,-.3,k),mix(5.3,4.9,k),14,44);
  ST.updateMatrixWorld(true);coneS.visible=true;const hp=dr.aR.localToWorld(new T.Vector3(0,-1.95,.35));coneS.scale.setScalar(.7);coneS.position.set(hp.x,hp.y+.3,hp.z-.62);coneS.rotation.y=Math.PI;fl.position.set(-1.5,6.4,8);fl.intensity=3.2;
 }else if(t<A('b1')){ // the whole street hides its shoes, lights going out
  const u=t-A('a2'),i=Math.min(2,Math.floor(u/.6)),q=u-i*.6,x=[24,0,-24][i],n=nb[i],off=q>.42;TR.visible=false;houses[5-i].lit(!off);
  n.s.G.visible=n.sp.visible=true;put(n.s,x,.5,mix(33.2,34.6,sm(0,.6,q)),0);walk(n.s,t,15,.45);n.s.face('nervous');n.s.head.rotation.y=(i%2?-.35:.35)*sm(.1,.4,q);carry(n.sp,n.s,.7);
  look(x+(i%2?-1.5:1.5),5.4,mix(39.4,39.7,q),x,4.3,34.3,46);houses[5-i].H.visible=false;fl.position.set(x+1,7,38);fl.intensity=off?3:14;
 }else if(t<A('b2')){ // grandpa on the porch with June
  porchL.intensity=20;home.lit(1);TR.visible=false;gS.G.visible=jS.G.visible=true;put(gS,1.5,.5,1.2,-.12);put(jS,-1.4,.5,2.7,.12);gS.face('gcalm');jS.face('calm');gS.head.rotation.y=-.35;jS.head.rotation.y=.35;gS.aL.rotation.set(-1.0+.12*Math.sin(t*5),0,.06);
  const k=K(A('b1'),A('b2'),t);look(mix(1.2,.6,k),5.2,mix(13.8,12.4,k),-.05,4.1,2,43);
 }else if(t<A('b2')+1.95){ // grandpa says it
  porchL.intensity=20;home.lit(1);TR.visible=false;gS.G.visible=true;put(gS,0,.5,2.2,.1);gS.face('gcalm');gS.head.rotation.x=.06+Math.sin(t*9)*.03;gS.aR.rotation.set(-1.0+Math.sin(t*5)*.12,0,-.1);
  const k=K(A('b2'),A('b2')+1.95,t);look(mix(-1.2,-.7,k),5.6,mix(8.4,7.4,k),0,4.95,2.2,40);
 }else if(t<A('c1')){ // the count
  porchL.intensity=16;TR.visible=false;pSneak.visible=pBoot.visible=pSlip.visible=true;pSlip.position.set(-2.9,.5,3.5);const t0=A('b2')+1.95,k=K(t0,A('c1'),t);
  look(mix(-3.2,1.4,sm(0,1,k)),mix(3.2,3.6,k),mix(7.2,7.4,k),mix(-2.4,.9,sm(0,1,k)),.8,2.4,44);post.push(()=>note(t,t0+.05,t<t0+.75?1:t<t0+1.35?2:3));
 }else if(t<A('c1')+1.5){ // asleep street, 2 a.m.: far headlights
  const k=K(A('c1'),A('c1')+1.5,t);sh.intensity=2;drive(mix(-46,-35,k));look(mix(13,12,k),6.5,mix(12.5,13,k),-40,4.5,18.5,40);
 }else if(t<A('c2')){ // June hears it on the stairs
  sc=IN;gI.G.visible=dI.G.visible=false;ik.intensity=22;put(jI,0,3.28,10.2,Math.PI);jI.lR.rotation.x=0;jI.face('nervous');jI.head.rotation.y=.4*Math.sin((t-A('c1'))*2.2);jI.aR.rotation.set(-1.1,0,-.5);const k=K(A('c1')+1.5,A('c2'),t);look(mix(-1.6,-1.1,k),6.4,mix(2.4,3.2,k),0,7.4,10,42);ifl.position.set(-1,8,5);ifl.intensity=7;
 }else if(t<A('c3')){ // the truck comes
  const k=K(A('c2'),A('c3'),t);drive(mix(-27,-14,k));trP.intensity=16;if(k<.5)look(-8,2.2,mix(20.8,20.4,k),TR.position.x,4.6,17,46);else look(1,3.0,10.5,TR.position.x+2.5,5.0,17,46);
 }else if(t<A('c4')){ // June grabs the pairs
  porchL.intensity=9;drive(mix(-14,-9,K(A('c3'),A('c4'),t)));jS.G.visible=true;pBoot.visible=pSneak.visible=true;const u=t-A('c3');
  if(u<1.05){put(jS,0,.5,mix(.6,1.0,cl(u/.4)),0);jS.U.rotation.x=.9*sm(.25,.7,u);jS.aL.rotation.x=jS.aR.rotation.x=-1.4*sm(.2,.6,u);jS.face('scared');jS.head.rotation.x=-.45*sm(.25,.7,u);look(.9,4.4,8.8,0,2.9,1.2,46);if(u>.8){carry(pSneak,jS);pSneak.position.set(-.6,mix(.6,1.6,(u-.8)/.25),2.4)}}
  else{const q=(u-1.05)/1.62;put(jS,mix(-.2,.2,q),.5,1.4,0);jS.face('scared');jS.aL.rotation.set(-1.15,0,0);jS.aR.rotation.set(-1.15,0,0);ST.updateMatrixWorld(true);[[pBoot,jS.aL,.62],[pSneak,jS.aR,.72]].forEach(([p,a,k])=>{const v=a.localToWorld(new T.Vector3(0,-1.62,0));p.scale.setScalar(k);p.position.set(v.x,v.y+.5,v.z+.05);p.rotation.set(0,0,0)});jS.head.rotation.y=-.55*sm(.2,.5,q);jS.U.rotation.y=0;look(mix(-.9,-.6,q),5.3,mix(10.6,9.9,q),mix(-.1,0,q),4.0,1.4,50)}
 }else if(t<A('c5')){ // sneakers, boots (safe on the rack inside)
  sc=IN;gI.G.visible=dI.G.visible=jI.G.visible=false;const u=t-A('c4'),two=u>.95;ih.intensity=1.3;const d1=sm(.0,.18,u),d2=sm(.95,1.13,u);iSneak.position.y=mix(3.2,1.7,d1);iBoot.visible=two;iBoot.position.y=mix(3.4,1.7,d2);
  if(!two)look(1.9,4.0,-3.2,7,2.1,-3.8,40);else look(mix(.6,1.3,cl((u-.95)/1.4)),4.6,-2.2,7,2.5,-2.4,42);
 }else if(t<A('d1')){ // the truck stops outside
  iBoot.visible=true;const u=t-A('c5');const st=1.35;drive(mix(-9,1,1-Math.pow(1-cl(u/st),2)));if(u>1.6){const f=u<2.2&&h(Math.floor(t*18))>.5;signH.visible=f;trP.intensity=f?10:3}
  if(u<1.65)look(-1.5,3.6,3.0,mix(-2.5,1,cl(u/st)),5.4,16.4,56);else{const k=K(1.65,3.09,u);look(mix(-9,-8,k),12,mix(-13,-12.4,k)+44,0,5,8,50)}
 }else if(t<A('d2')){ // peeking
  sc=WN;const k=sm(A('d1')+.1,A('d1')+.8,t);curt[0].position.x=mix(-.7,-1.75,k);curt[1].position.x=mix(.7,1.6,k);put(jW,0,-.75,-1.9,0);jW.face('nervous');jW.aR.rotation.set(-1.2,0,-.35);look(mix(.9,.5,k),4.3,mix(8,7,k),0,4.0,-1,38);
 }else if(t<A('d3')-.02){ // shutter slides up on darkness
  const u=t-A('d2');blk.visible=true;shutter(sm(.35,1.7,u));signH.visible=false;trP.intensity=5;const k=K(0,2.1,u);look(mix(-1.6,-.9,k),5.4,mix(5.6,7.0,k),-.2,5.4,16,44);
 }else if(t<A('e1')){ // FULL OF SHOES
  shutter(1);trL.intensity=11;trP.intensity=4;const k=K(A('d3'),A('e1'),t);look(mix(-2.3,.9,k),mix(6.1,5.6,k),mix(9.4,10.6,k),mix(-.5,.1,k),5.0,17,44);
 }else if(t<A('e2')){ // driver gets out
  shutter(1);trL.intensity=12;dr.G.visible=true;const u=t-A('e1');
  if(u<1.15){put(dr,3.5,.03,mix(12.9,12.2,cl(u/1)),Math.PI);dr.lL.rotation.x=-.45*(1-sm(.1,.45,u));fl.position.set(1,2.5,8);fl.intensity=5;mailb.visible=false;look(1.2,2.4,5.6,3.4,2.0,12.4,44)}
  else{const q=K(1.15,3.04,u);put(dr,mix(3.0,.4,q),.03,mix(11,7.6,q),Math.PI+.15);walk(dr,t,5,.42);dr.head.rotation.z=.12*Math.sin(t*2.5);look(-3.2,2.0,mix(-.0,.3,q)+1.2,mix(2.6,.8,q),4.9,9,58);fl.position.set(-1,5,4);fl.intensity=6}
 }else if(t<A('e3')){ // bends to the mat
  shutter(1);trL.intensity=8;dr.G.visible=true;const u=t-A('e2');const b=sm(.25,1.5,u);put(dr,0,.03,7.7,Math.PI);dr.U.rotation.x=mix(.1,1.62,b);dr.head.rotation.x=mix(-.1,-1.0,b);dr.lL.rotation.x=dr.lR.rotation.x=0;dr.aL.rotation.set(-1.15*b,0,.1);dr.aR.rotation.set(-1.15*b,0,-.1);dr.head.rotation.y=.35*Math.sin(t*3)*sm(1.5,1.7,u);
  pSlip.visible=false;look(mix(-3.2,-2.6,b),mix(4.4,3.4,b),mix(.6,.4,b),mix(.2,.1,b),mix(5.6,2.9,b),mix(6.8,5.2,b),56);fl.position.set(-1.6,4,2.4);fl.intensity=7;
 }else if(t<A('e4')){ // June realises
  sc=WN;const k=K(A('e3'),A('e4'),t);curt[0].position.x=-1.75;curt[1].position.x=1.6;put(jW,0,-.75,-1.7,0);jW.face('scared');jW.head.rotation.x=.22;jW.aL.rotation.set(-2.45,0,.02);jW.aR.rotation.set(-2.45,0,-.02);look(mix(-.4,-.2,k),3.9,mix(6.4,4.9,k),0,4.0,-1,38);
 }else if(t<A('e5')-.1){ // the slippers, his shoes beside them
  shutter(1);dr.G.visible=true;put(dr,1.2,.03,7.1,Math.PI);pSlip.visible=true;pSlip.position.set(-.9,.6,2.6);pSlip.rotation.y=.2;porchL.intensity=6;const k=K(A('e4'),A('e5'),t);fl.position.set(-2,3.4,5.5);fl.intensity=9;look(mix(-3.4,-2.5,k),mix(3.2,2.5,k),mix(-1.0,-.4,k)+.9,mix(-.3,-.6,k),mix(1.2,.9,k),3.2,48);
 }else if(t<A('f1')){ // SOMEONE IS HOME
  shutter(1);trL.intensity=8;dr.G.visible=true;const u=t-A('e5')+.1;put(dr,0,.03,7.4,Math.PI);dr.U.rotation.x=.75;dr.head.rotation.x=mix(-.35,-.72,sm(0,.35,u));dr.head.rotation.z=.32*sm(.7,1.0,u);dr.aL.rotation.set(-.8,0,.1);dr.aR.rotation.set(-.8,0,-.1);
  ST.updateMatrixWorld(true);const v=hw(dr);const j=u<.3?.07*(h(t*60)-.5):0;const k=sm(0,2.3,u);look(v.x-.5+j,v.y-.3+j,v.z-mix(4.7,3.4,k),v.x,v.y-.4,v.z,48);fl.position.set(v.x-1,v.y-.2,v.z-3);fl.intensity=9;
 }else if(t<A('f1')+1.35){ // run to the closet
  sc=IN;dI.G.visible=false;const u=t-A('f1');jI.face('scared');gI.face('gscared');put(jI,mix(1,-5.2,u/1.35),0,mix(-3.6,-1.4,u/1.35),-1.2);walk(jI,t,17,.8);put(gI,mix(3.4,-2.6,u/1.35),0,mix(-4,-1.8,u/1.35),-1.2);walk(gI,t+.2,15,.6);jI.aL.rotation.set(1.1,0,.2);gI.aR.rotation.set(-1.2,0,0);look(-1.2,4.6,8.6,-1,3.5,-3,56);ifl.position.set(-2,6,4);ifl.intensity=6;
 }else if(t<A('f2')){ // in the closet
  sc=CL;const k=K(A('f1')+1.35,A('f2'),t);put(jC,-1.0,0,.1,.12);put(gC,1.12,0,-.92,-.12);jC.face('scared');gC.face('gscared');jC.aL.rotation.set(-.7,0,-.1);jC.head.rotation.y=.12*Math.sin(t*4);jC.G.position.y=Math.sin(t*22)*.012;look(mix(.3,.1,k),5.0,mix(6.6,5.9,k),0,4.3,0,50);
 }else if(t<A('f3')){ // the doorknob turns (seen through the slats)
  sc=IN;jI.G.visible=gI.G.visible=dI.G.visible=false;const u=t-A('f2');ik.intensity=30;knob.rotation.z=-.75*(sm(.35,.6,u)-sm(.75,.9,u)+sm(1.0,1.15,u)-sm(1.3,1.4,u));fd.rotation.y=.012*Math.sin(t*60)*(u>.95&&u<1.45?1:0);const k=K(0,1.78,u);look(mix(.6,.9,k),4.0,mix(-2.4,-3.6,k),1.05,3.7,-8,44);
 }else if(t<A('f3')+1.45){ // still hiding: listen
  sc=CL;const u=t-A('f3');put(jC,-1.0,0,.1,.12);put(gC,1.12,0,-.92,-.12);jC.face('scared');gC.face('gscared');jC.head.rotation.y=mix(0,.5,sm(.3,.7,u));gC.head.rotation.y=mix(0,-.5,sm(.4,.8,u));const k=u/1.45;look(mix(-1.8,-1.4,k),4.9,mix(5.6,5.1,k),-.1,4.45,0,48);
 }else if(t<A('g1')){ // truck drives away
  const k=K(A('f3')+1.45,A('g1'),t);drive(mix(2,26,k*k*.6+k*.4));look(-6,mix(4.2,4.6,k),mix(9.5,10,k),mix(1,17,k),4.6,17,50);
 }else if(t<A('g2')){ // the door is open
  sc=IN;dI.G.visible=false;const u=t-A('g1');ik.intensity=16;ih.intensity=.95;im2.intensity=75;iSlip.visible=true;fd.rotation.y=mix(1.5,1.85,.5+.5*Math.sin(t*1.5));
  if(u<1.3){put(jI,-3.2,0,-.8,2.6);put(gI,-5.2,0,-.2,2.4);jI.face('nervous');gI.face('gcalm');jI.G.visible=gI.G.visible=false;const k=u/1.3;look(mix(-.4,0,k),5,mix(7.4,5.4,k),0,3.8,-8,50)}
  else{const k=K(1.3,2.83,u);put(jI,1.1,0,-1.6,Math.PI);put(gI,-1.3,0,-.4,Math.PI);jI.face('scared');gI.face('gscared');look(mix(.6,.3,k),4.6,mix(-10.4,-9.4,k),0,4.2,-1.4,44);ifl.position.set(0,5.5,-6);ifl.intensity=7}
 }else if(t<A('g3')){ // another pair of shoes: slide from slippers to the long pair
  sc=IN;jI.G.visible=gI.G.visible=dI.G.visible=false;iSlip.visible=iLong.visible=true;fd.rotation.y=1.7;im2.intensity=60;ih.intensity=1.2;const u=t-A('g2');ifl.position.set(-1,4.4,-8.2);ifl.intensity=7;
  if(u<1.15)look(mix(-1.4,-1.2,u),3.6,-6.4,-1.15,.5,-10.4,38);else{const k=sm(0,1,K(1.15,1.9,u));look(mix(-1.2,.3,k),mix(3.6,6.0,k),mix(-6.4,-5.6,k),mix(-1.15,.1,k),mix(.5,-.4,k),mix(-10.4,-10.2,k),mix(38,48,k))}
 }else if(t<A('g4')){ // long, black, still warm
  sc=IN;jI.G.visible=gI.G.visible=dI.G.visible=false;iSlip.visible=iLong.visible=true;fd.rotation.y=1.7;im2.intensity=70;ih.intensity=1.15;const u=t-A('g3');ifl.position.set(2.4,3,-8);ifl.intensity=9;steam.forEach((q,i)=>{const k=(t*.45+i/7)%1;q.position.set(1.25+(i%2?.52:-.52)+Math.sin(t*2+i)*.12,1.1+k*1.9,-9.75);q.material.opacity=.5*Math.sin(k*Math.PI);q.scale.setScalar(.7+k*1.1)});
  if(u<1.0)look(mix(5.4,5.0,u),3.4,-8.9,1.0,.2,-10.4,42);else look(mix(1.7,1.4,u-1),4.6,mix(-5.6,-6.2,u-1),1.25,.5,-10.2,38);
 }else if(t<A('g5')){ // squeezes her hand
  sc=IN;dI.G.visible=false;ik.intensity=30;const u=t-A('g4');put(jI,1.92,0,-3,Math.PI);put(gI,-1.92,0,-3,Math.PI);jI.face('scared');gI.face('gscared');fd.rotation.y=1.9;
  if(u<.95){const q=sm(.12,.34,u);jI.G.position.x=1.96;gI.G.position.x=-1.95;thumb.visible=true;gI.aR.rotation.set(-.35,0,mix(.2,0,q)-(q>.99?.012*(1+Math.sin(t*38)):0));jI.aL.rotation.set(-.35,0,0);look(mix(.9,.6,u),3.1,mix(-8.4,-7.9,u),.02,1.95,-3.6,40);ifl.position.set(.5,4,-7);ifl.intensity=8}
  else{jI.G.position.set(1.35,0,-3.2);gI.G.position.set(-1.3,0,-2.0);jI.head.rotation.y=-.45*sm(1.0,1.3,u);gI.head.rotation.y=.35*sm(1.05,1.35,u);look(mix(-.2,.1,u-.95),4.5,-12.4,.12,3.9,-3,48);ifl.position.set(0,5,-7.4);ifl.intensity=8}
 }else if(t<A('h1')){ // he whispers it
  sc=IN;dI.G.visible=false;ik.intensity=20;put(jI,1.4,0,-3.2,Math.PI-.2);put(gI,-1.3,0,-2.0,Math.PI+.2);jI.face('scared');gI.face('gscared');gI.head.rotation.x=.08+.03*Math.sin(t*8);jI.head.rotation.y=-.3;const u=t-A('g5'),k=u/3.94;gI.head.rotation.y=.12;fd.rotation.y=1.9;
  if(u<1.95)look(mix(-.5,-.6,k),4.8,mix(-7.8,-7.2,k),-1.2,4.5,-2.0,42);else{gI.head.rotation.x=-.2*sm(1.95,3.2,u);jI.head.rotation.x=-.2*sm(2.2,3.2,u);dI.G.visible=u>2.35;put(dI,0,7.56,17.6,Math.PI);dI.face('driver',.5);up.intensity=34;up.position.set(0,13,8);up.target.position.set(0,10,17.6);look(mix(.15,.1,k),4.2,mix(-13.4,-12.6,k),0,5.3,-2.8,42)}ifl.position.set(0,5,-6.6);ifl.intensity=8;
 }else if(t<A('h2')){ // street empty / they turn to the stairs
  const u=t-A('h1');if(u<1.05){TR.visible=false;const k=u/1.05;look(mix(-1,-.6,k),5.6,mix(3.6,4.4,k),0,3.4,20,56)}
  else{sc=IN;dI.G.visible=false;fd.rotation.y=1.8;const q=sm(1.15,1.7,u);put(jI,-1.45,0,-1.2,mix(Math.PI,0,q));put(gI,1.45,0,-2.4,mix(-Math.PI,0,q));jI.G.rotation.y=mix(-Math.PI,0,q);jI.face('scared');gI.face('gscared');ik.intensity=24;look(.2,mix(3.6,3.4,q),6.6,0,4.2,-1.6,58);ifl.position.set(0,6,3.2);ifl.intensity=8;jI.head.rotation.x=gI.head.rotation.x=-.3*q}
 }else{ // upstairs
  sc=IN;const u=t-A('h2');jI.face('scared');gI.face('gscared');put(jI,-1.95,0,2.6,0);put(gI,1.95,0,2.4,0);ik.intensity=8;ih.intensity=.8;im2.intensity=14;const sw=Math.sin(t*2.6);
  dI.G.visible=true;put(dI,0,7.56,mix(20.2,18.4,sm(1.2,2.9,u)),Math.PI);
  if(u<1.35){dI.G.visible=u>.7&&h(Math.floor(t*14))>.35;up.intensity=dI.G.visible?26:2;look(0,5.6,mix(-3.4,-2.6,u/1.35),0,7.0,14,52)}
  else if(u<3.4){up.position.set(0,11,8);up.target.position.set(0,8,18);up.intensity=70;walk(dI,t,5.5,.4);const k=K(1.35,3.4,u);jI.G.visible=gI.G.visible=false;look(mix(-1.6,-1.2,k),8.9,mix(12.4,12.9,k),0,9.0,18.6,46)}
  else{up.position.set(-1,14,10);up.target.position.set(0,12.5,17.6);up.intensity=34;jI.G.visible=gI.G.visible=false;dI.G.position.z=17.8;dI.U.rotation.x=.45;dI.U.rotation.z=sw*.1;dI.head.rotation.x=-.05;dI.head.rotation.z=sw*.28;dI.aL.rotation.set(-.35,0,.12+sw*.1);dI.aR.rotation.set(-1.9,0,.25+sw*.1);
   IN.updateMatrixWorld(true);const v=hw(dI);const k=sm(3.4,6.6,u);look(-.35,v.y-.75,v.z-mix(6.0,3.9,k),0,v.y-.3,v.z,46);ifl.position.set(-.8,v.y-.6,v.z-3);ifl.intensity=8;if(t>END.t)post.push(()=>dark(.74*sm(END.t,END.t+.3,t)))}
 }
 if(sc===ST&&t>=A('b1')&&t<A('b2')+1.95){fl.position.copy(cam.position);fl.position.y+=1;fl.intensity=5}
 if(sc===ST&&jS.G.visible&&t>A('c3')){fl.position.set(-1,5.5,6.5);fl.intensity=5}
