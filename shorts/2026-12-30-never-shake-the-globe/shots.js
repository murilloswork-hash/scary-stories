// Never Shake a Snow Globe With Your House Inside. New sets: a red house with a blue door on its own round patch of ground
// (green summer version and snowed-in version, both built by one mkWorld() so the globe holds the exact same house), a teal
// living room that shakes for real (swinging lamp, sliding furniture, flying plates), and a giant's collection room of
// glowing globes. New looks: Owen (red hair, glasses, striped tee), Pia (black bob, yellow overalls), the lantern man
// (long dark coat, scarf, tall hat), the giant. New overlay: a SHAKES counter that says who did it.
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
TL.lines.forEach(l=>{if(l.id=='m1')l.mon=false});
const Q1=A('b3')+1.75,Q2=A('e1')+1.75,Q3=A('f2')+.2,TAP1=A('h2')+.55,TAP2=E('h2')+.35,TAP3=A('h3')+.75,LIFT=A('i2')+.1,PL=E('i1')+.42,OUT=E('i2')+.1,Q4=OUT+1.35,FIN=Q4+.75;
const FLASH=[Q1,Q3,OUT];const END={t:999,lines:[]};window.TOTAL=TL.total;R.toneMappingExposure=1.2;cam.near=.3;cam.far=420;
const QS=[[Q1,2.6,1],[Q2,3.4,1.1],[Q3,2.4,1.25],[LIFT,2.5,.6],[Q4,3,1.4]];
const qamp=t=>QS.reduce((m,[a,d,k])=>t>=a&&t<a+d?Math.max(m,k*Math.pow(1-(t-a)/d,1.3)):m,0);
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
FB('down',g=>{eyeW(g,170,222,48,18,0,20);eyeW(g,342,222,48,18,0,20);brow(g,118,130,190,106);brow(g,394,130,322,106);omouth(g,384,24,20)});
FB('det',g=>{eyeD(g,170,226);eyeD(g,342,226);brow(g,120,170,200,196);brow(g,392,170,312,196);mouth(g,[206,372,256,366,306,372],15)});
FB('proud',g=>{eyeD(g,170,222);eyeD(g,342,222);brow(g,124,150,196,130);brow(g,388,138,316,132);g.fillStyle='#fff';g.strokeStyle='#17110f';g.lineWidth=11;g.beginPath();g.moveTo(186,346);g.lineTo(326,346);g.quadraticCurveTo(256,430,186,346);g.closePath();g.fill();g.stroke()});
FB('up',g=>{eyeW(g,170,222,52,16,0,-26);eyeW(g,342,222,52,16,0,-26);brow(g,108,122,184,92);brow(g,404,122,328,92);omouth(g,388,26,28)});
FB('fear2',g=>{eyeW(g,170,222,52,15);eyeW(g,342,222,52,15);brow(g,108,128,184,98);brow(g,404,128,328,98);omouth(g,376,34,12)});
FB('up2',g=>{eyeW(g,170,222,52,16,0,-26);eyeW(g,342,222,52,16,0,-26);brow(g,108,122,184,92);brow(g,404,122,328,92);omouth(g,376,30,10)});
FB('grave',g=>{for(const x of[166,346]){g.fillStyle='#fff';g.strokeStyle='#17110f';g.lineWidth=8;g.beginPath();g.ellipse(x,226,46,42,0,0,7);g.fill();g.stroke();g.fillStyle='#17110f';g.beginPath();g.arc(x,226,13,0,7);g.fill()}brow(g,116,160,196,148);brow(g,396,160,316,148);omouth(g,378,36,24)});
FB('grave2',g=>{for(const x of[166,346]){g.fillStyle='#fff';g.strokeStyle='#17110f';g.lineWidth=8;g.beginPath();g.ellipse(x,226,46,42,0,0,7);g.fill();g.stroke();g.fillStyle='#17110f';g.beginPath();g.arc(x,226,13,0,7);g.fill()}brow(g,116,160,196,148);brow(g,396,160,316,148);mouth(g,[214,374,256,370,298,374],13)});
const talk=(s,t,id,a,b)=>s.face(t<A(id)+at[id].d&&Math.sin(t*23)+.6*Math.sin(t*37)>-.1?a:b);
FB('hood',g=>{for(const x of[166,346]){g.fillStyle='#fff';g.strokeStyle='#17110f';g.lineWidth=8;g.beginPath();g.ellipse(x,232,46,42,0,0,7);g.fill();g.stroke();g.fillStyle='#17110f';g.beginPath();g.arc(x,232,11,0,7);g.fill()}});
FB('giant',g=>{for(const x of[140,372]){const q=g.createRadialGradient(x,190,10,x,190,100);q.addColorStop(0,'#fffbe0');q.addColorStop(.75,'#ffe28a');q.addColorStop(1,'#c98a2a');g.fillStyle='#07040f';g.beginPath();g.arc(x,190,112,0,7);g.fill();g.fillStyle=q;g.beginPath();g.arc(x,190,96,0,7);g.fill();g.fillStyle='#07040f';g.beginPath();g.arc(x+(256-x)*.12,216,30,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+(256-x)*.12+10,204,9,0,7);g.fill()}
 g.fillStyle='#4a3a72';for(const sx of[-1,1]){g.beginPath();g.moveTo(256+sx*4,150);g.lineTo(256+sx*250,72);g.lineTo(256+sx*250,40);g.lineTo(256+sx*4,40);g.closePath();g.fill();g.strokeStyle='#07040f';g.lineWidth=14;g.beginPath();g.moveTo(256+sx*10,158);g.lineTo(256+sx*232,92);g.stroke()}
 g.beginPath();g.moveTo(66,350);g.quadraticCurveTo(256,420,446,350);g.quadraticCurveTo(256,560,66,350);g.closePath();g.fillStyle='#07040f';g.fill();g.save();g.clip();g.fillStyle='#f3ecd0';for(let i=0;i<11;i++){g.beginPath();g.roundRect(70+i*35,338+Math.sin(i/10*Math.PI)*34,31,44,8);g.fill()}g.restore()});
// ---------- people
const mkOwen=()=>{const s=avatar({kind:'bare',skin:0xf0c3a0,top:0xf2f0e8,pant:0x3a5a8a,shoe:0xd84a3a});const HC=0xb8481e;
 put3(s,HC,[[1.62,.4,1.54,0,1.46,-.03,0,.14],[1.6,.9,.32,0,1.0,-.67],[.2,.5,1.0,.78,1.18,-.2],[.2,.5,1.0,-.78,1.18,-.2],[.6,.34,.3,-.42,1.36,.7,.25],[.6,.34,.3,.1,1.4,.72,-.1],[.45,.3,.3,.56,1.36,.68,-.3],[.5,.36,.5,-.1,1.74,.1,.3],[.4,.3,.4,.4,1.7,-.2,-.3]]);
 const gm=M(0x1b2a4a);for(const x of[-.36,.36]){s.head.add(bs(.62,.07,.06,gm,x,1.0,.78,.02),bs(.62,.07,.06,gm,x,.42,.78,.02),bs(.07,.62,.06,gm,x-.3,.71,.78,.02),bs(.07,.62,.06,gm,x+.3,.71,.78,.02))}
 for(const y of[3.7,3.2,2.7])s.G.add(bs(2.03,.22,1.03,M(0x2f9a8a),0,y-.1,0,.02));return s};
const mkPia=()=>{const s=avatar({kind:'bare',skin:0xc98d5e,top:0xe8574a,pant:0xf2b92e,shoe:0x6a3a2a});const HC=0x15131c;
 put3(s,HC,[[1.7,.42,1.6,0,1.46,-.03,0,.16],[1.7,1.5,.36,0,.78,-.67],[.24,1.35,1.15,.82,.82,-.14],[.24,1.35,1.15,-.82,.82,-.14],[1.5,.3,.26,0,1.3,.72,0,.08]]);put3(s,0x3fc0d0,[[.5,.2,.2,.55,1.5,.76,.3,.06]]);
 const ov=M(0xf2b92e);s.G.add(bs(1.3,1.1,.1,ov,0,2.75,.52,.05),bs(.26,1.0,.1,ov,.5,3.6,.52,.03),bs(.26,1.0,.1,ov,-.5,3.6,.52,.03),bs(2.03,.4,1.04,ov,0,2.15,0,.04),bs(.5,.4,.06,M(0xd89a18),0,2.8,.59,.03));return s};
const mkMan=()=>{const s=avatar({kind:'bare',skin:0xd9bfa8,top:0x23283a,pant:0x1a1e2c,shoe:0x15121a});
 put3(s,0x181420,[[2.3,.16,2.2,0,1.42,0,0,.05],[1.55,1.2,1.45,0,2.0,0,0,.1]]);put3(s,0x8a2430,[[1.57,.2,1.47,0,1.62,0,0,.04],[1.66,.34,1.56,0,.02,0,0,.1]]);put3(s,0xcfcfd6,[[.2,.7,1.0,.78,.95,-.2],[.2,.7,1.0,-.78,.95,-.2],[1.6,.9,.3,0,.85,-.66]]);
 const c=M(0x23283a);s.G.add(bs(2.2,1.6,1.24,c,0,1.7,0,.08),bs(.5,1.6,.1,M(0x8a2430),.45,3.05,.55,.04));return s};
