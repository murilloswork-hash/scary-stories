// Never Finish the Song. New sets: Milo's bedroom with a big floor vent (V), inside the air duct (DU), Grandma's street (X), Grandma's kitchen (K).
// New looks: Ivy (honey braid, pink pajamas), Milo (small, orange dinosaur hood), Grandma (silver bun, glasses, apron), the Hummer (long arms, lint for hair, humming mouth).
// New overlay: song() = the eight-note tune as dots; the eighth stays an empty "?".
const A=k=>at[k].t,E=k=>at[k].t+at[k].d;
const NT=.36,HUM={a:E('a1')+.2,b:E('c1')+.15,e:E('d1')+.12,g:E('f1')+.12};
const MILO=[0,1,2,3].map(i=>E('c3')+.12+i*.4).concat([A('n5')+.05,A('n6')+.05,A('n7')+.05]);
const seq=t0=>[...Array(7)].map((_,i)=>t0+i*NT);
const natural=t=>{const n=Math.floor(t/2.3);const b=n*2.3+h(n)*1.6;return t>=b&&t<b+.13};
const FLASH=[.02,A('m1')-.03,A('h2')+1.72];
const END={t:E('h2')+.5,lines:[['DID YOU','#fff'],['HUM IT?','#ff3b30'],['FOLLOW FOR MORE','#ffd91a',54]]};
window.TOTAL=TL.total;
const BM=(c,e)=>new T.MeshBasicMaterial({color:c,...(e||{})});
const pl=(w,hh,m,x,y,z,rx=0,ry=0)=>{const q=new T.Mesh(new T.PlaneGeometry(w,hh),m);q.position.set(x,y,z);q.rotation.set(rx,ry,0);q.receiveShadow=true;return q};
{const g=plank.image.getContext('2d');for(let i=1;i<8;i+=2){g.fillStyle='#5d412d';g.fillRect(i*128+4,0,124,100)}plank.needsUpdate=true}
// ---------- faces
const ink='#17110f',mkf=f=>ctex(512,512,g=>{g.lineCap='round';g.lineJoin='round';f(g)});
const ring=(g,x,y,r,p,c='#f3f6b8')=>{g.fillStyle=ink;g.beginPath();g.arc(x,y,r+12,0,7);g.fill();g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle=ink;g.beginPath();g.arc(x,y,p,0,7);g.fill()};
const omouth=(g,y,rx,ry)=>{g.fillStyle='#2a0d0c';g.strokeStyle=ink;g.lineWidth=12;g.beginPath();g.ellipse(256,y,rx,ry,0,0,7);g.fill();g.stroke()};
const teeth=(g,y,w,d,n)=>{const p=()=>{g.beginPath();g.moveTo(256-w,y);g.quadraticCurveTo(256,y+d*.5,256+w,y);g.quadraticCurveTo(256,y+d*2.2,256-w,y);g.closePath()};p();g.fillStyle='#1b0605';g.fill();g.save();g.clip();g.fillStyle='#efe9cf';for(let i=0;i<n;i++){const x=256-w+(i+.5)*2*w/n,q=1-Math.pow((x-256)/w,2);g.beginPath();g.moveTo(x-w/n*.8,y+d*.24*q-8);g.lineTo(x+w/n*.8,y+d*.24*q-8);g.lineTo(x,y+d*(.25+.42*q));g.fill();g.beginPath();g.moveTo(x-w/n*.8,y+d*1.12*q+8);g.lineTo(x+w/n*.8,y+d*1.12*q+8);g.lineTo(x,y+d*(.68*q));g.fill()}g.restore();p();g.lineWidth=13;g.strokeStyle=ink;g.stroke()};
const socket=(g,x,y,R)=>{const q=g.createRadialGradient(x,y,R*.4,x,y,R);q.addColorStop(0,'rgba(2,8,5,1)');q.addColorStop(.6,'rgba(2,8,5,.85)');q.addColorStop(1,'rgba(2,8,5,0)');g.fillStyle=q;g.fillRect(x-R,y-R,2*R,2*R)};
const cracks=g=>{g.strokeStyle='rgba(8,20,14,.7)';g.lineWidth=6;for(const s of[-1,1]){g.beginPath();g.moveTo(256+s*150,300);g.lineTo(256+s*128,340);g.lineTo(256+s*146,372);g.lineTo(256+s*122,420);g.stroke()}g.beginPath();g.moveTo(236,20);g.lineTo(262,60);g.lineTo(244,92);g.lineTo(258,120);g.stroke()};
faces.hum=mkf(g=>{socket(g,146,196,136);socket(g,366,196,136);cracks(g);ring(g,146,196,60,11);ring(g,366,196,60,11);socket(g,256,396,86);omouth(g,396,34,52);g.strokeStyle='rgba(20,40,30,.5)';g.lineWidth=7;for(const s of[-1,1])for(const k of[0,1]){g.beginPath();g.moveTo(256+s*(62+k*26),360-k*8);g.quadraticCurveTo(256+s*(76+k*28),392,256+s*(62+k*26),424+k*8);g.stroke()}});
faces.finish=mkf(g=>{socket(g,140,176,146);socket(g,372,176,146);cracks(g);ring(g,140,176,68,9);ring(g,372,176,68,9);teeth(g,292,206,98,11)});
const lids=(g)=>{g.strokeStyle=ink;g.lineWidth=14;for(const x of[168,344]){g.beginPath();g.moveTo(x-34,226);g.quadraticCurveTo(x,250,x+34,226);g.stroke()}};
faces.sleep=mkf(g=>{lids(g);g.lineWidth=12;g.beginPath();g.moveTo(226,366);g.quadraticCurveTo(256,380,286,366);g.stroke()});
faces.sleephum=mkf(g=>{lids(g);omouth(g,368,20,22)});
faces.happyhum=mkf(g=>{g.strokeStyle=ink;g.lineWidth=16;for(const x of[168,344]){g.beginPath();g.moveTo(x-38,240);g.quadraticCurveTo(x,186,x+38,240);g.stroke()}omouth(g,362,26,28);g.fillStyle='rgba(230,90,80,.35)';for(const x of[104,408]){g.beginPath();g.ellipse(x,318,38,24,0,0,7);g.fill()}});
const wr=g=>{g.strokeStyle='rgba(110,70,50,.45)';g.lineWidth=7;for(const[a,b,c]of[[140,70,372],[170,44,342]]){g.beginPath();g.moveTo(a,b);g.quadraticCurveTo(256,b-12,c,b);g.stroke()}for(const s of[-1,1]){g.beginPath();g.moveTo(256+s*146,330);g.quadraticCurveTo(256+s*170,360,256+s*150,396);g.stroke()}};
faces.gwait=mkf(g=>{wr(g);ring(g,152,224,54,10);ring(g,360,224,54,10);g.strokeStyle=ink;g.lineWidth=14;g.beginPath();g.moveTo(130,362);g.quadraticCurveTo(256,470,382,362);g.stroke()});
faces.gfinish=mkf(g=>{wr(g);ring(g,152,224,58,8);ring(g,360,224,58,8);teeth(g,330,190,78,11)});
// ---------- people
const put3=(s,c,parts,cast)=>{const m=M(c);parts.forEach(a=>{const b=box(a[0],a[1],a[2],m,a[3],a[4],a[5],a[7]??.08);if(a[6])b.rotation.z=a[6];b.castShadow=!!cast;s.head.add(b)})};
const mkIvy=()=>{const s=avatar({kind:'bare',skin:0xf0c3a0,top:0xe05a86,pant:0xe05a86,shoe:0xf6f2ea});
 put3(s,0xeaa545,[[1.62,.42,1.55,0,1.45,-.03],[1.62,1.5,.34,0,.75,-.68],[.22,1.35,1.0,.8,.82,-.2],[.22,1.35,1.0,-.8,.82,-.2],[.8,.3,.26,-.36,1.31,.66,.12],[.72,.3,.26,.42,1.31,.66,-.14]]);
 put3(s,0x3f8fd0,[[1.68,.15,.24,0,1.62,.3]]);
 const w=M(0xffffff);s.G.add(box(1.1,.16,.08,w,0,3.86,.5,.03),box(.16,.16,.06,w,0,3.4,.52,.05),box(.16,.16,.06,w,0,2.95,.52,.05),box(.16,.16,.06,w,0,2.5,.52,.05));
 return s};
