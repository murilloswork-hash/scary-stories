// The Stop That Isn't There. New sets: a yellow late bus (inside and out, school-bus nose, glowing LED stop sign, folding doors),
// a snowy pine road with a lone bench (WD), a snowy street of houses with a real bus stop and a streetlight (TN).
// New looks: Maya (red knit beanie, long dark hair, red puffer, yellow scarf), Finn (small, blue beanie with pompom, blue puffer, green backpack),
// Mom (dark bob, camel coat, scarf), the Driver (navy cap, grey uniform, moustache). New effects: breath clouds, a route tracker, falling snow.
const A=k=>at[k].t,E=k=>at[k].t+at[k].d;
const natural=t=>{const n=Math.floor(t/2.3);const b=n*2.3+h(n)*1.6;return t>=b&&t<b+.13};
const SWAP=A('c1')+.85,APPEAR=A('d3')-.05,GRIN=A('f2')+1.05,SLAM=A('g3')+.55,WAVE=A('i3')-.05,FIN=E('j2')+.55;
const FLASH=[.02,SWAP,APPEAR,SLAM,WAVE];
const END={t:FIN,lines:[['WOULD YOU','#fff'],['GET OFF?','#ff3b30'],['FOLLOW FOR MORE','#ffd91a',54]]};
window.TOTAL=TL.total;
const BM=(c,e)=>new T.MeshBasicMaterial({color:c,...(e||{})});
const pl=(w,hh,m,x,y,z,rx=0,ry=0)=>{const q=new T.Mesh(new T.PlaneGeometry(w,hh),m);q.position.set(x,y,z);q.rotation.set(rx,ry,0);q.receiveShadow=true;return q};
const ORD=s=>{s.G.rotation.order='YXZ';return s};
const put3=(s,c,parts)=>{const m=M(c);parts.forEach(a=>{const b=box(a[0],a[1],a[2],m,a[3],a[4],a[5],a[7]??.08);if(a[6])b.rotation.z=a[6];b.castShadow=false;s.head.add(b)})};
const DN=new T.Vector3(0,-1,0),_v=new T.Vector3();
const armTo=(s,arm,w,k=1)=>{s.G.updateMatrixWorld(true);_v.copy(w);s.G.worldToLocal(_v).sub(arm.position);const L=_v.length();_v.normalize();const q=new T.Quaternion().setFromUnitVectors(DN,_v);arm.quaternion.slerp(q,k);arm.scale.set(mix(1,.7,k),mix(1,Math.max(.6,(L+.05)/1.95),k),mix(1,.7,k))};
const headW=(s,y=.75,z=0)=>{s.G.updateMatrixWorld(true);return s.head.localToWorld(new T.Vector3(0,y,z))};
faces.warm=ctex(512,512,g=>{g.lineCap='round';for(const x of[170,342]){g.fillStyle='#17110f';g.beginPath();g.ellipse(x,222,25,35,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+8,208,9,0,7);g.fill()}g.strokeStyle='#17110f';g.lineWidth=14;g.beginPath();g.moveTo(196,346);g.quadraticCurveTo(256,396,316,346);g.stroke()});
// ---------- people
const SK=0xd9a07a,HAIR=0x2a1810;
const mkMaya=()=>{const s=avatar({kind:'bare',skin:SK,top:0xc8322f,pant:0x2b3a5c,shoe:0xf0f0f0});
 put3(s,HAIR,[[1.58,.3,1.5,0,1.36,-.04],[1.56,1.5,.3,0,.6,-.68],[.18,1.3,1.1,.77,.72,-.16],[.18,1.3,1.1,-.77,.72,-.16]]);
 put3(s,0xb21f2a,[[1.66,.62,1.58,0,1.62,-.02,0,.18],[1.72,.26,1.64,0,1.3,-.02,0,.1]]);put3(s,0xffe0e0,[[.5,.42,.5,0,2.0,-.02,0,.2]]);
 const p=M(0xa82a26);s.G.add(box(2.06,.12,1.06,p,0,3.35,0,.03),box(2.06,.12,1.06,p,0,2.7,0,.03));
 const sc=M(0xf2c230);s.G.add(box(1.7,.42,1.1,sc,0,3.98,0,.15),box(.4,1.1,.14,sc,.45,3.45,.56,.06));return s};
const mkFinn=()=>{const s=avatar({kind:'bare',skin:SK,top:0x2f6fd6,pant:0x5a5e6a,shoe:0xd8402c});
 put3(s,HAIR,[[1.58,.3,1.5,0,1.36,-.04],[1.56,.7,.3,0,1.05,-.68],[.18,.5,1.0,.77,1.1,-.16],[.18,.5,1.0,-.77,1.1,-.16]]);
 put3(s,0x2a4fb8,[[1.64,.55,1.56,0,1.62,-.02,0,.18],[1.7,.24,1.62,0,1.32,-.02,0,.1]]);put3(s,0xf4f4f4,[[.5,.48,.5,0,2.1,-.02,0,.24]]);
 const p=M(0x2a62c4);s.G.add(box(2.06,.12,1.06,p,0,3.3,0,.03),box(2.06,.12,1.06,p,0,2.6,0,.03));
 s.G.add(box(1.2,.4,1.08,M(0xf2f2f2),0,3.95,0,.14));s.G.scale.setScalar(.78);return s};
const mkPack=()=>{const g=new T.Group(),m=M(0x3f9e4a);g.add(box(1.45,1.7,.75,m,0,0,0,.15),box(1.05,.7,.28,M(0x2f7a38),0,-.35,.48,.08),box(.9,.12,.12,M(0x1f5a28),0,.95,0,.04));g.traverse(q=>q.castShadow=false);return g};
const mkMom=()=>{const s=avatar({kind:'bare',skin:SK,top:0xb98a52,pant:0xa9794a,shoe:0x4a2c1c});
 put3(s,0x3a2216,[[1.6,.36,1.52,0,1.42,-.04],[1.6,1.2,.3,0,.84,-.68],[.2,1.15,1.15,.78,.84,-.12],[.2,1.15,1.15,-.78,.84,-.12],[1.42,.26,.2,.18,1.3,.66,-.12]]);
 const c=M(0xa87a44);s.G.add(box(.16,2.0,.08,M(0x7a5430),0,2.95,.52,.02),box(.24,.24,.08,M(0x5a3a20),.3,3.4,.53,.08),box(.24,.24,.08,M(0x5a3a20),.3,2.7,.53,.08));
 s.G.add(box(1.7,.46,1.12,M(0x8a2433),0,3.98,0,.15));
 for(const l of[s.lL,s.lR])l.add(box(1.0,.9,1.0,c,0,-.4,0,.05));return s};
const mkDriver=()=>{const s=avatar({kind:'bare',skin:0xb07a55,top:0x5a6577,pant:0x2a2f3a,shoe:0x111111});
 put3(s,0x1c2438,[[1.62,.5,1.56,0,1.5,-.02,0,.12],[1.5,.12,.8,0,1.28,.95,0,.04]]);put3(s,0xd9c060,[[.5,.24,.06,0,1.5,.79,0,.04]]);
 put3(s,0x2a1a12,[[.9,.18,.12,0,.5,.73,0,.05]]);put3(s,0x6a6a6a,[[1.62,.4,1.2,0,1.05,-.2,0,.05]]);
 s.G.add(box(.9,.4,.08,M(0x8a95a8),-.5,3.5,.52,.04));return s};
