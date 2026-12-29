// Shared engine: avatars, faces, three sets (house S, bedroom B, hallway Q), phone/list/toast overlays, captions. See README.md
import * as T from 'three'; import {RoundedBoxGeometry as RB} from 'rb';
const W=1080,H=1920,o=document.getElementById('o').getContext('2d');
const TL=await (await fetch('tl.json')).json(); const at=Object.fromEntries(TL.lines.map(l=>[l.id,l]));
await Promise.all(['900 40px Montserrat','700 40px Montserrat','600 40px Montserrat'].map(f=>document.fonts.load(f)));
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.5;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k;
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;const h=n=>{let x=Math.sin(n*127.1)*43758.5;return x-Math.floor(x)};
const M=(c,e)=>new T.MeshLambertMaterial({color:c,...(e||{})});
const box=(w,hh,d,m,x=0,y=0,z=0,r=.06)=>{const g=r?new RB(w,hh,d,2,Math.min(r,w/2.1,hh/2.1,d/2.1)):new T.BoxGeometry(w,hh,d);const q=new T.Mesh(g,m);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;return q};
function ctex(w,hh,f){const c=document.createElement('canvas');c.width=w;c.height=hh;f(c.getContext('2d'),w,hh);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
// faces
const faces={};function face(k){return faces[k]??=ctex(512,512,g=>{g.lineCap='round';g.lineJoin='round';
 const eye=(x,y,rx,ry)=>{g.fillStyle='#17110f';g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+rx*.3,y-ry*.4,rx*.36,0,7);g.fill()};
 const br=(a,b,c,d)=>{g.strokeStyle='#17110f';g.lineWidth=17;g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()};
 const wide=(x,y,r,p)=>{g.fillStyle='#fff';g.strokeStyle='#17110f';g.lineWidth=9;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.stroke();g.fillStyle='#17110f';g.beginPath();g.arc(x,y,p,0,7);g.fill()};
 const grin=(y,w,d,n)=>{g.beginPath();g.moveTo(256-w,y);g.quadraticCurveTo(256,y+d*.75,256+w,y);g.quadraticCurveTo(256,y+d*2.1,256-w,y);g.closePath();g.fillStyle='#f7f3e4';g.fill();g.save();g.clip();g.strokeStyle='#4a3a34';g.lineWidth=5;for(let i=-n;i<=n;i++){g.beginPath();g.moveTo(256+i*w/n,y-10);g.lineTo(256+i*w/n*.92,y+d*2);g.stroke()}g.beginPath();g.moveTo(256-w,y);g.quadraticCurveTo(256,y+d*1.42,256+w,y);g.stroke();g.restore();g.strokeStyle='#17110f';g.lineWidth=13;g.stroke()};
 if(k=='calm'){eye(170,225,24,34);eye(342,225,24,34);br(126,160,196,152);br(386,160,316,152);g.strokeStyle='#17110f';g.lineWidth=13;g.beginPath();g.moveTo(206,356);g.quadraticCurveTo(256,384,306,356);g.stroke()}
 if(k=='shut'){g.strokeStyle='#17110f';g.lineWidth=13;for(const x of[170,342]){g.beginPath();g.moveTo(x-30,228);g.quadraticCurveTo(x,244,x+30,228);g.stroke()}br(126,160,196,152);br(386,160,316,152);g.beginPath();g.moveTo(206,356);g.quadraticCurveTo(256,384,306,356);g.stroke()}
 if(k=='shutflat'){g.strokeStyle='#17110f';g.lineWidth=13;for(const x of[166,346]){g.beginPath();g.moveTo(x-46,224);g.lineTo(x+46,224);g.stroke()}g.lineWidth=12;g.beginPath();g.moveTo(206,366);g.lineTo(306,366);g.stroke()}
 if(k=='stare'){for(const x of[166,346]){g.fillStyle='#fff';g.strokeStyle='#17110f';g.lineWidth=8;g.beginPath();g.ellipse(x,222,52,46,0,0,7);g.fill();g.stroke();g.fillStyle='#17110f';g.beginPath();g.arc(x,222,10,0,7);g.fill()}g.strokeStyle='#17110f';g.lineWidth=12;g.beginPath();g.moveTo(206,366);g.lineTo(306,366);g.stroke()}
 if(k=='smile'){for(const x of[166,346]){g.fillStyle='#fff';g.strokeStyle='#17110f';g.lineWidth=8;g.beginPath();g.ellipse(x,214,50,46,0,0,7);g.fill();g.stroke();g.fillStyle='#17110f';g.beginPath();g.arc(x,214,9,0,7);g.fill()}grin(318,150,52,6)}
 if(k=='nervous'){eye(165,225,27,40);eye(347,225,27,40);br(120,148,190,128);br(392,148,322,128);g.strokeStyle='#17110f';g.lineWidth=14;g.beginPath();g.moveTo(196,365);g.quadraticCurveTo(226,345,256,365);g.quadraticCurveTo(286,385,316,358);g.stroke()}
 if(k=='scared'){wide(160,222,54,17);wide(352,222,54,17);br(98,138,178,108);br(414,138,334,108);g.fillStyle='#3b1512';g.strokeStyle='#17110f';g.lineWidth=11;g.beginPath();g.ellipse(256,390,46,58,0,0,7);g.fill();g.stroke()}
 if(k=='grin'){g.fillStyle='#0d0908';for(const x of[158,354]){g.beginPath();g.arc(x,212,34,0,7);g.fill()}grin(322,136,56,5)}
 if(k=='evil'){for(const x of[150,362]){g.fillStyle='#070404';g.beginPath();g.ellipse(x,196,64,74,0,0,7);g.fill();const q=g.createRadialGradient(x,200,2,x,200,30);q.addColorStop(0,'#fff');q.addColorStop(.4,'#fff');q.addColorStop(1,'rgba(255,60,40,0)');g.fillStyle=q;g.fillRect(x-40,160,80,80)}grin(306,214,84,8)}
})}
function avatar(p){const G=new T.Group(),mats=[];const m=c=>{const q=M(c);mats.push(q);return q};const skin=m(p.skin),top=m(p.top),pant=m(p.pant),shoe=m(p.shoe);
 const limb=(x,y,a,b,la,lb,w)=>{const g=new T.Group();g.position.set(x,y,0);g.add(box(w,la,w,a,0,-la/2,0),box(w*1.01,lb,w*1.01,b,0,-la-lb/2,0));G.add(g);return g};
 const s={G,mats};s.lL=limb(.5,2,pant,shoe,1.5,.5,.97);s.lR=limb(-.5,2,pant,shoe,1.5,.5,.97);
 G.add(box(2,2,1,top,0,3,0,.09));
 s.aL=limb(1.47,3.95,top,skin,1.35,.6,.92);s.aR=limb(-1.47,3.95,top,skin,1.35,.6,.92);
 const hd=s.head=new T.Group();hd.position.set(0,4,0);G.add(hd);hd.add(box(1.5,1.4,1.4,skin,0,.74,0,.2));
 const fm=s.fm=new T.MeshLambertMaterial({map:face('nervous'),transparent:true,polygonOffset:true,polygonOffsetFactor:-2});mats.push(fm);const fp=new T.Mesh(new T.PlaneGeometry(1.28,1.28),fm);fp.position.set(0,.72,.712);hd.add(fp);
 s.face=(k,glow)=>{fm.map=face(k);fm.emissive.set(glow?0xffffff:0);fm.emissiveMap=glow?face(k):null;fm.emissiveIntensity=glow||0;fm.needsUpdate=true};
 if(p.kind=='kai'){const hm=m(0x1b1614);[[1.62,.5,1.55,0,1.42,-.03,0],[.5,.42,.3,-.5,1.18,.7,.2],[.5,.52,.3,-.05,1.2,.74,-.12],[.45,.36,.3,.45,1.24,.7,-.3],[1.6,.9,.35,0,.95,-.66,0],[.2,.6,.9,.76,1.05,-.2,0],[.2,.6,.9,-.76,1.05,-.2,0],[.5,.4,.5,.3,1.72,.1,.5],[.45,.4,.5,-.35,1.7,-.2,-.5]].forEach(a=>{const b=box(a[0],a[1],a[2],hm,a[3],a[4],a[5],.08);b.rotation.z=a[6];hd.add(b)});
  G.add(box(1.5,.5,.5,top,0,3.95,-.55,.15));const st=m(0xf5ead0);G.add(box(.09,.7,.06,st,.28,3.5,.53,.02),box(.09,.6,.06,st,-.28,3.55,.53,.02),box(1.2,.55,.08,m(0xd99a10),0,2.5,.51,.03));}
 else if(p.kind=='bare'){}
 else{const c=m(0x1f8f46),hm=m(0x3a2114);const brim=box(1.45,.13,.8,m(0x176d35),0,1.22,1,.05),crown=box(1.6,.52,1.52,c,0,1.4,0,.14);brim.castShadow=crown.castShadow=false;hd.add(crown,brim,box(.25,.14,.25,c,0,1.7,0,.05),box(1.56,.45,1.0,hm,0,1.0,-.26,.05));
  G.add(box(2.02,.4,1.02,m(0xf2f2f2),0,3.05,0,.05));if(p.pack){const b=m(0x7a3fb0);G.add(box(1.5,1.7,.75,b,0,3.05,-.86,.15),box(1.1,.7,.25,m(0x5e2e8c),0,2.7,-1.3,.08),box(.25,1.6,.08,b,.68,3.2,.52,.03),box(.25,1.6,.08,b,-.68,3.2,.52,.03))}}
 s.op=a=>mats.forEach(q=>{q.transparent=a<1||q===fm;q.opacity=a});return s}