const mkMilo=()=>{const s=avatar({kind:'bare',skin:0xe9b78f,top:0xf07c1e,pant:0xf07c1e,shoe:0xffc84a});
 put3(s,0xf07c1e,[[1.78,.5,1.7,0,1.5,-.05,0,.16],[1.78,1.6,.4,0,.8,-.72],[.24,1.5,1.36,.84,.8,-.08],[.24,1.5,1.36,-.84,.8,-.08]]);
 put3(s,0x6b4020,[[.9,.24,.2,-.1,1.27,.67,.1]]);
 const y=M(0xffd23f);for(const[z,k]of[[.35,.42],[-.2,.5],[-.72,.42]]){const b=box(.2,k,k,y,0,1.8,z,.03);b.rotation.x=.78;b.castShadow=false;s.head.add(b)}
 const ew=M(0xffffff),eb=M(0x17110f);for(const x of[-.52,.52])s.head.add(box(.3,.3,.14,ew,x,1.66,.76,.1),box(.13,.15,.08,eb,x,1.66,.84,.05));
 s.G.add(box(1.15,1.3,.06,M(0xffd98a),0,2.85,.5,.03));s.G.scale.setScalar(.72);return s};
const mkGran=()=>{const s=avatar({kind:'bare',skin:0xe8b996,top:0x8d6bc0,pant:0x5a5470,shoe:0x3a2b2b});
 put3(s,0xcfd2d8,[[1.62,.44,1.55,0,1.45,-.03],[1.6,1.0,.32,0,.95,-.68],[.2,.7,1.0,.79,1.05,-.18],[.2,.7,1.0,-.79,1.05,-.18],[1.3,.24,.24,0,1.36,.64],[.8,.75,.8,0,1.95,-.35,0,.25]]);
 const w=M(0xf7f3ea);s.G.add(box(1.4,1.5,.07,w,0,2.95,.51,.03),box(1.9,1.5,.09,w,0,1.55,.53,.03),box(2.08,.2,1.08,w,0,2.2,0,.03),box(.7,.5,.12,w,0,2.2,-.56,.05),box(1.95,1.5,1.0,M(0x8d6bc0),0,1.4,0,.06));return s};
const glasses=s=>{const m=M(0x3a2b2b);for(const x of[-.26,.26])for(const a of[[.46,.05,0,.2],[.46,.05,0,-.2],[.05,.42,.22,0],[.05,.42,-.22,0]])s.head.add(box(a[0],a[1],.05,m,x+a[2],.8+a[3],.76,0))};
const mkHum=()=>{const s=avatar({kind:'bare',skin:0x7d9474,top:0x22302b,pant:0x1a2521,shoe:0x121a18});s.head.scale.set(1.15,1.28,1.15);
 put3(s,0x4d5650,[[.5,.3,.5,-.4,1.5,0,.5],[.4,.5,.4,.1,1.55,-.2,.2],[.5,.3,.4,.45,1.48,.1,-.4],[.3,.35,.3,-.1,1.52,.35,-.3],[.4,.3,.4,.3,1.5,-.45,.8]]);
 const f=M(0x7d9474);for(const a of[s.aL,s.aR]){a.scale.set(.62,1.75,.62);for(let i=-1;i<2;i++)a.add(box(.26,.62,.3,f,i*.34,-2.15,.12,.06),box(.24,.4,.28,f,i*.36,-2.55,.26,.06))}return s};
const ORD=s=>{s.G.rotation.order='YXZ';return s};
const lieQ=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,0,1),new T.Vector3(1,0,0),new T.Vector3(0,1,0)));
const lie=(s,x,y,z)=>{s.G.position.set(x,y,z);s.G.quaternion.copy(lieQ);s.aL.rotation.set(0,0,.08);s.aR.rotation.set(0,0,-.08);s.head.rotation.x=.42};
const prone=(s,x,y,z,t,sp=0)=>{s.G.rotation.set(Math.PI/2,0,0);s.G.position.set(x,y,z);s.head.rotation.set(-Math.PI/2,0,0,'XYZ');const a=Math.sin(t*sp);s.aL.rotation.set(-2.85+a*.22,0,.28);s.aR.rotation.set(-2.85-a*.22,0,-.28)};
const seat=s=>{s.lL.rotation.set(-1.57,0,.04);s.lR.rotation.set(-1.57,0,-.04);s.aL.rotation.set(-1.0,0,.08);s.aR.rotation.set(-1.0,0,-.08)};
// ========== MILO'S BEDROOM. Vent hole: x -7.2..-2.8, y .7..4.3 in the back wall (z=-8)
const morn=ctex(256,320,g=>{const q=g.createLinearGradient(0,0,0,320);q.addColorStop(0,'#8fc3e8');q.addColorStop(1,'#ffe2b0');g.fillStyle=q;g.fillRect(0,0,256,320);g.fillStyle='#fff3c8';g.beginPath();g.arc(80,170,30,0,7);g.fill();g.fillStyle='#5f9a5a';g.fillRect(0,260,256,60);for(let i=0;i<6;i++){g.beginPath();g.arc(i*50+10,262,30,Math.PI,0);g.fill()}});
const vwin=pl(3.6,3.8,BM(0xffffff,{map:sky}),1.4,8.4,-7.92);
const V=new T.Scene();V.background=new T.Color(0x030806);
const paperT=ctex(512,512,g=>{g.fillStyle='#3f7a6c';g.fillRect(0,0,512,512);g.fillStyle='#4a8a7a';for(let i=0;i<4;i++)g.fillRect(i*128,0,64,512);g.fillStyle='#d9d68a';for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.save();g.translate(i*128+(j%2?96:32),j*128+64);g.rotate(.785);g.fillRect(-9,-9,18,18);g.restore()}});paperT.wrapS=paperT.wrapT=T.RepeatWrapping;
{const f=pl(20,18,M(0xffffff,{map:plank}),0,0,1,-Math.PI/2);V.add(f);
 const W1=(w,hh,x,y,z,r=0)=>{const g=new T.PlaneGeometry(w,hh);const uv=g.attributes.uv;for(let i=0;i<4;i++)uv.setXY(i,(uv.getX(i)*w+x-w/2)/6,(uv.getY(i)*hh+y-hh/2)/6);const q=new T.Mesh(g,M(0xffffff,{map:paperT}));q.position.set(x,y,z);q.rotation.y=r;q.receiveShadow=true;V.add(q);return q};
 W1(2.8,12,-8.6,6,-8);W1(12.8,12,3.6,6,-8);W1(4.4,.7,-5,.35,-8);W1(4.4,7.7,-5,8.15,-8);
 const sd=(w,x,z,r)=>{const m=paperT.clone();m.repeat.set(w/6,2);m.needsUpdate=true;const q=pl(w,12,M(0xffffff,{map:m}),x,6,z,0,r);V.add(q)};sd(18,-10,1,Math.PI/2);sd(18,10,1,-Math.PI/2);sd(20,0,10,Math.PI);
 V.add(pl(20,18,M(0x6a7a76),0,12,1,Math.PI/2));
 const tr=M(0xe6e0cc);V.add(box(12.8,.6,.2,tr,3.6,.3,-7.9,.03),box(2.8,.6,.2,tr,-8.6,.3,-7.9,.03));
 // duct behind the vent
 const d=M(0x5a6763);V.add(box(4.6,.2,9,d,-5,.6,-12.6,0),box(4.6,.2,9,d,-5,4.4,-12.6,0),box(.2,4,9,d,-7.3,2.5,-12.6,0),box(.2,4,9,d,-2.7,2.5,-12.6,0),box(4.6,4,.2,M(0x050807),-5,2.5,-17,0));
 // window with moon on the right part of the back wall
 V.add(vwin);const fr=M(0xe6e0cc);[[4.1,.3,0,2],[4.1,.3,0,-2],[.3,4.2,1.9,0],[.3,4.2,-1.9,0],[.14,3.8,0,0],[3.6,.14,0,0]].forEach(a=>V.add(box(a[0],a[1],.3,fr,1.4+a[2],8.4+a[3],-7.85,.03)));
 // bed: long side to the room, head on the right
 const wd=M(0x7a4d2c);V.add(box(.4,5.2,3.7,wd,7.5,2.6,-5.7,.08),box(.4,3.8,3.7,wd,-.7,1.9,-5.7,.08),box(8.2,.5,.3,wd,3.4,2.45,-4.0,.05),box(8.2,.5,.3,wd,3.4,2.45,-7.4,.05),box(8,.7,3.3,M(0xe9e4d4),3.4,2.85,-5.7,.15),box(1.7,.5,2.5,M(0xf6f2ea),6.3,3.35,-5.7,.2));
 // rug, dresser, toys, poster
 V.add(box(9,.06,5,M(0xc9564a),1.5,.05,.2,.02),box(8.2,.06,4.2,M(0xe8c77a),1.5,.08,.2,.02));
 V.add(box(3,4,1.8,M(0x8a6a44),-8.6,2,3,.05));for(let i=0;i<3;i++)V.add(box(.1,1,1.5,M(0xa8845a),-7.05,.8+i*1.2,3,.03));
 V.add(pl(2.6,3.4,M(0xffffff,{map:ctex(256,340,g=>{g.fillStyle='#1f2f66';g.fillRect(0,0,256,340);g.fillStyle='#ffd23f';g.beginPath();g.arc(190,70,34,0,7);g.fill();g.fillStyle='#f4f4f0';g.beginPath();g.moveTo(128,80);g.quadraticCurveTo(176,140,160,240);g.lineTo(96,240);g.quadraticCurveTo(80,140,128,80);g.fill();g.fillStyle='#e0452f';g.fillRect(74,210,26,54);g.fillRect(156,210,26,54);g.fillStyle='#3f8fd0';g.beginPath();g.arc(128,160,18,0,7);g.fill();g.fillStyle='#ff9a2e';g.beginPath();g.moveTo(104,244);g.lineTo(128,310);g.lineTo(152,244);g.fill()})}),-5,7.6,-7.93));
 [[.9,0xe0452f,-1.6,-1.2],[.8,0x3f8fd0,-.7,-.7],[.8,0xffd23f,-1.2,-.4]].forEach((a,i)=>V.add(box(a[0],a[0],a[0],M(a[1]),a[2]-2.5,a[0]/2,a[3]+2.5,.08)));
 // door on the front wall
 V.add(box(3.4,7.2,.2,M(0x8a5a38),-7.6,3.6,9.85,.04))}