const maya=ORD(mkMaya()),finn=ORD(mkFinn()),fm=ORD(mkMom()),rm=ORD(mkMom()),bm=ORD(mkMom()),drv=ORD(mkDriver());
const pack=mkPack();
// ---------- the world: snow, road, pines, a bench, a street of houses
const W_=new T.Scene();W_.background=new T.Color(0x060b18);W_.fog=new T.Fog(0x0a1226,22,90);
const snowT=ctex(512,512,g=>{g.fillStyle='#c9d6ea';g.fillRect(0,0,512,512);for(let i=0;i<900;i++){const v=200+rnd()*55|0;g.fillStyle=`rgba(${v-12},${v},${255},.35)`;g.fillRect(rnd()*512,rnd()*512,3+rnd()*9,2+rnd()*5)}});snowT.wrapS=snowT.wrapT=T.RepeatWrapping;snowT.repeat.set(10,10);
const roadT=ctex(256,512,g=>{g.fillStyle='#3a3f4c';g.fillRect(0,0,256,512);for(let i=0;i<500;i++){g.fillStyle=`rgba(255,255,255,${.04+rnd()*.06})`;g.fillRect(rnd()*256,rnd()*512,2,2)}g.fillStyle='#d8dde8';g.fillRect(0,0,22,512);g.fillRect(234,0,22,512);g.fillStyle='rgba(220,228,240,.55)';g.fillRect(52,0,30,512);g.fillRect(174,0,30,512);g.fillStyle='#e8c040';g.fillRect(124,40,8,180);g.fillRect(124,296,8,180)});roadT.wrapS=roadT.wrapT=T.RepeatWrapping;roadT.repeat.set(1,8);
const GY=-1.8;
W_.add(pl(240,240,M(0xffffff,{map:snowT}),0,GY,0,-Math.PI/2));const road=pl(16,240,M(0xffffff,{map:roadT}),0,GY+.02,0,-Math.PI/2);W_.add(road);
const pineM=M(0x1d4436),pineM2=M(0x24533f),trunkM=M(0x4a3020),capM=M(0xe8eef8);
const pine=(s)=>{const g=new T.Group();g.add(box(.7,2,.7,trunkM,0,1,0,.05));[[3.2,3,2.6],[2.5,2.8,4.6],[1.7,2.5,6.4]].forEach(([r,hh,y],i)=>{const c=new T.Mesh(new T.ConeGeometry(r,hh,6),i%2?pineM2:pineM);c.position.y=y;c.castShadow=true;g.add(c);const k=new T.Mesh(new T.ConeGeometry(r*.55,hh*.42,6),capM);k.position.y=y+hh*.3;g.add(k)});g.scale.setScalar(s);return g};
const trees=[];for(let i=0;i<70;i++){const side=i%2?1:-1,x=side*(10.5+rnd()*30),z0=rnd()*160,g=pine(.9+rnd()*.7);g.position.set(x,GY,0);g.rotation.y=rnd()*6;W_.add(g);trees.push({g,x,z0})}
const woods=new T.Group();W_.add(woods);
{const wd=M(0x6b4a30),mt=M(0x2a2a2e);const b=new T.Group();b.add(box(1.5,.22,5,wd,0,1.85,0,.04),box(.2,1.4,5,wd,.7,2.8,0,.04),box(.3,1.75,.3,mt,0,.9,-2.1,.05),box(.3,1.75,.3,mt,0,.9,2.1,.05),box(1.6,.25,5.1,capM,.05,3.6,0,.05));b.position.set(10.9,GY,-11);woods.add(b);
 for(const[x,z,s]of[[16,-17,1.2],[15,-4,1.0],[21,-10,1.4],[13,-22,.9]]){const p=pine(s);p.position.set(x,GY,z);woods.add(p)}}
const town=new T.Group();W_.add(town);town.visible=false;
const winT=ctex(128,128,g=>{g.fillStyle='#ffd88a';g.fillRect(0,0,128,128);g.fillStyle='#e0a050';g.fillRect(60,0,8,128);g.fillRect(0,60,128,8)});
const house=(x,z,c,rc)=>{const g=new T.Group();g.add(box(9,7,8,M(c),0,3.5,0,.05));const r=new T.Mesh(new T.ConeGeometry(7.2,4,4),M(rc));r.rotation.y=Math.PI/4;r.scale.set(1,1,.85);r.position.y=9;g.add(r);
 const wm=BM(0xffffff,{map:winT});for(const[a,b]of[[-2.4,4.6],[2.4,4.6]]){const w=pl(1.8,1.8,wm,a,b,4.02,0,0);g.add(w)}g.add(box(1.8,3.2,.2,M(0x5a3020),0,1.6,4.05,.04));g.add(box(9.4,.5,8.4,capM,0,7.1,0,.05));g.position.set(x,GY,z);g.rotation.y=-Math.PI/2;town.add(g)};
