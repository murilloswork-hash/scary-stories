// Nobody Touches a Toy That Comes Back. New sets: a two-storey house front at night and dawn (lap siding, porch with
// posts and an amber lamp, lit upstairs windows you can see into, driveway, curb, street, houses across the road),
// three bedrooms (Nico's dino room, Mara's purple room, Mom's room), a green wheelie bin that rolls by itself with eyes
// inside and a long jointed arm. New looks: Mara (two braids, purple moon hoodie), Nico (little brother, curly top,
// green dino pyjamas), Mom (pink sleep bonnet), Mr. Hops (a blocky plush rabbit with a stitched grin and a loose button
// eye that gets sewn back on), two neighbours. New overlay: a game-style "LAST TOUCHED" tag that tracks the rule.
// Colours: violet night with amber porch light, then a pink-grey dawn.
const A=k=>at[k].t,E=k=>at[k].t+at[k].d,S2=(t,a,b)=>cl((t-a)/(b-a));
const V=(x,y,z)=>new T.Vector3(x,y,z),DN=V(0,-1,0),_v=V(0,0,0);
const BM=(c,e)=>new T.MeshBasicMaterial({color:c,...(e||{})});
const bs=(...a)=>{const q=box(...a);q.castShadow=false;return q};
const pl=(w,hh,m,x,y,z,rx=0,ry=0)=>{const q=new T.Mesh(new T.PlaneGeometry(w,hh),m);q.position.set(x,y,z);q.rotation.set(rx,ry,0);q.receiveShadow=true;return q};
const put3=(s,c,parts)=>{const m=M(c);s.mats.push(m);parts.forEach(a=>{const b=bs(a[0],a[1],a[2],m,a[3],a[4],a[5],a[7]??.08);if(a[6])b.rotation.z=a[6];if(a[8])b.rotation.x=a[8];s.head.add(b)})};
const natural=(t,o=0)=>{const n=Math.floor((t+o)/2.6);const b=n*2.6+h(n+o)*1.8-o;return t>=b&&t<b+.13};
const shake=(t,a)=>{cam.position.x+=a*(h(t*60)-.5);cam.position.y+=a*(h(t*61)-.5);cam.updateMatrixWorld()};
const span=(q,a,b,w,d=w)=>{const v=b.clone().sub(a),L=v.length();q.position.copy(a).addScaledVector(v,.5);q.quaternion.setFromUnitVectors(V(0,1,0),v.normalize());q.scale.set(w,L,d)};
const armTo=(s,arm,w,k=1)=>{s.G.updateMatrixWorld(true);_v.copy(w);s.G.worldToLocal(_v).sub(arm.position);const L=_v.length();_v.normalize();const q=new T.Quaternion().setFromUnitVectors(DN,_v);arm.quaternion.slerp(q,k);arm.scale.set(1,mix(1,Math.min(1.25,Math.max(.6,(L+.05)/1.95)),k),1)};
const resetArm=a=>{a.quaternion.identity();a.scale.set(1,1,1)};
// the fake Mom's line gets red monster captions
TL.lines.forEach(l=>{if(l.id=='m1')l.mon=true});
const HOOKB=A('a1')+1.85,SNAP=A('a1')+1.9,DROP=A('b3')+.75,T300=A('c1')+.35,HUG=A('f1')+1.45,T300B=A('g1')+.2,REACH=A('h1')+2.6,GRAB=A('h2')+.25,THROW=A('h2')+3.55,SLAM=A('h3')+.12,TURN=A('h3')+1.55,BACK=A('i2')+1.2,FIN=E('i3')+.35;
const FLASH=[SNAP,HUG,SLAM,FIN-.35];
const END={t:99,lines:[]};
window.TOTAL=TL.total;R.toneMappingExposure=1.2;
// ---------- faces (one base eye style, so expressions swap cleanly)
const FB=(k,f)=>{faces[k]=ctex(512,512,g=>{g.lineCap='round';g.lineJoin='round';f(g)})};
const eyeD=(g,x,y,dx=0,dy=0)=>{g.fillStyle='#17110f';g.beginPath();g.ellipse(x+dx,y+dy,25,35,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+dx+8,y+dy-13,9,0,7);g.fill()};
const eyeW=(g,x,y,r,p,dx=0,dy=0)=>{g.fillStyle='#fff';g.strokeStyle='#17110f';g.lineWidth=9;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.stroke();g.fillStyle='#17110f';g.beginPath();g.arc(x+dx,y+dy,p,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+dx+p*.35,y+dy-p*.4,p*.3,0,7);g.fill()};
const brow=(g,a,b,c,d)=>{g.strokeStyle='#17110f';g.lineWidth=15;g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()};
const mouth=(g,p,w=14)=>{g.strokeStyle='#17110f';g.lineWidth=w;g.beginPath();g.moveTo(p[0],p[1]);g.quadraticCurveTo(p[2],p[3],p[4],p[5]);g.stroke()};
const omouth=(g,y,rx,ry)=>{g.fillStyle='#3b1512';g.strokeStyle='#17110f';g.lineWidth=11;g.beginPath();g.ellipse(256,y,rx,ry,0,0,7);g.fill();g.stroke()};
FB('happy',g=>{eyeD(g,170,222);eyeD(g,342,222);mouth(g,[190,350,256,410,322,350])});
FB('blink',g=>{for(const x of[170,342])mouth(g,[x-28,226,x,242,x+28,226],12);mouth(g,[206,362,256,380,306,362])});
FB('sleep',g=>{for(const x of[170,342])mouth(g,[x-30,230,x,246,x+30,230],12);omouth(g,372,18,14)});
FB('flat',g=>{eyeD(g,170,222);eyeD(g,342,222);brow(g,130,140,196,132);brow(g,382,140,316,132);mouth(g,[210,368,256,362,302,368])});
FB('worry',g=>{eyeD(g,170,226);eyeD(g,342,226);brow(g,124,150,196,124);brow(g,388,150,316,124);mouth(g,[206,372,256,350,306,372])});
FB('sad',g=>{eyeD(g,170,232);eyeD(g,342,232);brow(g,126,160,194,134);brow(g,386,160,318,134);mouth(g,[206,382,256,354,306,382])});
FB('fear',g=>{eyeW(g,170,222,52,15);eyeW(g,342,222,52,15);brow(g,108,128,184,98);brow(g,404,128,328,98);omouth(g,390,40,46)});
FB('side',g=>{eyeW(g,170,222,50,17,24,0);eyeW(g,342,222,50,17,24,0);brow(g,108,128,184,98);brow(g,404,128,328,98);omouth(g,386,26,24)});
FB('sideL',g=>{eyeW(g,170,222,50,17,-24,0);eyeW(g,342,222,50,17,-24,0);brow(g,108,128,184,98);brow(g,404,128,328,98);omouth(g,386,26,24)});
FB('down',g=>{eyeW(g,170,222,48,18,0,20);eyeW(g,342,222,48,18,0,20);brow(g,118,130,190,106);brow(g,394,130,322,106);omouth(g,384,24,20)});
FB('det',g=>{eyeD(g,170,226);eyeD(g,342,226);brow(g,120,170,200,196);brow(g,392,170,312,196);mouth(g,[206,372,256,366,306,372],15)});
FB('glaze',g=>{for(const x of[170,342]){g.fillStyle='#17110f';g.beginPath();g.ellipse(x,226,24,34,0,0,7);g.fill()}mouth(g,[214,370,256,380,298,370])});
FB('stare',g=>{for(const x of[166,346]){g.fillStyle='#fff';g.strokeStyle='#17110f';g.lineWidth=8;g.beginPath();g.ellipse(x,222,46,42,0,0,7);g.fill();g.stroke();g.fillStyle='#17110f';g.beginPath();g.arc(x,222,10,0,7);g.fill()}mouth(g,[212,366,256,366,300,366],12)});
FB('grim',g=>{eyeD(g,170,226);eyeD(g,342,226);brow(g,124,144,196,150);brow(g,388,144,316,150);mouth(g,[206,376,256,360,306,376])});
// ---------- people
const mkMara=()=>{const s=avatar({kind:'bare',skin:0x8a5a3c,top:0x6a3fb5,pant:0x2b2f45,shoe:0xf3efe6});const HC=0x1a120e;
 put3(s,HC,[[1.62,.42,1.54,0,1.46,-.03,0,.14],[1.6,1.1,.32,0,.92,-.67],[.2,.62,1.2,.78,1.12,-.1],[.2,.62,1.2,-.78,1.12,-.1],[.75,.26,.24,-.34,1.33,.7,.12],[.75,.26,.24,.36,1.33,.7,-.12]]);
 const bm=M(HC),tie=M(0xffd23a);for(const sx of[-1,1]){const b=new T.Group();b.position.set(sx*.62,.95,-.5);for(let i=0;i<4;i++)b.add(bs(.34-i*.03,.4,.34-i*.03,bm,0,-.32*i,-.05*i,.1));b.add(bs(.26,.14,.26,tie,0,-1.18,-.2,.05));b.rotation.z=sx*.08;b.rotation.x=.18;s.head.add(b)}
 s.G.add(bs(1.5,.5,.5,M(0x5a32a0),0,3.95,-.55,.15),bs(1.25,.55,.1,M(0x5c35a8),0,2.45,.5,.04));
 const mn=new T.Mesh(new T.PlaneGeometry(.95,.95),new T.MeshLambertMaterial({transparent:true,map:ctex(128,128,g=>{g.fillStyle='#ffe066';g.beginPath();g.arc(64,64,48,0,7);g.fill();g.globalCompositeOperation='destination-out';g.beginPath();g.arc(88,50,44,0,7);g.fill()})}));mn.position.set(0,3.25,.512);s.G.add(mn);return s};