const mkLan=()=>{const g=new T.Group();g.add(bs(.55,.75,.55,BM(0xffd070),0,-.75,0,.06),bs(.66,.14,.66,M(0x1a1a1a),0,-.34,0,.03),bs(.66,.14,.66,M(0x1a1a1a),0,-1.16,0,.03),bs(.08,.35,.08,M(0x1a1a1a),0,-.12,0,0));const q=halo(0xffb050,3.4);q.position.y=-.75;g.add(q);return g};
const owen=mkOwen(),pia=mkPia(),man=mkMan(),lan=mkLan();
// ---------- the little world: one builder, used full size and inside the globe
const noiseT=(a,b,n=1500)=>{const t=ctex(256,256,g=>{g.fillStyle=a;g.fillRect(0,0,256,256);for(let i=0;i<n;i++){g.fillStyle=b();g.fillRect(rnd()*256,rnd()*256,3,4)}});t.wrapS=t.wrapT=T.RepeatWrapping;return t};
const grassT=noiseT('#4f8a3a',()=>`hsl(${95+rnd()*25},${40+rnd()*15}%,${26+rnd()*16}%)`);grassT.repeat.set(5,5);
const snowT=noiseT('#c3cfe4',()=>`hsl(215,${25+rnd()*20}%,${76+rnd()*10}%)`);snowT.repeat.set(5,5);
const sidR=ctex(256,256,g=>{g.fillStyle='#a63a35';g.fillRect(0,0,256,256);for(let i=0;i<8;i++){g.fillStyle='rgba(0,0,0,.26)';g.fillRect(0,i*32+27,256,5);g.fillStyle='rgba(255,255,255,.08)';g.fillRect(0,i*32,256,4)}});sidR.wrapS=sidR.wrapT=T.RepeatWrapping;sidR.repeat.set(.13,.13);
const shR=ctex(256,256,g=>{g.fillStyle='#22283a';g.fillRect(0,0,256,256);for(let j=0;j<8;j++)for(let i=0;i<8;i++){g.fillStyle=`hsl(222,${18+rnd()*8}%,${19+rnd()*8}%)`;g.fillRect(i*32+(j%2)*16,j*32,30,29)}});shR.wrapS=shR.wrapT=T.RepeatWrapping;shR.repeat.set(2,2);
const holeWall=(pts,holes,m)=>{const s=new T.Shape(pts.map(p=>new T.Vector2(p[0],p[1])));holes.forEach(([x0,y0,x1,y1])=>{const p=new T.Path();p.moveTo(x0,y0);p.lineTo(x1,y0);p.lineTo(x1,y1);p.lineTo(x0,y1);p.closePath();s.holes.push(p)});const q=new T.Mesh(new T.ShapeGeometry(s),m);q.receiveShadow=true;return q};
const mkWorld=(mini)=>{const G=new T.Group(),sn=new T.Group(),su=new T.Group(),d={G,sn,su};G.add(sn,su);const tr=M(0xf2ece0);
 const cyl=(r1,r2,hh,m,y,n=48)=>{const q=new T.Mesh(new T.CylinderGeometry(r1,r2,hh,n),m);q.position.y=y;q.receiveShadow=true;return q};
 su.add(cyl(14.4,14.4,.3,M(0xffffff,{map:grassT}),-.15));sn.add(cyl(14.4,14.4,.34,M(0xffffff,{map:snowT}),-.13));
 const dirt=d.dirt=new T.Group();dirt.add(cyl(14.3,12,3,M(0x4a3426),-1.8),cyl(12,7,3,M(0x3a281e),-4.7));G.add(dirt);for(let i=0;i<16;i++){const a=i*.41;const q=bs(1.6+h(i)*1.5,1.4+h(i+9),1.6,M(0x5a4232),Math.cos(a)*11.5,-3-h(i+3)*2.4,Math.sin(a)*11.5,.2);dirt.add(q)}
 // house shell
 G.add(holeWall([[-5,0],[5,0],[5,8],[0,13],[-5,8]],[[-4.3,2.2,-.9,5.8],[.6,.5,3.2,6]],M(0xffffff,{map:sidR})));
 const sm_=M(0xffffff,{map:sidR});const back=holeWall([[-5,0],[5,0],[5,8],[0,13],[-5,8]],[],sm_);back.rotation.y=Math.PI;back.position.z=-8;G.add(back,pl(8,8,sm_,-5,4,-4,0,-Math.PI/2),pl(8,8,sm_,5,4,-4,0,Math.PI/2));
 const rm=M(0xffffff,{map:shR}),L=8.1;for(const sx of[-1,1]){const g=new T.Group();g.position.set(sx*2.75,10.45,-3.9);g.rotation.z=-sx*Math.PI/4;g.add(box(L,.35,9.4,rm,0,0,0,.05));const s2=box(L+.1,.35,9.5,M(0xffffff,{map:snowT}),0,.3,0,.12);G.add(g);g.updateMatrix();const g2=new T.Group();g2.position.copy(g.position);g2.rotation.copy(g.rotation);g2.add(s2);sn.add(g2)}
 G.add(box(1.5,4,1.5,M(0x7a4a40),2.9,12.6,-5,.06));G.children.at(-1).rotation.z=-.1;sn.add(bs(1.7,.35,1.7,M(0xe6ecf8),3.1,14.7,-5,.1));
 // attic round window, window frames, interior glow, door
 const at_=new T.Mesh(new T.CircleGeometry(1,24),BM(0xffd890));at_.position.set(0,9.4,.03);const rg=new T.Mesh(new T.TorusGeometry(1.05,.14,8,28),tr);rg.position.set(0,9.4,.05);G.add(at_,rg,bs(2,.12,.1,tr,0,9.4,.08,0),bs(.12,2,.1,tr,0,9.4,.08,0));
 const room=new T.Mesh(new T.BoxGeometry(9.4,7.4,6.6),M(0xd8a868,{side:T.BackSide,emissive:mini?0x8a5a20:0x2a1a08}));room.position.set(0,4,-3.4);G.add(room);
 G.add(bs(3.9,.3,.4,tr,-2.6,2.1,.1,.03),bs(3.9,.3,.4,tr,-2.6,5.9,.1,.03),bs(.28,3.7,.4,tr,-4.4,4,.1,.03),bs(.28,3.7,.4,tr,-.8,4,.1,.03),(mini?bs(3.4,.12,.14,tr,-2.6,4,.04,0):bs(.14,3.5,.14,tr,-2.62,4,.04,0)),bs(4.1,.25,.8,tr,-2.6,1.95,.4,.03),
  bs(.3,5.8,.4,tr,.45,3.2,.1,.03),bs(.3,5.8,.4,tr,3.35,3.2,.1,.03),bs(3.4,.35,.45,tr,1.9,6.15,.1,.03),box(3.8,.5,2.2,M(0x9a8f86),1.9,.25,1.1,.06));
 const dr=d.door=new T.Group();dr.position.set(.6,.5,.06);const bl=M(0x2f7fd8),bd=M(0x2263b0);dr.add(box(2.6,5.5,.2,bl,1.3,2.75,0,.04));[[.72,4.2],[1.88,4.2],[.72,1.5],[1.88,1.5]].forEach(a=>dr.add(bs(.85,1.9,.08,bd,a[0],a[1],.12,.03)));dr.add(bs(.24,.24,.3,M(0xf0c040),2.25,2.8,.2,.08));G.add(dr);
 sn.add(bs(3.9,.2,2.3,M(0xe0e8f6),1.9,.55,1.15,.08),bs(4.0,.2,.8,M(0xe6ecf8),-2.6,2.15,.42,.08));
 // crooked tree (bends to the right, then left)
 const tk=M(0x5a3d2a);const seg=(x,y,z,l,r,w)=>{const g=new T.Group();g.position.set(x,y,z);g.rotation.z=r;g.add(box(w,l,w,tk,0,l/2,0,.08));G.add(g)};
 seg(-9,0,2.4,3.6,-.35,1.0);seg(-7.8,3.2,2.4,3.4,.75,.8);seg(-10.1,5.5,2.4,3.0,-.55,.62);seg(-8.7,4.2,2.4,2.2,-1.1,.4);
 [[-8.4,8.6,2.4,3.4],[-9.8,8.0,3.0,2.6],[-7.2,8.0,1.6,2.4],[-6.6,5.4,2.6,1.7]].forEach(a=>{su.add(box(a[3],a[3]*.8,a[3],M(0x4d9a40),a[0],a[1],a[2],.35));sn.add(box(a[3],a[3]*.7,a[3],M(0x7d95b8),a[0],a[1],a[2],.35),bs(a[3]*.98,a[3]*.34,a[3]*.98,M(0xe9effa),a[0],a[1]+a[3]*.36,a[2],.25))});
 // path, flowers, mailbox, fence
 su.add(pl(2.4,11.4,M(0xc8b28a),1.9,.02,7.9,-Math.PI/2));sn.add(pl(2.4,11.4,M(0xa9b8d4),1.9,.06,7.9,-Math.PI/2));
 for(let i=0;i<7;i++){const x=4.4+h(i)*1.6,z=.9+i*.35,H_=2.2+h(i+4)*1.4;su.add(bs(.12,H_,.12,M(0x3f7a30),x,H_/2,z,0),bs(1.0,1.0,.16,M(0xffc52e),x,H_,z+.05,.2),bs(.42,.42,.2,M(0x5a3418),x,H_,z+.09,.1))}
 G.add(box(.3,2.4,.3,M(0x6a4a30),6.6,1.2,9.6,.03),box(.9,.9,1.5,M(0x3a8a8a),6.6,2.7,9.6,.2),bs(.1,.7,.3,M(0xe04030),7.1,3.1,9.6,.02));sn.add(bs(.95,.25,1.55,M(0xe9effa),6.6,3.2,9.6,.1));
 for(let i=0;i<14;i++){const a=-2.6+i*.4;const x=Math.sin(a)*13.4,z=Math.cos(a)*13.4;if(Math.abs(x-1.9)<2.6&&z>0)continue;const p=bs(.9,1.9,.18,tr,x,.95,z,.05);p.rotation.y=a;G.add(p);const c=bs(.95,.2,.24,M(0xe9effa),x,1.95,z,.06);c.rotation.y=a;sn.add(c)}
 d.snow=k=>{sn.visible=!!k;su.visible=!k};d.snow(0);if(mini)G.traverse(q=>{q.castShadow=false});return d};