const cover=new T.Group();{const m=M(0xd4d6cc);for(const y of[-1.95,1.95])cover.add(box(4.9,.4,.2,m,0,y,0,.05));for(const x of[-2.3,2.3])cover.add(box(.4,4.2,.2,m,x,0,0,.05));[[-1.5,0],[-1.05,.0],[-.62,-.05],[.98,.05],[1.28,.02],[1.6,0]].forEach(a=>{const b=box(4.4,.13,.24,m,0,a[0],0,.03);b.rotation.z=a[1];cover.add(b)});for(const x of[-2.3,2.3])for(const y of[-1.95,1.95])cover.add(box(.14,.14,.1,M(0x777a72),x,y,.12,.05))}V.add(cover);
const fing=new T.Group();{const m=M(0x7d9474),n=M(0x20281f);for(const s of[-1,1])for(let i=0;i<4;i++){const x=s*(1.05+i*.27),y=-.62;fing.add(box(.2,.62,.2,m,x,y+.02-i*.03,.22,.06),box(.2,.22,.42,m,x,y+.26-i*.03,.06,.06),box(.14,.2,.1,n,x,y-.32-i*.03,.27,.03))}}cover.add(fing);
const coverOn=()=>{cover.position.set(-5,2.5,-7.85);cover.rotation.set(0,0,0)},coverOff=()=>{cover.position.set(-4.6,.22,-4.6);cover.rotation.set(-Math.PI/2+.05,0,.35)};
const quilt=box(4.2,.75,3.45,M(0x3d62b0),1.7,3.4,-5.7,.25);V.add(quilt);const qs=[-1.2,0,1.2].map(k=>{const b=box(4.24,.1,.35,M(0xf2c14a),1.7,3.76,-5.7+k,.03);V.add(b);return b});
const bag=box(4.2,1.15,2.5,M(0x4b3f8f),-.4,.6,.2,.4);V.add(bag);const bagP=box(1.5,.4,2.2,M(0xf6f2ea),3.7,.32,.2,.18);V.add(bagP);
const vh=new T.HemisphereLight(0x9fd0c0,0x2a2a20,1);V.add(vh);
const moonL=new T.DirectionalLight(0x9fd8ff,1.4);moonL.position.set(-5,11,9);moonL.target.position.set(0,0,-4);moonL.castShadow=true;moonL.shadow.mapSize.set(2048,2048);moonL.shadow.normalBias=.05;Object.assign(moonL.shadow.camera,{left:-13,right:13,top:13,bottom:-13});V.add(moonL,moonL.target);
const night=new T.PointLight(0xff9a40,12,16,1);night.position.set(8.8,5.2,-3);V.add(night);
const ventL=new T.PointLight(0xa8ff9a,0,12,1);ventL.position.set(-5,2.6,-7);V.add(ventL);
const vf=new T.PointLight(0xdff2ff,0,12,1);V.add(vf);
const ivy=ORD(mkIvy()),milo=ORD(mkMilo()),hm=ORD(mkHum());V.add(ivy.G,milo.G,hm.G);
// ========== INSIDE THE DUCT (square tunnel along z, camera at the front)
const DU=new T.Scene();DU.background=new T.Color(0x020403);DU.fog=new T.Fog(0x030806,9,26);
const metal=ctex(256,256,g=>{g.fillStyle='#8b9a94';g.fillRect(0,0,256,256);for(let i=0;i<260;i++){g.fillStyle=`rgba(${rnd()>.5?255:0},${rnd()>.5?255:0},200,.05)`;g.fillRect(rnd()*256,0,2,256)}g.fillStyle='#4a5651';g.fillRect(0,0,256,14);g.fillStyle='#c4d0ca';g.fillRect(0,14,256,5);g.fillStyle='#4f5b56';for(let i=0;i<5;i++){g.beginPath();g.arc(28+i*50,32,6,0,7);g.fill()}});metal.wrapS=metal.wrapT=T.RepeatWrapping;metal.repeat.set(1,8);
for(const[x,y,rx,ry,rz]of[[0,0,-Math.PI/2,0,0],[0,4.4,Math.PI/2,0,0]])DU.add(pl(4.6,32,M(0xffffff,{map:metal}),x,y,-12,rx,ry));
for(const s of[-1,1]){const q=pl(4.4,32,M(0xffffff,{map:metal}),s*2.3,2.2,-12);q.rotation.set(-Math.PI/2,0,0);q.rotation.order='ZXY';q.rotation.set(-Math.PI/2,-s*Math.PI/2,0,'ZXY');q.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,s,0),new T.Vector3(0,0,-1),new T.Vector3(-s,0,0)));DU.add(q)}
DU.add(new T.HemisphereLight(0x8fd0b0,0x101814,.5));const dl1=new T.PointLight(0xb8ffb0,14,18,1);dl1.position.set(0,3.8,-6);DU.add(dl1);const dl2=new T.PointLight(0xd8fff0,5,9,1);dl2.position.set(0,2.6,1.5);DU.add(dl2);
const hd2=ORD(mkHum());DU.add(hd2.G);
// ========== GRANDMA'S STREET
const X=new T.Scene();X.background=new T.Color(0x101a3a);X.fog=new T.Fog(0x141f44,30,80);
{const gr=ctex(256,256,g=>{g.fillStyle='#2c5a44';g.fillRect(0,0,256,256);for(let i=0;i<500;i++){g.fillStyle=rnd()>.5?'#376b52':'#244a38';g.fillRect(rnd()*256,rnd()*256,6,6)}});gr.wrapS=gr.wrapT=T.RepeatWrapping;gr.repeat.set(14,14);
 X.add(pl(140,120,M(0xffffff,{map:gr}),0,0,-10,-Math.PI/2),pl(3.6,40,M(0xa39a88),0,.03,2,-Math.PI/2));
 const wl=M(0xd8c8a8),rf=M(0x7a3b34),tr=M(0xf3eee0);X.add(box(13,7,9,wl,0,3.5,-19,.05));
 for(const s of[-1,1]){const r=box(9.2,.5,10.4,rf,s*3.6,9.1,-19,.05);r.rotation.z=-s*.62;X.add(r)}
 const gs=new T.Shape();gs.moveTo(-6.5,0);gs.lineTo(6.5,0);gs.lineTo(0,4.7);const gm=new T.Mesh(new T.ShapeGeometry(gs),wl);gm.position.set(0,7,-14.48);X.add(gm);
 X.add(box(2.6,5.6,.3,M(0x3f7a6c),0,2.8,-14.4,.04),box(3.2,.3,.4,tr,0,5.75,-14.35,.03),box(.3,5.7,.4,tr,-1.45,2.8,-14.35,.03),box(.3,5.7,.4,tr,1.45,2.8,-14.35,.03),box(5,.4,3,M(0x8f8778),0,.2,-13,.04));
 for(const x of[-4.1,4.1]){X.add(pl(2.4,2.8,BM(0xe8a040),x,3.9,-14.42));for(const a of[[2.8,.25,0,1.45],[2.8,.25,0,-1.45],[.25,3,1.3,0],[.25,3,-1.3,0],[.12,2.8,0,0],[2.4,.12,0,0]])X.add(box(a[0],a[1],.2,tr,x+a[2],3.9+a[3],-14.35,.02));const q=halo(0xffa040,4);q.position.set(x,3.9,-13.8);X.add(q)}
 const ph=halo(0xffc070,2.6);ph.position.set(0,6.7,-13.8);X.add(ph,box(.6,.7,.5,BM(0xffe3a8),0,6.7,-14.2,.1));
 for(const[x,z,s]of[[-11,-15,1.1],[11.5,-17,1.3],[-15,-26,1.6],[16,-28,1.6],[-9,-4,.8],[9.5,-6,.9]]){X.add(box(1*s,4*s,1*s,M(0x4a3324),x,2*s,z,.05),box(5*s,3*s,5*s,M(0x2a6248),x,5*s,z,.2),box(3.6*s,2.4*s,3.6*s,M(0x347556),x,7.4*s,z,.2))}
 for(let i=0;i<60;i++){const q=new T.Mesh(new T.PlaneGeometry(.4,.4),BM(0xffffff,{fog:false}));q.position.set(-45+rnd()*90,16+rnd()*40,-70);X.add(q)}
 const mo=new T.Mesh(new T.CircleGeometry(3.6,32),BM(0xf6f0d2,{fog:false}));mo.position.set(9,30,-68);X.add(mo);
 X.add(new T.HemisphereLight(0xc8cce8,0x3a4038,1.3));const m=new T.DirectionalLight(0xffeedd,1.2);m.position.set(8,16,12);X.add(m);const p=new T.PointLight(0xffb060,5,14,1);p.position.set(0,6,-10.5);X.add(p)}