const mkNico=()=>{const s=avatar({kind:'bare',skin:0x8a5a3c,top:0x3fae6a,pant:0x3fae6a,shoe:0x2c5e8a});const hc=0x1a120e;
 put3(s,hc,[[1.6,.34,1.52,0,1.44,-.02,0,.14],[1.58,.8,.3,0,1.05,-.66],[.18,.5,1.1,.78,1.2,-.12],[.18,.5,1.1,-.78,1.2,-.12],[.5,.36,.5,-.42,1.66,.3],[.5,.38,.5,.1,1.72,.42],[.48,.34,.5,.5,1.64,.05],[.5,.36,.5,-.2,1.7,-.25],[.46,.34,.48,.36,1.66,-.45]]);
 const sp=M(0x2a8a50);[[.5,3.4],[-.4,2.8],[.3,2.55],[-.6,3.55]].forEach(([x,y])=>s.G.add(bs(.3,.3,.06,sp,x,y,.52,.04)));s.G.add(bs(2.02,.3,1.02,M(0xc8f06a),0,2.15,0,.04));return s};
const mkMom=()=>{const s=avatar({kind:'bare',skin:0x8a5a3c,top:0xe8d8c8,pant:0xe8d8c8,shoe:0xe8d8c8});put3(s,0xd94f8a,[[1.72,.9,1.66,0,1.5,-.06,0,.3],[1.66,1.2,.5,0,1.0,-.62,0,.2],[1.74,.24,1.7,0,1.08,-.02,0,.1]]);return s};
const mkOld=()=>{const s=avatar({kind:'bare',skin:0xd9a882,top:0x7a5a3a,pant:0x4a4a52,shoe:0x2a2018});put3(s,0xd8d8dc,[[1.62,.2,1.3,0,1.38,-.15,0,.08],[1.6,.8,.3,0,.96,-.66],[.2,.6,1.0,.78,1.0,-.2],[.2,.6,1.0,-.78,1.0,-.2],[1.0,.16,.18,0,1.15,.72,0,.05]]);s.G.add(bs(.5,1.7,.08,M(0xe8e0d0),0,3.15,.5,.03));return s};
const mkLady=()=>{const s=avatar({kind:'bare',skin:0xf0c8a8,top:0x4a7ac0,pant:0x4a7ac0,shoe:0xf2b0c0});put3(s,0x9a6a3a,[[1.62,.42,1.54,0,1.44,-.04,0,.16],[1.6,1.0,.32,0,.95,-.67],[.2,.75,1.1,.78,1.05,-.15],[.2,.75,1.1,-.78,1.05,-.15],[.8,.7,.75,0,1.92,-.2,0,.24]]);const rb=M(0x3d68aa);for(const l of[s.lL,s.lR])l.add(bs(1.02,1.2,1.02,rb,0,-.5,0,.05));return s};
const mara=mkMara(),nico=mkNico(),mom=mkMom(),old=mkOld(),lady=mkLady(),CAST=[mara,nico,mom,old,lady];
// ---------- Mr. Hops
const hopsFace=ctex(256,256,g=>{g.fillStyle='#e8a4b4';g.beginPath();g.moveTo(108,118);g.lineTo(148,118);g.lineTo(128,140);g.closePath();g.fill();g.strokeStyle='#1a1012';g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(128,140);g.lineTo(128,160);g.stroke();
 g.beginPath();g.moveTo(52,158);g.quadraticCurveTo(128,222,204,158);g.stroke();g.lineWidth=5;for(let i=0;i<9;i++){const u=i/8,x=52+152*u,y=158+64*4*u*(1-u)*.5*1.0;g.beginPath();g.moveTo(x,y-14);g.lineTo(x,y+14);g.stroke()}});
const mkHops=()=>{const G=new T.Group(),c=M(0xb59aa2),cr=M(0xf0e2d4),pk=M(0xe89aa8),bk=M(0x0c0a0c),rd=M(0xd02a2a),d={G};
 G.add(box(1.15,1.15,.95,c,0,.62,0,.25),bs(.75,.75,.1,cr,0,.6,.46,.2));
 for(const x of[-.34,.34])G.add(box(.42,.36,.7,c,x,.18,.36,.15),bs(.3,.22,.06,cr,x,.18,.72,.05));
 const arms=[-.68,.68].map(x=>{const a=new T.Group();a.position.set(x,1.0,0);a.add(box(.3,.7,.32,c,0,-.3,0,.12));G.add(a);return a});d.arms=arms;
 const H_=d.head=new T.Group();H_.rotation.order='YXZ';H_.position.set(0,1.2,0);G.add(H_);H_.add(box(1.3,1.1,1.05,c,0,.55,0,.3));
 const fp=new T.Mesh(new T.PlaneGeometry(1.1,1.1),new T.MeshLambertMaterial({map:hopsFace,transparent:true,polygonOffset:true,polygonOffsetFactor:-2}));fp.position.set(0,.5,.53);H_.add(fp);
 d.ears=[-.32,.32].map((x,i)=>{const e=new T.Group();e.position.set(x,1.05,-.05);e.add(box(.34,1.25,.2,c,0,.62,0,.12),bs(.2,.95,.05,pk,0,.6,.1,.05));e.rotation.z=x>0?-.12:.1;H_.add(e);return e});
 const btn=(x,y)=>{const b=new T.Group();const m=new T.Mesh(new T.CylinderGeometry(.13,.13,.07,16),bk);m.rotation.x=Math.PI/2;b.add(m,bs(.05,.05,.02,M(0xffffff,{emissive:0x666666}),.04,.04,.04,.01));b.position.set(x,y,.56);H_.add(b);return b};
 d.eR=btn(.27,.78);d.eL=btn(-.27,.78);
 d.thread=bs(.025,.3,.025,M(0x2a2024),-.27,.62,.56,.005);H_.add(d.thread);
 d.st=[.7,-.7].map(r=>{const q=bs(.36,.05,.03,rd,-.27,.78,.6,.01);q.rotation.z=r;H_.add(q);return q});
 const gl=d.glow=[-.27,.27].map(x=>{const q=halo(0xff4030,.9);q.position.set(x,.78,.66);H_.add(q);return q});
 d.set=(o={})=>{const sewn=!!o.sewn;d.eL.position.set(-.27,sewn?.78:.38+Math.sin((o.t||0)*3)*.03,sewn?.56:.6);d.eL.rotation.z=sewn?0:.5;d.thread.visible=!sewn;d.st.forEach(q=>q.visible=sewn);H_.rotation.set(-(o.up||0),o.yaw||0,o.tilt||0);gl.forEach(q=>{q.visible=!!o.glow;q.material.opacity=o.glow||0});d.ears[1].rotation.z=o.flop?-.9:-.12};return d};
const hops=mkHops();
// ---------- the bin
const binT=ctex(256,256,g=>{g.fillStyle='#2f6b3a';g.fillRect(0,0,256,256);g.fillStyle='rgba(0,0,0,.18)';for(let i=0;i<6;i++)g.fillRect(0,40+i*36,256,5);g.fillStyle='#f0f0e0';g.font='900 46px Montserrat';g.textAlign='center';g.fillText('14',128,120)});
const mkBin=()=>{const G=new T.Group(),gm=M(0x2f6b3a),gd=M(0x24552e),d={G};G.rotation.order='YXZ';
 G.add(box(2.1,3.1,2.1,gm,0,1.95,0,.12),bs(1.95,.05,1.95,BM(0x020202),0,3.48,0,0));const fr=pl(2.0,3.0,M(0xffffff,{map:binT}),0,1.95,1.06);G.add(fr);
 for(const x of[-.85,.85]){const w=new T.Mesh(new T.CylinderGeometry(.38,.38,.3,16),M(0x151515));w.rotation.z=Math.PI/2;w.position.set(x,.38,-.85);G.add(w)}G.add(bs(2.2,.3,.3,gd,0,3.35,-1.15,.08));
 const L=d.lid=new T.Group();L.position.set(0,3.52,-1.1);L.add(box(2.3,.22,2.3,gd,0,0,1.1,.06),bs(.9,.14,.18,gd,0,-.08,2.25,.05));G.add(L);
 const eyes=d.eyes=new T.Group();eyes.position.set(0,3.66,.78);const em=BM(0xeaffc8);em.toneMapped=false;for(const x of[-.42,.42]){eyes.add(new T.Mesh(new T.SphereGeometry(.13,12,10),em));eyes.children.at(-1).position.x=x;const q=halo(0xb8ff70,1.6);q.position.set(x,0,.05);eyes.add(q)}G.add(eyes);
 d.set=(o={})=>{L.rotation.x=-(o.lid||0);eyes.visible=(o.eyes||0)>0;eyes.children.forEach(c=>{if(c.isSprite)c.material.opacity=o.eyes||0});eyes.scale.y=o.blink?.15:1};return d};