// glass: bright at the rim, clear in the middle
const glassMat=(c=0xcfe6ff,p=2.4,a=.75)=>new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{c:{value:new T.Color(c)},p:{value:p},a:{value:a}},vertexShader:'varying vec3 n,v;void main(){vec4 m=modelViewMatrix*vec4(position,1.);v=normalize(-m.xyz);n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*m;}',fragmentShader:'uniform vec3 c;uniform float p,a;varying vec3 n,v;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),p);vec3 l=normalize(vec3(-.45,.6,.65));float s=pow(max(dot(normalize(n),l),0.),60.)*.9;gl_FragColor=vec4(c+s,clamp(f*a+s,0.,1.));}'});
const flakes=(n,r,sz,par,box_)=>{const m=new T.InstancedMesh(new T.BoxGeometry(sz,sz,sz),new T.MeshBasicMaterial({color:0xf4f8ff}),n);m.frustumCulled=false;par.add(m);const P=[...Array(n)].map((_,i)=>[h(i*1.3),h(i*2.7+5),h(i*3.9+11),h(i*5.1+3)]);const mt=new T.Matrix4();
 return{m,set:(t,fall,sw=0)=>{m.visible=true;P.forEach((p,i)=>{let x,y,z;if(box_){const yy=(p[1]-t*fall*(.7+p[3]*.6)/box_[1])%1;y=((yy+1)%1)*box_[1];x=(p[0]-.5)*box_[0]+Math.sin(t*(1+p[3])+i)*(.5+sw*3);z=(p[2]-.5)*box_[2]+Math.cos(t*(1.1+p[3])+i)*(.5+sw*3)}
  else{const a=p[0]*6.283+t*sw*(2+p[3]*3),u=Math.sqrt(p[2])*r;y=(((p[1]-t*fall*(.6+p[3]*.8))%1+1)%1)*1.35*r*.92;const lim=Math.sqrt(Math.max(.01,r*r*.92-(y-r*.36)**2));const q=Math.min(u,lim);x=Math.cos(a)*q;z=Math.sin(a)*q}
  mt.makeTranslation(x,y,z);m.setMatrixAt(i,mt)});m.instanceMatrix.needsUpdate=true}}};
// ---------- the globe
const mkGlobe=()=>{const G=new T.Group(),W_=mkWorld(true),d={G,W:W_};const K=.075;W_.G.scale.setScalar(K);G.add(W_.G);W_.dirt.visible=false;W_.snow(1);
 const s=new T.Mesh(new T.SphereGeometry(1.17,40,28),glassMat());s.position.y=.42;s.renderOrder=5;G.add(s);
 const wd=M(0x5a3420),gd=M(0xd8a83a);const c=(a,b,hh,m,y)=>{const q=new T.Mesh(new T.CylinderGeometry(a,b,hh,36),m);q.position.y=y;q.castShadow=true;G.add(q)};c(1.12,1.2,.28,wd,-.17);c(1.24,1.3,.26,wd,-.42);c(1.22,1.22,.07,gd,-.29);
 const im=d.man=mkMan();im.G.scale.setScalar(K*1.15);im.face('hood');G.add(im.G);const ml=mkLan();ml.position.set(1.55,2.55,1.7);im.G.add(ml);im.aL.rotation.set(-.9,0,.1);
 d.fl=flakes(130,1.12,.026,G);d.lit=new T.PointLight(0xffc070,1.2,3,1);d.lit.position.set(0,1.0,1.0);G.add(d.lit);
 d.manAt=(x,z,ry=0)=>{im.G.visible=x!=null;if(x!=null){im.G.position.set(x*K,.02,z*K);im.G.rotation.y=ry}};d.manAt(null);return d};