const xi=ORD(mkIvy()),xm=ORD(mkMilo());const xh=ORD(mkHum());xh.G.scale.setScalar(1.2);X.add(xi.G,xm.G,xh.G);const xf=new T.PointLight(0xffe8d0,0,16,1),xg=new T.PointLight(0xa8ff9a,0,10,1);X.add(xf,xg);for(const[x,z,k]of[[-9,16,1.2],[8,20,1.4],[-14,26,1.6],[13,30,1.5],[-5,34,1.5],[4,38,1.7]])X.add(box(1*k,4*k,1*k,M(0x4a3324),x,2*k,z,.05),box(5*k,3*k,5*k,M(0x2a6248),x,5*k,z,.2),box(3.6*k,2.4*k,3.6*k,M(0x347556),x,7.4*k,z,.2));
// ========== GRANDMA'S KITCHEN (stove on the back wall z=-7, table in front)
const K=new T.Scene();const food=new T.Group();K.add(food);K.background=new T.Color(0x0a0806);
const kt=ctex(512,512,g=>{for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.fillStyle=(i+j)%2?'#e6d3ae':'#b5614a';g.fillRect(i*64,j*64,64,64)}});kt.wrapS=kt.wrapT=T.RepeatWrapping;kt.repeat.set(2.5,2.5);
const flowT=ctex(256,256,g=>{g.fillStyle='#e9c46a';g.fillRect(0,0,256,256);g.fillStyle='#f3d98f';for(let i=0;i<4;i++)g.fillRect(i*64,0,30,256);for(let i=0;i<4;i++)for(let j=0;j<4;j++){const x=i*64+47,y=j*64+(i%2?20:50);g.fillStyle='#d0654a';for(let a=0;a<5;a++){g.beginPath();g.arc(x+Math.cos(a*1.257)*6,y+Math.sin(a*1.257)*6,5,0,7);g.fill()}g.fillStyle='#fff3c0';g.beginPath();g.arc(x,y,4,0,7);g.fill()}});flowT.wrapS=flowT.wrapT=T.RepeatWrapping;flowT.repeat.set(4,2.4);
const kwin=pl(3.8,3.8,BM(0xffffff,{map:morn}),-4.6,7.4,-6.93);
{K.add(pl(20,18,M(0xffffff,{map:kt}),0,0,2,-Math.PI/2),pl(20,12,M(0xffffff,{map:flowT}),0,6,-7),pl(18,12,M(0xffffff,{map:flowT}),-10,6,2,0,Math.PI/2),pl(18,12,M(0xffffff,{map:flowT}),10,6,2,0,-Math.PI/2),pl(20,12,M(0xffffff,{map:flowT}),0,6,11,0,Math.PI),pl(20,18,M(0xd8cfb8),0,12,2,Math.PI/2),kwin);
 const fr=M(0xfaf4e2);[[4.3,.3,0,2],[4.3,.3,0,-2],[.3,4.2,2,0],[.3,4.2,-2,0],[.14,3.8,0,0],[3.8,.14,0,0]].forEach(a=>K.add(box(a[0],a[1],.3,fr,-4.6+a[2],7.4+a[3],-6.85,.03)));
 for(const s of[-1,1])K.add(box(1.0,4.6,.2,M(0xd0654a),-4.6+s*2.3,7.5,-6.6,.08));
 const cb=M(0x6fa39a),ct=M(0xe8dcc0),kn=M(0xe0b040);K.add(box(7.6,3.4,2.4,cb,-5.6,1.7,-5.8,.05),box(7.8,.3,2.6,ct,-5.6,3.5,-5.75,.05),box(3,3.4,2.4,cb,3.5,1.7,-5.8,.05),box(3.2,.3,2.6,ct,3.5,3.5,-5.75,.05));
 for(const x of[-8.2,-5.9,-3.6,3.5]){K.add(box(1.9,2.4,.1,M(0x82b8ae),x,1.7,-4.58,.04),box(.18,.18,.14,kn,x+.6,2.2,-4.5,.06))}
 K.add(box(3,3,1.6,cb,3.6,9.2,-6.2,.05),box(1.3,2.5,.1,M(0x82b8ae),2.9,9.2,-5.36,.04),box(1.3,2.5,.1,M(0x82b8ae),4.3,9.2,-5.36,.04));
 // stove, pan, hood
 const st=M(0xf2efe6),bk=M(0x2a2a2e);K.add(box(3.4,3.5,2.5,st,.1,1.75,-5.75,.06),box(2.6,1.7,.1,bk,.1,1.6,-4.47,.05),box(2.8,.16,.2,M(0xb8b8b8),.1,2.75,-4.4,.05),box(3.4,.12,2.5,bk,.1,3.56,-5.75,.03),box(3.4,1.1,.3,st,.1,4.1,-6.8,.05));for(const x of[-1,-.3,.4,1.1])K.add(box(.28,.28,.16,bk,x,4.2,-6.6,.08));
 K.add(box(1.7,.22,1.5,bk,.1,3.75,-5.3,.1),box(.95,.12,.95,M(0xe0a050),.1,3.9,-5.3,.05));
 // fridge
 K.add(box(3.4,8.2,2.8,M(0xf0b8a0),7.6,4.1,-5.5,.15),box(.2,2,.2,M(0xd8d8d8),6.3,5,-4,.05),box(3.2,.08,.1,M(0xb88a78),7.6,6.2,-4.08,0));
 // table + pancakes
 food.add(box(7.4,.3,3.4,M(0xa06a3c),0,3.0,1.6,.06));for(const x of[-3.3,3.3])for(const z of[.3,2.9])food.add(box(.3,2.9,.3,M(0x7a4d2c),x,1.45,z,.03));
 for(const x of[-1.5,1.5]){food.add(box(1.7,.1,1.5,M(0xffffff),x,3.2,1.2,.05));for(let i=0;i<4;i++)food.add(box(1.15,.17,1.1,M(i%2?0xc98238:0xe0a050),x+(i%2)*.05,3.33+i*.17,1.2,.07));food.add(box(.3,.14,.3,M(0xffe680),x,4.03,1.2,.04))}
 food.add(box(.5,.9,.5,M(0x8a3f1e),2.9,3.6,.7,.1),box(.28,.22,.28,M(0xf2efe6),2.9,4.12,.7,.05));
 for(const x of[-1.3,1.3])food.add(box(2,.25,1.8,M(0x7a4d2c),x,1.75,4.3,.05),box(2,2.2,.25,M(0x7a4d2c),x,3.0,5.3,.05),box(1.8,1.7,1.6,M(0x7a4d2c),x,.85,4.3,.05))}