const KP={kind:'kai',skin:0xeab98c,top:0xf4b81c,pant:0x2f4470,shoe:0xeeeeee},BP={kind:'benji',skin:0xb87d52,top:0xc8392f,pant:0x3b3b44,shoe:0x222222,pack:1};
const phoneGeo=()=>{const g=new T.Group();g.add(box(.62,1.05,.1,M(0x111114),0,0,0,.05));const s=new T.Mesh(new T.PlaneGeometry(.54,.95),new T.MeshBasicMaterial({color:0xbfe0ff}));s.position.z=-.056;s.rotation.y=Math.PI;g.add(s);return g};
// textures
const plank=ctex(1024,1024,(g,w)=>{for(let i=0;i<8;i++)for(let j=0;j<3;j++){const v=rnd();g.fillStyle=`hsl(${24+v*6},${34+v*8}%,${27+v*9}%)`;g.fillRect(i*128,(j*400+(i%2)*200)%1200-100,128,400);g.fillStyle='rgba(0,0,0,.5)';g.fillRect(i*128,0,4,w);g.fillRect(i*128,(j*400+(i%2)*200)%1200-100,128,4)}});plank.wrapS=plank.wrapT=T.RepeatWrapping;plank.repeat.set(3,3);
const wallT=(a,b)=>{const t=ctex(256,256,g=>{g.fillStyle=a;g.fillRect(0,0,256,256);g.fillStyle=b;for(let i=0;i<4;i++)g.fillRect(i*64,0,26,256)});t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(5,1);return t};
const sky=ctex(256,320,g=>{const q=g.createLinearGradient(0,0,0,320);q.addColorStop(0,'#0c1a3d');q.addColorStop(1,'#3a5c95');g.fillStyle=q;g.fillRect(0,0,256,320);g.fillStyle='#f4f1d8';g.beginPath();g.arc(170,90,34,0,7);g.fill();for(let i=0;i<30;i++)g.fillRect(rnd()*256,rnd()*200,3,3);g.fillStyle='#070c18';for(let i=0;i<9;i++)g.fillRect(i*30,220+rnd()*50,26,120)});
const glowT=ctex(128,128,g=>{const q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,255,255,.9)');q.addColorStop(.3,'rgba(255,255,255,.28)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,128,128)});
const halo=(c,s)=>{const q=new T.Sprite(new T.SpriteMaterial({map:glowT,color:c,blending:T.AdditiveBlending,depthWrite:false,transparent:true}));q.scale.set(s,s,1);return q};
function window_(sc,x,y,z){const w=new T.Mesh(new T.PlaneGeometry(4,5),new T.MeshBasicMaterial({map:sky}));w.position.set(x,y,z);sc.add(w);const f=M(0xd8d2c4);[[4.5,.3,0,2.6],[4.5,.3,0,-2.6],[.3,5.4,2.1,0],[.3,5.4,-2.1,0],[.16,5,0,0],[4,.16,0,0]].forEach(a=>sc.add(box(a[0],a[1],.3,f,x+a[2],y+a[3],z+.1,.03)))}
function door(sc,x,z,c){const g=new T.Group();g.position.set(x,0,z);g.add(box(3.4,7.2,.3,M(c),0,3.7,0,.04));const p=M(new T.Color(c).multiplyScalar(.72));[[-.8,5.4],[.8,5.4],[-.8,2.3],[.8,2.3]].forEach(a=>g.add(box(1.2,2.3,.1,p,a[0],a[1],.16,.04)));g.add(box(.3,.3,.3,M(0xe0b040),1.3,3.6,.3,.1));sc.add(g);const f=M(0xd8d2c4);sc.add(box(.4,7.9,.5,f,x-2,3.9,z,.04),box(.4,7.9,.5,f,x+2,3.9,z,.04),box(4.4,.4,.5,f,x,7.8,z,.04));return g}
// HOUSE
const S=new T.Scene();S.background=new T.Color(0x05070d);S.fog=new T.Fog(0x070b16,14,40);
{const f=new T.Mesh(new T.PlaneGeometry(26,34),M(0xffffff,{map:plank}));f.rotation.x=-Math.PI/2;f.position.z=4;f.receiveShadow=true;S.add(f);
const wm=M(0xffffff,{map:wallT('#54708a','#4a647d')});const wl=(w,x,z,r)=>{const q=new T.Mesh(new T.PlaneGeometry(w,12),wm);q.position.set(x,6,z);q.rotation.y=r;q.receiveShadow=true;S.add(q)};wl(26,0,-11,0);wl(34,-12,4,Math.PI/2);wl(34,12,4,-Math.PI/2);wl(26,0,20,Math.PI);
const ce=new T.Mesh(new T.PlaneGeometry(26,34),M(0x59606b));ce.rotation.x=Math.PI/2;ce.position.set(0,12,4);S.add(ce);
S.add(box(26,.7,.3,M(0xd8d2c4),0,.35,-10.85,.03));window_(S,-5,6,-10.9);door(S,5.2,-10.8,0x7a4a2c);
const so=M(0x7c3d48);S.add(box(6,1.3,2.6,so,-6.8,.9,-7.6,.2),box(6,2.2,.8,so,-6.8,2.2,-8.8,.2),box(.9,2,2.7,so,-10,1.3,-7.6,.2),box(.9,2,2.7,so,-3.6,1.3,-7.6,.2));
S.add(box(7.5,.08,6.5,M(0x39465f),0,.05,-3,.03),box(6.5,.1,5.5,M(0x8d7750),0,.07,-3,.03));
S.add(box(1.8,2.4,1.6,M(0x6b4327),9.6,1.2,-9,.05),box(.25,1.4,.25,M(0x333333),9.6,3.1,-9,.05));
[[0.4,6.6,1.8,2.2,0xb0563a],[1.9,8.6,1.2,1.2,0x3f8f7a],[9.4,8,2,1.6,0xc9a13b]].forEach(a=>S.add(box(a[2]+.25,a[3]+.25,.12,M(0x2b2018),a[0],a[1],-10.88,.03),box(a[2],a[3],.16,M(a[4]),a[0],a[1],-10.86,.03)));
// shelf on right wall, tv unit left
S.add(box(1.4,7,4.6,M(0x5b3a22),11.2,3.5,0,.05));for(let i=0;i<26;i++)S.add(box(.9,1.1+rnd()*.4,.26,M(new T.Color().setHSL(rnd(),.45,.4)),10.4,1.3+(i%3)*2,-1.9+rnd()*3.8,.03));
S.add(box(1.6,1.6,5,M(0x4a3020),-11,.8,2,.05),box(.3,2.8,4.4,M(0x101014),-11,3.3,2,.05));}
const shade=new T.Mesh(new T.CylinderGeometry(.6,1,1.2,4),new T.MeshBasicMaterial({color:0xffd9a0}));shade.position.set(9.6,4.3,-9);shade.rotation.y=.78;S.add(shade);const lampH=halo(0xffa850,9);lampH.position.set(9.6,4.4,-8);S.add(lampH);
const hemi=new T.HemisphereLight(0x7f9fd8,0x2a2030,.8);S.add(hemi);
const lamp=new T.PointLight(0xffa050,14,30,1);lamp.position.set(8.6,5,-6.5);S.add(lamp);
const key=new T.SpotLight(0xffd2a0,40,45,.75,.6,1);key.position.set(5,11,8);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.bias=-.002;key.shadow.normalBias=.03;S.add(key,key.target);key.target.position.set(0,2,-2);
const rim=new T.DirectionalLight(0x6f9dff,1.6);rim.position.set(-6,8,-9);S.add(rim);
const fill=new T.PointLight(0x9fd0ff,0,14,1);S.add(fill);
const pend=[[0,5],[0,-1],[0,-7]].map(([x,z])=>{const g=new T.Group();g.position.set(x,10.2,z);g.add(box(.08,1.8,.08,M(0x222222),0,.9,0,0));const b=new T.Mesh(new T.BoxGeometry(1.5,.5,1.5),new T.MeshBasicMaterial({color:0xffe3b0}));g.add(b);const ha=halo(0xffb060,5);g.add(ha);const l=new T.PointLight(0xffb468,0,13,1);l.position.y=-1;g.add(l);S.add(g);return{g,b,ha,l,on:k=>{b.material.color.set(k?0xffe3b0:0x15151a);ha.visible=!!k;l.intensity=k?9:0}}});
const kai=avatar(KP),ben=avatar(BP);S.add(kai.G,ben.G);const kph=phoneGeo();S.add(kph);
const cubes=new T.InstancedMesh(new T.BoxGeometry(.2,.2,.2),new T.MeshLambertMaterial({color:0xffffff,emissive:0x332200}),260);cubes.frustumCulled=false;S.add(cubes);
const CB=[...Array(260)].map((_,i)=>{const x=(rnd()-.5)*3.6,y=2+rnd()*3.6,z=(rnd()-.5);cubes.setColorAt(i,new T.Color(Math.abs(x)>1&&y<3?0xeab98c:y>4?(y>5?0x1b1614:0xeab98c):0xf4b81c));return{x,y,z,a:rnd(),b:rnd(),c:rnd()}});
// BEDROOM
const B=new T.Scene();B.background=new T.Color(0x04060c);
{const f=new T.Mesh(new T.PlaneGeometry(22,24),M(0x9a9ab0,{map:plank}));f.rotation.x=-Math.PI/2;f.receiveShadow=true;B.add(f);const wm=M(0xffffff,{map:wallT('#5a4f7c','#50466f')});[[0,-8,0],[-8,0,Math.PI/2],[8,0,-Math.PI/2]].forEach(a=>{const q=new T.Mesh(new T.PlaneGeometry(24,12),wm);q.position.set(a[0],6,a[1]);q.rotation.y=a[2];q.receiveShadow=true;B.add(q)});
B.add(box(24,.7,.3,M(0xcfc8dc),0,.35,-7.85,.03),box(5,1.2,8,M(0x4a3020),-5,.6,-3.5,.1),box(4.8,.7,7.8,M(0x2f6f9f),-5,1.5,-3.3,.2),box(3.6,.6,1.6,M(0xe8e8f0),-5,2,-6.6,.2));
B.add(box(1.9,2.6,.1,M(0xd2503a),-4.5,7.4,-7.9,.02),box(1.5,2,.1,M(0x2a9d6c),-1.6,7.6,-7.9,.02),box(3,1.6,1.8,M(0x5b3a22),7,.8,-6.6,.05));}
const bd=door(B,2.7,-7.8,0x8a5a38);const slit=new T.Mesh(new T.PlaneGeometry(3.2,.16),new T.MeshBasicMaterial({color:0xffc070}));slit.position.set(2.7,.13,-7.5);B.add(slit);const slH=halo(0xff9a40,1);slH.scale.set(6,2.2,1);slH.position.set(2.7,.3,-7.2);B.add(slH);
const ft=[-.55,.55].map(x=>{const q=box(.55,.2,.05,new T.MeshBasicMaterial({color:0x020202}),2.7+x,.13,-7.45,0);B.add(q);return q});
B.add(new T.HemisphereLight(0x7088d0,0x1a1430,1.0));const bl=new T.DirectionalLight(0x88aaff,1.5);bl.position.set(-6,9,5);bl.castShadow=true;bl.shadow.mapSize.set(1024,1024);bl.shadow.normalBias=.04;Object.assign(bl.shadow.camera,{left:-10,right:10,top:10,bottom:-10});B.add(bl);
const dl=new T.PointLight(0xff9a40,7,8,1);dl.position.set(2.7,.6,-6.6);B.add(dl);const bpl=new T.PointLight(0xbfe0ff,0,9,1);B.add(bpl);
const rb=avatar({...BP,pack:0,top:0xc8392f});B.add(rb.G);const bph=phoneGeo();B.add(bph);
// pose
const cam=new T.PerspectiveCamera(45,W/H,.1,100);const look=(x,y,z,a,b,c,f=45,roll=0)=>{cam.fov=f;cam.position.set(x,y,z);cam.up.set(Math.sin(roll),Math.cos(roll),0);cam.lookAt(a,b,c);cam.updateProjectionMatrix()};
const idle=(s,t,k=1)=>{s.aL.rotation.set(Math.sin(t*1.7)*.04*k,0,.05,'XYZ');s.aR.rotation.set(-Math.sin(t*1.7)*.04*k,0,-.05,'XYZ');s.lL.rotation.set(0,0,0);s.lR.rotation.set(0,0,0);s.head.rotation.set(0,0,0);s.G.rotation.set(0,0,0)};
const hold=(s,ph,t)=>{const a=-1.22+Math.sin(t*2)*.015;s.aL.rotation.set(a,-.42,0,'YXZ');s.aR.rotation.set(a,.42,0,'YXZ');s.head.rotation.x=.2;const v=new T.Vector3(0,3.6,2.05).applyEuler(s.G.rotation).add(s.G.position);ph.position.copy(v);ph.rotation.set(.75,s.G.rotation.y,0,'YXZ');ph.visible=true};
// ---- 2D
const F=(s,w=900)=>o.font=`${w} ${s}px Montserrat`;const rr=(x,y,w,hh,r,c)=>{o.beginPath();o.roundRect(x,y,w,hh,r);if(c){o.fillStyle=c;o.fill()}};
const tx=(s,x,y,c,al='left')=>{o.textAlign=al;o.fillStyle=c;o.fillText(s,x,y)};
const pop=(t,t0,d=.22)=>{const k=cl((t-t0)/d);return k<=0?0:1+2.7*Math.pow(k-1,3)+1.7*Math.pow(k-1,2)};
const scaled=(cx,cy,s,f)=>{if(s<=0)return;o.save();o.translate(cx,cy);o.scale(s,s);o.translate(-cx,-cy);f();o.restore()};
function icon(who,x,y,s){rr(x,y,s,s,s*.24,who=='Kai'?'#eab98c':'#b87d52');o.save();o.clip();o.fillStyle=who=='Kai'?'#1b1614':'#1f8f46';o.fillRect(x,y,s,s*.27);if(who=='Kai')for(let i=0;i<3;i++)o.fillRect(x+s*(.1+i*.3),y+s*.2,s*.2,s*.16);o.drawImage(face(who=='Kai'?'nervous':'grin').image,x+s*.08,y+s*.2,s*.84,s*.84);o.restore()}
function toast(who,msg,t,t0,y=250){scaled(540,y+110,pop(t,t0),()=>{const j=t-t0<.5?Math.sin(t*90)*5:0;o.save();o.translate(j,0);o.shadowColor='rgba(0,0,0,.6)';o.shadowBlur=40;rr(100,y,880,220,46,'rgba(246,248,252,.97)');o.shadowBlur=0;icon(who,136,y+40,140);F(38,700);tx(who,312,y+82,'#5b6472');tx('now',930,y+82,'#9aa2ae','right');F(62);tx(msg,312,y+158,'#0c0f14');o.restore()})}
function list(t,names,y=250,al=1,gl=0){o.save();o.globalAlpha=al;if(gl)o.translate((h(Math.floor(t*30))-.5)*gl,0);rr(120,y,840,350,40,'rgba(14,18,28,.93)');o.lineWidth=5;o.strokeStyle='#4d6fb5';o.stroke();F(46);tx('PLAYERS',170,y+84,'#9fb6e8');rr(806,y+34,104,70,22,'#4d6fb5');F(48);tx('1',858,y+86,'#fff','center');o.fillStyle='#2b3850';o.fillRect(160,y+128,760,4);icon(names[0],170,y+166,136);F(68);tx(names[0],340,y+258,names[2]||'#fff');if(names[1]){F(40,700);tx(names[1],910,y+254,'#8fd694','right')}o.restore()}
function phone(t){const c2=at.c2.t;const sh=t-c2<.4&&t>c2-.15?Math.sin(t*95)*8:0;o.save();o.translate(540+sh,735+Math.sin(t*1.3)*6);o.rotate(-.035);const z=mix(.93,1.04,sm(9.2,12.5,t));o.scale(z,z);o.translate(-540,-735);
 o.shadowColor='rgba(120,180,255,.55)';o.shadowBlur=90;rr(190,250,700,980,76,'#0b0c10');o.shadowBlur=0;rr(214,274,652,932,56,'#e9eef7');o.save();o.clip();o.fillStyle='#fff';o.fillRect(214,274,652,150);icon('Benji',250,300,100);F(48);tx('Benji',374,366,'#12151c');o.fillStyle='#d6dce8';o.fillRect(214,424,652,3);
 const bub=(s,y,me,k,big)=>scaled(me?830:250,y+60,k,()=>{F(big||44,700);const ls=s.split('\n'),w=Math.max(...ls.map(q=>o.measureText(q).width))+64,lh=(big||44)*1.22,hh=ls.length*lh+44,x=me?836-w:246;rr(x,y,w,hh,38,me?'#2f7df6':big?'#14161c':'#cfd6e2');ls.forEach((q,i)=>tx(q,x+32,y+28+lh*(i+.78),me||big?'#fff':'#12151c'))});
 bub("Don't let me in.",460,0,1);bub('nice prank lol',590,1,1);
 if(t<c2-.1&&t>9.45){rr(246,730,170,92,40,'#cfd6e2');for(let i=0;i<3;i++){o.fillStyle='#69748a';o.beginPath();o.arc(290+i*42,776-Math.max(0,Math.sin(t*9-i*.8))*12,12,0,7);o.fill()}}
 bub('Kai, I got\nKICKED 10\nminutes ago',726,0,pop(t,c2-.1),78);o.restore();
 for(const[x,y]of[[118,700],[118,850],[118,1000]])rr(x,y,125,118,34,'#d9a578');rr(838,860,150,220,46,'#d9a578');o.restore()}