const GB=mkGlobe();
// ---------- YARD (full size)
const X=new T.Scene();X.fog=new T.Fog(0x8aa0c8,40,150);const WD=mkWorld(false);X.add(WD.G);
const ext=new T.Group();X.add(ext);const exG=pl(300,300,M(0xffffff,{map:grassT.clone()}),0,-.35,0,-Math.PI/2),exS=pl(300,300,M(0xffffff,{map:snowT.clone()}),0,-.34,0,-Math.PI/2);[exG,exS].forEach(q=>{q.material.map.repeat.set(50,50);q.material.map.needsUpdate=true;ext.add(q)});
for(let i=0;i<34;i++){const a=i/34*6.283+.1,r=44+h(i)*22,x=Math.sin(a)*r,z=Math.cos(a)*r,s=5+h(i+7)*5;ext.add(bs(1,4,1,M(0x3a2c24),x,2,z,.1),bs(s,s*1.1,s,M(i%3?0x35604a:0x426a44),x,4+s*.4,z,.8),bs(s*.7,s*.8,s*.7,M(0x3c6a50),x,4+s*1.15,z,.7))}
const skyC=document.createElement('canvas');skyC.width=64;skyC.height=512;const mkSky=(...c)=>{const t=ctex(16,512,g=>{const q=g.createLinearGradient(0,0,0,512);c.forEach((k,i)=>q.addColorStop(i/(c.length-1),k));g.fillStyle=q;g.fillRect(0,0,16,512)});return t};
const SKY={day:mkSky('#2f86d8','#7cc0f0','#ffe2b0','#ffd090'),snow:mkSky('#0d1838','#2a3f74','#6f86b8','#8aa0c8'),giant:mkSky('#120a24','#2a1640','#3a1c44','#160c20')};
const domeSky=new T.Mesh(new T.SphereGeometry(140,24,16),new T.MeshBasicMaterial({map:SKY.day,side:T.BackSide,fog:false}));X.add(domeSky);
const xh=new T.HemisphereLight(0xcfe2ff,0x6a6a50,1);X.add(xh);const xs=new T.DirectionalLight(0xffe0b0,2);xs.position.set(-16,26,22);xs.castShadow=true;xs.shadow.mapSize.set(2048,2048);Object.assign(xs.shadow.camera,{left:-20,right:20,top:22,bottom:-16,far:90});xs.shadow.normalBias=.05;X.add(xs,xs.target);
const xw=new T.PointLight(0xffe2b8,20,12,1);xw.position.set(-2.6,6.6,-.35);WD.G.add(xw);const xk=new T.PointLight(0xfff0e6,0,18,1);X.add(xk);const lanL=new T.PointLight(0xffb050,0,13,1);X.add(lanL);
const FL=flakes(900,0,.17,X,[44,30,44]);
const dome=new T.Mesh(new T.SphereGeometry(15.6,48,36),glassMat(0xbfd8ff,2.2,.8));dome.position.y=5.6;dome.renderOrder=5;WD.G.add(dome);
const skyGlass=new T.Mesh(new T.SphereGeometry(60,40,30),new T.MeshBasicMaterial({transparent:true,opacity:.16,depthWrite:false,side:T.BackSide,fog:false,map:ctex(1024,512,g=>{g.strokeStyle='#fff';g.lineCap='round';g.lineWidth=26;g.beginPath();g.ellipse(300,250,170,150,0,3.5,4.7);g.stroke();g.lineWidth=12;g.beginPath();g.ellipse(300,250,130,112,0,3.6,4.3);g.stroke()})}));X.add(skyGlass);
// giant
const GI=new T.Group();X.add(GI);const gM=M(0x4a3a72,{fog:false}),gN=M(0x8a7ab8,{fog:false}),gD=M(0x342852,{fog:false});
const gHead=new T.Group();gHead.add(bs(50,46,36,gM,0,0,-18,6));{const m=new T.MeshBasicMaterial({map:face('giant'),transparent:true,fog:false});const f=new T.Mesh(new T.PlaneGeometry(44,44),m);f.position.set(0,0,.4);gHead.add(f);gHead.add(bs(8,20,8,gD,-17,27,-16,2),bs(8,20,8,gD,17,27,-16,2))}GI.add(gHead);
const mkHand=sx=>{const g=new T.Group();g.add(bs(9,15,8,gM,0,0,0,2.5));for(let i=0;i<4;i++){const f=new T.Group();f.position.set(-sx*3.5,5.4-i*3.8,2.5);f.rotation.y=sx*.35;f.add(bs(11,3.3,3.5,gM,-sx*4,0,1,1.2),bs(2.4,2.2,.5,gN,-sx*8.2,0,2.7,.4));g.add(f)}g.add(bs(7,30,7,gD,sx*3,-22,-2,2));return g};
const hL=mkHand(-1),hR=mkHand(1);GI.add(hL,hR);
const finger=new T.Group();finger.add(bs(6,40,6,gM,0,20,0,2.6),bs(3.6,4.6,.6,gN,0,4.4,3.0,.8),bs(6.3,1,6.3,gD,0,13,0,.4));X.add(finger);
const mkMiniG=(x,y,z,c,i)=>{const g=new T.Group();g.position.set(x,y,z);const w=(a,b,d_,m,...p)=>{const q=bs(a,b,d_,m,...p);g.add(q)};const f={fog:false};const cy=new T.Mesh(new T.CylinderGeometry(7,8,3,24),M(0x5a3420,f));cy.position.y=1.5;g.add(cy);const gr=new T.Mesh(new T.CylinderGeometry(7,7,.4,24),M(0xdfe8f8,f));gr.position.y=3.1;g.add(gr);const s=new T.Mesh(new T.SphereGeometry(8.4,24,18),glassMat());s.position.y=7.6;g.add(s);w(5,4.4,5,M(c,f),0,5.4,0,.2);const rf=new T.Mesh(new T.CylinderGeometry(.01,4.6,3.6,4),M(0x222a40,f));rf.rotation.y=Math.PI/4;rf.position.y=9.3;g.add(rf);w(1.2,1.5,.1,BM(0xffd070,f),-1.2,5.6,2.6,0);w(1.2,2.4,.1,M([0xe0c040,0x40a060,0xd05050][i%3],f),1.2,4.5,2.6,0);const hq=halo(0xffb050,14);hq.position.set(0,6,3);hq.material.fog=false;hq.material.opacity=.5;g.add(hq);return g};
const shG=new T.Group();GI.add(shG);{const shf=M(0x5a3a2c,{fog:false});for(const y of[-34,-4,26,56])shG.add(bs(150,2.4,20,shf,0,y,-62,.3));const cs=[0x3f7a9a,0xc08a3a,0x5a8a4a,0x9a5a8a,0xb04a3a,0x7a7a8a];let i=0;for(const y of[-32.8,-2.8,27.2,57.2])for(const x of[-54,-34,34,54,-14,14])shG.add(mkMiniG(x,y,-60,cs[i%6],i++));shG.add(bs(170,140,2,M(0x3a2438,{fog:false}),0,10,-73,0))}
const gl1=new T.PointLight(0xffa860,0,200,.6);gl1.position.set(-50,50,30);X.add(gl1);
const handSh=pl(17,17,BM(0x060818,{transparent:true,depthWrite:false,map:ctex(256,256,g=>{g.fillStyle='#fff';g.filter='blur(4px)';g.beginPath();g.roundRect(70,130,116,130,36);g.fill();[[72,20,-.16],[102,4,-.04],[134,8,.06],[164,30,.2]].forEach(([x,y,r_])=>{g.save();g.translate(x+12,150);g.rotate(r_);g.beginPath();g.roundRect(-13,y-150,26,150,13);g.fill();g.restore()});g.save();g.translate(80,190);g.rotate(-.95);g.beginPath();g.roundRect(-14,-90,28,100,14);g.fill();g.restore()})}),0,.14,0,-Math.PI/2);X.add(handSh);
// ---------- LIVING ROOM
const I=new T.Scene();I.background=new T.Color(0x1a2226);
const wT=ctex(256,256,g=>{g.fillStyle='#2f7f7c';g.fillRect(0,0,256,256);g.fillStyle='#3a8e88';for(let i=0;i<4;i++)g.fillRect(i*64,0,30,256);g.fillStyle='rgba(255,230,160,.35)';for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.beginPath();g.arc(i*64+47,j*64+(i%2)*32+16,5,0,7);g.fill()}});wT.wrapS=wT.wrapT=T.RepeatWrapping;wT.repeat.set(.12,.12);const wT2=wT.clone();wT2.repeat.set(3,1.2);
const iw=M(0xffffff,{map:wT}),iw2=M(0xffffff,{map:wT2}),tr2=M(0xf4ecdc);
{const f=new T.Mesh(new T.PlaneGeometry(20,24),M(0xffe2c0,{map:plank}));f.rotation.x=-Math.PI/2;f.receiveShadow=true;I.add(f);
 const b=holeWall([[-9,0],[9,0],[9,11],[-9,11]],[[-6.4,3.2,-1.4,8.2],[2.5,0,5.75,7.4]],iw);b.position.z=-8;I.add(b,pl(24,11,iw2,-9,5.5,0,0,Math.PI/2),pl(24,11,iw2,9,5.5,0,0,-Math.PI/2),pl(20,24,M(0xe8e0d0),0,11,0,Math.PI/2));
 I.add(bs(5.6,.35,.5,tr2,-3.9,3.05,-8,.03),bs(5.6,.35,.5,tr2,-3.9,8.35,-8,.03),bs(.35,5.4,.5,tr2,-6.55,5.7,-8,.03),bs(.35,5.4,.5,tr2,-1.25,5.7,-8,.03),bs(.14,5,.2,tr2,-3.9,5.7,-8,0),bs(5,.14,.2,tr2,-3.9,6.4,-8,0),bs(18,.6,.2,tr2,0,.3,-7.9,.02));
 for(const x of[-7.3,-.5])I.add(bs(1.2,6.4,.3,M(0xe8a03a),x,5.6,-7.7,.12))}