const kh=new T.HemisphereLight(0xfff0d8,0x6a4a38,1);K.add(kh);const ks=new T.DirectionalLight(0xffd8a0,1.6);ks.position.set(-7,12,7);ks.target.position.set(0,2,-3);ks.castShadow=true;ks.shadow.mapSize.set(2048,2048);ks.shadow.normalBias=.05;Object.assign(ks.shadow.camera,{left:-13,right:13,top:13,bottom:-13});K.add(ks,ks.target);
const kf=new T.PointLight(0xfff0e0,0,14,1);K.add(kf);const ky=new T.PointLight(0xc8ff9a,0,14,1);K.add(ky);
const torch=new T.SpotLight(0xfff6d8,0,40,.3,.45,.7);K.add(torch,torch.target);
const flash=box(.35,.35,1.1,M(0x222226),0,0,0,.1);K.add(flash);
const ki=ORD(mkIvy()),km=ORD(mkMilo()),gr=ORD(mkGran());glasses(gr);K.add(ki.G,km.G,gr.G);
// ---------- 2D: the song
const PIT=[0,2,4,3,2,1,-1,0],CO=['#8df0a0','#7fe6c0','#7fd6ee','#8fc0ff','#a8b0ff','#c8a0ff','#f0a0e0'];
function song(t,on,o2={}){const y0=o2.y??235,H0=300,ap=pop(t,o2.t0??on[0]-.2,.2);scaled(540,y0+H0/2,ap,()=>{o.save();rr(70,y0,940,H0,46,'rgba(6,14,12,.86)');o.lineWidth=6;o.strokeStyle=o2.red?'#ff3b30':'#7fe6a0';o.stroke();
 o.strokeStyle='rgba(160,230,190,.22)';o.lineWidth=3;for(let i=0;i<5;i++){o.beginPath();o.moveTo(105,y0+62+i*44);o.lineTo(975,y0+62+i*44);o.stroke()}
 for(let i=0;i<8;i++){const x=142+i*114,y=y0+192-PIT[i]*27;
  if(i<7){const q=on[i],lit=t>=q;if(!lit){o.globalAlpha=.22;o.fillStyle='#fff';o.beginPath();o.arc(x,y,30,0,7);o.fill();o.globalAlpha=1;continue}
   const k=1+.55*Math.exp(-(t-q)*7);o.shadowColor=CO[i];o.shadowBlur=30*Math.exp(-(t-q)*3)+8;o.fillStyle=CO[i];o.beginPath();o.arc(x,y-Math.exp(-(t-q)*8)*14,36*k,0,7);o.fill();o.shadowBlur=0;F(38);tx(String(i+1),x,y+13-Math.exp(-(t-q)*8)*14,'#0a1410','center')}
  else{const w=t>on[6]+.3,p=w?1+.16*Math.sin((t-on[6])*9):1,f=o2.fill&&t>=o2.fill;if(f){const e=Math.exp(-(t-o2.fill)*4);o.shadowColor='#ff3b30';o.shadowBlur=60;o.fillStyle='#ff3b30';o.beginPath();o.arc(x,y,44+40*e,0,7);o.fill();o.shadowBlur=0;F(44);tx('8',x,y+16,'#fff','center')}
   else{o.setLineDash([13,10]);o.lineDashOffset=-t*30;o.strokeStyle=w?'#ff5a4e':'rgba(255,255,255,.5)';o.lineWidth=6;o.beginPath();o.arc(x,y,40*p,0,7);o.stroke();o.setLineDash([]);F(54*p);tx('?',x,y+19*p,w?'#ff5a4e':'rgba(255,255,255,.5)','center')}}}
 o.restore()})}