const bin=mkBin();
// the long arm (two segments, a hand with four long fingers)
const armM=M(0x1c2320),armM2=M(0x2a332e);const LA={up:new T.Mesh(new T.BoxGeometry(1,1,1),armM),lo:new T.Mesh(new T.BoxGeometry(1,1,1),armM2),j:bs(.42,.42,.42,armM,0,0,0,.15),hd:new T.Group()};
LA.hd.add(bs(.62,.55,.22,armM2,0,-.25,0,.08));LA.f=[];for(let i=0;i<4;i++){const f=new T.Group();f.position.set(-.24+i*.16,-.48,0);f.add(bs(.11,.8,.12,armM2,0,-.38,0,.04));const f2=new T.Group();f2.position.y=-.76;f2.add(bs(.1,.62,.11,armM,0,-.28,0,.04));f.add(f2);f.rotation.z=(i-1.5)*.12;LA.hd.add(f);LA.f.push([f,f2])}
const armSet=(a,e,b,dir,nrm,curl=.4)=>{span(LA.up,a,e,.34);span(LA.lo,e,b,.28);LA.j.position.copy(e);LA.hd.position.copy(b);const y=dir.clone().normalize().negate(),z=nrm.clone().addScaledVector(y,-nrm.dot(y)).normalize(),x=y.clone().cross(z);LA.hd.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z));LA.f.forEach(([f,f2])=>{f.rotation.x=curl*.5;f2.rotation.x=curl})};
const armVis=v=>{LA.up.visible=LA.lo.visible=LA.j.visible=LA.hd.visible=v};
// ---------- HOUSE EXTERIOR
const X=new T.Scene();X.background=new T.Color(0x0b0718);X.fog=new T.Fog(0x120a22,30,95);
const sidT=ctex(256,256,g=>{g.fillStyle='#5f6f8c';g.fillRect(0,0,256,256);for(let i=0;i<8;i++){g.fillStyle='rgba(0,0,0,.28)';g.fillRect(0,i*32+26,256,6);g.fillStyle='rgba(255,255,255,.07)';g.fillRect(0,i*32,256,4)}});sidT.wrapS=sidT.wrapT=T.RepeatWrapping;sidT.repeat.set(.12,.12);
const holeWall=(pts,holes,m)=>{const s=new T.Shape(pts.map(p=>new T.Vector2(p[0],p[1])));holes.forEach(([x0,y0,x1,y1])=>{const p=new T.Path();p.moveTo(x0,y0);p.lineTo(x1,y0);p.lineTo(x1,y1);p.lineTo(x0,y1);p.closePath();s.holes.push(p)});const q=new T.Mesh(new T.ShapeGeometry(s),m);q.receiveShadow=true;return q};
const WN={x:-5,y0:8.4,y1:12.2},WM={x:5,y0:8.4,y1:12.2};
const facade=holeWall([[-10,0],[10,0],[10,13.5],[0,19],[-10,13.5]],[[-1.6,.6,1.6,6.2],[-8.1,2.2,-4.9,5.6],[4.9,2.2,8.1,5.6],[-6.6,8.4,-3.4,12.2],[3.4,8.4,6.6,12.2]],M(0xffffff,{map:sidT}));X.add(facade);
const trim=M(0xf2ece0);
const frameW=(x,y0,y1,w=3.2)=>{X.add(bs(w+.5,.3,.4,trim,x,y0-.1,.1,.03),bs(w+.5,.3,.4,trim,x,y1+.1,.1,.03),bs(.28,y1-y0,.4,trim,x-w/2-.1,(y0+y1)/2,.1,.02),bs(.28,y1-y0,.4,trim,x+w/2+.1,(y0+y1)/2,.1,.02),bs(.14,y1-y0,.12,trim,x,(y0+y1)/2,.02,.01),bs(w+.4,.3,.9,trim,x,y0-.25,.4,.03))};
frameW(-5,8.4,12.2);frameW(5,8.4,12.2);frameW(-6.5,2.2,5.6);frameW(6.5,2.2,5.6);
X.add(bs(.4,5.8,.4,trim,-1.75,3.4,.1,.03),bs(.4,5.8,.4,trim,1.75,3.4,.1,.03),bs(3.9,.4,.4,trim,0,6.35,.1,.03));
const glassM=new T.MeshBasicMaterial({color:0x9fb8ff,transparent:true,opacity:.12,depthWrite:false});[[-5,10.3],[5,10.3],[-6.5,3.9],[6.5,3.9]].forEach(([x,y])=>X.add(pl(3.2,y>8?3.8:3.4,glassM,x,y,.02)));
// sides and roof
const sideM=M(0xffffff,{map:sidT});X.add(pl(14,13.5,sideM,-10,6.75,-7,0,-Math.PI/2),pl(14,13.5,sideM,10,6.75,-7,0,Math.PI/2));
const shT=ctex(256,256,g=>{g.fillStyle='#2b2230';g.fillRect(0,0,256,256);for(let j=0;j<8;j++)for(let i=0;i<8;i++){g.fillStyle=`hsl(${280+rnd()*20},${10+rnd()*8}%,${12+rnd()*8}%)`;g.fillRect(i*32+(j%2)*16,j*32,30,29)}});shT.wrapS=shT.wrapT=T.RepeatWrapping;shT.repeat.set(4,3);
{const rm=M(0xffffff,{map:shT});const sl=Math.hypot(10.6,5.8);for(const sx of[-1,1]){const r=pl(sl,15,rm,sx*5.1,16.45,-6.6,0,0);r.rotation.set(-Math.PI/2,0,0);r.rotation.order='ZXY';r.rotation.set(-Math.PI/2,sx*.0,0);const g=new T.Group();g.position.set(sx*5.2,16.3,-6.6);const rr_=pl(sl,15.2,rm,0,0,0);rr_.rotation.set(-Math.PI/2,0,0);g.add(rr_);g.rotation.z=-sx*Math.atan2(5.8,10.6);X.add(g)}X.add(bs(.5,.5,15.4,M(0x1e1824),0,19.05,-6.6,.05))}
// rooms behind the windows (Nico left, Mara right) and downstairs
const roomBox=(x,y,z,w,hh,d,c)=>{const q=new T.Mesh(new T.BoxGeometry(w,hh,d),M(c,{side:T.BackSide}));q.position.set(x,y,z);q.receiveShadow=true;X.add(q);return q};
const nWall=ctex(128,128,g=>{g.fillStyle='#4a9a7a';g.fillRect(0,0,128,128);g.fillStyle='#62b090';for(let i=0;i<4;i++)g.fillRect(i*32,0,12,128)});const mWall=ctex(128,128,g=>{g.fillStyle='#7a5ab0';g.fillRect(0,0,128,128);g.fillStyle='#f0d060';for(let i=0;i<6;i++){g.beginPath();g.arc(20+i*19%128,20+i*37%110,5,0,7);g.fill()}});
{const a=new T.Mesh(new T.BoxGeometry(7,6.2,5),new T.MeshLambertMaterial({map:nWall,side:T.BackSide}));a.position.set(-5,9.9,-2.6);X.add(a);const b=new T.Mesh(new T.BoxGeometry(7,6.2,5),new T.MeshLambertMaterial({map:mWall,side:T.BackSide}));b.position.set(5,9.9,-2.6);X.add(b)}
roomBox(-6.5,3.4,-2.6,6,6.4,5,0x3a2a24);roomBox(6.5,3.4,-2.6,6,6.4,5,0x3a2a24);roomBox(0,3.4,-2.8,3.6,6.2,5.2,0xc9a070);
X.add(bs(2.4,.5,.2,M(0xd8a060),-5,7.15,-4.9,.05),bs(.3,1.8,.3,M(0xe0e0e0),6.8,7.7,-4.6,.05));
const wl=[-5,5].map(x=>{const l=new T.PointLight(0xffc888,0,10,1);l.position.set(x,11.4,-2.2);X.add(l);return l});const wlD=new T.PointLight(0xffb070,0,8,1);wlD.position.set(0,4.5,-2.5);X.add(wlD);
// front door
const fdoor=new T.Group();fdoor.position.set(-1.6,0,.05);fdoor.add(box(3.2,5.6,.2,M(0x7a2f3a),1.6,3.4,0,.04));[[.85,4.6],[2.35,4.6],[.85,2.3],[2.35,2.3]].forEach(a=>fdoor.add(bs(1.1,1.7,.08,M(0x66252f),a[0],a[1],.12,.03)));fdoor.add(bs(.24,.24,.3,M(0xe0b040),2.85,3.3,.2,.08));X.add(fdoor);
// porch
const wdT=ctex(256,256,(g)=>{for(let i=0;i<8;i++){g.fillStyle=`hsl(25,30%,${30+rnd()*10}%)`;g.fillRect(0,i*32,256,30);g.fillStyle='rgba(0,0,0,.4)';g.fillRect(0,i*32+30,256,2)}});wdT.wrapS=wdT.wrapT=T.RepeatWrapping;
X.add(box(6.6,.6,4.2,M(0xffffff,{map:wdT}),0,.3,2.1,.04),box(4.2,.3,1.3,M(0x8a6a50),0,.15,4.8,.03));
for(const x of[-3.0,3.0]){X.add(box(.42,6.2,.42,trim,x,3.7,3.9,.04));}X.add(box(7.2,.4,4.8,M(0x2b2230),0,6.95,2.2,.04),bs(7.2,.3,.3,trim,0,6.65,4.55,.03));
for(const sx of[-1,1]){X.add(bs(1.0,.18,.18,trim,sx*2.5,2.2,3.95,.04));for(let i=0;i<2;i++)X.add(bs(.12,1.5,.12,trim,sx*(2.2+i*.5),1.4,3.95,.02));X.add(bs(.18,.18,3.8,trim,sx*3.1,2.2,2.0,.04));for(let i=0;i<6;i++)X.add(bs(.12,1.5,.12,trim,sx*3.1,1.4,.4+i*.6,.02))}
const plamp=new T.Group();plamp.position.set(2.5,5.0,.25);plamp.add(bs(.55,.8,.4,BM(0xffd08a),0,0,0,.08),bs(.7,.15,.5,M(0x1a1a1a),0,.45,0,.03));const plH=halo(0xffa040,4);plH.position.z=.3;plamp.add(plH);X.add(plamp);
const porchL=new T.PointLight(0xffa850,22,16,1);porchL.position.set(2.3,4.8,1.6);X.add(porchL);
// ground, driveway, street
const grT=ctex(256,256,g=>{g.fillStyle='#253a25';g.fillRect(0,0,256,256);for(let i=0;i<1400;i++){g.fillStyle=`hsl(${100+rnd()*30},${25+rnd()*15}%,${12+rnd()*14}%)`;g.fillRect(rnd()*256,rnd()*256,2,5)}});grT.wrapS=grT.wrapT=T.RepeatWrapping;grT.repeat.set(16,16);
const gr=pl(160,160,M(0xffffff,{map:grT}),0,0,20,-Math.PI/2);X.add(gr);
X.add(pl(4.4,17,M(0x6c6a70),8.6,.03,8.5,-Math.PI/2),pl(160,3,M(0x7a7880),0,.04,17.5,-Math.PI/2),pl(160,9,M(0x2a2830),0,.05,23.5,-Math.PI/2),bs(160,.25,.3,M(0x8a8890),0,.12,19,.02));
for(let i=-8;i<8;i++)X.add(pl(2.4,.25,BM(0xb0a060),i*6,.06,23.5,-Math.PI/2));
X.add(pl(1.6,3.6,M(0x7a7880),0,.035,7.3,-Math.PI/2));
const slamp=new T.Group();slamp.position.set(-11,0,18.2);slamp.add(box(.3,9.5,.3,M(0x2a2a30),0,4.75,0,.05),box(2.4,.25,.3,M(0x2a2a30),1.1,9.4,0,.05),bs(.9,.3,.6,BM(0xffe0a0),2.1,9.2,0,.05));const slampH=halo(0xffb050,6);slampH.position.set(2.1,9.1,0);slamp.add(slampH);X.add(slamp);
const streetL=new T.PointLight(0xffb060,26,24,1);streetL.position.set(-9,8.6,18.5);X.add(streetL);
// houses across the street and next door
const otherHouse=(x,z,ry,c,lit)=>{const g=new T.Group();g.position.set(x,0,z);g.rotation.y=ry;g.add(box(14,9,10,M(c),0,4.5,0,.05));const r=new T.Mesh(new T.CylinderGeometry(.01,8.4,4.5,4,1),M(0x221c28));r.rotation.y=Math.PI/4;r.scale.set(1.2,1,.85);r.position.y=11.2;g.add(r);g.add(box(9,.5,3,M(0x5a4636),0,.25,6.5,.04),box(.3,4.4,.3,trim,-4.2,2.4,7.8,.03),box(.3,4.4,.3,trim,4.2,2.4,7.8,.03),box(9.4,.3,3.4,M(0x221c28),0,4.7,6.6,.03),bs(2,3.8,.1,M(0x3a3040),0,2.4,5.05,.03));lit.forEach(([wx,wy])=>{const w=bs(2.2,2.4,.1,BM(0xffcf80),wx,wy,5.06,.02);g.add(w)});X.add(g);return g};
otherHouse(-4,40,Math.PI,0x4a5a6e,[[-4,6.5],[4,2.6]]);otherHouse(16,40,Math.PI,0x6e5a4a,[[4,6.5]]);otherHouse(-24,40,Math.PI,0x5a4a6e,[[-4,2.6],[4,6.5]]);otherHouse(-25,0,Math.PI/2,0x546a5e,[[3,6.5]]);
// picket fences
for(const sx of[-1,1])for(let i=0;i<22;i++)X.add(bs(.25,1.6,.12,M(0xd8d0c0),sx*(11+i*.6),.8,14,.03));
const xh=new T.HemisphereLight(0x7a64c8,0x221830,.75);X.add(xh);
const moon=new T.DirectionalLight(0x9c8cff,1.3);moon.position.set(-14,26,30);moon.castShadow=true;moon.shadow.mapSize.set(2048,2048);Object.assign(moon.shadow.camera,{left:-22,right:22,top:24,bottom:-6,far:90});moon.shadow.normalBias=.04;X.add(moon,moon.target);moon.target.position.set(0,0,6);
const xk=new T.PointLight(0xfff0e6,0,14,1);X.add(xk);const xg=new T.PointLight(0xb8ff70,0,9,1);X.add(xg);
X.add(hops.G,bin.G,LA.up,LA.lo,LA.j,LA.hd);
// ---------- BEDROOMS (Nico x0=0, Mara x0=40, Mom x0=80)
const I=new T.Scene();I.background=new T.Color(0x05040a);
const nightT=ctex(256,320,g=>{const q=g.createLinearGradient(0,0,0,320);q.addColorStop(0,'#0d0722');q.addColorStop(1,'#3a2a5a');g.fillStyle=q;g.fillRect(0,0,256,320);g.fillStyle='#f4f1d8';for(let i=0;i<26;i++)g.fillRect(rnd()*256,rnd()*170,2,2);g.fillStyle='#0a0612';g.fillRect(0,250,256,70);for(let i=0;i<5;i++)g.fillRect(i*60,200+rnd()*30,50,100);g.fillStyle='#ffcf80';g.fillRect(40,232,10,12);g.fillRect(190,220,10,12)});
const dayT=ctex(256,320,g=>{const q=g.createLinearGradient(0,0,0,320);q.addColorStop(0,'#c9b8e0');q.addColorStop(1,'#f2c8b8');g.fillStyle=q;g.fillRect(0,0,256,320);g.fillStyle='#6a5a72';g.fillRect(0,250,256,70);for(let i=0;i<5;i++)g.fillRect(i*60,205+rnd()*30,50,100)});
const room=(x0,wa,wb,bedC,blk)=>{const g=new T.Group();g.position.x=x0;const wt=ctex(256,256,q=>{q.fillStyle=wa;q.fillRect(0,0,256,256);q.fillStyle=wb;for(let i=0;i<4;i++)q.fillRect(i*64,0,22,256)});wt.wrapS=wt.wrapT=T.RepeatWrapping;wt.repeat.set(4,1);const wm=M(0xffffff,{map:wt});
 const f=new T.Mesh(new T.PlaneGeometry(16,16),M(0xd0b0a0,{map:plank}));f.rotation.x=-Math.PI/2;f.receiveShadow=true;g.add(f);
 const back=holeWall([[-8,0],[8,0],[8,10],[-8,10]],[[.8,3.6,4.2,8.4]],wm);back.position.z=-8;g.add(back);
 g.add(pl(16,10,wm,-8,5,0,0,Math.PI/2),pl(16,10,wm,8,5,0,0,-Math.PI/2),pl(16,10,wm,0,5,8,0,Math.PI),pl(16,16,M(0xd8d2c8),0,10,0,Math.PI/2));
 const fr=M(0xf2ece0);g.add(bs(3.9,.3,.5,fr,2.5,3.45,-8,.03),bs(3.9,.3,.5,fr,2.5,8.55,-8,.03),bs(.3,5.1,.5,fr,.65,6,-8,.03),bs(.3,5.1,.5,fr,4.35,6,-8,.03),bs(.12,4.8,.2,fr,2.5,6,-8,.02),bs(4.2,.25,1.0,fr,2.5,3.4,-7.6,.03));
 const sky_=pl(14,12,BM(0xffffff,{map:nightT}),2.5,6,-14);g.add(sky_);g.sky=sky_;
 g.add(bs(16,.5,.2,fr,0,.25,-7.9,.02));
 // bed along the left wall, head at the back
 const bf=M(0x6a4a30);g.add(bs(4.4,1.2,7.6,bf,-5.6,.9,-3.6,.1),bs(4.4,3.6,.4,bf,-5.6,1.8,-7.6,.1),bs(4.2,.7,7.2,M(0xf2ead8),-5.6,1.8,-3.6,.2),bs(4.3,.5,5,M(bedC),-5.6,2.2,-2.4,.2),bs(2.8,.6,1.4,M(0xffffff),-5.6,2.4,-6.4,.25));
 // nightstand + clock
 g.add(bs(1.8,2.2,1.6,M(0x5b3a22),-2.4,1.1,-7,.05));
 const cc=document.createElement('canvas');cc.width=256;cc.height=128;const ct=new T.CanvasTexture(cc);const cm=BM(0xffffff,{map:ct});cm.toneMapped=false;g.add(bs(1.5,.8,.6,M(0x141414),-2.4,2.6,-7,.08));const cf=pl(1.3,.62,cm,-2.4,2.6,-6.68);g.add(cf);let ck='';g.clock=s=>{if(ck==s)return;ck=s;const q=cc.getContext('2d');q.fillStyle='#050202';q.fillRect(0,0,256,128);q.fillStyle='#ff3a2a';q.shadowColor='#ff3a2a';q.shadowBlur=14;q.font='900 92px Montserrat';q.textAlign='center';q.textBaseline='middle';q.fillText(s,128,70);ct.needsUpdate=true};g.clock('3:00');
 const cl_=new T.PointLight(0xff3020,2.2,4,1);cl_.position.set(-2.4,2.8,-6);g.add(cl_);
 // door in the front wall
 const dr=new T.Group();dr.position.set(-3.6,0,7.9);dr.add(bs(3.2,7,.2,M(0xf2e6cc),1.6,3.5,0,.04),bs(.3,.3,.3,M(0xe0b040),2.9,3.4,-.2,.1));g.add(dr);g.door=dr;g.add(bs(.3,7.4,.4,fr,-3.7,3.7,7.9,.03),bs(.3,7.4,.4,fr,-.2,3.7,7.9,.03),bs(3.8,.3,.4,fr,-1.95,7.3,7.9,.03));
 const hall=pl(3.4,7,BM(0x3a2a1a),-1.95,3.5,8.3,0,Math.PI);g.add(hall);
 if(blk)blk(g);I.add(g);return g};