house(24,-30,0x5a7a9a,0x3a2a2a);house(24,-14,0x9a5a4a,0x2a2a3a);house(24,2,0x7a8a5a,0x3a2a2a);house(26,18,0xb89a6a,0x2a2a3a);
const lampPost=new T.Group();lampPost.add(box(.4,9,.4,M(0x2a2e36),0,4.5,0,.05),box(2.6,.3,.4,M(0x2a2e36),-1.1,8.9,0,.05),box(1.1,.3,.8,BM(0xffe0a0),-2.1,8.7,0,.05));const lpH=halo(0xffb060,6);lpH.position.set(-2.1,8.4,0);lampPost.add(lpH);lampPost.position.set(13,GY,4);town.add(lampPost);
const lpL=new T.PointLight(0xffb468,0,26,1);lpL.position.set(10.9,6.4,4);W_.add(lpL);
const stopSign=new T.Group();stopSign.add(box(.22,6,.22,M(0x9aa0aa),0,3,0,.04));const ssM=BM(0xffffff,{map:ctex(256,256,g=>{g.fillStyle='#1f5fbf';g.fillRect(0,0,256,256);g.fillStyle='#fff';g.font='900 92px Montserrat';g.textAlign='center';g.fillText('BUS',128,118);g.font='900 52px Montserrat';g.fillText('STOP 12',128,200)})});const ss=pl(1.8,1.8,ssM,0,5.6,.14,0,0);stopSign.add(ss,box(1.9,1.9,.18,M(0x163f80),0,5.6,0,.03));stopSign.position.set(8,GY,-15.8);stopSign.rotation.y=-Math.PI/2;town.add(stopSign);
// snow
const NF=900,fg=new T.BufferGeometry(),fp=new Float32Array(NF*3),FL=[...Array(NF)].map(()=>[rnd()*60-30,rnd()*22-2,rnd()*60-30,.6+rnd()*.8,rnd()*6]);fg.setAttribute('position',new T.BufferAttribute(fp,3));
const flakes=new T.Points(fg,new T.PointsMaterial({color:0xe8f0ff,size:.16,transparent:true,opacity:.85,depthWrite:false}));flakes.frustumCulled=false;W_.add(flakes);
const snowAt=(t,cx,cz,wind=0)=>{FL.forEach((f,i)=>{const y=((f[1]-t*f[3]*1.6)%24+24)%24-4;fp[i*3]=cx+f[0]+Math.sin(t*.8+f[4])*.6+wind*t%60;fp[i*3+1]=y;fp[i*3+2]=cz+f[2]});fg.attributes.position.needsUpdate=true};
// lights
const wh=new T.HemisphereLight(0x8fa8e0,0x2a3040,.9);W_.add(wh);
const moon=new T.DirectionalLight(0x9fb8ff,1.3);moon.position.set(-14,24,10);moon.castShadow=true;moon.shadow.mapSize.set(2048,2048);moon.shadow.normalBias=.05;Object.assign(moon.shadow.camera,{left:-30,right:30,top:30,bottom:-30});W_.add(moon,moon.target);
const doorL=new T.PointLight(0xffc880,0,18,1);W_.add(doorL);
const redL=new T.PointLight(0xff2a1c,0,18,1);W_.add(redL);
const keyL=new T.PointLight(0xfff0e0,0,14,1);W_.add(keyL);
// ---------- the bus
const bus=new T.Group();W_.add(bus);
const Y=M(0xf2b30f),Yd=M(0xd99a08),cream=M(0xe9e2cc),blk=M(0x1a1a1e),seatM=M(0x2f6a7a),seatM2=M(0x285a68),glassM=BM(0x9fc4e8,{transparent:true,opacity:.12,depthWrite:false,side:T.DoubleSide});
const ribT=ctex(128,128,g=>{g.fillStyle='#4a4e58';g.fillRect(0,0,128,128);g.fillStyle='#3a3e46';for(let i=0;i<8;i++)g.fillRect(0,i*16,128,6)});ribT.wrapS=ribT.wrapT=T.RepeatWrapping;ribT.repeat.set(3,12);
const ZF=-14,ZB=16,DZ0=-12.4,DZ1=-9.6;
bus.add(pl(11.8,30,M(0xffffff,{map:ribT}),0,.01,1,-Math.PI/2),pl(11.8,30,M(0xd8d4c8),0,9,1,Math.PI/2));
const side=(sx)=>{const xi=sx*5.92,xo=sx*6.06;const seg=(z0,z1,y0,y1)=>{const L=z1-z0,c=(z0+z1)/2,hh=y1-y0,y=(y0+y1)/2;bus.add(box(.08,hh,L,cream,xi,y,c,0),box(.14,hh,L,Y,xo,y,c,.02))};
 const zs=sx>0?[[ZF,DZ0],[DZ1,ZB]]:[[ZF,ZB]];for(const[a,b]of zs){seg(a,b,0,3.8);seg(a,b,7.2,9)}
 for(let z=-8.4;z<=ZB+.1;z+=3.2){bus.add(box(.3,3.4,.42,Y,sx*6.0,5.5,z,.04))}if(sx<0)for(let z=-11.6;z<-8.3;z+=3.2)bus.add(box(.3,3.4,.42,Y,sx*6.0,5.5,z,.04));if(sx>0)bus.add(box(.3,3.4,.42,Y,6.0,5.5,DZ1,.04));
 const gz0=sx>0?DZ1:ZF,gl=pl(ZB-gz0,3.4,glassM,sx*6.0,5.5,(gz0+ZB)/2,0,Math.PI/2);bus.add(gl);if(sx<0){}
 for(const[a,b]of zs)for(const y of[2.2,1.2])bus.add(box(.12,.36,b-a,blk,sx*6.14,y,(a+b)/2,.02))};side(1);side(-1);
bus.add(box(12.3,1.4,30.6,Y,0,-.65,1,.1),box(12.4,.6,30.8,blk,0,-1.1,1,.05));
for(const z of[-9,11])for(const sx of[-1,1]){const w=new T.Mesh(new T.CylinderGeometry(1.25,1.25,1.2,18),blk);w.rotation.z=Math.PI/2;w.position.set(sx*5.6,-.55,z);bus.add(w);const hb_=new T.Mesh(new T.CylinderGeometry(.55,.55,1.25,12),M(0x8a8a92));hb_.rotation.z=Math.PI/2;hb_.position.set(sx*5.6,-.55,z);bus.add(hb_)}
bus.add(box(12.3,.5,30.6,Y,0,9.25,1,.1),box(10,.16,28,M(0xe8e8e8),0,9.55,1,.05));
// front: windshield, dash, nose, headlights
bus.add(box(12.2,3.2,.2,Y,0,1.6,ZF-.05,.02),box(12.2,1.4,.2,Y,0,8.3,ZF-.05,.02),box(.6,4.4,.3,Y,-5.85,5.4,ZF,.02),box(.6,4.4,.3,Y,5.85,5.4,ZF,.02),box(.3,4.4,.3,Y,0,5.4,ZF,.02),pl(11.4,4.4,glassM,0,5.4,ZF));
bus.add(box(11.6,2.2,1.6,M(0x2a2c32),0,2.3,ZF+.9,.15));
bus.add(box(9.6,4.0,3.6,Y,0,.9,ZF-1.85,.35),box(9.8,.7,.6,blk,0,-.95,ZF-3.7,.05),box(3.6,1.6,.2,M(0x2a2a2e),0,1.4,ZF-3.66,.05));
const hlM=BM(0xfff6d8);for(const sx of[-1,1]){bus.add(box(1.3,1.3,.3,hlM,sx*3.4,1.5,ZF-3.62,.25));const q=halo(0xfff0c0,4);q.position.set(sx*3.4,1.5,ZF-3.9);bus.add(q)}
const hlS=new T.SpotLight(0xfff0d0,60,60,.55,.6,1);hlS.position.set(0,1.6,ZF-4);hlS.target.position.set(0,-1.8,ZF-30);bus.add(hlS,hlS.target);
// back: window, taillights
bus.add(box(12.2,3.8,.2,Y,0,1.9,ZB+.05,.02),box(12.2,1.8,.2,Y,0,8.1,ZB+.05,.02),box(2.9,3.4,.2,Y,-4.5,5.5,ZB+.05,.02),box(2.9,3.4,.2,Y,4.5,5.5,ZB+.05,.02),pl(6.2,3.4,glassM,0,5.5,ZB+.1,0,0));
bus.add(box(11.8,3.8,.08,cream,0,1.9,ZB-.1,0),box(11.8,1.8,.08,cream,0,8.1,ZB-.1,0),box(2.9,3.4,.08,cream,-4.5,5.5,ZB-.1,0),box(2.9,3.4,.08,cream,4.5,5.5,ZB-.1,0));
const tlM=BM(0xff2a1c);for(const sx of[-1,1]){bus.add(box(.9,.9,.2,tlM,sx*5,1.5,ZB+.2,.2),box(.9,.9,.2,BM(0xff9a20),sx*5,2.6,ZB+.2,.2));const q=halo(0xff2a1c,3.5);q.position.set(sx*5,1.5,ZB+.5);bus.add(q)}
const tailL=new T.PointLight(0xff2a1c,4,10,1);tailL.position.set(0,2,ZB+2);bus.add(tailL);
bus.add(box(7,.9,.2,blk,0,8.15,ZB+.2,.04));const backSignM=BM(0xffffff);const backSign=pl(6.6,.7,backSignM,0,8.15,ZB+.32,0,0);bus.add(backSign);
// door (two glass leaves folding outward from the frame) and step light
const leaf=(z,sz)=>{const p=new T.Group();p.position.set(6.0,0,z);const g=new T.Group();g.position.z=sz*.7;g.add(box(.1,7.2,1.36,BM(0x9fc4e8,{transparent:true,opacity:.18,depthWrite:false}),0,3.6,0,0),box(.16,7.3,.12,blk,0,3.6,sz*.64,.02),box(.16,7.3,.12,blk,0,3.6,-sz*.64,.02),box(.16,.14,1.4,blk,0,7.2,0,.02),box(.16,.14,1.4,blk,0,3.6,0,.02),box(.16,.14,1.4,blk,0,.05,0,.02));p.add(g);bus.add(p);return p};
const dA=leaf(DZ0,1),dB=leaf(DZ1,-1);const doorOpen=k=>{dA.rotation.y=k*1.35;dB.rotation.y=-k*1.35};
bus.add(box(.4,9,.4,Y,6.0,4.5,DZ0-.2,.04),box(.4,9,.4,Y,6.0,4.5,DZ1+.2,.04),box(1.6,.8,3,M(0x3a3e46),6.6,-.6,(DZ0+DZ1)/2,.05));
const stepM=BM(0xffd890);bus.add(box(.4,.2,2.4,stepM,6.6,-.1,(DZ0+DZ1)/2,.04));
// seats
const bench=(x,z,c)=>{bus.add(box(4.1,.5,2.1,c,x,1.7,z,.18),box(4.1,2.6,.5,c,x,3.0,z+1.25,.18),box(4.2,.3,.6,M(0xbcbcc4),x,4.4,z+1.25,.1),box(.25,1.45,.25,M(0x8a8a92),x,.72,z,.04))};
const ROW=-3;for(let z=-6.2;z<15;z+=3.2)bench(-3.45,z,seatM);for(let z=ROW;z<15;z+=3.2)bench(3.45,z,seatM2);