I.add(pl(4,8,M(0xb8c6e2),4.1,-.02,-11.9,-Math.PI/2));const iSky=pl(34,14,BM(0xffffff,{map:SKY.day}),-3.9,6,-15);I.add(iSky);const iTr=[];for(let i=0;i<5;i++){const q=bs(3,3,1,M(0x3f7a40),-9+i*2.7,2.6+h(i)*1.2,-14,.5);I.add(q);iTr.push(q)}
const iDoor=new T.Group();iDoor.position.set(2.4,0,-7.9);{const bl=M(0x2f7fd8),bd=M(0x2263b0);iDoor.add(box(3.4,7.4,.24,bl,1.7,3.7,0,.04));[[.95,5.6],[2.45,5.6],[.95,2.2],[2.45,2.2]].forEach(a=>iDoor.add(bs(1.15,2.5,.08,bd,a[0],a[1],.14,.03)));iDoor.add(bs(.3,.3,.3,M(0xf0c040),.4,3.8,.25,.1))}I.add(iDoor,bs(.35,7.8,.4,tr2,2.2,3.9,-7.9,.03),bs(.35,7.8,.4,tr2,6.0,3.9,-7.9,.03),bs(4.2,.4,.4,tr2,4.1,7.8,-7.9,.03));
const slide=new T.Group();I.add(slide);// things that slide
{const so=M(0xd9643a),s2=M(0xc2542c);slide.add(box(2.6,1.4,6.4,so,7.2,.9,1.4,.2),box(.8,2.6,6.4,s2,8.4,2,1.4,.2),box(2.6,2.1,.8,s2,7.2,1.3,-2.0,.2),box(1.9,.6,1.9,M(0xf2d060),7.0,1.9,-.6,.2));slide.children.at(-1).rotation.z=.4}
I.add(bs(8.4,.08,7,M(0xf0e0c0),0,.05,1,.03),bs(7.4,.1,6,M(0xb8483a),0,.06,1,.03));
const table=new T.Group();table.add(box(4.4,.28,3,M(0x7a4a2c),0,2.2,0,.06));for(const x of[-1.9,1.9])for(const z of[-1.2,1.2])table.add(box(.3,2.1,.3,M(0x6a3f26),x,1.05,z,.03));I.add(table);
// shelf with plates on the back wall between window and door... left wall for the big shot
const shelf=new T.Group();shelf.position.set(-8.6,0,-1.5);for(const y of[4.6,6.8])shelf.add(bs(1.1,.2,6,M(0x6a3f26),0,y,0,.03));I.add(shelf);
const plates=[...Array(12)].map((_,i)=>{const g=new T.Group();const c=[0xf4f0e6,0x6ac0d0,0xf0b04a,0xe87a6a][i%4];const q=new T.Mesh(new T.CylinderGeometry(.62,.42,.12,24),M(c)),q2=new T.Mesh(new T.CylinderGeometry(.4,.4,.14,24),M(0xffffff));q.castShadow=true;g.add(q,q2);I.add(g);return g});
const platePose=(t)=>plates.forEach((g,i)=>{const row=i<6?0:1,z0=-3.9+(i%6)*.96,y0=(row?6.9:4.7)+.62,u=t-(Q2+.15+h(i)*.7);const w=qamp(t);if(u<0){g.position.set(-8.35,y0,z0);g.rotation.set(0,0,Math.PI/2+.12+Math.sin(t*50+i)*.06*w)}else{const vx=5+h(i+20)*6,vy=2.5+h(i+30)*3,tl=(vy+Math.sqrt(vy*vy+2*22*y0))/22,q=Math.min(u,tl);g.position.set(-8.35+vx*q,Math.max(.1,y0+vy*q-11*q*q),z0+(h(i+40)-.3)*5*q);g.rotation.set(q<tl?q*9*(h(i)+.4):0,0,q<tl?Math.PI/2+q*8:.05*(i%3))}});
const pend_=new T.Group();pend_.position.set(0,11,0);pend_.add(bs(.08,3,.08,M(0x222222),0,-1.5,0,0));{const c=new T.Mesh(new T.CylinderGeometry(.5,1.3,1,20,1,true),M(0xe8a03a,{side:T.DoubleSide,emissive:0x7a4a10}));c.position.y=-3.2;pend_.add(c);const b=new T.Mesh(new T.SphereGeometry(.4,12,10),BM(0xfff0c0));b.position.y=-3.5;pend_.add(b);const hq=halo(0xffc060,3.4);hq.position.y=-3.5;pend_.add(hq)}const pL=new T.PointLight(0xffd090,14,24,1);pL.position.y=-4;pend_.add(pL);I.add(pend_);
const cal=ctex(256,300,g=>{g.fillStyle='#fffaf0';g.fillRect(0,0,256,300);g.fillStyle='#e0463a';g.fillRect(0,0,256,92);g.fillStyle='#fff';g.font='900 74px Montserrat';g.textAlign='center';g.fillText('JULY',128,72);g.fillStyle='#22242c';g.font='900 150px Montserrat';g.fillText('15',128,248)});const calP=new T.Group();calP.position.set(.95,6.2,-7.9);calP.add(pl(1.9,2.3,M(0xffffff,{map:cal}),0,-.9,.08));I.add(calP);
const ih=new T.HemisphereLight(0xfff0dc,0x5a4a40,1.0);I.add(ih);const ik=new T.SpotLight(0xfff0dc,60,44,.8,.6,1);ik.position.set(4,10.6,11);ik.target.position.set(0,2.6,-1);ik.castShadow=true;ik.shadow.mapSize.set(1024,1024);ik.shadow.normalBias=.04;I.add(ik,ik.target);const ifl=new T.PointLight(0xfff4e8,0,12,1);I.add(ifl);
const iFl=flakes(260,0,.13,I,[24,12,3]);iFl.m.position.set(-1,0,-11.5);
// ---------- overlay: SHAKES counter
const cnt=t=>t<Q1?0:t<Q2?1:t<Q3?2:t<Q4?3:4;const gIcon=(x,y,s,rot)=>{o.save();o.translate(x+s/2,y+s/2);o.rotate(rot);o.translate(-s/2,-s/2);o.fillStyle='#6a4028';o.beginPath();o.roundRect(s*.12,s*.78,s*.76,s*.2,s*.06);o.fill();o.fillStyle='#2a4a80';o.beginPath();o.arc(s/2,s*.42,s*.41,0,7);o.fill();o.fillStyle='#e6eefc';o.beginPath();o.arc(s/2,s*.42,s*.41,.55,2.6);o.fill();o.fillStyle='#d0483e';o.fillRect(s*.34,s*.4,s*.32,s*.26);o.fillStyle='#22283a';o.beginPath();o.moveTo(s*.28,s*.42);o.lineTo(s*.5,s*.2);o.lineTo(s*.72,s*.42);o.fill();o.fillStyle='#ffd070';o.fillRect(s*.4,s*.48,s*.08,s*.1);o.fillStyle='#fff';for(const[a,b]of[[.25,.3],[.7,.2],[.8,.45],[.45,.1]])o.fillRect(s*a,s*b,s*.05,s*.05);o.lineWidth=s*.04;o.strokeStyle='rgba(220,235,255,.9)';o.beginPath();o.arc(s/2,s*.42,s*.41,0,7);o.stroke();o.restore()};
const tag=t=>{const n=cnt(t);if(!n)return;const f=[Q1,Q2,Q3,Q4].reduce((m,q)=>t>=q&&t<q+.6?1-(t-q)/.6:m,0),red=n>=3;scaled(540,300,pop(t,Q1,.2)*(1+.14*f),()=>{const j=(h(Math.floor(t*30))-.5)*26*f;o.save();o.translate(j,0);rr(210,232,660,138,38,'rgba(10,16,34,.93)');o.lineWidth=6;o.strokeStyle=red?'#ff4a3a':'#8fc4ff';o.stroke();gIcon(238,246,108,Math.sin(t*40)*.3*f);F(56);tx('SHAKES',376,302,'#fff');F(33,700);tx(n>3?'BY: IT':red?'BY: ???':'BY: PIA',376,348,red?'#ff7a6a':'#a9c8f0');F(118);tx(String(n),800,342,red?'#ff5a48':'#ffd23a','center');o.restore()})};
// ---------- per frame helpers
const at3=(s,sc,x,y,z,ry=0)=>{s.G.visible=true;sc.add(s.G);s.G.position.set(x,y,z);s.G.rotation.set(0,ry,0)};
const walk=(s,t,k=1,f=9)=>{const w=Math.sin(t*f)*.6*k;s.lL.rotation.x=w;s.lR.rotation.x=-w;s.aL.rotation.x=-w*.7;s.aR.rotation.x=w*.7;s.G.position.y+=Math.abs(Math.sin(t*f))*.1*k};
const quake=(t,k=1)=>{const a=qamp(t)*k;if(a>.01){cam.position.x+=a*.5*Math.sin(t*31);cam.position.y+=a*.35*Math.sin(t*37+1);cam.rotateZ(a*.075*Math.sin(t*19));cam.updateMatrixWorld()}};
const carryG=(s,t,o_={})=>{s.G.updateMatrixWorld(true);const p=s.G.localToWorld(V(o_.x||0,o_.y??2.75,o_.z??2.0));s.G.parent.add(GB.G);GB.G.visible=true;GB.G.position.copy(p);GB.G.rotation.set(0,s.G.rotation.y+(o_.ry||0),0);const sh=o_.sh||0;GB.G.position.x+=Math.sin(t*38)*.28*sh;GB.G.position.y+=Math.sin(t*31)*.16*sh;GB.G.rotation.z=Math.sin(t*38)*.3*sh;GB.G.updateMatrixWorld(true);armTo(s,s.aL,GB.G.localToWorld(V(1.22,-.3,-.25)));armTo(s,s.aR,GB.G.localToWorld(V(-1.22,-.3,-.25)))};
const day=()=>{domeSky.material.map=SKY.day;X.fog.color.set(0xffdca8);X.fog.near=50;xh.color.set(0xd8e8ff);xh.groundColor.set(0x7a8050);xh.intensity=1.25;xs.color.set(0xffdca8);xs.intensity=2.4;xs.position.set(-16,26,22);WD.snow(0);exG.visible=true;exS.visible=false;FL.m.visible=false;skyGlass.visible=false;iSky.material.map=SKY.day;iTr.forEach(q=>q.material.color.set(0x3f7a40));iFl.m.visible=false;ih.intensity=1.0;ih.color.set(0xfff0dc)};
const snowy=(t,fall=5)=>{domeSky.material.map=SKY.snow;X.fog.color.set(0x7288bc);X.fog.near=26;xh.color.set(0xa8bcf0);xh.groundColor.set(0x5a6890);xh.intensity=.85;xs.color.set(0xa9c0ff);xs.intensity=1.15;WD.snow(1);exG.visible=false;exS.visible=true;FL.set(t,fall);skyGlass.visible=true;iSky.material.map=SKY.snow;iTr.forEach(q=>q.material.color.set(0x9fb4d8));iFl.set(t,fall);ih.intensity=.8;ih.color.set(0xdfe6ff)};
const lantern=(s,k=1,lift=0)=>{s.aL.rotation.set(-.9-lift,0,.15,'XYZ');s.aL.scale.set(1,1,1);s.G.updateMatrixWorld(true);const p=s.aL.localToWorld(V(0,-1.95,0));s.G.parent.add(lan);lan.visible=true;lan.position.copy(p);lan.rotation.set(0,s.G.rotation.y,0);lanL.position.copy(p);lanL.position.z+=1.2;lanL.intensity=14*k};
const reset=t=>{[owen,pia,man].forEach((s,i)=>{s.G.visible=false;resetArm(s.aL);resetArm(s.aR);idle(s,t+i);s.G.scale.setScalar(1);s.G.rotation.order='YXZ';s.face(natural(t,i*.7)?'blink':'flat')});man.G.scale.setScalar(1.12);man.face('hood');lan.visible=false;lanL.intensity=0;xk.intensity=0;ifl.intensity=0;ik.intensity=60;
 GB.G.visible=true;I.add(GB.G);GB.G.position.set(0,2.92,0);GB.G.rotation.set(0,0,0);GB.G.scale.setScalar(1);GB.manAt(null);GB.fl.set(t,.12,qamp(t)*1.2);
 WD.G.position.set(0,0,0);WD.G.rotation.set(0,0,0);WD.door.rotation.y=0;WD.dirt.visible=false;dome.visible=false;ext.visible=true;GI.visible=false;finger.visible=false;handSh.visible=false;gl1.intensity=0;X.fog.far=150;FL.m.position.set(0,0,2);FL.m.rotation.set(0,0,0);X.add(FL.m);
 const w=qamp(t);pend_.rotation.z=Math.sin(t*6)*.5*Math.min(1,w*1.3);slide.position.x=-Math.abs(Math.sin(t*5))*1.0*w;calP.rotation.z=Math.sin(t*22)*.22*w;table.visible=true;table.position.set(0,0,0);iDoor.rotation.y=0;platePose(t);(t<A('c2')+.6?day:snowy)(t)};