const RN=room(0,'#3f8a6c','#4a9a7a',0x3fae6a,g=>{ // dinosaurs + toy shelf
 const dino=ctex(256,200,q=>{q.fillStyle='#f2e2b0';q.fillRect(0,0,256,200);q.fillStyle='#2f8a4a';q.beginPath();q.ellipse(120,120,70,40,0,0,7);q.fill();q.fillRect(160,50,26,70);q.beginPath();q.ellipse(190,52,32,20,0,0,7);q.fill();q.fillRect(70,140,18,40);q.fillRect(140,140,18,40);q.beginPath();q.moveTo(50,120);q.lineTo(0,150);q.lineTo(60,140);q.fill()});g.add(pl(2.6,2,M(0xffffff,{map:dino}),-4.6,6.6,-7.95));
 g.add(bs(1.6,5.6,4.4,M(0x8a5a38),7.1,2.8,1.6,.05));for(let i=0;i<9;i++)g.add(bs(.8,.7+rnd()*.5,.8,M(new T.Color().setHSL(rnd(),.6,.5)),6.6,1.3+(i%3)*1.8,.2+Math.floor(i/3)*1.3,.15));
 g.add(bs(6,.08,5,M(0xe0a050),1.4,.05,0,.03));});
const RM=room(40,'#5a3f8a','#664a9a',0x6a3fb5,g=>{const mp=ctex(200,260,q=>{q.fillStyle='#1a1440';q.fillRect(0,0,200,260);q.fillStyle='#ffe066';q.beginPath();q.arc(100,110,60,0,7);q.fill();q.fillStyle='#1a1440';q.beginPath();q.arc(130,90,56,0,7);q.fill();q.fillStyle='#fff';for(let i=0;i<12;i++)q.fillRect(rnd()*200,rnd()*260,3,3)});g.add(pl(2,2.6,M(0xffffff,{map:mp}),-4.6,6.6,-7.95),bs(5,.08,4,M(0x3a8ab0),1.4,.05,0,.03),bs(3,3.4,1.6,M(0x5b3a22),6.8,1.7,2,.05))});
const RO=room(80,'#8a6a4a','#946f52',0xb05050,g=>{g.add(bs(5.8,.08,5,M(0x8a3a4a),1.4,.05,0,.03),bs(3,2.4,1.6,M(0x5b3a22),6.8,1.2,-5,.05))});
const ih=new T.HemisphereLight(0x8a7ad0,0x2a1e30,.85);I.add(ih);
const ik=new T.SpotLight(0xfff0e0,45,40,.8,.6,1);ik.castShadow=true;ik.shadow.mapSize.set(1024,1024);ik.shadow.normalBias=.04;I.add(ik,ik.target);
const ilamp=new T.PointLight(0xffb070,0,18,1);I.add(ilamp);const imoon=new T.PointLight(0x8a90ff,0,16,1);I.add(imoon);const ifill=new T.PointLight(0xfff0e6,0,12,1);I.add(ifill);
// ---------- overlay: LAST TOUCHED tag
const tagOf=t=>t<DROP?null:t<HUG?'MARA':t<GRAB+.35?'NICO':'MARA';
const tagFlip=[DROP,HUG,GRAB+.35];
const tag=(t,t0)=>{const who=tagOf(t);if(!who)return;const bump=tagFlip.reduce((m,q)=>t>=q&&t<q+.45?Math.max(m,1-(t-q)/.45):m,0);const red=who=='NICO'||(t>GRAB+.35);
 scaled(540,300,pop(t,t0,.2)*(1+.1*bump),()=>{const j=bump>.5?(h(Math.floor(t*30))-.5)*14:0;o.save();o.translate(j,0);rr(150,236,780,128,36,'rgba(12,8,20,.92)');o.lineWidth=6;o.strokeStyle=red?'#ff4a3a':'#ffd23a';o.stroke();
  o.drawImage(hopsIcon,176,252,96,96);F(32,700);tx('LAST TOUCHED',300,286,'#c9b8e8');F(62);tx(who,300,346,red?'#ff6a5a':'#ffffff');o.restore()})};