// driver seat, wheel, sign
bus.add(box(2.6,.5,2.2,M(0x3a3e46),-3.4,1.7,-10.8,.15),box(2.6,3.2,.5,M(0x3a3e46),-3.4,3.2,-9.6,.15));
const wheel=new T.Mesh(new T.TorusGeometry(1.05,.14,8,24),blk);wheel.position.set(-3.4,4.0,-12.6);wheel.rotation.x=-1.0;bus.add(wheel);bus.add(box(.25,.25,1.6,blk,-3.4,3.4,-13.1,.04));
const signC=document.createElement('canvas');signC.width=1024;signC.height=390;const signT=new T.CanvasTexture(signC);signT.colorSpace=T.SRGBColorSpace;const signM=BM(0xffffff,{map:signT});signM.toneMapped=false;
let signTxt='';const setSign=(s,c='#ffb21a',g=0)=>{const k=s+c+g;if(k==signTxt)return;signTxt=k;const x=signC.getContext('2d');x.fillStyle='#0b0704';x.fillRect(0,0,1024,390);x.textAlign='center';x.textBaseline='middle';x.fillStyle=c;x.shadowColor=c;x.shadowBlur=24;const [l1,l2]=s.split(': ');const j=g*(h(s.length)-.5)*40;x.font='900 110px Montserrat';x.fillText(l1+':',512+j,105);x.font='900 190px Montserrat';x.fillText(l2,512-j,275);x.shadowBlur=0;x.fillStyle='rgba(0,0,0,.55)';for(let i=0;i<1024;i+=9)x.fillRect(i,0,3,390);for(let k=0;k<390;k+=9)x.fillRect(0,k,1024,3);signT.needsUpdate=true};
bus.add(box(5.4,2.3,.5,blk,0,7.75,ZF+.35,.06));const signP=pl(5.1,1.94,signM,0,7.75,ZF+.62,0,0);bus.add(signP);const signH=halo(0xffa020,7);signH.scale.set(7,3.4,1);signH.position.set(0,7.75,ZF+.9);bus.add(signH);
const backC=document.createElement('canvas');backC.width=1024;backC.height=110;const backT=new T.CanvasTexture(backC);backT.colorSpace=T.SRGBColorSpace;backSignM.map=backT;backSignM.toneMapped=false;
{const x=backC.getContext('2d');x.fillStyle='#0b0704';x.fillRect(0,0,1024,110);x.font='900 80px Montserrat';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#ffb21a';x.fillText('LATE BUS',512,58);backT.needsUpdate=true}
// ceiling lights
const tubes=[-8,-1,6,13].map(z=>{const m=BM(0xe8fff4);m.toneMapped=false;const q=box(.5,.14,4.2,m,0,8.9,z,0);bus.add(q);const l=new T.PointLight(0xd8f2ff,9,15,1);l.position.set(0,7.6,z);bus.add(l);return{m,l}});
const lights=(k,c=0xd8f2ff)=>tubes.forEach(q=>{q.l.intensity=9*k;q.l.color.set(c);q.m.color.set(k>.3?0xe8fff4:0x303634)});
bus.add(maya.G,finn.G,drv.G,bm.G,pack);W_.add(fm.G,rm.G);
// ---------- poses
const seat=(s,on=1)=>{s.lL.rotation.set(-1.57*on,0,.04*on);s.lR.rotation.set(-1.57*on,0,-.04*on)};
const MX=1.55,FX=4.35,SZ=ROW+.62;
const sitKids=()=>{maya.G.position.set(MX,0,SZ);maya.G.rotation.set(0,Math.PI,0);seat(maya);finn.G.position.set(FX,.44,SZ);finn.G.rotation.set(0,Math.PI,0);seat(finn);
 maya.aL.rotation.set(-.55,0,.1);maya.aR.rotation.set(-.55,0,-.1);finn.aL.rotation.set(-.8,0,.1);finn.aR.rotation.set(-.8,0,-.1)};
const driverPose=t=>{drv.G.position.set(-3.4,0,-10.2);drv.G.rotation.set(0,Math.PI,0);seat(drv);drv.aL.rotation.set(-1.25,0,.32);drv.aR.rotation.set(-1.25,0,-.32);drv.face('stare')};
const benchMom=(s)=>{s.G.position.set(11.0,GY,-11);s.G.rotation.set(0,-Math.PI/2,0);seat(s);s.aL.rotation.set(-.85,0,.1);s.aR.rotation.set(-.85,0,-.1)};
const backMom=t=>{bm.G.visible=true;bus.updateMatrixWorld(true);const bp=bus.localToWorld(new T.Vector3(.3,5.6,17.6));keyL.color.set(0xfff4e8);keyL.position.copy(bp);keyL.intensity=7;keyL.distance=8;bm.G.position.set(.3,.15,14.6);bm.G.rotation.set(0,0,0);seat(bm);bm.face('smile',.5);bm.aR.rotation.set(-2.6+Math.sin(t*5)*.25,0,-.55+Math.sin(t*5)*.25);bm.aL.rotation.set(-.6,0,.1);bm.head.rotation.z=.15};
// ---------- breath clouds
const puffs=new Map();const bT=ctex(256,256,g=>{for(const[x,y,r]of[[128,140,70],[86,120,48],[170,116,52],[120,92,46],[160,160,44],[92,166,40]]){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba(255,255,255,.85)');q.addColorStop(.6,'rgba(255,255,255,.6)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill()}});
const allPuffs=[];
const breath=(s,t,ph=0,P=2.1,str=1)=>{if(!puffs.has(s)){const a=[0,1].map(()=>{const q=new T.Sprite(new T.SpriteMaterial({map:bT,color:0xe6f0ff,transparent:true,depthWrite:false,toneMapped:false}));q.visible=false;(s.G.parent||W_).add(q);allPuffs.push(q);return q});puffs.set(s,a)}
 const a=puffs.get(s);s.G.updateMatrixWorld(true);const m=s.head.localToWorld(new T.Vector3(0,.4,.85)),f=s.head.localToWorld(new T.Vector3(0,.5,2.6)).sub(m).normalize();const par=s.G.parent;
 a.forEach((q,i)=>{if(q.parent!==par)par.add(q);const u=(((t+ph+i*P/2)%P)+P)%P/1.5;if(u>=1){q.visible=false;return}q.visible=true;const p=m.clone().addScaledVector(f,.75+1.6*u);p.y+=.5*u;par.worldToLocal(p);q.position.copy(p);const sc=(.7+1.6*u)*s.G.scale.x;q.scale.set(sc*1.25,sc,1);q.material.opacity=Math.min(.85,.75*str*(1-u)*Math.min(1,u*7))})};
// ---------- overlays
const route=(t,cur,ins,y=236)=>{const n=12,x0=190,x1=890;scaled(540,y+60,pop(t,A('b2')-.05,.2)*(1),()=>{rr(110,y,860,128,40,'rgba(8,12,24,.9)');o.lineWidth=5;o.strokeStyle=ins?'#c9342c':'#3d6fb0';o.stroke();
 F(30);tx('LATE BUS',150,y+44,'#ffb21a');tx('HOME',930,y+44,'#8fd694','right');
 const px=i=>x0+(x1-x0)*i/(n-1);o.fillStyle='#2a3a58';o.fillRect(x0,y+80,x1-x0,6);o.fillStyle='#ffd91a';o.fillRect(x0,y+80,(x1-x0)*Math.min(cur,n-1)/(n-1),6);
 for(let i=0;i<n;i++){const on=i<=cur,c=Math.abs(i-cur)<.5;o.fillStyle=i==n-1?'#8fd694':on?'#ffd91a':'#3a4a68';o.beginPath();o.arc(px(i),y+83,c?17+3*Math.sin(t*9):12,0,7);o.fill()}
 if(ins){const k=pop(t,ins,.2),x=(px(9)+px(10))/2,j=(h(Math.floor(t*20))-.5)*8;scaled(x,y+83,k,()=>{o.fillStyle='#ff3b30';o.beginPath();o.arc(x+j,y+83,20,0,7);o.fill();F(36);o.lineWidth=10;o.strokeStyle='#000';o.textAlign='center';o.strokeText('FINN',x+j,y+56);tx('FINN',x+j,y+56,'#ff6a5e','center')})}})};
const busRoll=(t,k=1)=>{bus.rotation.z=Math.sin(t*7.3)*.004*k;bus.position.y=Math.abs(Math.sin(t*5.1))*.03*k};
const OFF=t=>9*Math.min(t,A('d1'))+9*Math.max(0,t-SLAM-.5)*Math.min(1,Math.max(0,t-SLAM-.5)/1.2);
const placeTrees=t=>{const off=OFF(t);trees.forEach(q=>{const z=((q.z0+off)%160+160)%160-80;q.g.position.z=z;q.g.visible=!(q.x>0&&q.x<17&&Math.abs(z+11)<7)&&!(t>=A('h1')&&q.x>0&&q.x<34)});road.material.map.offset.y=-off/30};
const reset=t=>{[maya,finn,fm,rm,bm,drv].forEach(s=>{idle(s,t);s.G.visible=true;s.aL.quaternion.identity();s.aR.quaternion.identity();s.aL.scale.set(1,1,1);s.aR.scale.set(1,1,1);s.aL.position.x=1.47;s.aR.position.x=-1.47});
 allPuffs.forEach(q=>q.visible=false);bus.position.set(0,0,0);bus.rotation.set(0,0,0);bm.G.visible=false;fm.G.visible=false;rm.G.visible=false;pack.visible=false;town.visible=false;woods.visible=true;lpL.intensity=0;
 sitKids();driverPose(t);maya.face(natural(t+.3)?'shut':'calm');finn.face(natural(t+1.1)?'shut':'calm');doorOpen(0);lights(1);doorL.intensity=0;redL.intensity=0;keyL.intensity=0;keyL.color.set(0xfff0e0);wh.intensity=.9;moon.intensity=1.3;setSign('NEXT STOP: ELM ST');hlS.intensity=60;tailL.intensity=4};
const lookB=(x,y,z,a,b,c,f,r=0)=>{bus.updateMatrixWorld(true);const p=bus.localToWorld(new T.Vector3(x,y,z)),q=bus.localToWorld(new T.Vector3(a,b,c));look(p.x,p.y,p.z,q.x,q.y,q.z,f,r)};
const out=(s,x,y,z,ry)=>{s.G.position.set(x-bus.position.x,y,z-bus.position.z);s.G.rotation.set(0,ry,0);seat(s,0)};
const momTo=(s,face,glow=0)=>{s.G.visible=true;s.face(face,glow)};
const redK=k=>{wh.color.lerpColors(new T.Color(0x8fa8e0),new T.Color(0xc05050),k);redL.intensity=10*k};
window.frame=t=>{let sc=W_,blur=0,black=0;const post=[];reset(t);
 const drive=t<A('d1')||(t>=SLAM+.4&&t<A('h1'));placeTrees(t);if(drive)busRoll(t);snowAt(t,8,-6);
 const cur=t<A('b2')?8:Math.min(9,8+sm(A('b2')+.4,A('b2')+1.2,t));
 if(t<A('a2')){ // HOOK: Mom's copy on the bench, through the open door, grinning
  const k=t/A('a2');doorOpen(1);benchMom(fm);momTo(fm,'smile',.35);fm.head.rotation.z=mix(-.05,.2,sm(.4,1.6,t));fm.head.rotation.y=-.1;doorL.position.set(8,4.4,-11);doorL.intensity=14;redK(.35);lights(.5);
  breath(maya,t,0);const hp=headW(fm,.7);const q=sm(0,.7,k);look(mix(1.2,3.8,q),mix(4.8,4.1,q),mix(-10.2,-10.9,q),hp.x,hp.y-.35,hp.z,mix(56,32,q),mix(.05,-.02,q));
 }else if(t<A('b1')){ // the two of them, frozen, breath clouds
  const k=(t-A('a2'))/(A('b1')-A('a2'));doorOpen(1);maya.face('scared');finn.face('scared');maya.head.rotation.y=-.5;finn.head.rotation.y=-.35;finn.G.position.x-=.2;breath(maya,t,0,1.6);breath(finn,t,.7,1.6);redK(.25);lights(.8);
  lookB(mix(2.8,3.0,k),5.5,mix(-11.4,-10.0,k),3.1,4.2,SZ,mix(62,58,k),-.02);
 }else if(t<A('b2')){ // the late bus through the snowy pines; then inside, only the two of them
  const c=A('b1')+1.85;
  if(t<c){const k=(t-A('b1'))/1.85;look(mix(-9,-7,k),mix(3.2,4.4,k),mix(-36,-31,k),0,3,-6,mix(44,48,k),.02);keyL.position.set(-6,6,-26);keyL.intensity=0}
  else{const k=(t-c)/(A('b2')-c);maya.face('calm');finn.head.rotation.y=-.6;lookB(mix(-.3,.2,k),7.2,mix(-12.6,-11.0,k),2.4,3.6,6,mix(58,54,k))}
 }else if(t<A('b3')){ // twelve stops (tracker)
  const k=(t-A('b2'))/(A('b3')-A('b2'));maya.face('calm');finn.head.rotation.y=-.9+Math.sin(t*2)*.1;finn.face('calm');breath(maya,t,0);breath(finn,t,1);
  look(mix(15.4,14.8,k),5.4,mix(-7.7,-7.4,k),3.0,4.6,-2.6,mix(34,31,k),.02);lights(1.2);post.push(()=>route(t,cur,0));
 }else if(t<A('c1')){ // the heater's broken: breath clouds, Maya rubs her hands
  const k=(t-A('b3'))/(A('c1')-A('b3'));maya.face('nervous');maya.G.position.x+=Math.sin(t*40)*.02;finn.G.position.x+=Math.sin(t*37)*.02;finn.face('nervous');
  breath(maya,t,.2,1.5,1.2);breath(finn,t,.95,1.5,1.2);lookB(mix(3.8,3.4,k),5.4,mix(-9.8,-9.2,k),3.1,4.2,SZ,mix(54,50,k),.02);lights(.75);post.push(()=>route(t,cur,0));
 }else if(t<A('c2')){ // the sign changes
  const k=(t-A('c1'))/(A('c2')-A('c1'));const sw=t>=SWAP;if(t>SWAP-.35&&t<SWAP+.25)setSign(h(Math.floor(t*24))>.5?'NEXT STOP: ELM ST':'N#XT ST0P: ????','#ffb21a',1);else setSign(sw?'NEXT STOP: FINN':'NEXT STOP: ELM ST',sw?'#ff3b30':'#ffb21a');
  if(sw){lights(.6);signH.material.color.set(0xff2a1c)}else signH.material.color.set(0xffa020);
  lookB(mix(1.0,.3,k),mix(6.0,6.6,k),mix(-1.5,-4.5,k),0,7.4,ZF,mix(46,42,k));post.push(()=>route(t,cur,sw?SWAP:0));
 }else if(t<A('d1')){ // Finn reads it
  const k=(t-A('c2'))/(A('d1')-A('c2'));setSign('NEXT STOP: FINN','#ff3b30');signH.material.color.set(0xff2a1c);lights(.6);finn.face(k<.5?'nervous':'scared');finn.head.rotation.z=mix(0,-.18,sm(.2,.6,k));finn.head.rotation.x=-.15;maya.face('nervous');maya.head.rotation.y=-.45;breath(finn,t,.4,1.3);
  lookB(mix(4.2,4.4,k),5.4,mix(-8.6,-7.8,k),4.5,4.0,SZ,mix(46,42,k));post.push(()=>route(t,cur,SWAP));
 }else if(t<A('d2')){ // pulls over in the woods; doors fold open
  const k=(t-A('d1'))/(A('d2')-A('d1'));const u=sm(0,.85,k);bus.position.z=16*(1-u)*(1-u)*0+mix(16,0,1-(1-u)*(1-u));setSign('NEXT STOP: FINN','#ff3b30');tailL.intensity=4+8*u;doorOpen(sm(.82,1,k));doorL.position.set(8,4.4,-11);doorL.intensity=10*sm(.8,1,k);
  look(mix(-3,-2.4,k),mix(3.6,4.4,k),-44,0,3,-10,mix(42,38,k),.02);
 }else if(t<A('d3')){ // empty bench
  const k=(t-A('d2'))/(A('d3')-A('d2'));doorOpen(1);doorL.position.set(8,4.4,-11);doorL.intensity=14;lights(.7);setSign('NEXT STOP: FINN','#ff3b30');
  lookB(mix(2.4,3.0,k),4.6,mix(-10.6,-10.9,k),mix(11,10.6,k),1.8,mix(-13.5,-11,k),mix(54,48,k));
 }else if(t<A('e1')){ // ...and Mom is sitting on it
  const k=(t-A('d3'))/(A('e1')-A('d3'));doorOpen(1);doorL.position.set(8,4.4,-11);doorL.intensity=14;lights(.7);benchMom(fm);momTo(fm,'warm');fm.head.rotation.y=-.15;
  const hp=headW(fm,.6);lookB(mix(3.0,3.6,k),4.4,-10.9,hp.x,hp.y-.3,hp.z,mix(44,36,k));
 }else if(t<A('e2')){ // she stands and waves
  const k=(t-A('e1'))/(A('e2')-A('e1'));doorOpen(1);doorL.position.set(8,4.4,-11);doorL.intensity=14;const st=sm(0,.35,k);benchMom(fm);momTo(fm,'warm');seat(fm,1-st);fm.G.position.x=mix(11.0,10.2,st);fm.aR.rotation.set(mix(-.85,-2.7,st)+Math.sin(t*9)*.2*st,0,mix(-.1,-.4,st));
  look(mix(3.8,4.4,k),mix(4.4,4.2,k),-11.0,10.4,2.8,-11,mix(52,48,k),-.02);
 }else if(t<A('e3')){ // Finn grabs his backpack. Maya grabs Finn.
  const k=(t-A('e2'))/(A('e2')+at.e2.d+.3-A('e2'));doorOpen(1);doorL.position.set(8,4.4,-11);doorL.intensity=10;const st=sm(.05,.4,k);
  seat(finn,1-st);finn.G.position.y=mix(.44,0,st);finn.G.position.x=mix(FX,4.2,st);finn.G.rotation.y=Math.PI+mix(0,-.35,st);finn.face('calm');finn.aR.rotation.set(mix(-.8,-.3,st),0,-.25);
  finn.G.updateMatrixWorld(true);pack.visible=true;const pp=st<.5?new T.Vector3(FX+1.0,2.6,SZ+.2):finn.aR.localToWorld(new T.Vector3(0,-2.3,0));pack.position.copy(st<.5?pp:bus.worldToLocal(pp));pack.rotation.set(0,Math.PI+(st<.5?.3:-.6),0);
  maya.face(k<.6?'nervous':'scared');maya.head.rotation.y=-.4;const g=sm(.55,.8,k);if(g>0){maya.aR.position.x=mix(-1.47,-1.3,g);armTo(maya,maya.aR,finn.aL.localToWorld(new T.Vector3(0,-1.0,0)),g)}
  lookB(mix(-1.4,-1.0,k),6.4,mix(-10.4,-9.8,k),3.2,4.0,SZ-.6,58,.02);
 }else if(t<A('e4')){ // Mom smiling; everyone's breath fogs
  const c=A('e3')+1.45;doorOpen(1);doorL.position.set(8,4.4,-11);doorL.intensity=14;momTo(fm,'warm');fm.G.position.set(9.4,GY,-11);fm.G.rotation.set(0,-Math.PI/2,0);
  const kd=t>=c;finn.G.position.set(kd?4.8:1.0,0,kd?-10.6:6);finn.G.rotation.set(0,Math.PI/2,0);seat(finn,0);finn.face('nervous');maya.G.position.set(kd?3.0:-1,0,kd?-9.4:8);maya.G.rotation.set(0,Math.PI/2+.25,0);seat(maya,0);maya.face('scared');
  if(kd)armTo(maya,maya.aL,finn.aR.localToWorld(new T.Vector3(0,-1.1,0)),1);
  if(t<c){const k=(t-A('e3'))/1.45;const hp=headW(fm,.6);look(mix(4.0,4.4,k),4.0,mix(-10.4,-10.8,k),hp.x,hp.y-.25,hp.z,mix(44,40,k))}
  else{const k=(t-c)/(A('e4')-c);breath(finn,t,.1,1.1,1.7);breath(maya,t,.65,1.1,1.7);breath(drv,t,.5,1.7,1.1);lookB(mix(2.4,2.8,k),5.2,-13.6,7.6,3.2,-10.0,mix(54,50,k),.02)}
 }else if(t<A('f1')){ // except hers
  const k=(t-A('e4'))/(A('f1')-A('e4'));doorOpen(1);doorL.position.set(8,4.4,-11);doorL.intensity=14;momTo(fm,'warm');fm.G.position.set(9.4,GY,-11);fm.G.rotation.set(0,-Math.PI/2,0);redK(.3);
  finn.G.position.set(4.6,0,-8.6);finn.G.rotation.set(0,Math.PI/2,0);seat(finn,0);breath(finn,t,.3,1.3,1.3);
  const hp=headW(fm,.55);look(mix(3.8,4.4,k),hp.y+.2,mix(-11.6,-11.3,k),hp.x,hp.y-.2,hp.z,mix(46,40,k),.03);
  
 }else if(t<A('f2')){ // the driver stares ahead; the doors stay open
  const c=A('f1')+1.55;doorOpen(1);doorL.position.set(8,4.4,-11);doorL.intensity=14;lights(.55);
  if(t<c){const k=(t-A('f1'))/1.55;lookB(mix(.4,.1,k),5.6,mix(-13.4,-13.6,k),-3.0,4.7,-10.2,mix(58,54,k),-.02)}
  else{const k=(t-c)/(A('f2')-c);momTo(fm,'warm');fm.G.position.set(9.4,GY,-11);fm.G.rotation.set(0,-Math.PI/2,0);lookB(mix(2.6,3.2,k),4.8,-10.9,9.4,2.6,-11,mix(54,48,k));post.push(()=>{for(let i=0;i<9;i++){const u=(t*1.6+i/9)%1;o.fillStyle=`rgba(230,240,255,${.35*(1-u)})`;o.beginPath();o.arc(640-u*600+i*30,620+i*70+Math.sin(u*9+i)*30,10+u*14,0,7);o.fill()}})}
 }else if(t<A('g1')){ // she just keeps smiling... wider
  const k=(t-A('f2'))/(A('g1')-A('f2'));doorOpen(1);doorL.position.set(8,4.4,-11);doorL.intensity=14;lights(.5);const g=t>=GRIN;momTo(fm,g?'smile':'warm',g?.3:0);fm.G.position.set(9.4,GY,-11);fm.G.rotation.set(0,-Math.PI/2,0);fm.head.rotation.z=g?mix(0,.22,sm(GRIN,GRIN+.6,t)):0;redK(g?.4:.15);
  const hp=headW(fm,.6);look(mix(4.2,5.4,k),hp.y+.1,mix(-10.8,-11.1,k),hp.x,hp.y-.1,hp.z,mix(48,41,k),.0);
 }else if(t<A('g2')){ // "Finn. Mommy's cold."
  const k=(t-A('g1'))/(A('g2')-A('g1'));doorOpen(1);doorL.position.set(8,4.4,-11);doorL.intensity=10;const fl=h(Math.floor(t*14))>.55;lights(fl?.15:.5);momTo(fm,'smile',.45);fm.G.position.set(mix(9.4,8.4,k),GY,-11);fm.G.rotation.set(0,-Math.PI/2,0);fm.head.rotation.z=.22;fm.aL.rotation.set(-1.3,0,.1);fm.aR.rotation.set(-1.3,0,-.1);redK(.35);
  const hp=headW(fm,.6);keyL.color.set(0xfff0e0);keyL.position.set(hp.x-3,hp.y+1,hp.z+1);keyL.intensity=fl?5:7;keyL.distance=10;look(hp.x-mix(6.4,5.2,k),hp.y+.2,hp.z+.6,hp.x,hp.y-.05,hp.z,42,-.03);
 }else if(t<A('g3')){ // tug of war
  const k=(t-A('g2'))/(A('g3')-A('g2'));doorOpen(1);doorL.position.set(8,4.4,-11);doorL.intensity=10;lights(.5);redK(.5);const pull=.5+.5*Math.sin(t*6);
  finn.G.position.set(mix(4.4,4.9,pull),0,-7.6-pull*.6);finn.G.rotation.set(0,Math.PI/2+.4,-.1*pull);seat(finn,0);finn.face('calm');finn.aR.rotation.set(-1.4,0,-.3);finn.lL.rotation.x=.3*pull;finn.lR.rotation.x=-.3*pull;
  maya.G.position.set(3.0,0,-5.9);maya.G.rotation.set(-.12,Math.PI*.78,0);seat(maya,0);maya.face('scared');maya.lL.rotation.x=.25;maya.lR.rotation.x=-.25;const hand=finn.aL.localToWorld(new T.Vector3(0,-1.6,0));armTo(maya,maya.aL,hand,1);armTo(maya,maya.aR,hand,1);
  lookB(mix(5.2,5.5,k),6.8,mix(-13.8,-13.4,k),3.6,3.7,-6.6,mix(56,52,k),.03);
  if(t>A('g2')+.2){momTo(fm,'smile',.45);fm.G.position.set(8.4,GY,-11);fm.G.rotation.set(0,-Math.PI/2,0);fm.aL.rotation.set(-1.3,0,.1);fm.aR.rotation.set(-1.3,0,-.1)}
 }else if(t<A('g4')){ // the doors slam
  const k=(t-A('g3'))/(A('g4')-A('g3'));const d=1-sm(SLAM-.18,SLAM,t);doorOpen(d);doorL.position.set(8,4.4,-11);doorL.intensity=10;momTo(fm,'smile',.5);fm.G.position.set(8.2,GY,-11);fm.G.rotation.set(0,-Math.PI/2,0);fm.head.rotation.z=.22;redK(.5);lights(t>SLAM?.9:.4);
  {const hp=headW(fm,.6);keyL.position.set(hp.x-3,hp.y+1,hp.z+1);keyL.intensity=7;keyL.distance=10}
  look(mix(2.4,2.2,k),4.3,mix(-11.6,-11.2,k),9,2.8,-11,mix(52,48,k),t>SLAM?.03:0);
 }else if(t<A('h1')){ // look out the window: the bench is empty, sliding away
  const c=A('g4')+1.0;lights(.9);
  if(t<c){const k=(t-A('g4'))/1.0;maya.face('nervous');maya.head.rotation.y=-1.15;finn.face('scared');finn.head.rotation.y=-.6;breath(maya,t,.2,1.5);lookB(mix(-.6,-.3,k),5.8,mix(-7.8,-8.2,k),3,4.6,SZ,52,.02)}
  else if(t>=A('g5')-.05){const k=(t-A('g5'))/(A('h1')-A('g5'));tubes.forEach((q,i)=>{if(i>1){q.l.intensity=0;q.m.color.set(0x303634)}});bm.G.visible=true;bm.G.position.set(.3,.15,14.6);bm.G.rotation.set(0,Math.PI,0);seat(bm);bm.face('warm');bm.head.rotation.x=.12;{const q=bus.localToWorld(new T.Vector3(.6,6.4,11.4));keyL.color.set(0xffd8b0);keyL.position.copy(q);keyL.intensity=4.5;keyL.distance=7}lookB(mix(-.4,-.1,k),6.4,mix(-7.5,-1.5,k),0,4.0,15,mix(46,38,k));post.push(()=>dark(.15))}
  else{const k=(t-c)/(A('g5')-c);const off=OFF(t)-OFF(SLAM+.5);bus.position.z=-off;bus.updateMatrixWorld(true);const cp=bus.localToWorld(new T.Vector3(5.0,5.2,-6.2));look(cp.x,cp.y,cp.z,10.9,GY+2.4,-11,mix(54,48,k));post.push(()=>dark(.12))}
 }else if(t<A('h2')){ // our real stop: houses, a streetlight, Mom waiting
  const k=(t-A('h1'))/(A('h2')-A('h1'));town.visible=true;woods.visible=false;lpL.intensity=12;const u=sm(0,.75,k);bus.position.z=mix(26,0,1-(1-u)*(1-u));tailL.intensity=4+6*u;doorOpen(sm(.8,1,k));
  rm.G.visible=true;rm.G.position.set(10.2,GY,-12.4);rm.G.rotation.set(0,-Math.PI/2+.3,0);rm.face('warm');breath(rm,t,.3,1.8,1.2);keyL.position.set(15,6,-18);keyL.intensity=9;keyL.distance=20;
  look(mix(22,20,k),mix(6.2,5.6,k),mix(-28,-25,k),7,2.8,-10,mix(50,46,k));post.push(()=>route(t,mix(9,11,sm(0,.6,k)),0));
 }else if(t<A('i1')){ // her breath fogs; so does ours
  const c=A('h3');town.visible=true;woods.visible=false;lpL.intensity=12;doorOpen(1);rm.G.visible=true;rm.G.position.set(10.2,GY,-12.4);rm.G.rotation.set(0,-Math.PI/2+.3,0);
  if(t<c){const k=(t-A('h2'))/(c-A('h2'));rm.face('warm');breath(rm,t,.15,1.05,1.9);const hp=headW(rm,.6);keyL.position.set(hp.x-2.6,hp.y+1.4,hp.z+2.6);keyL.intensity=9;keyL.distance=9;look(hp.x-3.1,hp.y+.4,hp.z+3.95,hp.x-.85,hp.y-.2,hp.z+.26,mix(46,42,k))}
  else{const k=(t-c)/(A('i1')-c);out(maya,9.6,GY,-11.0,Math.PI/2-.1);maya.face(k<.4?'nervous':'calm');out(finn,9.8,GY,-8.8,Math.PI/2-.2);finn.face('calm');rm.face('warm');rm.G.position.set(9.0,GY,-13.6);rm.G.rotation.set(0,Math.PI/2+.15,0);
   breath(maya,t,0,1.4,1.2);breath(finn,t,.5,1.4,1.2);breath(rm,t,.9,1.4,1.2);keyL.position.set(16,7,-11);keyL.intensity=9;keyL.distance=20;look(mix(19.2,18.4,k),5.6,mix(-11.4,-11.0,k),9.4,3.4,-11.2,mix(58,56,k),-.02)}
 }else if(t<A('i2')){ // "Who's that waving at you?"
  const k=(t-A('i1'))/(A('i2')-A('i1'));town.visible=true;woods.visible=false;lpL.intensity=12;doorOpen(0);bus.position.z=-mix(0,24,k*k);
  rm.G.visible=true;rm.G.position.set(10.2,GY,-12.4);rm.G.rotation.set(0,Math.PI+.35,0);rm.face('nervous');rm.aL.rotation.set(-1.7,0,.15);breath(rm,t,.3,1.3,1.2);
  const hp=headW(rm,.6);keyL.position.set(hp.x+1.4,hp.y+1.4,hp.z-3);keyL.intensity=9;keyL.distance=9;look(hp.x+1.6,hp.y+.4,hp.z-5.6,hp.x,hp.y-.2,hp.z,50,.02);
 }else if(t<A('i3')){ // someone in the back window, waving at Finn
  const k=(t-A('i2'))/(A('i3')-A('i2'));town.visible=true;woods.visible=false;lpL.intensity=12;bus.position.z=-mix(24,36,k);backMom(t);
  out(maya,8.4,GY,-.6,Math.PI+.25);out(finn,10.4,GY,-1.0,Math.PI+.15);rm.G.visible=true;rm.G.position.set(12.4,GY,-.2);rm.G.rotation.set(0,Math.PI+.2,0);
  look(mix(11.6,10.6,k),mix(7.0,6.6,k),mix(7.5,6.0,k),mix(3,1,k),4.6,mix(-16,-20,k),mix(50,44,k),.02);
 }else if(t<A('j1')){ // with Mom's face
  const k=(t-A('i3'))/(A('j1')-A('i3'));town.visible=true;woods.visible=false;lpL.intensity=12;bus.position.z=-mix(36,39,k);backMom(t);bm.face('smile',.3);tailL.intensity=2.5;
  bus.updateMatrixWorld(true);const hp=headW(bm,.6);look(hp.x+mix(.4,.1,k),hp.y+.3,hp.z+mix(10.4,8.8,k),hp.x-.4,hp.y,hp.z,40,.03);
 }else if(t<A('j2')){ // it didn't get Finn at its stop
  const k=(t-A('j1'))/(A('j2')-A('j1'));town.visible=true;woods.visible=false;lpL.intensity=12;bus.position.z=-42;
  out(maya,8.4,GY,-.6,Math.PI+.25);maya.face('scared');out(finn,10.4,GY,-1.0,Math.PI+.15);finn.face('scared');rm.G.visible=true;rm.G.position.set(12.4,GY,-.2);rm.G.rotation.set(0,Math.PI+.2,0);rm.face('nervous');
  redL.position.set(10,4,-8);redL.intensity=6;breath(maya,t,0,1.3);breath(finn,t,.45,1.3);breath(rm,t,.9,1.3);keyL.position.set(9,6,-8);keyL.intensity=6;keyL.distance=16;look(mix(8.8,8.6,k),5.4,mix(-11.4,-10.2,k),10.4,4.0,-.6,mix(58,54,k),-.02);
 }else{ // so now it knows ours
  const u=t-A('j2');town.visible=true;woods.visible=false;lpL.intensity=12;bus.position.z=-mix(42,80,sm(0,5.5,u));backMom(t);bm.face('smile',.4);tailL.intensity=4;
  stopSign.updateMatrixWorld(true);look(mix(14,12.2,sm(0,5,u)),mix(3.2,4.6,sm(0,5,u)),mix(-4,-8,sm(0,5,u)),7,3.6,-24,mix(52,40,sm(0,5,u)),.02);
  if(t>FIN-.1)post.push(()=>dark(.45*sm(FIN-.1,FIN+.3,t)));
 }
 {const c=cam.position;FL.forEach((f,i)=>{const dx=fp[i*3]-c.x,dy=fp[i*3+1]-c.y,dz=fp[i*3+2]-c.z;if(dx*dx+dy*dy+dz*dz<16)fp[i*3+1]=-60});fg.attributes.position.needsUpdate=true}
 if([[APPEAR,.3],[SLAM,.35],[WAVE,.4]].some(([q,d])=>t>=q&&t<q+d)){cam.position.x+=.08*(h(t*60)-.5);cam.position.y+=.08*(h(t*61)-.5)}