// giant holding the world; k: 0 far, used by hook and finale
const giant=(t,sh=0)=>{GI.visible=true;ext.visible=false;WD.dirt.visible=false;dome.visible=true;skyGlass.visible=false;domeSky.material.map=SKY.giant;X.fog.near=500;X.fog.far=900;WD.snow(1);WD.G.add(FL.m);FL.m.position.set(0,.3,0);xh.color.set(0xb0a0e8);xh.groundColor.set(0x4a3048);xh.intensity=1.0;xs.color.set(0xffd8b0);xs.intensity=1.3;gl1.intensity=26;
 const dx=Math.sin(t*26)*4*sh,dy=Math.sin(t*21+1)*2*sh,rz=Math.sin(t*26)*.22*sh;WD.G.position.set(dx,dy,0);WD.G.rotation.z=rz;hL.position.set(-19+dx,-2+dy,2);hR.position.set(19+dx,-2+dy,2);hL.rotation.set(0,0,rz-.1);hR.rotation.set(0,0,rz+.1);gHead.position.set(0,34,-34);gHead.rotation.set(.22,0,Math.sin(t*.9)*.05)};
const gbase=new T.Group();{const a=new T.Mesh(new T.CylinderGeometry(15,16,3.6,40),M(0x5a3420,{fog:false}));a.position.y=-2.1;const b=new T.Mesh(new T.CylinderGeometry(16.6,17.4,3.4,40),M(0x5a3420,{fog:false}));b.position.y=-5.4;const c=new T.Mesh(new T.CylinderGeometry(16.3,16.3,.9,40),M(0xd8a83a,{fog:false}));c.position.y=-3.8;gbase.add(a,b,c)}WD.G.add(gbase);
// flakes only inside the dome
const domeFl=flakes(330,15,.32,WD.G);
window.frame=t=>{let sc=X,blur=0,black=0;const post=[];gbase.visible=false;domeFl.m.visible=false;reset(t);
 const bothInside=(x1=-3.5,x2=-1.72)=>{at3(owen,X,x1,.35,-1.6,.12);at3(pia,X,x2,.35,-1.9,-.12);owen.G.scale.setScalar(.86);pia.G.scale.setScalar(.86)};
 if(t<A('b1')){ // HOOK: our house in the glass; the giant behind it
  const C=A('a1')+2.35;giant(t,0);shG.visible=false;gbase.visible=true;FL.m.visible=false;domeFl.set(t,.1,.25);
  if(t<C){const k=t/C;gHead.position.y=mix(24,30,sm(0,.6,k));gHead.position.z=mix(-24,-30,k);look(mix(-6,-2,k),mix(12,14,k),mix(78,64,k),0,mix(18,19,k),0,mix(50,48,k),mix(.05,-.02,k))}
  else{const k=S2(t,C,A('b1'));const s=sm(A('a1')+3.35,A('a1')+3.55,t)*(1-sm(A('b1')-.35,A('b1'),t));giant(t,s*.8);gHead.position.set(0,25,-26);domeFl.set(t,.1,.3+s*2);look(mix(5,3,k),mix(6,5,k),mix(38,33,k),0,mix(15,16,k),-4,mix(58,60,k),.03)}
 }else if(t<A('b2')){ // Pia and her find
  sc=I;const k=S2(t,A('b1'),A('b2'));at3(pia,I,.2,0,2.2,.12);pia.face(natural(t)?'blink':'proud');carryG(pia,t,{y:mix(2.2,2.8,sm(0,.3,k))});at3(owen,I,-2.3,0,.6,.5);owen.face('flat');owen.head.rotation.y=.35;ifl.position.set(1,5,8);ifl.intensity=5;
  look(mix(1.8,1.2,k),mix(4.6,4.5,k),mix(11.6,10.4,k),-.7,3.85,1.2,mix(54,50,k),.02);
 }else if(t<A('b3')){ // our house / blue door / crooked tree, match cuts between the globe and the real yard
  const d=at.b2.d,c1=A('b2')+d*.23,c2=A('b2')+d*.53;
  if(t<c1){const u=S2(t,A('b2'),c1);sc=I;GB.G.position.set(0,2.92,0);ifl.position.set(1.5,4.6,4);ifl.intensity=6;look(mix(.5,.3,u),mix(3.9,3.8,u),mix(4.6,4.1,u),0,3.42,0,46)}
  else if(t<c2){const u=S2(t,c1,c2);look(mix(4.4,3.8,u),mix(4.2,4.0,u),mix(15.5,13.5,u),1.0,mix(4.8,4.6,u),0,mix(50,46,u))}
  else{const u=S2(t,c2,A('b3'));handSh.visible=true;handSh.position.set(mix(5,-14,u),.14,3.5);handSh.material.opacity=.55;look(mix(-4,-5,u),5.4,mix(21,18.6,u),-7.4,4.7,2,47)}
 }else if(t<A('c1')){ // July. She shakes it.
  sc=I;const k=S2(t,A('b3'),A('c1')),c=A('b3')+at.b3.d*.52;
  if(t<c){const u=S2(t,A('b3'),c);look(mix(.2,.7,u),5.5,mix(.6,-1.6,u),mix(.5,.85,u),5.25,-8,mix(56,50,u));GB.G.visible=false}
  else{const u=S2(t,c,A('c1'));at3(pia,I,.2,0,2.2,.05);pia.face('proud');carryG(pia,t,{y:2.9,sh:sm(Q1-.15,Q1,t)});at3(owen,I,-2.4,0,.8,.4);owen.face(t>Q1+.25?'fear':'worry');ifl.position.set(1,5,8);ifl.intensity=5;look(mix(.6,.4,u),4.4,mix(10.4,9.6,u),-.5,3.95,1.6,mix(54,54,u));if(t>Q1+.2)quake(t,.7)}
 }else if(t<A('c2')){ // the whole house shakes
  const k=S2(t,A('c1'),A('c2')),c=A('c1')+.75;
  if(t<c){sc=I;const u=S2(t,A('c1'),c);at3(pia,I,1.3,0,1.6,-.2);pia.face('fear');carryG(pia,t,{y:2.6});pia.G.rotation.z=.12*Math.sin(t*9);at3(owen,I,-1.9,0,1.4,.25);owen.face('up');owen.aL.rotation.set(-.4,0,1.2);owen.aR.rotation.set(-.4,0,-1.2);owen.G.rotation.z=-.12*Math.sin(t*9);look(.4,5.0,mix(12.6,12.0,u),-.2,4.8,0,58);quake(t,1.5)}
  else{const u=S2(t,c,A('c2'));bothInside();WD.G.rotation.z=Math.sin(t*26)*.022*qamp(t);look(mix(4,3,u),mix(4.6,4.9,u),mix(23,21,u),-1.0,5.4,0,50);quake(t,1.6)}
 }else if(t<A('d1')){ // it starts to snow, in July
  const k=S2(t,A('c2'),A('d1'));const s=sm(A('c2')+.25,A('c2')+1.25,t);if(t<A('c2')+1.15){day();FL.set(t,5);FL.m.visible=s>0;xs.intensity=mix(2.4,1.2,s);xh.intensity=mix(1.25,.85,s);domeSky.material.map=s>.5?SKY.snow:SKY.day;X.fog.color.lerp(new T.Color(0x7288bc),s);if(s>.5){xh.color.set(0xa8bcf0);xs.color.set(0xa9c0ff)}}else snowy(t);
  bothInside();owen.face('up');pia.face('up');xk.position.set(-2.4,5,1.5);xk.intensity=5;look(mix(-7.5,-5.4,k),mix(3.0,3.4,k),mix(14.5,10.8,k),-2.2,mix(5.4,4.9,k),0,mix(56,50,k),-.02);
 }else if(t<A('d2')){ // the tiny man in the glass; Owen's big face behind it
  sc=I;const k=S2(t,A('d1'),A('d2')),c=A('d1')+2.0;GB.manAt(1.9,13.0,Math.PI);
  if(t<c){const u=S2(t,A('d1'),c);GB.G.position.set(0,2.92,0);at3(owen,I,.1,-.5,-2.3,0);owen.face(u>.45?'down':'worry');at3(pia,I,-3.6,-.2,-3.2,.5);pia.face('worry');ifl.position.set(1.5,4.8,4.5);ifl.intensity=6;look(mix(1.3,1.1,u),mix(5.7,5.5,u),mix(6.0,5.0,u),.05,mix(3.7,3.5,u),0,mix(48,44,u),.02)}
  else{const u=S2(t,c,A('d2'));GB.manAt(1.9,13.0,mix(Math.PI,.35,sm(.45,.7,u)));at3(owen,I,.1,-1.15,-3.2,0);owen.face('fear');ifl.position.set(1,4.4,3.5);ifl.intensity=6;look(mix(1.5,.95,u),mix(4.75,3.95,u),mix(3.3,2.5,u),mix(.1,.15,u),mix(3.1,3.12,u),.62,mix(40,34,u),0)}
 }else if(t<A('e1')){ // he is really out there
  const k=S2(t,A('d2'),A('e1')),c=A('d2')+1.15;at3(man,X,1.9,.05,12.2,Math.PI);
  if(t<c){const u=S2(t,A('d2'),c);bothInside();owen.face('side');pia.face('worry');xk.position.set(-2.6,5,1.6);xk.intensity=7;look(mix(-2.9,-2.7,u),4.9,mix(6.6,5.8,u),-2.7,4.75,-1.5,mix(52,48,u),.01)}
  else{const u=S2(t,c,A('e1'));lantern(man,1,.1*Math.sin(t*2));xk.position.set(1.2,4.5,7.4);xk.intensity=7;look(mix(-.4,0,u),4.0,mix(.8,3.2,u),1.5,mix(4.3,4.5,u),12.2,mix(50,44,u),-.02)}
 }else if(t<A('e2')){ // it's a trick; she shakes it again
  sc=I;const k=S2(t,A('e1'),A('e2'));at3(pia,I,.4,0,2.2,-.05);pia.face(t>Q2+.3?'fear':t>Q2-.2?'det':'proud');carryG(pia,t,{y:mix(2.5,2.95,sm(.3,.5,k)),sh:sm(Q2-.12,Q2,t)*(1-sm(Q2+.75,Q2+.9,t))});GB.manAt(1.9,mix(13.0,6.5,sm(Q2+.1,Q2+1.2,t)),Math.PI);at3(owen,I,-2.5,0,1.0,.7);owen.face('fear');armTo(owen,owen.aL,V(-1.0,3.4,2.6),sm(Q2-.7,Q2-.2,t));ifl.position.set(1,5,8);ifl.intensity=5;look(mix(.3,.2,k),4.5,mix(10.6,9.8,k),-.55,4.0,1.6,mix(55,54,k),.02);if(t>Q2+.15)quake(t,.9);
 }else if(t<A('f1')){ // plates; the man runs at the door
  const c=A('e2')+1.35;
  if(t<c){sc=I;const u=S2(t,A('e2'),c);const tt=Q2+.2+u*1.35;platePose(tt);GB.G.position.set(5,2,6);at3(owen,I,-2.0,0,-2.6,.3);owen.face('fear');owen.aL.rotation.set(-2.5,0,-.3);owen.aR.rotation.set(-2.5,0,.3);at3(pia,I,1.2,0,-3.4,-.2);pia.face('fear');carryG(pia,t,{y:2.6});look(mix(1.6,1.2,u),4.6,mix(8.4,7.8,u),-2.2,4.3,-2,58);const a=.9*(1-u*.7);cam.rotateZ(.09*Math.sin(t*17)*a);cam.position.x+=.4*a*Math.sin(t*29)}
  else{const u=S2(t,c,A('f1')),c3=.55;const z=mix(12.6,2.6,u);at3(man,X,1.9,.05,z,Math.PI);walk(man,t,1.3,15);lantern(man,1,.3*Math.sin(t*15));
   if(u<c3){xk.position.set(1.9,5,z-4);xk.intensity=9;look(mix(1.0,1.2,u),3.0,z-mix(10,7.2,u/c3),1.6,4.7,z,mix(54,58,u),.05*Math.sin(t*7));cam.position.y+=.12*Math.sin(t*15)}
   else{const v=(u-c3)/(1-c3);bothInside();owen.face('fear');pia.face('fear');xk.position.set(-2.4,5,2);xk.intensity=6;look(mix(4.4,3.6,v),mix(5.6,5.3,v),mix(17.5,15.5,v),-.3,4.3,1,50,-.03)}}
 }else if(t<A('f2')){ // put it down. Nobody touch it.
  sc=I;const k=S2(t,A('f1'),A('f2')),p=A('f1')+1.15;at3(owen,I,-.1,0,-2.3,0);owen.face(t<p?'det':'fear');at3(pia,I,2.7,0,-1.6,-.35);pia.face('worry');
  if(t<p){const u=S2(t,A('f1'),p);carryG(owen,t,{y:mix(3.6,2.92,sm(0,.85,u)),z:mix(1.75,2.2,sm(0,.8,u))})}else{const r=sm(p,p+.35,t);owen.G.position.z=-2.3-r*.6;owen.aL.rotation.set(-2.65*r,0,-.12*r);owen.aR.rotation.set(-2.65*r,0,.12*r);}
  GB.manAt(1.9,3,Math.PI);ifl.position.set(1,5.5,5.5);ifl.intensity=6;look(mix(-.6,0,k),mix(6.4,6.2,k),mix(8.6,7.6,k),.95,mix(3.9,4.0,k),-1.0,mix(58,56,k),-.02);
 }else if(t<A('m1')-.85){ // it shakes again by itself
  sc=I;const c=A('f3')-.05;GB.manAt(1.9,3,Math.PI);GB.G.position.set(0,2.92,0);const j=qamp(t);
  if(t<c){const u=S2(t,A('f2'),c);at3(owen,I,-2.55,0,-3.0,.15);at3(pia,I,2.55,0,-3.0,-.15);[owen,pia].forEach((s,i)=>{s.face('up');s.aL.rotation.set(-2.7,0,-.1);s.aR.rotation.set(-2.7,0,.1);s.G.rotation.z=.12*j*Math.sin(t*9+i)});look(0,6.0,mix(8.6,8.0,u),0,4.35,-1.5,62);quake(t,1.7)}
  else{const u=S2(t,c,A('m1')-.85);at3(owen,I,-2.5,0,-3.4,.2);at3(pia,I,2.5,0,-3.4,-.2);[owen,pia].forEach((s,i)=>{s.face('down');s.aL.rotation.set(-2.7,0,-.1);s.aR.rotation.set(-2.7,0,.1)});GB.fl.set(t,.1,1.4);ifl.position.set(1.5,4.8,4.5);ifl.intensity=6;look(mix(.4,-.3,u),mix(5.6,5.4,u),mix(7.4,6.4,u),0,mix(4.05,4.0,u),-.6,mix(60,59,u),.02);quake(t,.5)}
 }else if(t<A('g2')){ // pounding; the man at the door
  const c=A('m1')-.05;
  if(t<c){sc=I;const u=S2(t,A('m1')-.85,c);const p=Math.max(...[0,.27,.54].map(q=>{const w=t-(A('m1')-.8+q);return w>0&&w<.2?1-w/.2:0}));iDoor.position.z=-7.9+.16*p;iDoor.rotation.y=.03*p;at3(owen,I,1.1,0,-1.6,Math.PI-.5);at3(pia,I,6.3,0,-2.2,Math.PI+.6);ifl.position.set(4,6,-3);ifl.intensity=6;look(mix(3.0,3.3,u),5.2,mix(9.4,7.8,u),3.7,4.3,-6,mix(54,50,u),.03);cam.position.x+=.12*p*Math.sin(t*90)}
  else{const u=S2(t,c,A('g2')),c2=A('m1')+at.m1.d*.5;iDoor.position.z=-7.9;
   if(t<c2){const v=S2(t,c,c2);at3(man,X,1.9,.5,3.4,.35);talk(man,t,'m1','fear','fear2');lantern(man,.7);man.aR.rotation.set(-2.6-.35*Math.abs(Math.sin(t*12)),0,.1);xk.position.set(3.2,6,8);xk.intensity=9;look(mix(3.6,3.3,v),mix(5.6,5.5,v),mix(9.6,8.8,v),1.7,mix(5.2,5.35,v),3.2,mix(46,42,v),.02)}
   else{const v=S2(t,c2,A('g2'));at3(man,X,1.9,.5,3.4,.35);talk(man,t,'m1','up','up2');man.head.rotation.x=-.28;lantern(man,.7);man.aR.rotation.set(-2.95,0,-.25);xk.position.set(3.2,6,8);xk.intensity=9;look(mix(4.6,4.2,v),mix(2.6,2.4,v),mix(9.4,9.0,v),1.7,mix(5.9,6.1,v),3,mix(52,54,v),-.03)}}
 }else if(t<A('m2')){ // he was running from something; we let him in
  const d=at.g2.d,c1=A('g2')+d*.36,c2=A('g2')+d*.72;
  if(t<c1){const u=S2(t,A('g2'),c1);bothInside();owen.face('side');pia.face('worry');xk.position.set(-2.6,5,1.8);xk.intensity=7;at3(man,X,1.9,.5,2.6,.2);man.face('fear');lantern(man,.6);look(mix(-.6,-.5,u),mix(5.0,4.9,u),mix(14.4,13.4,u),-.35,4.6,0,mix(56,54,u),.02)}
  else if(t<c2){const u=S2(t,c1,c2);at3(man,X,1.9,.5,2.9,Math.PI);man.head.rotation.y=2.4*sm(.1,.4,u)*.4;lantern(man,.8);handSh.visible=true;handSh.position.set(mix(5.5,2.6,u),.14,mix(17,9.4,u));handSh.material.opacity=.62*sm(0,.25,u);xk.position.set(3,9,7);xk.intensity=7;look(mix(5.6,4.8,u),mix(27,25,u),mix(19,17,u),1.0,1.5,3.6,mix(48,44,u),.12)}
  else{const u=S2(t,c2,A('m2'));sc=I;iDoor.rotation.y=1.75*sm(0,.3,u);at3(owen,I,1.4,0,-5.4,.9);owen.face('worry');armTo(owen,owen.aL,V(2.6,4,-6.6));at3(man,I,3.9,0,mix(-10,-5.6,sm(.1,.8,u)),0);man.face('fear');walk(man,t,1-sm(.7,.9,u),11);man.G.scale.setScalar(1.05);lantern(man,1);I.add(lan);at3(pia,I,6.6,0,-3.4,-.5);pia.face('fear');ifl.position.set(4,6,0);ifl.intensity=7;look(mix(3.4,3.5,u),5.0,mix(5.0,4.4,u),3.8,4.4,-6,mix(56,54,u),.02)}
 }else if(t<A('h1')){ // it likes the ones that move
  sc=I;const k=S2(t,A('m2'),A('h1'));at3(man,I,3.0,0,-2.6,-.12);talk(man,t,'m2','grave','grave2');man.G.scale.setScalar(1.05);lantern(man,1);I.add(lan);man.aR.rotation.set(-.9,0,-.35+.1*Math.sin(t*5));at3(owen,I,-.2,0,-3.6,.5);owen.face('worry');at3(pia,I,6.0,0,-3.8,-.4);pia.face('fear');GB.G.position.set(0,2.92,3);GB.G.visible=table.visible=false;ifl.position.set(3,6,2);ifl.intensity=7;const c=A('m2')+at.m2.d*.56;if(t<c)look(mix(2.7,2.85,S2(t,A('m2'),c)),5.3,mix(6.6,4.8,S2(t,A('m2'),c)),2.95,5.0,-2.6,mix(54,50,k),.02);else{const u=S2(t,c,A('h1'));man.G.position.set(.6,0,-5.4);man.G.rotation.y=0;man.face('grave2');[[owen,-1.5],[pia,2.75]].forEach(([s,x],i)=>{at3(s,I,x,0,-2.8,i?-.12:.12);idle(s,0);s.G.rotation.y=i?-.12:.12;s.face(u<.3?'fear':'side');s.aL.rotation.set(-.2,0,0);s.aR.rotation.set(-.2,0,0)});ifl.position.set(1,6,2.5);look(.6,5.1,mix(6.6,5.4,u),.6,4.6,-2.8,mix(62,60,u),-.02)}
 }else if(t<A('h2')){ // the snow stops in the air
  const k=S2(Math.min(t,A('h1')+.95),A('h1'),A('h1')+1.1);const T0=A('h1')+.75;FL.near=10;const tt=t<T0?t:T0+(1-Math.exp(-(t-T0)*7))/7;snowy(tt,5);bothInside();owen.face('up');pia.face('up');xk.position.set(-2.4,5,2);xk.intensity=6;look(mix(-4.4,-2.6,k),mix(2.6,3.2,k),mix(16,10.6,k),mix(-1.6,-2.3,k),mix(5.6,5.0,k),0,mix(56,50,k),mix(.05,0,k));
 }else if(t<A('i1')){ // something taps on the sky
  const F0=A('h1')+.9;snowy(F0,5);const taps=[TAP1,TAP2,TAP2+.42,TAP3,TAP3+.4];let dz=1;const nx=taps.reduce((m,q)=>Math.min(m,Math.abs(t-q)),9);dz=sm(0,.24,nx);finger.visible=true;const c=E('h2')+.12;
  const imp=taps.reduce((m,q)=>t>=q&&t<q+.35?Math.max(m,1-(t-q)/.35):m,0);
  const down=sm(A('h2')-.1,TAP1,t);finger.position.set(mix(2,0,down),mix(46,25.5,down)+dz*3.2,mix(-14,-12,down));finger.rotation.set(-.12,0,.1);
  if(t<c){const u=S2(t,A('h2'),c);bothInside();[owen,pia].forEach(s=>s.face('up'));xk.position.set(4,17,6);xk.intensity=26;look(mix(-3,-2.4,u),1.7,mix(25,23.5,u),0,mix(18.5,19.5,u),0,mix(62,59,u),.03)}
  else if(t<A('h3')+.35){const u=S2(t,c,A('h3')+.35);sc=I;at3(owen,I,-2.45,0,-2.5,.2);at3(pia,I,2.45,0,-2.5,-.2);at3(man,I,0,0,-4.4,0);man.G.scale.setScalar(1.05);[owen,pia,man].forEach(s=>{s.face('up');s.head.rotation.x=-.2});ifl.position.set(0,6,4);ifl.intensity=7;look(0,mix(4.6,4.5,u),mix(7.6,6.8,u),0,mix(4.8,4.9,u),-3,62)}
  else{const u=S2(t,A('h3')+.35,A('i1'));finger.position.set(.5,19.2+dz*2.4,4);finger.rotation.set(.1,0,-.06);xk.position.set(6,20,18);xk.intensity=34;look(mix(6,5,u),mix(8.5,9,u),mix(27,25,u),.4,mix(21.5,22.5,u),2,mix(56,54,u),-.04)}
  // ripples where the fingertip meets the glass
  if(sc==X){cam.updateMatrixWorld();const p=finger.localToWorld(V(0,-.2,2));finger.updateMatrixWorld(true);const q=finger.localToWorld(V(0,-.6,.6)).project(cam);const px=(q.x*.5+.5)*W,py=(.5-q.y*.5)*H;taps.forEach(a=>{const u=(t-a)/.8;if(u>0&&u<1)post.push(()=>{for(let i=0;i<3;i++){const v=u-i*.13;if(v<=0)continue;o.globalAlpha=.75*(1-u);o.lineWidth=9-i*2;o.strokeStyle='#e8f2ff';o.beginPath();o.ellipse(px,py,60+v*560,(60+v*560)*.42,0,0,7);o.stroke()}o.globalAlpha=1})})}
  if(imp)shake(t,.35*imp);
 }else if(t<A('i2')){ // maybe it'll get bored
  sc=I;const k=S2(t,A('i1'),A('i2'));snowy(A('h1')+.9,5);at3(pia,I,2.35,0,-2.3,-.2);pia.face(natural(t)?'blink':'worry');pia.head.rotation.y=-.3;at3(owen,I,-2.35,0,-2.4,.15);owen.face(k>.55?'side':'up');at3(man,I,0,0,-4.4,0);man.G.scale.setScalar(1.05);man.face(k>.3?'grave2':'up');man.head.rotation.x=-.05;ifl.position.set(0,6,6);ifl.intensity=7;pend_.rotation.z=.04*Math.sin(t*2);
  look(mix(.3,.1,k),5.7,mix(8.4,7.5,k),0,4.55,-2.4,mix(60,58,k),.01);{const g=plates[2],u=t-PL+.54;if(u>0){const y=Math.max(2.42,9.2-23.4*u*u);g.position.set(1.65,y,.85);g.rotation.set(y>2.5?u*7:0,0,y>2.5?u*5:0)}if(t>PL)[owen,pia,man].forEach((s,i)=>{s.face('fear');s.head.rotation.y=[.35,.05,.25][i];s.head.rotation.x=.12});if(t>PL&&t<PL+.2)shake(t,.12)}
 }else if(t<OUT){ // the house leaves the ground
  const c=A('i2')+1.05;snowy(A('h1')+.9,5);
  if(t<c){sc=I;const u=S2(t,A('i2'),c);const ti=mix(0,.24,sm(0,1,u));at3(pia,I,2.1,0,-2.4,-.2);at3(owen,I,-2.2,0,-2.4,.2);at3(man,I,0,0,-4.3,0);man.G.scale.setScalar(1.05);[owen,pia,man].forEach((s,i)=>{s.face('fear');s.aL.rotation.set(i==2?-.2:-.3,0,i==1?1.3:.05);s.aR.rotation.set(i==2?-.2:-.3,0,i==0?-1.3:-.05);s.G.position.x+=u*u*1.2;s.G.rotation.z=ti*.8});slide.position.x=0;pend_.rotation.z=ti*1.6+.1*Math.sin(t*8);plates[2].position.set(1.65+u,2.42,.85);plates[2].rotation.set(0,0,0);GB.G.position.set(mix(0,1.2,u),2.92,0);iFl.m.position.y=-u*7;iSky.position.y=6-u*5;look(0,5.5,mix(8.6,8.0,u),.2,4.5,-2,60,ti);cam.position.x+=.1*Math.sin(t*30)}
  else{const u=S2(t,c,OUT);iFl.m.position.y=0;iSky.position.y=6;WD.dirt.visible=true;const y=.3+u*u*9+u*2;WD.G.position.y=y;WD.G.rotation.z=.1*sm(0,1,u);WD.G.rotation.x=.04;FL.m.position.y=0;bothInside();owen.G.visible=pia.G.visible=false;exS.visible=true;xk.position.set(4,1,24);xk.intensity=60;look(mix(7,8,u),mix(3.2,3.0,u),mix(33,36,u),0,mix(6.5,11.5,u),0,mix(54,58,u),-.03);shake(t,.25)}
 }else{ // pull back: we are in someone's globe
  iFl.m.position.y=0;iSky.position.y=6;const k=S2(t,OUT,TOTAL);shG.visible=true;const s=t<Q4?0:Math.min(1,(t-Q4)/.12)*(t<FIN+.1?1:.8);giant(t,s);gbase.visible=true;FL.m.visible=false;domeFl.set(t,.1,.2+s*2.2);const u=sm(OUT,OUT+1.5,t);gHead.position.set(0,mix(24,30,u),-32);
  look(mix(3,0,u),mix(9,13,u),mix(52,mix(74,70,k),u),0,mix(17.5,19,u),0,mix(50,50,u),mix(-.05,.01,u));
  if(t>FIN)post.push(()=>{scaled(540,1395,pop(t,FIN),()=>{F(84);o.textAlign='center';o.lineJoin='round';o.lineWidth=22;o.strokeStyle='#000';o.strokeText('FOLLOW FOR MORE',540,1420);tx('FOLLOW FOR MORE',540,1420,'#ffd23a','center')})});
 }
 if(sc==X&&FL.m.visible){cam.updateMatrixWorld();const a=FL.m.instanceMatrix.array,q=FL.m.getWorldPosition(V(0,0,0)),c=cam.position;for(let i=0;i<a.length;i+=16){const x=a[i+12]+q.x-c.x,y=a[i+13]+q.y-c.y,z=a[i+14]+q.z-c.z;if(x*x+y*y+z*z<(FL.near||36))a[i+13]=-90}FL.near=0;FL.m.instanceMatrix.needsUpdate=true}
 if(t>=Q1)post.push(()=>tag(t));