function leave(t){const cs=[at.f1.t+.5,at.f1.t+.85,at.f1.t+1.1,at.f1.t+1.3,at.f1.t+1.5];const press=cs.some(c=>t>=c&&t<c+.09),bad=t>cs[0]+.1;const j=bad?(h(Math.floor(t*24))-.5)*16*(t>cs[2]?1.8:.6):0;scaled(540,560,pop(t,19.05),()=>{o.save();o.translate(j,0);rr(130,330,820,460,44,'rgba(14,18,28,.94)');o.lineWidth=5;o.strokeStyle=bad?'#c9342c':'#4d6fb5';o.stroke();F(64);tx('LEAVE GAME?',540,440,'#fff','center');F(40,700);tx(t>at.f2.t-.1?"You can't leave.":bad?'...':'Are you sure?',540,512,t>at.f2.t-.1?'#ff6a5e':'#9fb6e8','center');const p=press?10:0;rr(250,566+p,580,150-p,36,press?'#8f1f19':'#e03c31');F(72);tx('LEAVE',540,668+p/2,'#fff','center');o.restore()});
 const k=sm(19.1,cs[0],t);o.save();o.translate(mix(980,690,k),mix(1180,655,k)+(press?10:0));o.scale(2.7,2.7);o.beginPath();[[0,0],[0,34],[8,27],[14,40],[20,37],[14,25],[25,25]].forEach((q,i)=>i?o.lineTo(...q):o.moveTo(...q));o.closePath();o.fillStyle='#fff';o.fill();o.lineWidth=2.5;o.strokeStyle='#000';o.stroke();o.restore()}