const hopsIcon=(()=>{const c=document.createElement('canvas');c.width=c.height=96;const g=c.getContext('2d');g.fillStyle='#b59aa2';g.fillRect(28,0,14,40);g.fillRect(54,0,14,40);g.beginPath();g.roundRect(14,30,68,60,16);g.fill();g.fillStyle='#0c0a0c';g.beginPath();g.arc(36,54,6,0,7);g.arc(60,54,6,0,7);g.fill();g.strokeStyle='#1a1012';g.lineWidth=3;g.beginPath();g.moveTo(28,70);g.quadraticCurveTo(48,84,68,70);g.stroke();return c})();
const clockCard=(t,t0,s)=>{scaled(540,330,pop(t,t0,.18),()=>{rr(300,250,480,150,36,'rgba(5,2,2,.92)');o.lineWidth=5;o.strokeStyle='#ff3a2a';o.stroke();o.shadowColor='#ff3a2a';o.shadowBlur=20;F(110);tx(s,540,365,'#ff3a2a','center');o.shadowBlur=0})};
// ---------- per-frame helpers
const at3=(s,sc,x,y,z,ry=0)=>{s.G.visible=true;sc.add(s.G);s.G.position.set(x,y,z);s.G.rotation.set(0,ry,0)};
const walk=(s,t,k=1,f=9)=>{const w=Math.sin(t*f)*.55*k;s.lL.rotation.x=w;s.lR.rotation.x=-w;s.aL.rotation.x=-w*.7;s.aR.rotation.x=w*.7;s.G.position.y+=Math.abs(Math.sin(t*f))*.06*k};
const sit=s=>{s.lL.rotation.x=s.lR.rotation.x=-1.57};
const nightX=()=>{X.background.set(0x0b0718);X.fog.color.set(0x120a22);xh.color.set(0x7a64c8);xh.groundColor.set(0x221830);xh.intensity=.75;moon.color.set(0x9c8cff);moon.intensity=1.3;porchL.intensity=22;plamp.children[0].material.color.set(0xffd08a);plH.visible=true;streetL.intensity=26;slampH.visible=true};
const dawnX=()=>{X.background.set(0xb8a0c8);X.fog.color.set(0xc8b0c8);xh.color.set(0xf0d8e8);xh.groundColor.set(0x5a4a50);xh.intensity=1.25;moon.color.set(0xffd8c0);moon.intensity=1.6;porchL.intensity=0;plamp.children[0].material.color.set(0x8a7a60);plH.visible=false;streetL.intensity=0;slampH.visible=false};
const reset=t=>{CAST.forEach((s,i)=>{s.G.visible=false;resetArm(s.aL);resetArm(s.aR);idle(s,t+i);s.G.scale.setScalar(1);s.G.rotation.order='YXZ';s.face(natural(t,i*.7)?'blink':'flat')});nico.G.scale.setScalar(.74);mom.face('sleep');old.face('stare');lady.face('stare');
 hops.G.visible=true;X.add(hops.G);hops.G.rotation.set(0,0,0);hops.G.scale.setScalar(1);hops.set({t,sewn:t>A('d1')});hops.arms.forEach(a=>a.rotation.set(0,0,0));bin.G.visible=true;bin.G.rotation.set(0,0,0);bin.set({});bin.G.position.set(8.4,0,16.2);armVis(false);
 nightX();wl[0].intensity=7;wl[1].intensity=7;wlD.intensity=3;fdoor.rotation.y=0;xk.intensity=0;xg.intensity=0;
 ih.intensity=.85;ik.intensity=45;ilamp.intensity=0;imoon.intensity=0;ifill.intensity=0;[RN,RM,RO].forEach(r=>{r.sky.material.map=nightT;r.door.rotation.y=0;r.clock('3:00')})};