const nt=(x,y,s,a,c)=>{o.save();o.globalAlpha=a;o.translate(x,y);o.scale(s,s);o.rotate(.1);o.fillStyle=c;o.strokeStyle='#0a1410';o.lineWidth=5;o.beginPath();o.ellipse(0,0,24,18,-.4,0,7);o.stroke();o.fill();o.fillRect(17,-86,9,84);o.beginPath();o.moveTo(26,-86);o.quadraticCurveTo(56,-70,46,-36);o.quadraticCurveTo(46,-58,26,-60);o.fill();o.restore()};
const floaty=(t,x,y,n=4,sp=.6)=>{for(let i=0;i<n;i++){const k=(t*sp+i/n)%1;nt(x+Math.sin(k*5+i*2)*60+(i-n/2)*40,y-k*330,1.1+k*.4,Math.sin(k*Math.PI),CO[(i*2)%7])}};
const run=(s,t,f=11)=>{const a=Math.sin(t*f);s.lL.rotation.x=a*.95;s.lR.rotation.x=-a*.95;return Math.abs(Math.cos(t*f))*.28};
const carry=(iv,mi,t)=>{iv.aL.rotation.set(-1.25,0,-.25);iv.aR.rotation.set(-1.25,0,.25)};
// Ivy leaning over the bed with her hand on Milo's mouth
const MB=[2.75,3.45,-5.7];
const miloBed=(f='sleep')=>{lie(milo,MB[0],MB[1],MB[2]);milo.face(f)};
const ivyBag=(f)=>{lie(ivy,-.9,.75,.2);ivy.face(f)};
const _v=new T.Vector3(),_q=new T.Vector3(),DN=new T.Vector3(0,-1,0);
const mouthOf=(s,y=.05,z=1.0)=>{s.G.updateMatrixWorld(true);return s.head.localToWorld(new T.Vector3(0,y,z))};
const armTo=(s,arm,w,k=1)=>{s.G.updateMatrixWorld(true);_v.copy(w);s.G.worldToLocal(_v).sub(arm.position);const L=_v.length();_v.normalize();const q=new T.Quaternion().setFromUnitVectors(DN,_v);arm.quaternion.slerp(q,k);arm.scale.set(mix(1,.6,k),mix(1,Math.max(.6,(L+.05)/1.95),k),mix(1,.6,k))};
const reach=(k)=>{ivy.G.position.set(6.4,-.35,mix(-1.2,-2.75,k));ivy.G.rotation.set(.12*k,Math.PI,0);armTo(ivy,ivy.aR,mouthOf(milo),k);ivy.head.rotation.x=.25*k};
const i0=t=>t*7;
window.frame=t=>{let sc=V,blur=0,black=0;const post=[];
 [ivy,milo,hm,hd2,xi,xm,ki,km,gr].forEach(s=>{idle(s,t);s.G.visible=true;if(s!==hm&&s!==hd2){s.aL.scale.set(1,1,1);s.aR.scale.set(1,1,1);s.aR.position.x=-1.47}});hm.G.visible=false;hm.G.scale.setScalar(1);coverOn();quilt.visible=true;qs.forEach(q=>q.visible=true);bag.visible=bagP.visible=true;milo.G.scale.setScalar(.72);
 vwin.material.map=sky;vh.intensity=1;vh.color.set(0x9fd0c0);moonL.intensity=1.5;moonL.color.set(0x9fd8ff);night.intensity=12;ventL.intensity=0;ventL.color.set(0xa8ff9a);ventL.position.set(-5,2.6,-6.6);vf.intensity=0;vf.color.set(0xdff2ff);vf.distance=12;kf.intensity=0;ky.intensity=0;torch.intensity=0;flash.visible=false;
 miloBed();ivyBag('nervous');
 fing.visible=false;hm.aR.visible=true;const inVent=(f,gl=.45,z=-9.2)=>{hm.G.visible=true;hm.face(f,gl);hm.G.position.set(-5,-2.05,z);hm.head.rotation.z=Math.sin(t*1.7)*.09;hm.aL.rotation.set(0,0,0);hm.aR.rotation.set(0,0,0);fing.visible=true;fing.children.forEach(q=>{q.userData.y??=q.position.y;q.position.y=q.userData.y});const w=Math.floor(i0(t));fing.children.forEach((q,i)=>{if(Math.floor(i/3)==w%8)q.position.y+=.1});ventL.intensity=3.4;ventL.position.set(-5,1.1,-7.2)};
 if(t<A('a2')){ // HOOK: the face behind the vent, humming
  const H1=HUM.a+1.45;
  if(t<H1){inVent(t<.42?'finish':'hum',.5);hm.head.rotation.z=Math.sin(t*2.6)*.13;const c=E('a1')+.1;
   if(t<c){const k=t/c;look(mix(-3.9,-4.7,k),mix(3.1,2.7,k),mix(-1.2,-3.6,sm(0,1,k)),-5,2.25,-8.4,mix(50,46,k),mix(.06,-.02,k))}
   else{const k=(t-c)/(H1-c);look(mix(-5.6,-5.2,k),2.5,mix(-3.6,-4.1,k),-5,2.95,-9,mix(50,46,k),-.05)}}
  else{ivyBag('scared');vf.position.set(1.2,4.6,.2);vf.intensity=2;const k=(t-H1)/(A('a2')-H1);look(mix(-1.2,-.7,k),mix(5.6,5.2,k),mix(1.4,1.1,k),3.3,1.5,.2,mix(50,46,k),.04)}
  if(t>HUM.a-.2)post.push(()=>song(t,seq(HUM.a)));
 }else if(t<A('b1')){ // inside the duct
  sc=DU;const k=(t-A('a2'))/(A('b1')-A('a2'));hd2.G.scale.setScalar(1.05);prone(hd2,0,.85,mix(-13,-4.6,k)-Math.abs(Math.sin(t*4))*.2,t,8);hd2.head.rotation.z=Math.sin(t*4)*.12;
  hd2.face(t<E('a3')-.75?'hum':'finish',.45);dl1.position.set(0,3.9,mix(-9,-1.5,k));
  const c=A('a3');if(t<c){look(.5,2.9,mix(6.2,5,k*2),0,1.9,-10,52,.05)}else{const q=(t-c)/(A('b1')-c);look(mix(-.7,-.2,q),2.2,mix(6.2,5.4,q),0,1.75,-4,mix(48,44,q),-.05)}
  if(t<c-.05){const s0=A('a2')-9;post.push(()=>song(t,seq(s0),{t0:A('a2')-.1}))}
 }else if(t<A('b2')){ // Milo hums all day / in his sleep
  const c=A('b1')+2.0;
  if(t<c){vwin.material.map=morn;vh.intensity=1.5;vh.color.set(0xfff4dc);moonL.intensity=2.4;moonL.color.set(0xffe6b8);ivy.G.visible=false;bag.visible=bagP.visible=false;quilt.visible=false;qs.forEach(q=>q.visible=false);const j=Math.abs(Math.sin(t*5.4));milo.G.rotation.set(0,-.25+Math.sin(t*2.7)*.3,0);milo.G.position.set(3.4,3.2+j*1.3,-5.6);milo.face('happyhum');milo.aL.rotation.set(-2.2*j,0,.5+j);milo.aR.rotation.set(-2.2*j,0,-.5-j);milo.head.rotation.set(0,0,Math.sin(t*5.4)*.12);
   const k=(t-A('b1'))/2;look(mix(1.6,2.4,k),5.8,mix(4.2,3.4,k),3.4,5.3,-5.6,50);post.push(()=>{floaty(t,190,900,3,.8);floaty(t+.4,890,900,3,.8)})}
  else{milo.face('sleephum');milo.head.rotation.z=Math.sin(t*2)*.05;vf.position.set(3.4,7.2,-4.6);vf.intensity=1.4;const k=(t-c)/(A('b2')-c);look(mix(-.6,-.1,k),mix(8.2,7.9,k),mix(-4.4,-4.9,k),5.6,3.9,-5.7,mix(46,42,k));post.push(()=>floaty(t,870,800,4,.6))}
 }else if(t<A('c1')){ // wide: Ivy on his floor
  const k=(t-A('b2'))/(A('c1')-A('b2'));ivy.face(natural(t)?'shut':'calm');vf.position.set(0,8,4);vf.intensity=1.5;vf.distance=20;if(t<A('b2')+1.5){inVent('hum',.75,-10.2);fing.visible=false;ventL.intensity=.7;vf.position.set(0,8,4);vf.intensity=1.5;vf.distance=20}if(t<A('b2')+1.5)look(mix(-1.5,-.2,k),8.6,mix(9.4,8.4,k),.6,2.9,-3.4,mix(68,62,k));else{vf.position.set(1.2,4.8,.2);vf.intensity=1.6;look(mix(-1.0,-.6,k),5.4,mix(-1.0,-.6,k),3.2,1.5,.1,48)}
 }else if(t<A('c2')){ // it starts
  const c1=HUM.b+.95,c2=HUM.b+2.0;
  if(t<c1){inVent('hum',.32,-9.6);const k=(t-A('c1'))/(c1-A('c1'));look(mix(-1.6,-3.2,k),mix(4.4,3.6,k),mix(5.4,1.0,k),-4.8,3.0,-8,mix(56,50,k))}
  else if(t<c2){ivyBag('scared');ivy.head.rotation.y=.25*sm(c1,c2,t);vf.position.set(1.2,4.6,.2);vf.intensity=2;const k=(t-c1)/(c2-c1);look(mix(-.4,-.1,k),5.2,mix(-.9,-.6,k),3.3,1.5,.2,46,-.04)}
  else{inVent('hum',.5);const k=(t-c2)/(A('c2')-c2);look(mix(-5.6,-5.1,k),2.7,mix(-3.2,-3.8,k),-5,2.75,-9,mix(50,46,k),.04)}
  if(t>HUM.b-.2)post.push(()=>song(t,seq(HUM.b)));
 }else if(t<A('c3')){ // quiet. fingers on the slats, eyes waiting
  inVent('stare',.4);hm.face('hum',.55);hm.head.rotation.z=mix(0,.22,sm(A('c2')+.5,A('c3')-.3,t));const k=sm(A('c2'),A('c3'),t);look(-4.95,2.7,mix(-3.0,-3.8,k),-5,2.95,-9,mix(50,46,k));post.push(()=>song(t,seq(HUM.b)));
 }else if(t<A('d1')){ // Milo starts to hum, she counts
  const c=E('c3')-.55;
  if(t<A('c3')+1.05){ivyBag('nervous');ivy.head.rotation.y=-.5*sm(A('c3')+.2,A('c3')+.7,t);vf.position.set(1.2,4.6,.2);vf.intensity=2;const k=(t-A('c3'))/1.05;look(mix(-.5,-.2,k),5.2,1.0,3.3,1.5,.2,46,.03)}
  else if(t>=MILO[1]-.03&&t<MILO[3]-.05){cover.rotation.z=-.62;cover.position.set(-3.6,1.5,-7.7);ventL.position.set(-5,3.6,-6.4);ventL.intensity=5;ventL.color.set(0xd8fff0);const k=(t-MILO[1])/.8;look(mix(-3.6,-4.2,k),3.6,mix(-.6,-1.8,k),-4.9,2.9,-8,mix(56,52,k),.05)}
  else if(t<A('n5')-.05){const q=MILO.some(m=>t>=m&&t<m+.33);milo.face(q||t<MILO[0]?'sleephum':'sleep');vf.position.set(3.4,7.2,-4.6);vf.intensity=1.6;const k=(t-A('c3')-1.05)/(A('n5')-A('c3')-1.05);look(mix(-.4,.7,k),mix(8.2,7.6,k),mix(-4.4,-5.0,k),5.6,4.1,-5.7,mix(48,44,k))}
  else if(t<A('n6')-.03){const k=sm(A('n5'),A('n6'),t);milo.face('sleephum');bag.position.z=.2;ivy.G.position.set(mix(2.5,4.6,k),mix(-.6,0,k),mix(1,-.6,k));ivy.G.rotation.set(.2,Math.PI*.86,0);ivy.face('scared');vf.position.set(5,7,-7);vf.intensity=2;ivy.aL.rotation.x=ivy.aR.rotation.x=-1.0;look(7.4,6.2,-8.6,mix(3,5,k),4.2,-.6,56)}
  else if(t<A('n7')-.03){milo.face('sleephum');vf.position.set(3.4,7.2,-4.6);vf.intensity=1.6;const k=(t-A('n6'))/.65;look(1.6,6.9,-5.0,5.7,4.1,-5.7,mix(42,38,k),.05)}
  else{const k=sm(A('n7')-.05,A('d1')-.1,t);milo.face('sleephum');reach(mix(.2,1,k));ivy.face('scared');vf.position.set(4.6,8,-6);vf.intensity=2;look(1.0,8.2,-6.6,5.9,4.4,-4.4,56,-.04)}
  if(t>MILO[0]-.25)post.push(()=>song(t,MILO));
 }else if(t<A('d3')){ // hand over his mouth; the humming goes on
  reach(1);const cv=A('d2')-.05,two=E('d2')+.1;const e=t>HUM.e+.45;ivy.face(e?'scared':'nervous');milo.face(t<A('d1')+.75?'sleep':'scared');vf.position.set(4.6,8,-6);vf.intensity=2;
  if(t<cv){const k=sm(A('d1'),cv,t);look(mix(1.4,2.0,k),mix(8.0,7.6,k),-5.7,5.7,4.1,-5.3,mix(48,43,k))}
  else if(t<two){const k=(t-cv)/(two-cv);ivy.head.rotation.x=-.12;ivy.head.rotation.y=Math.sin(t*5)*.08;look(mix(4.0,4.4,k),7.0,mix(-11,-10.6,k),6.0,4.2,-3.2,mix(48,45,k))}
  else{const k=sm(two,A('d3'),t);ivy.head.rotation.x=-.12;ivy.head.rotation.y=.55*sm(two+.2,two+.7,t);look(mix(4.4,4.7,k),7.0,mix(-10.6,-9.9,k),6.0,4.3,-3.2,mix(45,43,k),.05)}
  post.push(()=>song(t,seq(HUM.e),{t0:MILO[0]-.25,red:1}));if(t<HUM.e)post.pop(),post.push(()=>song(t,MILO));
 }else if(t<A('e1')){ // it was under his bed
  coverOff();ivyBag('scared');ivy.G.visible=false;bag.visible=bagP.visible=false;const c=A('d3')+.95;night.intensity=7;hm.G.visible=true;
  if(t<c){hm.G.visible=false;const k=(t-A('d3'))/.95;ventL.position.set(-5,5,-4);ventL.intensity=6;ventL.color.set(0xd8fff0);look(mix(-2.4,-3.0,k),5.4,mix(2.8,2.0,k),-4.8,1.9,-6.6,mix(56,52,k),-.04)}
  else{const m=A('m1');const r=sm(c,m,t),l=pop(t,m-.04,.25);prone(hm,4.2,.55,mix(-10.4,-9.7,r)+(t>m-.04?2.3*l:0),t,2);hm.head.rotation.z=mix(.5,.15,r);hm.face(t>m-.04?'finish':'hum',.55);ventL.position.set(4,1.6,-2.6);ventL.intensity=t>m?4:2.2*r+.6;ventL.color.set(0xc8ffb0);
   if(t<m-.04)look(mix(2.6,3.2,r),mix(2.6,1.6,r),mix(4.4,2.4,r),4.1,mix(1.9,1.4,r),-5.5,mix(52,44,r),.03);else{const k=(t-m)/(A('e1')-m);look(3.7,1.7,mix(2.0,1.4,k),4.2,1.45,-4,mix(48,44,k),-.07)}}
 }else if(t<A('e2')){ // run
  const c=A('e1')+1.35;
  const hands=(a,b)=>{a.G.updateMatrixWorld(true);b.G.updateMatrixWorld(true);const p=a.G.localToWorld(new T.Vector3(-1.75,2.3,.35)),q=b.G.localToWorld(new T.Vector3(1.8,3.2,.3));const m=p.add(q).multiplyScalar(.5);armTo(a,a.aR,m);armTo(b,b.aL,m);for(const q of[a.aR,b.aL])q.scale.x=q.scale.z=.97};
  if(t<c){coverOff();bag.visible=bagP.visible=false;const k=(t-A('e1'))/1.35,z=mix(-.6,4.2,k),b=run(ivy,t,12),b2=run(milo,t+.13,14);ivy.G.position.set(1.05,b,z);ivy.G.rotation.set(.1,0,0);ivy.face('scared');ivy.aL.rotation.x=-Math.sin(t*12)*.9;milo.G.position.set(-1.7,b2,z);milo.G.rotation.set(.1,0,0);milo.aR.rotation.x=Math.sin(t*14)*.9;milo.face('scared');hands(ivy,milo);vf.position.set(0,7,9);vf.intensity=3;vf.distance=18;
   hm.G.visible=true;hm.G.scale.setScalar(1.25);const b3=run(hm,t,10);hm.G.position.set(mix(3.9,3.7,k),b3-.3,mix(-3.8,-2.2,k));hm.G.rotation.set(.12,-.25,0);hm.aL.rotation.set(-1.1+Math.sin(t*10)*.2,0,.25);hm.aR.visible=false;hm.face('finish',.55);ventL.position.set(3.4,2,2);ventL.intensity=2.4;look(mix(-1.0,-.7,k),5.6,mix(8.8,13.2,k),mix(.3,.15,k),3.3,mix(-1,3,k),mix(62,58,k),.03)}
  else{sc=X;const c3=c+.8,k=(t-c)/(A('e2')-c),z=mix(5,-6.6,k);const b=run(xi,t,12),b2=run(xm,t+.13,14);xi.G.rotation.set(.12,Math.PI,0);xi.G.position.set(-1.3,b,z);xm.G.rotation.set(.12,Math.PI,0);xm.G.position.set(1.55,b2,z);xi.aL.rotation.x=-Math.sin(t*12)*.8;xm.aR.rotation.x=Math.sin(t*14)*.9;hands(xi,xm);xi.face('scared');xm.face('scared');
   xh.G.visible=t<c3;xh.face('finish',.7);const b4=run(xh,t,9);xh.G.position.set(.6,b4,z+8.5);xh.G.rotation.set(.1,Math.PI,0);xh.aL.rotation.set(-1.7,0,.2);xh.aR.rotation.set(-1.7,0,-.2);xf.position.set(0,5,z-4);xf.intensity=t<c3?4:0;xg.position.set(.6,2.5,z+5.5);xg.intensity=t<c3?5:0;
   if(t<c3){const q=(t-c)/.8;look(mix(-.9,-.4,q),5.3,z-9.4,.1,3.8,z,mix(56,54,q),-.03)}else{const q=(t-c3)/(A('e2')-c3);look(mix(.6,.2,q),mix(4.8,5.4,q),mix(10.5,6.5,q),0,4.7,-14,mix(56,52,q),.02)}}
 }else if(t<A('f1')){ // no vents. I checked
  sc=K;gr.G.visible=false;food.visible=false;kwin.material.color.set(0x24305a);kh.intensity=.75;kh.color.set(0xb8c4ff);ks.intensity=.5;ks.color.set(0xa8c0ff);
  const sw=t-A('e2');flash.visible=true;const c=A('e2')+1.75,cA=A('e2')+.95;
  if(t<cA){const k=sw/.95;ki.G.position.set(-1.05,0,-1.4);km.G.position.set(1.05,0,-1.2);ki.G.rotation.set(0,.12,0);km.G.rotation.set(0,-.12,0);ki.face('nervous');km.face('nervous');const a=mix(-.5,.5,sm(0,1,k));ki.head.rotation.y=a;km.head.rotation.y=a*.7;flash.visible=false;kf.position.set(0,6,5);kf.intensity=2.8;look(mix(-.3,.1,k),5.4,mix(6.4,5.8,k),-.15,3.9,-1.2,mix(60,57,k))}
  else if(t<c){ki.G.position.set(-2.2,0,-1.2);km.G.position.set(.3,0,-1.2);const u=sm(cA,c,t),a=mix(-1,1,u);ki.G.rotation.set(0,Math.PI-a*.3,0);km.G.rotation.set(0,Math.PI,0);ki.aR.rotation.set(-1.45,0,0);flash.position.set(-1.0,3.75,-3.1);flash.rotation.set(0,Math.PI-a*.3,0);torch.position.set(-1.0,3.9,-3.4);torch.target.position.set(mix(-3,2.6,u),mix(7.6,5.8,u),-7);torch.intensity=30;kf.position.set(-1,7,5);kf.intensity=2.4;look(mix(1.2,.6,u),6.8,mix(3.8,3.2,u),-.4,5.3,-7,58)}
  else{const k=(t-c)/(A('f1')-c);ki.G.position.set(-1,0,-1);ki.G.rotation.set(0,.1,0);ki.face('nervous');km.G.position.set(.95,.5,-.7);km.G.rotation.set(0,-.1,0);km.face('nervous');km.head.rotation.y=Math.sin(t*3)*.2;flash.visible=false;ki.head.rotation.x=Math.sin((t-c)*9)*.1*(t<c+.8?1:0);kf.position.set(0,6,4);kf.color.set(0xffe8c8);kf.intensity=3.2;look(mix(.5,.2,k),4.9,mix(6.2,5.4,k),-.2,3.95,-1,mix(56,53,k))}
 }else{ // KITCHEN, morning
  sc=K;kwin.material.color.set(0xffffff);kh.intensity=1.15;kh.color.set(0xfff0d8);ks.intensity=1.9;ks.color.set(0xffd8a0);kf.color.set(0xfff0e0);
  const sit=(s,x,k,y)=>{s.G.position.set(x,y,4.2);s.G.rotation.set(0,Math.PI,0);seat(s)};food.visible=true;km.aL.visible=true;sit(ki,-1.65,1,.0);sit(km,1.75,1,.95);
  gr.G.position.set(.1,0,-3.1);gr.G.rotation.set(0,Math.PI,0);gr.aR.rotation.set(-1.1+Math.sin(t*5)*.1,0,Math.sin(t*5)*.1);gr.aL.rotation.set(-.5,0,.1);gr.face('gwait');
  const dim=sm(A('f2')+.7,A('f3')+1,t);kh.intensity=mix(1.15,.5,dim);ks.intensity=mix(1.9,.45,dim);ks.color.lerpColors(new T.Color(0xffd8a0),new T.Color(0xb8ff9a),dim);kwin.material.color.setScalar(1-.65*dim);
  const turn=()=>sm(A('f3')+.1,A('f3')+1.75,t);
  if(t<A('f2')){const c=A('f1')+1.55;gr.head.rotation.z=Math.sin(t*4.4)*.09;gr.G.position.x=.1+Math.sin(t*2.2)*.12;
   if(t<c){const k=(t-A('f1'))/1.55;ki.face('calm');km.face('happyhum');km.face('calm');kf.position.set(0,6.5,-1);kf.intensity=2.4;look(mix(.4,.1,k),7.0,mix(-4.6,-4.0,k),0,3.7,3.4,mix(58,55,k));gr.G.visible=false}
   else{const k=(t-c)/(A('f2')-c);kf.position.set(0,8,3);kf.intensity=1.6;look(mix(.9,.2,k),mix(7.2,6.4,k),mix(10.4,6.2,sm(0,1,k)),0,4.7,-3,mix(54,48,k))}
   if(t>HUM.g-.2)post.push(()=>song(t,seq(HUM.g)));
  }else if(t<A('f2')+.8){gr.G.visible=false;ki.face('nervous');km.face('nervous');const k=(t-A('f2'))/.8;ki.G.position.x=-1.55;km.G.position.x=1.55;ki.aR.rotation.z=0;km.aL.rotation.z=0;kf.position.set(0,6.5,-1);kf.intensity=2.4;look(.1,6.0,mix(-4.4,-4.0,k),-.05,4.3,4,mix(56,54,k));post.push(()=>song(t,seq(HUM.g),{t0:-9,red:1}));
  }else if(t<A('g1')){ // head turns, body doesn't
   gr.aR.rotation.set(-1.1,0,0);const q=turn();gr.head.rotation.y=Math.PI*q;kf.position.set(.4,6.2,1.6);kf.intensity=mix(1.2,1.6,q);ky.position.set(0,2.6,.5);ky.intensity=3*q;gr.face('gwait',.3*q);ki.G.visible=km.G.visible=false;const s0=A('f3');
   if(t<s0){const k=(t-A('f2')-.8)/(s0-A('f2')-.8);look(mix(.5,.3,k),5.8,mix(4.6,3.9,k),.1,4.9,-3.1,mix(48,46,k))}else{const k=sm(s0,A('g1'),t);look(mix(-.6,0,k),5.5,mix(3.6,2.5,k),.1,4.75,-3.1,mix(46,42,k),mix(0,.05,k))}
   if(t<A('f3')-.05)post.push(()=>song(t,seq(HUM.g),{t0:-9,red:1}));
  }else if(t<A('h1')){ // the kids: her hand over his mouth again
   gr.G.visible=false;ki.G.position.set(-1.15,0,3.6);km.G.position.set(.95,.95,4.4);km.aL.visible=false;ki.G.rotation.y=Math.PI-.35;ki.head.rotation.y=.3;ki.aR.position.x=-1.18;armTo(ki,ki.aR,mouthOf(km));ki.face('scared');km.face('scared');const k=(t-A('g1'))/(A('h1')-A('g1'));kf.position.set(0,6,-1);kf.intensity=2.6;look(mix(.3,.1,k),5.9,mix(-3.0,-2.6,k),-.2,4.2,4,mix(54,52,k))
  }else{ // you heard it too
   gr.aR.rotation.set(-1.1,0,0);ki.G.visible=km.G.visible=false;gr.head.rotation.y=Math.PI;ky.position.set(0,2.8,.5);ky.intensity=3.4;kf.position.set(.4,6,1.5);kf.intensity=1.6;const g2=A('h2')+1.72;
   if(t<g2){const k=(t-A('h1'))/(g2-A('h1'));gr.face('gwait',.35);gr.head.rotation.z=mix(0,.3,sm(A('h1')+.2,A('h2'),t));look(mix(.5,.1,k),5.3,mix(3.2,2.2,k),.1,4.75,-3.1,mix(46,41,k));if(t>A('h2')-.15)post.push(()=>song(t,seq(A('h2')-9),{t0:A('h2')-.1,red:1,fill:A('h2')+.62}))}
   else if(t<END.t){const k=(t-g2)/(END.t-g2);gr.face('gfinish',.4);gr.head.rotation.z=-.12;look(.1,5.2,mix(2.2,1.7,k),.1,4.45,-3.1,40,-.05)}
   else{sc=V;ivy.G.visible=milo.G.visible=false;inVent('finish',.6);const k=sm(END.t,TL.total,t);look(mix(-4.5,-5,k),2.8,mix(-1.8,-2.3,k),-5,1.8,-8.6,mix(60,57,k),.04);post.push(()=>dark(.6*sm(END.t,END.t+.3,t)));if(t>END.t+.55)post.push(()=>song(t,seq(END.t+.75),{red:1}))}
  }}
 if([A('m1'),A('h2')+1.72].some(q=>t>=q&&t<q+.4)){cam.position.x+=.08*(h(t*60)-.5);cam.position.y+=.08*(h(t*61)-.5)}