function chat(t){const y=240,t0=21.35,m=at.f4;scaled(540,y+140,pop(t,t0),()=>{rr(90,y,900,300,40,'rgba(10,13,20,.88)');o.lineWidth=5;o.strokeStyle=t>m.t?'#c9342c':'#4d6fb5';o.stroke();F(40,700);tx('CHAT',136,y+66,'#8fa3cc');icon('Benji',130,y+106,130);F(44);tx('Benji:',292,y+142,'#ff7a6e');const s='thanks for letting me in',n=Math.floor(cl((t-m.t+.05)/1.3)*s.length);if(n<1){tx('.'.repeat(1+Math.floor(t*5)%3),292,y+216,'#fff')}else{F(49);tx(s.slice(0,n),292,y+216,'#fff')}})}
function caps(t){const l=TL.lines.filter(l=>t>=l.t-.04).pop();if(!l||t>l.t+l.d+.22)return;const ws=l.cap.split(' '),ch=[];let c=[];for(const w of ws){if(w=='|'){if(c.length)ch.push(c);c=[];continue}if(c.length&&(c.length>=3||[...c,w].join(' ').length>15)){ch.push(c);c=[]}c.push(w)}ch.push(c);const tot=ws.join('').length+ws.length;let q=l.t,ci=-1,wi=0,st=0;ch.forEach((c,i)=>{const s=q;c.forEach((w,j)=>{if(t>=q-.04){ci=i;wi=j;st=s}q+=(w.length+1)/tot*l.d})});if(ci<0){ci=0;st=l.t}
 const g=ch[ci];let sz=l.mon?122:108;F(sz);const up=g.map(w=>w.toUpperCase());let wd=up.map(w=>o.measureText(w).width),sp=sz*.27,W0=wd.reduce((a,b)=>a+b)+sp*(g.length-1);if(W0>900){const k=900/W0;sz*=k;F(sz);wd=wd.map(v=>v*k);sp*=k;W0=900}
 const s=.8+.2*pop(t,st-.04,.14);o.save();o.translate(540+(l.mon?(h(Math.floor(t*30))-.5)*14:0),1390);o.scale(s,s);let x=-W0/2;o.lineJoin='round';up.forEach((w,i)=>{o.textAlign='left';o.lineWidth=24;o.strokeStyle='#000';o.strokeText(w,x,0);o.fillStyle=l.mon?'#ff3b30':i==wi?'#ffd91a':'#fff';o.fillText(w,x,0);x+=wd[i]+sp});o.restore()}