// hold the rabbit in front of the chest of s
const carryH=(s,k=1,dz=1.15,dy=2.55,dx=0)=>{s.G.updateMatrixWorld(true);const p=s.G.localToWorld(V(dx,dy,dz));const sc=s.G.parent;sc.add(hops.G);hops.G.visible=true;hops.G.position.copy(p);hops.G.scale.setScalar(s===nico?.62:.78);hops.G.rotation.set(0,s.G.rotation.y,0);const sk=s===nico?.74:1;armTo(s,s.aL,p.clone().add(V(.5*sk,.5*sk,0).applyEuler(s.G.rotation)),k);armTo(s,s.aR,p.clone().add(V(-.5*sk,.5*sk,0).applyEuler(s.G.rotation)),k)};
window.frame=t=>{let sc=X,blur=0,black=0;const post=[];reset(t);
 const showTag=(t0=-1)=>post.push(()=>tag(t,t0));
 if(t<HOOKB){ // HOOK: the bin at the steps, eyes in the gap; Mr. Hops on the step
  const k=t/HOOKB;bin.G.position.set(-2.3,0,5.6);bin.G.rotation.y=.45;bin.set({lid:mix(.42,.55,k),eyes:1,blink:t>1.2&&t<1.3});xg.position.set(-1.4,4.4,8.2);xg.intensity=5;
  hops.G.position.set(.2,.6,3.5);hops.G.rotation.y=-.15;hops.set({t,sewn:1,up:-.05,yaw:mix(-.1,.25,k)});xk.position.set(1.5,3,8.5);xk.intensity=6;
  look(mix(1.4,1.0,k),mix(2.8,3.0,k),mix(12.6,11.0,k),-1.0,mix(2.9,3.0,k),4.6,mix(50,46,k),mix(-.04,.02,k));
 }else if(t<A('b1')){ // the rabbit's head snaps to us
  const k=S2(t,HOOKB,A('b1'));hops.G.position.set(.2,.6,3.5);hops.G.rotation.y=-.15;const s=sm(SNAP-HOOKB-.05,SNAP-HOOKB+.12,t-HOOKB);hops.set({t,sewn:1,yaw:mix(-.6,-.35,s),tilt:mix(0,.22,s),glow:.0});bin.G.position.set(-2.3,0,5.6);bin.G.rotation.y=.45;bin.set({lid:.55,eyes:1});xg.position.set(-1.4,4.4,8.2);xg.intensity=4;xk.position.set(-.2,2.6,7);xk.intensity=7;
  look(mix(-.2,-.05,k),mix(2.65,2.6,k),mix(8.2,7.6,k),.35,2.45,3.5,mix(40,36,k),.0);if(t>SNAP&&t<SNAP+.3)shake(t,.12);
 }else if(t<A('b2')){ // Nico lets her throw him out (his room, lamp-lit). The rabbit's head follows her.
  sc=I;const k=S2(t,A('b1'),A('b2'));ilamp.position.set(-2.4,4.5,-5);ilamp.intensity=14;ik.position.set(4,9,6);ik.target.position.set(-2,2.5,-3);
  at3(nico,I,-4.4,1.4,-2.6,.7);sit(nico);nico.face(natural(t)?'blink':'sad');at3(mara,I,-.6,0,-1.0,-1.25);mara.face('grim');
  mara.G.updateMatrixWorld(true);const p=mara.G.localToWorld(V(-.2,3.2,1.7));I.add(hops.G);hops.G.position.copy(p);hops.G.position.y-=1.0;hops.G.scale.setScalar(.78);hops.G.rotation.set(0,mara.G.rotation.y+Math.PI*.15,0);armTo(mara,mara.aR,p.clone().add(V(0,.6,0)));if(k<.5){hops.set({t,yaw:mix(-.5,.2,sm(.2,1,k*2)),flop:1});look(mix(2.8,2.5,k),mix(5.2,5.0,k),mix(9.8,9.2,k),-2.0,mix(3.7,3.6,k),-1.8,mix(56,54,k),.02)}
  else{const u=(k-.5)*2;mara.G.visible=false;hops.G.position.y+=Math.sin(t*2.2)*.03;hops.set({t,yaw:mix(-.9,0,sm(.15,.6,u))});hops.G.updateMatrixWorld(true);const hp=hops.head.localToWorld(V(0,.5,0)),dir=V(0,0,1).transformDirection(hops.G.matrixWorld);ifill.position.set(hp.x+dir.x*2,hp.y+1,hp.z+dir.z*2);ifill.intensity=9;look(hp.x+dir.x*mix(3.6,3.0,u),hp.y+.15,hp.z+dir.z*mix(3.6,3.0,u),hp.x,hp.y-.1,hp.z,40,.03);if(t>A('b1')+1.6+.25*1.6&&t<A('b1')+2.2)shake(t,.05)}
 }else if(t<A('b3')){ // the rabbit that watched him sleep
  sc=I;const k=S2(t,A('b2'),A('b3'));imoon.position.set(2.5,6,-6);imoon.intensity=8;ik.intensity=10;ik.position.set(2,9,-2);ik.target.position.set(-5,2,-4);ih.intensity=.5;
  at3(nico,I,-5.6,2.5,-2.4,0);nico.G.rotation.x=-Math.PI/2;nico.face('sleep');I.add(hops.G);hops.G.position.set(-2.5,2.2,-6.2);hops.G.scale.setScalar(.62);hops.G.rotation.y=-Math.PI/2+.75;hops.set({t,yaw:mix(-.35,.15,k),up:.08});RN.clock('9:14');ifill.position.set(-2,5,-3);ifill.intensity=3;
  look(mix(-3.3,-3.6,k),mix(6.6,6.4,k),mix(.6,0,k),-4.0,1.9,-5.4,mix(56,52,k),.03);
 }else if(t<A('c1')){ // I dropped him in the bin myself (curb, dusk)
  const k=S2(t,A('b3'),A('c1'));bin.G.position.set(8.4,0,16.2);bin.G.rotation.y=-.4;const op=1-sm(DROP+.15,DROP+.55,t);bin.set({lid:mix(0,1.9,sm(0,.2,k))*op});at3(mara,X,9.2,0,14.8,-.46);mara.face('grim');
  const f=S2(t,DROP,DROP+.35),lw=sm(A('b3'),A('b3')+.45,t),p=V(8.45,mix(2.75,1.95,lw)-1.6*f*f,15.8);hops.G.position.copy(p);hops.G.scale.setScalar(.7);hops.G.rotation.set(0,-.4,0);hops.set({t,yaw:.3});hops.G.visible=p.y>1.05;armTo(mara,mara.aR,t<DROP?p.clone().add(V(0,2.42,0)):V(8.5,4.6+.4*f,15.4),1);xk.position.set(12,6,19);xk.intensity=9;
  look(mix(15.8,15.2,k),mix(7.4,7.0,k),mix(22.8,22.0,k),8.9,mix(3.5,3.4,k),15.6,mix(44,42,k),.02);
 }else if(t<A('c2')){ // 3:00. Wheels.
  sc=I;const k=S2(t,A('c1'),A('c2'));RM.clock(t<T300?'2:59':'3:00');imoon.position.set(42.5,6,-6);imoon.intensity=6;ik.intensity=12;ik.position.set(44,9,-2);ik.target.position.set(35,2,-4);ih.intensity=.45;
  if(t<A('c1')+1.55){look(37.6,mix(3.0,2.9,k),mix(-1.6,-2.4,k),37.6,2.6,-7,36,0);post.push(()=>{})}
  else{const u=S2(t,A('c1')+1.55,A('c2'));const q=sm(.1,.5,u);at3(mara,I,34.4,mix(2.65,.2,q),mix(-1.5,-3.5,q),0);mara.G.rotation.x=-Math.PI/2*(1-q);mara.lL.rotation.x=mara.lR.rotation.x=-1.57*q;mara.face(u<.12?'sleep':'side');mara.head.rotation.y=-.35*sm(.5,.8,u);ifill.position.set(37,5.6,1.5);ifill.intensity=7;look(mix(37.9,37.6,u),mix(6.2,5.8,u),mix(3.0,2.4,u),34.6,mix(3.4,4.2,u),-3.6,50,.02)}
  
 }else if(t<A('d1')){ // the bin rolls up the driveway by itself (from her window)
  const k=S2(t,A('c2'),A('d1'));const c=A('c2')+1.75;const z=mix(16.2,6.6,sm(0,1,k)),x=mix(8.4,3.4,sm(.55,1,k));bin.G.position.set(x,0,z);bin.G.rotation.y=Math.PI+mix(0,.5,sm(.55,1,k));bin.G.position.y=Math.abs(Math.sin(t*14))*.04;bin.set({lid:.08,eyes:.0});hops.G.visible=false;
  xk.position.set(x+2,6,z+3);xk.intensity=6;if(t<c){const u=S2(t,A('c2'),c);look(mix(5.6,5.4,u),mix(11.4,11.2,u),.8,x,1.2,z,mix(52,50,u),.03);wl[1].intensity=0}
  else{const u=S2(t,c,A('d1'));look(x+mix(3.2,2.8,u),2.4,z+mix(7.2,6.4,u),x,1.6,z,50,-.04)}
  
 }else if(t<A('d2')){ // morning: the rabbit on the porch
  dawnX();const k=S2(t,A('d1'),A('d2'));fdoor.rotation.y=-mix(0,1.6,sm(0,.25,k));hops.G.position.set(.8,.6,2.9);hops.G.rotation.y=-.1;hops.set({t,sewn:1,yaw:.0,up:-.1});at3(mara,X,.2,.6,.0,0);mara.face(k<.35?'flat':'fear');mara.head.rotation.x=.25*sm(.3,.5,k);walk(mara,t,1-sm(.1,.3,k));
  look(mix(2.4,2.0,k),mix(4.8,4.6,k),mix(11.4,10.4,k),.5,mix(4.0,4.2,k),1.4,mix(52,48,k),.02);
 }else if(t<A('e1')){ // close: the eye, sewn back on
  dawnX();const k=S2(t,A('d2'),A('e1'));hops.G.position.set(.8,.6,2.9);hops.G.rotation.y=-.1;hops.set({t,sewn:1,yaw:mix(0,.12,k),tilt:mix(0,-.15,sm(.5,.9,k)),up:-.1});fdoor.rotation.y=-1.6;xk.position.set(1,3.4,6);xk.intensity=5;
  look(mix(1.05,.95,k),mix(2.6,2.55,k),mix(7.8,7.0,k),.72,2.3,2.9,mix(32,30,k),0);
 }else if(t<A('e2')){ // everyone on our street knows: neighbours staring
  dawnX();const k=S2(t,A('e1'),A('e2'));const c=A('e1')+1.55;
  if(t<c){const u=S2(t,A('e1'),c);at3(lady,X,-17.5,0,6.0,Math.PI/2+.3);lady.face('stare');lady.aL.rotation.set(-.4,0,.6);lady.aR.rotation.set(-.4,0,-.6);xk.position.set(-14,6,10);xk.intensity=8;look(mix(-11.2,-11.6,u),5.2,mix(12.6,12.2,u),-17.5,4.3,6.0,mix(56,52,u),.02)}
  else{const u=S2(t,c,A('e2'));at3(old,X,-3.0,0,28.5,Math.PI+.12);old.face('stare');at3(lady,X,.4,0,29.8,Math.PI-.15);lady.face('stare');xk.position.set(-1.3,6,22);xk.intensity=12;look(mix(-1.5,-1.2,u),4.6,mix(19.4,20.2,u),-1.3,4.0,29,mix(62,58,u),-.02)}
  hops.G.position.set(.8,.6,2.9);hops.set({t,sewn:1});
 }else if(t<A('e3')){ // it comes back for whoever touched it last: her hand pulls away
  dawnX();const k=S2(t,A('e2'),A('e3'));hops.G.position.set(.8,.6,2.9);hops.G.rotation.y=-.2;hops.set({t,sewn:1,yaw:mix(0,-.35,k),up:mix(-.1,-.3,k)});at3(mara,X,.6,.6,.9,0);mara.face(k<.5?'worry':'fear');mara.G.rotation.x=.35*(1-sm(.45,.8,k));mara.head.rotation.x=.3;armTo(mara,mara.aL,V(mix(1.0,2.4,sm(.45,.75,k)),mix(3.7,3.1,sm(.45,.75,k)),mix(2.5,1.5,sm(.45,.75,k))));xk.position.set(2.5,3.5,6);xk.intensity=5;
  look(mix(3.8,3.5,k),mix(5.0,4.8,k),mix(8.8,8.2,k),.6,mix(4.2,4.1,k),1.7,mix(58,56,k),.03);
 }else if(t<A('f1')){ // the first night it comes home; the next it comes for you: push in to Nico's window
  dawnX();const k=S2(t,A('e3'),A('f1'));const q=sm(.1,1,k);hops.G.position.set(.8,.6,2.9);hops.G.rotation.y=-.2;hops.set({t,sewn:1,up:mix(0,.5,sm(.45,.8,k)),yaw:mix(0,-.4,sm(.45,.8,k))});at3(nico,X,-5.8,6.8,-1.6,0);nico.face(natural(t)?'blink':'happy');wl[0].intensity=4;xk.position.set(-5,11,3);xk.intensity=mix(0,5,q);
  look(mix(1.0,-5.8,q),mix(3.6,10.2,q),mix(22,6.4,q),mix(.4,-5.8,q),mix(3.0,10.4,q),mix(2,0,q),mix(52,44,q),.02);
 }else if(t<A('g1')){ // Nico runs past and hugs it
  dawnX();const k=S2(t,A('f1'),A('g1'));const r=sm(0,.55,k);at3(mara,X,2.8,.6,1.0,-.45);mara.face(t>HUG-.3?'fear':'worry');armTo(mara,mara.aR,V(mix(2.4,1.6,r),3.4,mix(2.1,2.8,r)));at3(nico,X,mix(-4.6,.4,sm(0,.62,k)),.6,mix(2.4,2.9,sm(0,.62,k)),mix(Math.PI/2,.15,sm(.5,.66,k)));
  if(t<HUG-.2){walk(nico,t,1,13);nico.face('happy');hops.G.position.set(.8,.6,3.6);hops.set({t,sewn:1,up:-.1})}else{nico.face('happy');carryH(nico,1,.95,1.9,.75);hops.set({t,sewn:1,yaw:.0})}
  xk.position.set(1.5,3.5,8);xk.intensity=6;look(mix(.4,.8,k),mix(4.4,4.2,k),mix(12.4,11.2,k),.9,mix(3.2,3.1,k),2.2,mix(56,54,k),.02);if(t>HUG&&t<HUG+.3)shake(t,.1);
 }else if(t<A('m1')){ // that night, at three: the clock and her eyes
  sc=I;const k=S2(t,A('g1'),A('m1'));RM.clock(t<T300B?'2:59':'3:00');imoon.position.set(42.5,6,-6);imoon.intensity=6;ik.intensity=12;ik.position.set(44,9,-2);ik.target.position.set(35,2,-4);ih.intensity=.45;at3(mara,I,34.4,.2,-3.5,0);sit(mara);mara.face('side');mara.head.rotation.y=-.45;ifill.position.set(37,5.6,1.5);ifill.intensity=7;
  look(mix(37.0,37.3,k),mix(5.4,5.2,k),mix(2.6,1.8,k),34.6,4.9,-3.6,mix(48,44,k),.02);post.push(()=>clockCard(t,T300B-.05,t<T300B?'2:59':'3:00'));
 }else if(t<A('g2')){ // the voice from the bin under his window
  const k=S2(t,A('m1'),A('g2'));bin.G.position.set(-5,0,2.0);bin.set({lid:mix(.25,.42,k),eyes:1});xg.position.set(-5,4.2,4);xg.intensity=4;hops.G.visible=false;at3(nico,X,-5,6.8,-1.6,0);nico.G.scale.setScalar(.74);nico.face('glaze');carryH(nico,1,1.0,2.6,-.75);hops.set({t,sewn:1});xk.position.set(-5,11.5,1.4);xk.intensity=3;
  look(mix(-8.0,-8.4,k),mix(1.4,1.8,k),mix(9.4,8.2,k),-5.0,mix(5.2,7.4,k),0,mix(54,56,k),.03);
 }else if(t<A('g3')){ // Nico at his window holding it (inside, from the window)
  sc=I;const k=S2(t,A('g2'),A('g3'));imoon.position.set(2.5,6,-9);imoon.intensity=9;ik.intensity=18;ik.position.set(3,9,-12);ik.target.position.set(2.5,3,-4);ih.intensity=.55;ifill.position.set(2.4,4.6,-6.0);ifill.intensity=4;
  at3(nico,I,1.7,0,-4.8,Math.PI);nico.face('glaze');carryH(nico,1,1.0,1.9,-.65);hops.set({t,sewn:1,yaw:mix(0,.5,sm(.4,.9,k))});RN.door.rotation.y=-1.2;at3(mara,I,-2.0,0,6.6,Math.PI+.05);mara.face('fear');
  look(mix(1.8,1.7,k),mix(5.3,5.2,k),-10.2,mix(1.6,1.2,k),3.0,0,mix(50,54,k),.02);
 }else if(t<A('h1')){ // That was Mom's voice. But Mom was snoring.
  sc=I;const k=S2(t,A('g3'),A('h1'));const c=A('g3')+1.5;
  if(t<c){const u=S2(t,A('g3'),c);ilamp.position.set(-1.9,6,9);ilamp.intensity=0;ih.intensity=.5;ik.position.set(4,9,-4);ik.target.position.set(-2,3,7);ik.intensity=22;at3(mara,I,-1.95,0,7.0,Math.PI);mara.face('side');mara.head.rotation.y=mix(-.5,.5,sm(.2,.8,u));RN.door.rotation.y=-1.3;look(mix(.2,-.2,u),4.8,mix(2.4,2.0,u),-1.95,4.2,7.0,mix(50,46,u),.02)}
  else{const u=S2(t,c,A('h1'));at3(mom,I,74.4,2.65,-1.2,0);mom.G.rotation.x=-Math.PI/2;mom.face('sleep');mom.head.rotation.x=Math.sin(t*2.4)*.03;imoon.position.set(82.5,6,-6);imoon.intensity=7;ik.position.set(80,9,4);ik.target.position.set(74.5,2,-5);ik.intensity=24;ih.intensity=.5;look(mix(76.2,75.6,u),mix(8.2,7.4,u),mix(-1.6,-2.8,u),74.4,2.8,-5.6,mix(48,34,u),.03);
   post.push(()=>{const a=Math.sin(t*2.4);for(let i=0;i<3;i++){const ph=((t*.8+i/3)%1);o.globalAlpha=sm(0,.2,ph)*(1-sm(.7,1,ph));F(70+i*10);tx('z',600+ph*140+i*20,700-ph*260,'#ffffff','left')}o.globalAlpha=1})}
 }else if(t<A('h2')){ // the arm reaches up from the bin
  const k=S2(t,A('h1'),A('h2'));const c1=A('h1')+1.7,c2=A('h1')+3.5;bin.G.position.set(-5,0,2.0);bin.set({lid:1.5,eyes:1});xg.position.set(-5,4.4,4);xg.intensity=6;hops.G.visible=false;
  at3(nico,X,-5,6.8,-1.6,0);nico.face('glaze');carryH(nico,1,1.0,2.6,-.75);hops.set({t,sewn:1});
  const r=sm(A('h1')+.6,REACH+.9,t);armVis(r>0);const root=V(-5,3.2,1.9),hand=V(mix(-5.2,-4.5,r),mix(3.6,9.4,r),mix(2.4,.3,r)),el=V(mix(-5.6,-6.9,r),mix(3.5,6.4,r),mix(2.4,2.8,r));armSet(root,el,hand,V(.05,1,-.3),V(0,0,-1),mix(.9,.25,r));
  if(t<c1){const u=S2(t,A('h1'),c1);look(mix(-13.0,-12.2,u),mix(5.0,5.4,u),mix(14.6,13.4,u),-5,mix(5.8,6.4,u),0,mix(56,54,u),.02)}
  else if(t<c2){const u=S2(t,c1,c2);look(mix(-7.4,-7.6,u),mix(1.1,1.0,u),mix(5.8,5.4,u),-5.2,mix(6.5,7.4,u),1,mix(64,62,u),-.05)}
  else{const u=S2(t,c2,A('h2'));xk.position.set(-5,9,3.2);xk.intensity=5;look(mix(-2.6,-2.9,u),mix(9.6,9.8,u),mix(5.8,5.0,u),-5.0,mix(9.5,9.7,u),-.8,mix(46,42,u),.02)}
 }else if(t<A('h3')){ // she grabs it; I touched it last; throws it out
  const k=S2(t,A('h2'),A('h3'));const c1=GRAB+1.4,c2=A('h2')+3.25;
  if(t<c1){sc=I;const u=S2(t,A('h2'),c1);imoon.position.set(2.5,6,-9);imoon.intensity=9;ik.intensity=20;ik.position.set(3,9,-12);ik.target.position.set(2.5,3,-4);ih.intensity=.6;ifill.position.set(1.4,4.6,-6.4);ifill.intensity=5;
   at3(nico,I,3.4,0,-5.4,Math.PI+.5);nico.face(u>.5?'fear':'glaze');at3(mara,I,mix(.2,1.0,sm(0,.35,u)),0,mix(-3.4,-4.6,sm(0,.35,u)),Math.PI-.55);mara.face('det');walk(mara,t,1-sm(.2,.4,u),11);
   const g=sm(.3,.55,u);if(g<.5){carryH(nico,1,1.0,1.9,-.65);armTo(mara,mara.aR,hops.G.position.clone().add(V(0,.5,0)),sm(0,.45,u))}else{carryH(mara,1,1.1,1.8,.9);nico.aL.rotation.x=nico.aR.rotation.x=-.9*(1-sm(.6,.9,u))}hops.set({t,sewn:1,yaw:.2});
   look(mix(2.2,2.0,u),mix(4.6,4.5,u),-10.0,mix(2.1,1.8,u),3.4,-3.0,mix(54,56,u),.02)}
  else if(t<c2){sc=I;const u=S2(t,c1,c2);imoon.position.set(2.5,6,-9);imoon.intensity=9;ik.intensity=20;ik.position.set(3,9,-12);ik.target.position.set(1.4,3,-4);ifill.position.set(1.0,5,-6.4);ifill.intensity=6;at3(mara,I,1.4,0,-5.0,Math.PI-.15);mara.face('det');carryH(mara,1,1.1,1.8,.9);hops.set({t,sewn:1,yaw:mix(.0,-.6,u),up:.1});
   look(1.6,mix(4.6,4.5,u),mix(-9.8,-9.5,u),1.6,mix(3.7,3.6,u),-5.0,mix(52,48,u),.0)}
  else{const u=S2(t,c2,A('h3'));bin.G.position.set(-5,0,2.0);bin.set({lid:1.5,eyes:1});xg.position.set(-5,4.4,4);xg.intensity=6;const f=S2(t,THROW-.15,THROW+.6);hops.G.position.set(mix(-5,-5,f),mix(9.8,3.4,f*f),mix(.6,2.0,f));hops.G.rotation.set(f*4,f*2,0);hops.G.scale.setScalar(.78);hops.set({t,sewn:1});hops.G.visible=f<.98;
   at3(mara,X,-5,6.8,-1.3,0);mara.face('det');armTo(mara,mara.aR,V(-5.2,10.2,.4),1-f*.8);armVis(true);const r=1-sm(0,.5,f);armSet(V(-5,3.2,1.9),V(mix(-5.6,-6.9,r),mix(3.5,6.4,r),mix(2.4,2.8,r)),V(mix(-5.2,-4.5,r),mix(3.6,9.4,r),mix(2.4,.3,r)),V(.05,1,-.3),V(0,0,-1),.3);xk.position.set(-5,8,5);xk.intensity=4;
   look(mix(-11.6,-11.0,u),mix(3.6,3.4,u),mix(10.4,9.8,u),-5,mix(5.8,5.4,u),1.0,mix(58,56,u),.02)}
  
 }else if(t<A('h4')){ // the lid slams; the bin turns toward my window
  const k=S2(t,A('h3'),A('h4'));bin.G.position.set(-5,0,2.0);const tr=sm(TURN-.35,TURN+.9,t);bin.G.rotation.y=mix(0,1.25,tr);bin.set({lid:t<SLAM?mix(1.5,0,S2(t,A('h3'),SLAM)):(tr>.3?.28*sm(.3,.8,tr):0),eyes:tr>.3?1:0});xg.position.set(-3,4.2,5);xg.intensity=tr>.3?5:0;hops.G.visible=false;
  if(t<TURN-.4){const u=S2(t,A('h3'),TURN-.4);look(mix(-10.0,-9.6,u),mix(5.0,4.6,u),mix(8.0,7.4,u),-5,2.4,2,mix(52,48,u),.03);if(t>SLAM&&t<SLAM+.3)shake(t,.2)}
  else if(t<A('h3')+2.55){const u=S2(t,TURN-.4,A('h3')+2.55);wl[1].intensity=9;look(mix(-14.0,-14.6,u),mix(3.4,3.6,u),mix(14.0,13.4,u),mix(-3,1,u),mix(4,7,u),0,mix(56,60,u),-.03)}
  else{const u=S2(t,A('h3')+2.55,A('h4'));at3(mara,X,-5.7,6.8,-1.3,0);mara.face('side');mara.head.rotation.y=mix(.2,.6,sm(0,.5,u));xk.position.set(-5.7,11,3);xk.intensity=6;look(-5.9,mix(11.2,11.1,u),mix(4.2,3.6,u),-5.7,11.3,-1.3,mix(42,38,u),.02)}
 }else if(t<A('i1')){ // it rolls back down to the street
  const k=S2(t,A('h4'),A('i1'));const z=mix(2.0,16.2,sm(0,1,k)),x=mix(-5,8.4,sm(0,1,k));bin.G.position.set(x,Math.abs(Math.sin(t*14))*.04,z);bin.G.rotation.y=Math.atan2(13.4,14.2)+Math.PI;bin.set({});hops.G.visible=false;
  look(mix(15.0,14.4,k),mix(3.6,3.8,k),mix(25.0,24.4,k),x,1.6,z,mix(50,46,k),.03);
 }else if(t<A('i2')){ // Nico is fine
  sc=I;const k=S2(t,A('i1'),A('i2'));RN.sky.material.map=dayT;ih.color.set(0xf0d8f0);ih.intensity=1.2;ik.position.set(3,9,-12);ik.target.position.set(0,1,-2);ik.intensity=40;ifill.position.set(1,5,2);ifill.intensity=6;
  at3(nico,I,1.0,0,-2.0,.5);sit(nico);nico.G.position.y=-1.15;nico.face(natural(t)?'blink':'happy');nico.aR.rotation.set(-1.0+Math.sin(t*6)*.2,0,0);nico.aL.rotation.set(-.7,0,0);at3(mara,I,-3.0,0,6.0,Math.PI-.3);mara.face('worry');RN.door.rotation.y=-1.2;
  hops.G.visible=false;if(k<.55)look(mix(5.6,4.8,k),mix(3.8,3.5,k),mix(3.4,2.4,k),.8,2.0,-1.6,mix(50,46,k),.02);else{const u=(k-.55)/.45;look(mix(-1.2,-1.5,u),4.9,mix(1.2,1.8,u),-2.9,4.4,6.0,mix(46,42,u),.02)}
 }else if(t<A('i3')){ // back on the porch
  dawnX();const k=S2(t,A('i2'),A('i3'));fdoor.rotation.y=-mix(1.0,1.6,sm(0,.12,k));hops.G.position.set(1.4,.6,3.0);hops.G.rotation.y=2.3;hops.set({t,sewn:1,up:t>BACK?.6*sm(BACK,BACK+.6,t):.1});at3(mara,X,.3,.6,.2,0);mara.face(k<.4?'flat':'fear');walk(mara,t,1-sm(.1,.3,k));xk.position.set(.3,5.6,3.6);xk.intensity=7;
  look(mix(-1.4,-1.0,k),mix(4.8,4.6,k),mix(11.8,10.6,k),1.2,mix(4.0,3.9,k),1.8,mix(54,50,k),-.02);
 }else{ // FACING MY WINDOW: looking down from her window; it is looking up at us
  dawnX();const k=S2(t,A('i3'),TOTAL);hops.G.position.set(1.4,.6,3.0);hops.G.rotation.y=2.15;xk.position.set(3.5,5,2);xk.intensity=6;hops.set({t,sewn:1,up:.72,yaw:0,tilt:mix(0,.18,sm(FIN-.5,FIN,t)),glow:0});
  const z=sm(0,.7,k);look(mix(6.4,6.2,z),mix(10.8,10.5,z),.9,1.4,1.7,3.0,mix(34,22,z),.02);if(t>FIN-.35&&t<FIN-.05)shake(t,.1);
  if(t>FIN-.1)post.push(()=>{dark(.45*sm(FIN-.1,FIN+.3,t));scaled(540,1395,pop(t,FIN+.05),()=>{F(84);o.textAlign='center';o.lineJoin='round';o.lineWidth=22;o.strokeStyle='#000';o.strokeText('FOLLOW FOR MORE',540,1420);tx('FOLLOW FOR MORE',540,1420,'#ffd23a','center')})});
 }

 if(t>DROP&&t<FIN-.1&&!(t>=A('g1')&&t<A('m1')))post.push(()=>tag(t,DROP));