const vg=o.createRadialGradient(540,860,500,540,960,1200);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,8,.82)');
const noise=document.createElement('canvas');noise.width=noise.height=512;{const g=noise.getContext('2d'),d=g.createImageData(512,512);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=rnd()*255;d.data[i+3]=15}g.putImageData(d,0,0)}
const dark=(a,c='0,0,0')=>{o.fillStyle=`rgba(${c},${a})`;o.fillRect(0,0,W,H)};

// HALLWAY
const Q=new T.Scene();Q.background=new T.Color(0x030407);Q.fog=new T.Fog(0x05060b,10,40);
{const f=new T.Mesh(new T.PlaneGeometry(9,30),M(0xffffff,{map:plank}));f.rotation.x=-Math.PI/2;f.position.z=-8;f.receiveShadow=true;Q.add(f,box(4.2,.06,28,M(0x6e1f2c),0,.03,-8,0));
const wm=M(0xffffff,{map:wallT('#8a7a52','#7c6d48')});[[30,-4.5,-8,Math.PI/2],[30,4.5,-8,-Math.PI/2],[9,0,-22,0]].forEach(a=>{const q=new T.Mesh(new T.PlaneGeometry(a[0],10),wm);q.position.set(a[1],5,a[2]);q.rotation.y=a[3];q.receiveShadow=true;Q.add(q)});
const c=new T.Mesh(new T.PlaneGeometry(9,30),M(0x5a564c));c.rotation.x=Math.PI/2;c.position.set(0,10,-8);Q.add(c);
for(const z of[-4,-11,-18])for(const k of[-1,1])Q.add(box(.25,7.2,3.2,M(0x4a2d1c),k*4.4,3.6,z,.04),box(.3,.35,.35,M(0xe0b040),k*4.2,3.6,z+1.1,.08));
for(const k of[-1,1])Q.add(box(.2,.7,28,M(0xcfc3a0),k*4.4,.35,-8,.03));}
const qh=new T.HemisphereLight(0x9a9cc0,0x201810,.7);Q.add(qh);const ql=new T.SpotLight(0xffd08a,60,30,.95,.7,1);ql.position.set(.6,9.6,2.6);ql.castShadow=true;ql.shadow.mapSize.set(1024,1024);ql.shadow.normalBias=.04;ql.target.position.set(0,2,-2);Q.add(ql,ql.target);
const qb=new T.Mesh(new T.BoxGeometry(1.4,.3,1.4),new T.MeshBasicMaterial({color:0xffe3b0}));qb.position.set(0,9.7,-7);Q.add(qb);const qp=new T.PointLight(0xffb468,10,26,1);qp.position.set(0,8.6,-7);Q.add(qp);
const kd=avatar(KP);kd.head.traverse(q=>q.castShadow=false);Q.add(kd.G);const kr=avatar(KP);B.add(kr.G);
// bedroom extras
const lever=new T.Group();lever.position.set(1.3,3.6,.42);{const g=M(0xf0c050);lever.add(box(.5,.5,.16,g,0,0,-.12,.08),box(1.15,.24,.24,g,-.42,0,.12,.08))}bd.add(lever);
const back=new T.Group();{const w=new T.Mesh(new T.PlaneGeometry(24,12),M(0xffffff,{map:wallT('#5a4f7c','#50466f')}));w.position.set(0,6,8);w.rotation.y=Math.PI;back.add(w);const k=new T.Mesh(new T.PlaneGeometry(4,5),new T.MeshBasicMaterial({map:sky}));k.position.set(5.2,6,7.9);k.rotation.y=Math.PI;back.add(k);const f=M(0xcfc8dc);[[4.5,.3,0,2.6],[4.5,.3,0,-2.6],[.3,5.4,2.1,0],[.3,5.4,-2.1,0],[.16,5,0,0],[4,.16,0,0]].forEach(a=>back.add(box(a[0],a[1],.3,f,5.2+a[2],6+a[3],7.8,.03)))}B.add(back);
const bh=B.children.find(q=>q.isHemisphereLight);
function peep(t,op=1){o.save();const cx=540+Math.sin(t*1.9)*7,cy=800+Math.sin(t*1.4)*6,r=505*op;const g=o.createRadialGradient(cx,cy,Math.max(1,r*.62),cx,cy,Math.max(2,r));g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.8,'rgba(4,3,2,.6)');g.addColorStop(1,'rgba(4,3,2,1)');o.fillStyle=g;o.fillRect(0,0,W,H);o.lineWidth=16;o.strokeStyle='rgba(190,140,60,.5)';o.beginPath();o.arc(cx,cy,r+6,0,7);o.stroke();o.lineWidth=5;o.strokeStyle='rgba(255,225,160,.55)';o.beginPath();o.arc(cx,cy,r+10,3.6,4.9);o.stroke();o.fillStyle='rgba(255,255,255,.07)';o.beginPath();o.ellipse(cx-170*op,cy-280*op,170*op,70*op,-.6,0,7);o.fill();o.restore()}
function status(t,t0){scaled(540,330,pop(t,t0),()=>{rr(190,235,700,190,44,'rgba(14,18,28,.94)');o.lineWidth=5;o.strokeStyle='#3fa35a';o.stroke();icon('Kai',222,263,134);F(58);tx('Kai',390,322,'#fff');F(42);o.fillStyle='#5fe085';o.beginPath();o.arc(404,374,13,0,7);o.fill();tx('STILL IN GAME',432,389,'#5fe085')})}
function left(t,t0){scaled(540,330,pop(t,t0),()=>{rr(130,250,820,150,40,'rgba(14,18,28,.94)');o.lineWidth=5;o.strokeStyle='#c9342c';o.stroke();F(54);tx('Kai has vanished.',540,344,'#ff8a80','center')})}
function phone2(t,ms,sh0){const sh=sh0.some(q=>t>q&&t<q+.42)?Math.sin(t*95)*8:0;o.save();o.translate(540+sh,735+Math.sin(t*1.3)*6);o.rotate(.03);o.translate(-540,-735);o.shadowColor='rgba(120,180,255,.55)';o.shadowBlur=90;rr(190,250,700,980,76,'#0b0c10');o.shadowBlur=0;rr(214,274,652,932,56,'#e9eef7');o.save();o.clip();o.fillStyle='#fff';o.fillRect(214,274,652,150);icon('Kai',250,300,100);F(48);tx('Kai',374,366,'#12151c');o.fillStyle='#d6dce8';o.fillRect(214,424,652,3);
 for(const m of ms){const sz=m.big||44;scaled(m.me?830:250,m.y+50,m.t==null?1:pop(t,m.t),()=>{F(sz,700);const ls=m.s.split('\n'),w=Math.max(...ls.map(q=>o.measureText(q).width))+60,lh=sz*1.2,hh=ls.length*lh+42,x=m.me?836-w:246;rr(x,m.y,w,hh,36,m.me?'#2f7df6':m.c||'#cfd6e2');ls.forEach((q,i)=>tx(q,x+30,m.y+26+lh*(i+.78),m.me||m.c?'#fff':'#12151c'))})}
 const nx=ms.find(m=>m.t&&t<m.t&&t>m.t-1);if(nx){rr(246,nx.y,170,92,40,'#cfd6e2');for(let i=0;i<3;i++){o.fillStyle='#69748a';o.beginPath();o.arc(290+i*42,nx.y+46-Math.max(0,Math.sin(t*9-i*.8))*12,12,0,7);o.fill()}}
 o.restore();for(const y of[700,850,1000])rr(118,y,125,118,34,'#a9704a');rr(838,860,150,220,46,'#a9704a');o.restore()}
