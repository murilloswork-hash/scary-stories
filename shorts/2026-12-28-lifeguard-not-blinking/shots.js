// If the Lifeguard Isn't Blinking. New sets: indoor town pool (P) and a front porch (PH). New looks: Maya (ponytail, swimsuit) and Theo (lifeguard).
const A=k=>at[k].t,E=k=>at[k].t+at[k].d;
const BL0=A('g3')+.55; // the copy's exact blinks: every 3.00 s from here
const FLASH=[.02,A('c7')+.9,A('e3')-.12];
const END={t:E('h2')+.45,lines:[['WOULD YOU','#fff'],['GET OUT?','#ff3b30'],['FOLLOW FOR MORE','#ffd91a',54]]};
window.TOTAL=TL.total;
// ---------- textures
const tileT=(a,b,n)=>{const t=ctex(256,256,g=>{g.fillStyle=a;g.fillRect(0,0,256,256);g.fillStyle=b;for(let i=0;i<4;i++){g.fillRect(i*64,0,4,256);g.fillRect(0,i*64,256,4)}});t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(n[0],n[1]);return t};
const caus=ctex(512,512,g=>{g.fillStyle='#1d8fc4';g.fillRect(0,0,512,512);g.strokeStyle='rgba(190,245,255,.55)';g.lineWidth=5;for(let i=0;i<46;i++){g.beginPath();let x=rnd()*512,y=rnd()*512;g.moveTo(x,y);for(let j=0;j<4;j++){x+=(rnd()-.5)*120;y+=(rnd()-.5)*120;g.lineTo(x,y)}g.stroke()}});caus.wrapS=caus.wrapT=T.RepeatWrapping;caus.repeat.set(3,4);
const sign=(s,bg,fg,w=1024,hh=256,sz=150)=>ctex(w,hh,g=>{g.fillStyle=bg;g.fillRect(0,0,w,hh);g.fillStyle=fg;g.font=`900 ${sz}px Montserrat`;g.textAlign='center';g.textBaseline='middle';g.fillText(s,w/2,hh/2+6)});
const plate=(tex,w,hh)=>new T.Mesh(new T.PlaneGeometry(w,hh),new T.MeshLambertMaterial({map:tex}));
// ---------- POOL
const P=new T.Scene();P.background=new T.Color(0x02040a);P.fog=new T.Fog(0x03060c,26,60);
const PX=7,PZ0=-18,PZ1=2,WY=-.5;
{const dm=M(0xffffff,{map:tileT('#c9d3d8','#8e9aa2',[10,12])});
 const deck=(w,d,x,z)=>{const q=new T.Mesh(new T.PlaneGeometry(w,d),dm);q.rotation.x=-Math.PI/2;q.position.set(x,0,z);q.receiveShadow=true;P.add(q)};
 deck(9,46,PX+4.5,-8);deck(9,46,-PX-4.5,-8);deck(14,6,0,-21);deck(14,6,0,5);
 const bm=M(0xffffff,{map:tileT('#2f8fc4','#1f6c99',[4,2])});
 const bw=(w,x,z,r)=>{const q=new T.Mesh(new T.PlaneGeometry(w,5),bm);q.position.set(x,-2.5,z);q.rotation.y=r;P.add(q)};
 bw(20,-PX,-8,Math.PI/2);bw(20,PX,-8,-Math.PI/2);bw(14,0,PZ0,0);bw(14,0,PZ1,Math.PI);
 const bot=new T.Mesh(new T.PlaneGeometry(14,20),bm);bot.rotation.x=-Math.PI/2;bot.position.set(0,-5,-8);P.add(bot);
 const lane=M(0x163a66);for(const x of[-4.66,0,4.66]){const q=new T.Mesh(new T.PlaneGeometry(.5,19),lane);q.rotation.x=-Math.PI/2;q.position.set(x,-4.98,-8);P.add(q)}
 const cop=M(0xe8eef0);[[14.6,.3,.6,0,.05,PZ0-.1],[14.6,.3,.6,0,.05,PZ1+.1],[.6,.3,20.4,-PX-.1,.05,-8],[.6,.3,20.4,PX+.1,.05,-8]].forEach(a=>P.add(box(a[0],a[1],a[2],cop,a[3],a[4],a[5],.05)));
 const wm=M(0xffffff,{map:wallT('#3d6c7a','#36606c')});
 const wl=(w,x,z,r)=>{const q=new T.Mesh(new T.PlaneGeometry(w,15),wm);q.position.set(x,7.5,z);q.rotation.y=r;q.receiveShadow=true;P.add(q)};
 wl(32,0,-24,0);wl(32,0,8,Math.PI);wl(32,16,-8,-Math.PI/2);wl(32,-16,-8,Math.PI/2);
 const ce=new T.Mesh(new T.PlaneGeometry(32,32),M(0x2a3236));ce.rotation.x=Math.PI/2;ce.position.set(0,15,-8);P.add(ce);
 const de=plate(sign('DEEP END  12 FT','#b8202a','#fff'),7,1.75);de.position.set(0,6.4,-23.9);P.add(de);
 const nr=plate(sign('NO RUNNING','#f2f2f2','#b8202a'),4.2,1.05);nr.position.set(15.9,6.6,-1);nr.rotation.y=-Math.PI/2;P.add(nr);
 const nd=plate(sign('12 FT','#e8eef0','#1a2a6a',512,256,170),1.6,.8);nd.rotation.x=-Math.PI/2;nd.position.set(PX+1.3,.02,-16.6);P.add(nd);
 const sd=plate(sign('3 FT','#e8eef0','#1a2a6a',512,256,170),1.6,.8);sd.rotation.x=-Math.PI/2;sd.position.set(PX+1.3,.02,.4);P.add(sd);

 // benches + clock on the right wall
 P.add(box(1.4,1.2,6,M(0x5a3d28),15,0.6,-17,.06));
}
// high windows on the left wall
for(const z of[-19,-11,-3]){const g=new T.Group();window_(g,0,0,0);g.position.set(-15.85,9.5,z);g.rotation.y=Math.PI/2;g.scale.set(.8,.8,.8);P.add(g)}
const clockC=document.createElement('canvas');clockC.width=clockC.height=256;const clockT=new T.CanvasTexture(clockC);clockT.colorSpace=T.SRGBColorSpace;
{const g=clockC.getContext('2d');g.fillStyle='#f4f1e6';g.beginPath();g.arc(128,128,120,0,7);g.fill();g.lineWidth=10;g.strokeStyle='#222';g.stroke();g.fillStyle='#222';for(let i=0;i<12;i++){const a=i/12*6.283;g.fillRect(128+Math.sin(a)*98-4,128-Math.cos(a)*98-4,8,8)}g.lineCap='round';const hand=(a,l,w)=>{g.lineWidth=w;g.beginPath();g.moveTo(128,128);g.lineTo(128+Math.sin(a)*l,128-Math.cos(a)*l);g.stroke()};hand((10+47/60)/12*6.283,58,12);hand(47/60*6.283,90,8)}
const clock=new T.Mesh(new T.CircleGeometry(1.1,32),new T.MeshBasicMaterial({map:clockT}));clock.position.set(15.9,10,-9);clock.rotation.y=-Math.PI/2;P.add(clock);
// office door with lit window
const off=new T.Group();{off.add(box(.3,7.6,3.6,M(0x8a5a38),0,3.8,0,.04));const wn=new T.Mesh(new T.PlaneGeometry(1.6,1.6),new T.MeshBasicMaterial({color:0xffd59a}));wn.position.set(-.17,5.2,0);wn.rotation.y=-Math.PI/2;off.add(wn);off.add(box(.3,.3,.3,M(0xe0b040),-.25,3.6,1.2,.1));const pl=plate(sign('OFFICE','#1b2a33','#fff',512,128,90),2.4,.6);pl.position.set(-.2,8.3,0);pl.rotation.y=-Math.PI/2;off.add(pl)}off.position.set(15.8,0,-13);P.add(off);
const offH=halo(0xffc070,4);offH.position.set(15.2,5.2,-13);P.add(offH);
// water
const water=new T.Mesh(new T.PlaneGeometry(14,20),new T.MeshLambertMaterial({color:0x37b8e8,map:caus,emissive:0x0a5f86,transparent:true,opacity:.84,depthWrite:false}));water.rotation.x=-Math.PI/2;water.position.set(0,WY,-8);P.add(water);
const uw=[[-3,-14],[3,-4]].map(([x,z])=>{const l=new T.PointLight(0x40d8ff,30,22,1);l.position.set(x,-3.6,z);P.add(l);return l});
// lane ropes
const ropes=[];for(const x of[-2.33,2.33])for(let z=PZ0+.3;z<PZ1;z+=.55){const q=box(.36,.3,.42,M((Math.round((z-PZ0)/.55)%4<2)?0xd8262a:0xf2f2f2),x,WY+.05,z,.1);q.castShadow=false;P.add(q);ropes.push(q)}
// ladder by the chair side
const lad=new T.Group();{const s=M(0xd9dde0);for(const dz of[-.75,.75]){lad.add(box(.2,6.2,.2,s,.2,-1.6,dz,.08),box(1.5,.2,.2,s,.85,1.5,dz,.08),box(.2,1.6,.2,s,1.6,.8,dz,.08))}for(let y=-4;y<-.4;y+=1.1)lad.add(box(.5,.12,1.5,s,-.05,y,0,.04))}lad.position.set(PX-.25,0,-4);P.add(lad);
// lifeguard chair
const CX=10.6,CZ=-7.5,SY=7;const chair=new T.Group();{const w=M(0xf2f2ee),r=M(0xc8302c);for(const[x,z]of[[-1.1,-1.2],[1.1,-1.2],[-1.1,1.2],[1.1,1.2]]){const p=box(.28,SY+.2,.28,w,x*(1+0),SY/2,z,.06);chair.add(p)}
 chair.add(box(2.6,.35,2.8,r,0,SY,0,.08),box(.3,2.6,2.8,r,1.25,SY+1.4,0,.08),box(.24,.24,2.6,w,-1.5,SY-2.6,0,.06));for(let y=1.2;y<SY-.5;y+=1.3)chair.add(box(.2,.2,2.4,w,1.15,y,0,.05),box(.2,.2,2.4,w,-1.15,y,0,.05));
 const um=new T.Mesh(new T.ConeGeometry(2.6,1,4),M(0xd8262a));um.position.set(.3,SY+5.2,0);um.rotation.y=.78;chair.add(um,box(.12,2.6,.12,w,.9,SY+3.9,0,.03));
 const gs=plate(sign('LIFEGUARD','#c8302c','#fff',1024,256,140),.1,.1);}chair.position.set(CX,0,CZ);P.add(chair);
const lgs=plate(sign('LIFEGUARD','#c8302c','#fff',1024,256,140),2.4,.6);lgs.position.set(CX-1.4,4.6,CZ);lgs.rotation.y=-Math.PI/2;P.add(lgs);
// wet footprints: from the deep end up to the chair
const fpm=new T.MeshBasicMaterial({color:0x2c3a44,transparent:true,opacity:.62,depthWrite:false});const fpG=new T.CircleGeometry(.5,14);
const steps=[];{const a=new T.Vector2(PX+.6,PZ0+.6),b=new T.Vector2(CX-.9,CZ-1.6);const n=15;for(let i=0;i<n;i++){const k=i/(n-1),p=a.clone().lerp(b,k);const dir=b.clone().sub(a).normalize();const side=(i%2?1:-1)*.38;const q=new T.Mesh(fpG,fpm);q.scale.set(.55,1.1,1);q.rotation.x=-Math.PI/2;q.rotation.z=-Math.atan2(dir.x,-dir.y);q.position.set(p.x-dir.y*side,.02+i*.0005,p.y+dir.x*side);P.add(q);steps.push(q)}}
const pud=new T.Mesh(new T.CircleGeometry(1.1,20),fpm);pud.rotation.x=-Math.PI/2;pud.position.set(CX-.4,.025,CZ);pud.scale.set(1.3,1,1);P.add(pud);
// lights
const ph=new T.HemisphereLight(0x9fc4dd,0x16222a,.75);P.add(ph);
const pk=new T.SpotLight(0xe6f4ff,90,60,.9,.6,1);pk.position.set(2,14.5,-4);pk.target.position.set(4,0,-8);pk.castShadow=true;pk.shadow.mapSize.set(1024,1024);pk.shadow.bias=-.002;pk.shadow.normalBias=.03;P.add(pk,pk.target);
const panels=[];for(const x of[-5,5])for(const z of[-18,-10,-2]){const b=new T.Mesh(new T.BoxGeometry(3.4,.2,1.2),new T.MeshBasicMaterial({color:0xeef6ff}));b.position.set(x,14.85,z);P.add(b);const l=new T.PointLight(0xdcefff,10,26,1);l.position.set(x,13.6,z);P.add(l);panels.push({b,l})}
const setPanels=(k,mask)=>panels.forEach((p,i)=>{const on=mask?mask[i]:1;p.b.material.color.set(on&&k>0?0xeef6ff:0x1a1d20);p.l.intensity=on?10*k:0});
const mf=new T.PointLight(0xcfeeff,0,9,1);P.add(mf);const face2=new T.PointLight(0x9fe6ff,0,9,1);P.add(face2);const red=new T.PointLight(0xff2a1a,0,30,1);red.position.set(14,9,-13);P.add(red);
const exitS=plate(sign('EXIT','#3a0806','#ff3b30',512,256,170),1.6,.8);exitS.material=new T.MeshBasicMaterial({map:exitS.material.map});exitS.position.set(15.85,9,-13);exitS.rotation.y=-Math.PI/2;P.add(exitS);
// ripples + drips
const rings=[0,1,2].map(()=>{const q=new T.Mesh(new T.RingGeometry(.9,1.05,40),new T.MeshBasicMaterial({color:0xdff8ff,transparent:true,opacity:0,depthWrite:false}));q.rotation.x=-Math.PI/2;P.add(q);return q});
const ripple=(t,x,z,sp=1)=>rings.forEach((q,i)=>{const k=((t*.7*sp+i/3)%1);q.position.set(x,WY+.03,z);q.scale.setScalar(.6+k*2.6);q.material.opacity=.55*(1-k)});
const drops=[...Array(6)].map(()=>{const q=new T.Mesh(new T.BoxGeometry(.09,.2,.09),new T.MeshBasicMaterial({color:0xbfefff}));P.add(q);return q});
const drip=(t,x,y0,z,y1)=>drops.forEach((q,i)=>{const k=((t*1.3+i/6)%1);q.visible=true;q.position.set(x+(h(i)-.5)*.9,mix(y0,y1,k*k),z+(h(i+9)-.5)*.6)});
// ---------- avatars
const hair=(s,c,parts)=>{const m=M(c);parts.forEach(a=>{const b=box(a[0],a[1],a[2],m,a[3],a[4],a[5],.08);if(a[6])b.rotation.x=a[6];s.head.add(b)});return m};
const SK=0x8d5a3b;
const maya=avatar({kind:'bare',skin:SK,top:0x14a39a,pant:0x14a39a,shoe:SK});
hair(maya,0x1a0f0a,[[1.62,.42,1.55,0,1.44,-.02],[1.6,1.2,.32,0,.86,-.68],[.2,1.0,1.1,.79,.98,-.12],[.2,1.0,1.1,-.79,.98,-.12],[1.5,.3,.26,0,1.32,.66],[.5,.5,.8,0,1.35,-1.0,.5],[.42,1.3,.42,0,.7,-1.28,.15]]);
maya.G.add(box(.3,.25,.3,M(0xff5fa2),0,5.55,-1.05,.08));
const mkTheo=wet=>{const s=avatar({kind:'bare',skin:SK,top:0xd92b2b,pant:0x23232d,shoe:SK});
 s.hm=hair(s,wet?0x6f5420:0xd9b45a,[[1.6,.42,1.52,0,1.44,-.02],[1.56,.7,.3,0,1.08,-.68],[.18,.55,1.1,.78,1.12,-.12],[.18,.55,1.1,-.78,1.12,-.12],[1.5,.22,.26,0,1.4,.65],[.35,.3,.35,-.4,1.72,.2],[.35,.3,.35,.35,1.74,-.2],[.35,.3,.35,0,1.72,.45]]);
 const g=plate(sign('GUARD','#d92b2b','#fff',512,160,120),1.5,.47);g.position.set(0,3.45,.512);s.G.add(g);
 s.G.add(box(.06,.95,.05,M(0x222222),.28,3.4,.53,.02),box(.06,.95,.05,M(0x222222),-.28,3.4,.53,.02),box(.34,.22,.2,M(0xf2c12e),0,2.86,.6,.06));
 if(wet){s.mats.forEach(m=>{if(m.color&&m!==s.fm)m.color.multiplyScalar(.8)})}return s};
const theo=mkTheo(0),copy=mkTheo(1);P.add(maya.G,theo.G,copy.G);
const seat=s=>{s.lL.rotation.set(-1.57,0,.04);s.lR.rotation.set(-1.57,0,-.04);s.aL.rotation.set(-.55,0,.1);s.aR.rotation.set(-.55,0,-.1)};
const inChair=s=>{s.G.position.set(CX-.2,SY+.17-1.5,CZ);s.G.rotation.set(0,-Math.PI/2,0);seat(s)};
const swim=(s,x,z,yaw,t)=>{s.G.position.set(x,WY-3.8+Math.sin(t*2.2)*.06,z);s.G.rotation.set(0,yaw,0);s.aL.rotation.set(-1.1+Math.sin(t*3)*.25,0,.5);s.aR.rotation.set(-1.1-Math.sin(t*3)*.25,0,-.5)};
// blink helper: normal people blink
const blinkAt=(t,list)=>list.some(b=>t>=b&&t<b+.13);
const natural=t=>{const n=Math.floor(t/2.3);const b=n*2.3+h(n)*1.6;return t>=b&&t<b+.13};
// ---------- PORCH (morning)
const PH=new T.Scene();PH.background=new T.Color(0xbcd4e6);PH.fog=new T.Fog(0xcfe0ea,20,60);
{const f=new T.Mesh(new T.PlaneGeometry(30,14),M(0xffffff,{map:plank}));f.rotation.x=-Math.PI/2;f.position.z=2;PH.add(f);
 const wm=M(0xffffff,{map:wallT('#d8cfb8','#cbc1a8')});const wl=new T.Mesh(new T.PlaneGeometry(30,14),wm);wl.position.set(0,7,-4);PH.add(wl);
 const dg=new T.Group();PH.add(dg);const d=door(dg,0,-3.85,0x2f5d7c);d.rotation.y=1.25;d.position.x=-1.7;
 const dark2=new T.Mesh(new T.PlaneGeometry(3.6,7.4),new T.MeshBasicMaterial({color:0x14100c}));dark2.position.set(0,3.7,-3.95);PH.add(dark2);
 const w2=new T.Group();window_(w2,0,0,0);w2.position.set(7,6,-3.9);PH.add(w2);
 PH.add(box(30,.6,.6,M(0xf2efe6),0,.3,-3.7,.03));for(const x of[-9,-5,5,9])PH.add(box(.5,12,.5,M(0xf2efe6),x,6,4,.05));PH.add(box(30,.5,.6,M(0xf2efe6),0,11.8,4,.05));
 PH.add(box(2.2,.5,1.4,M(0x6e7f3a),-7,.25,-2.6,.05));for(let i=0;i<5;i++)PH.add(box(.6,1+rnd(),.6,M(0x3f7a3a),-7.7+i*.35,1,-2.6,.2));
 PH.add(new T.HemisphereLight(0xfff2dc,0x6a5a48,1.3));const sun=new T.DirectionalLight(0xffe2b0,2.4);sun.position.set(8,12,12);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.04;Object.assign(sun.shadow.camera,{left:-12,right:12,top:12,bottom:-12});PH.add(sun)}
const theo2=mkTheo(0);PH.add(theo2.G);
// ---------- THEO'S ROOM (empty bed)
const BR=new T.Scene();BR.background=new T.Color(0x03050b);
{const f=new T.Mesh(new T.PlaneGeometry(20,20),M(0x8a8aa0,{map:plank}));f.rotation.x=-Math.PI/2;BR.add(f);const wm=M(0xffffff,{map:wallT('#3e5a4a','#36503f')});
 const w1=new T.Mesh(new T.PlaneGeometry(20,12),wm);w1.position.set(0,6,-5);BR.add(w1);const w2=new T.Mesh(new T.PlaneGeometry(20,12),wm);w2.position.set(-6,6,0);w2.rotation.y=Math.PI/2;BR.add(w2);
 BR.add(box(4.6,1.2,8,M(0x4a3020),0,.6,-.8,.1),box(4.4,.7,6.4,M(0x2e4f8f),0,1.5,0,.2),box(3.4,.6,1.4,M(0xe8e8f0),0,1.9,-3.8,.2),box(4.8,3.4,.4,M(0x4a3020),0,1.7,-4.9,.08));
 const fold=box(4.3,.3,1.8,M(0x3a63a8),0,1.95,1.6,.12);BR.add(fold);
 const wg=new T.Group();window_(wg,0,0,0);wg.position.set(4.5,6.2,-4.9);wg.scale.set(.8,.8,.8);BR.add(wg);
 const po=plate(sign('GUARD','#c8302c','#fff',512,160,120),2.2,.7);po.position.set(-2.8,6.4,-4.88);BR.add(po);
 BR.add(new T.HemisphereLight(0x5a74b8,0x141020,.7));const mn=new T.DirectionalLight(0x9fb8ff,1.6);mn.position.set(5,8,4);mn.castShadow=true;mn.shadow.mapSize.set(1024,1024);mn.shadow.normalBias=.04;BR.add(mn)}
// ---------- overlays
function counter(t,t0,v,y=250,col='#fff'){scaled(540,y+90,pop(t,t0),()=>{rr(300,y,480,180,40,'rgba(10,14,22,.9)');o.lineWidth=5;o.strokeStyle=col=='#fff'?'#4d9fc4':'#c9342c';o.stroke();F(40,700);tx('SECONDS',540,y+56,'#8fb8cc','center');F(100);tx(v,540,y+152,col,'center')})}
function watch(t,y=250){const e=t-BL0,k=((e%3)+3)%3,hit=t>=BL0&&k<.35;const v=hit?'3.00':k.toFixed(2);rr(320,y,440,170,40,'rgba(10,14,22,.9)');o.lineWidth=5;o.strokeStyle=hit?'#c9342c':'#4d9fc4';o.stroke();F(38,700);tx('SINCE LAST BLINK',540,y+52,'#8fb8cc','center');F(92);tx(v+'s',540,y+142,hit?'#ff3b30':'#fff','center')}

window.frame=t=>{let sc=P,blur=0,black=0;const post=[];
 maya.G.visible=theo.G.visible=true;copy.G.visible=false;[maya,theo,copy].forEach(s=>{idle(s,t);s.G.rotation.set(0,0,0)});maya.face('calm');theo.face(natural(t)?'shut':'calm');copy.face('stare');
 inChair(theo);swim(maya,-1,-9,0,t);ph.intensity=.75;pk.intensity=90;setPanels(1);face2.intensity=0;red.intensity=0;uw.forEach(l=>l.intensity=30);offH.visible=true;
 steps.forEach(q=>q.visible=false);pud.visible=false;drops.forEach(q=>q.visible=false);rings.forEach(q=>q.material.opacity=0);
 caus.offset.set(Math.sin(t*.3)*.1,t*.03);ropes.forEach((q,i)=>q.position.y=WY+.05+Math.sin(t*1.6+i*.5)*.04);
 const late=()=>{setPanels(.55,[0,1,0,1,0,1]);ph.intensity=.45;pk.intensity=40};
 const prints=()=>{steps.forEach(q=>q.visible=true);pud.visible=true};
 const stare=s=>{s.face('stare');face2.position.set(CX-3,SY+3.6,CZ);face2.intensity=2.2};
 if(t<A('a2')){ // HOOK: the stare
  late();theo.face('stare');theo.head.rotation.y=-.08*sm(1,2.4,t);face2.position.set(CX-3.2,SY+3.4,CZ);face2.intensity=3.2;red.intensity=.5;
  const k=sm(0,2.9,t);look(mix(4.2,6.2,k),mix(10.5,10.2,k),CZ+.4,CX-.2,SY+3.0,CZ,mix(42,34,k),.03);
 }else if(t<A('b1')){ // wide establishing
  late();swim(maya,-1.5,-8,Math.PI*.25,t);ripple(t,-1.5,-8);const k=(t-A('a2'))/2;look(mix(-10,-8.5,k),12.5,mix(4,2.5,k),3.5,3,-9,56);
 }else if(t<A('b2')){ // Theo: normal guy, normal blinks
  theo.face(blinkAt(t,[A('b1')+.9])?'shut':'calm');theo.aR.rotation.set(-1.4,0,-.2);const k=(t-A('b1'))/2.1;look(mix(3.6,4.4,k),9.2,CZ+mix(-3,-2.2,k),CX-.2,SY+3.1,CZ,44);
 }else if(t<A('b3')){ // two-shot on the deck: the promise
  theo.G.position.set(9.5,0,.4);theo.G.rotation.y=-Math.PI/2;theo.face(blinkAt(t,[A('b2')+.6])?'shut':'calm');theo.aR.rotation.set(-.9,0,0);
  maya.G.position.set(PX+.3,0,-2.4);maya.G.rotation.y=Math.PI/2+.4;maya.face('nervous');maya.lL.rotation.set(0,0,0);maya.lR.rotation.set(0,0,0);idle(maya,t);
  look(3.8,5.6,6.6,8.4,4.3,-1,46);
 }else if(t<A('b3')+2.3){ // Theo says it
  theo.G.position.set(9.5,0,-1);theo.G.rotation.y=-Math.PI/2;theo.face(blinkAt(t,[A('b3')+1.2])?'shut':'calm');theo.head.rotation.x=.12;maya.G.visible=false;
  const k=(t-A('b3'))/2.3;look(mix(5.0,5.6,k),5.0,-1.2,9.5,4.75,-1,40);
 }else if(t<A('c1')){ // the ladder
  setPanels(.6);ph.intensity=.6;pk.intensity=45;theo.G.visible=false;maya.G.visible=false;const k=(t-A('b3')-2.3)/(A('c1')-A('b3')-2.3);look(mix(3,3.6,k),2.6,-4,PX,.4,-4,46);
 }else if(t<A('c2')){ // alone, late: clock 10:47
  late();swim(maya,1,-6,-1.44,t);ripple(t,1,-6,.6);theo.G.visible=true;
  if(t<A('c1')+1.4){const q=(t-A('c1'))/1.4;look(mix(11,12.6,q),10.2,mix(-11,-10.4,q),15.9,10,-9,36)}else{const k=(t-A('c1')-1.4)/1.7;look(mix(-6.4,-5.6,k),1.8,-4.9,1,.7,-6,40)}
 }else if(t<A('c3')){ // up at the chair from the water
  late();maya.G.visible=false;const k=(t-A('c2'))/2.5;ph.intensity=1.1;face2.position.set(CX-3,SY+3.4,CZ);face2.intensity=3;look(3,4,mix(-6.8,-7.8,k),CX,SY+3.4,CZ,44);
 }else if(t<A('c4')){ // she waves / he doesn't
  late();swim(maya,3.6,-6.5,Math.PI/2,t);const w=A('c3')+.85;
  if(t<w){maya.face('nervous');look(10.6,1.3,-5.6,3.6,-.5,-6.5,42)}else{stare(theo);look(6.2,9.6,CZ-1.5,CX-.2,SY+3.4,CZ,42)}
 }else if(t<A('c5')){ // push in on the stare
  late();stare(theo);const k=sm(A('c4'),A('c5'),t);look(mix(6,7.6,k),SY+3.6,CZ+mix(.6,.15,k),CX-.2,SY+3.3,CZ,40);
 }else if(t<A('c6')){ // counting: Maya
  late();swim(maya,4.6,-6.5,Math.PI/2,t);maya.face('nervous');ripple(t,4.6,-6.5,.4);look(10.2,1.4,-6.0,4.6,.8,-6.5,34);
  post.push(()=>counter(t,A('c5')+.55,String(t<E('c5')?Math.min(10,Math.max(1,Math.floor((t-A('c5')-.5)*7.2+1))):Math.min(20,10+Math.floor((t-E('c5'))/(A('c6')-E('c5'))*10+1)))));
 }else if(t<A('c7')){ // twenty: his eyes
  late();stare(theo);look(6.3,SY+3.35,CZ,CX-.2,SY+3.3,CZ,34);post.push(()=>counter(t,0,'20'));
 }else if(t<A('d1')){ // not once
  late();stare(theo);red.intensity=1.6;const k=sm(A('c7'),A('d1'),t);look(mix(6.6,6.9,k),SY+3.3,CZ-.05,CX-.2,SY+3.3,CZ,mix(32,28,k),.06*k);post.push(()=>counter(t,0,t<A('c7')+.9?'20':'21',250,'#ff3b30'));
 }else if(t<A('d2')){ // swim for the ladder, slow
  late();theo.G.visible=true;stare(theo);const k=(t-A('d1'))/(A('d2')-A('d1'));const x=mix(1.5,5.6,k);swim(maya,x,-4.2,Math.PI/2,t);maya.face('nervous');ripple(t,x,-4.2,.8);look(x+5.6,2.1,-2.2,x,.6,-4.2,44);
 }else if(t<A('d3')){ // she sees the footprints (from the water)
  late();prints();maya.G.visible=false;pk.intensity=22;const k=(t-A('d2'))/1.6;look(6.0,.7,-3.6,mix(8.6,9,k),.2,mix(-9,-11,k),50);
 }else if(t<A('d4')){ // track along the prints, deep end -> chair
  late();prints();stare(theo);pk.intensity=25;drip(t,CX-.6,SY-.2,CZ,0);const k=sm(A('d3'),A('d4'),t);look(mix(9.6,13.4,k),mix(2.2,3.4,k),mix(-19.5,-12,k),mix(8.4,CX,k),mix(.2,4,k),mix(-15,CZ,k),48);
 }else if(t<A('e1')){ // flashback: Theo won't go near water
  theo.G.position.set(PX+2.6,0,-6);theo.G.rotation.y=-Math.PI/2;theo.face('nervous');theo.aL.rotation.set(-.5,0,.2);theo.aR.rotation.set(-.5,0,-.2);const b=sm(A('d4')+.2,A('d4')+1.2,t);theo.G.position.x+=b*1.1;theo.head.rotation.y=Math.sin(t*7)*.3*sm(A('d4')+1.2,A('d4')+1.4,t);maya.G.visible=false;
  look(PX-.6,4.2,-1,PX+3.2,3.6,-6,44);post.push(()=>{dark(.18,'255,236,200')});blur=0;
 }else if(t<A('e2')){ // looks up: empty chair
  late();prints();theo.G.visible=false;swim(maya,6.1,-4,Math.PI/2,t);maya.face('scared');maya.head.rotation.x=-.4;const fl=t>A('e1')+1.15&&t<A('e1')+1.5?(h(Math.floor(t*20))>.5?0:1):1;setPanels(.55*fl,[0,1,0,1,0,1]);
  if(t<A('e1')+.9)look(9.4,3.2,-4.8,6.1,.9,-4,42);else{const k=sm(A('e1')+.9,A('e2'),t);look(6,.9,CZ+.5,CX,SY+2.6,CZ,mix(44,36,k));drip(t,CX-.6,SY-.2,CZ,0)}
 }else if(t<A('e3')-.12){ // the voice from above
  late();prints();theo.G.visible=false;swim(maya,6.15,-4,Math.PI/2,t);maya.face('scared');maya.head.rotation.x=-.25;maya.aL.rotation.set(-2.3,0,.2);
  const k=(t-A('e2'))/(A('e3')-A('e2'));look(mix(3.0,3.4,k),4.2,-8.2,8,2.2,-4.1,46);
  copy.G.visible=t>A('e2')+1.1;copy.G.position.set(PX+2.2,-1.5,-4.1);copy.G.rotation.set(.35,-Math.PI/2,0,'YXZ');copy.lL.rotation.set(1.57,0,0);copy.lR.rotation.set(1.57,0,0);
 }else if(t<A('e4')){ // REVEAL: take my hand
  late();prints();theo.G.visible=false;maya.G.visible=false;copy.G.visible=true;copy.G.position.set(PX+2.0,-1.5,-4.1);copy.G.rotation.set(.45,-Math.PI/2,0,'YXZ');copy.lL.rotation.set(1.57,0,0);copy.lR.rotation.set(1.57,0,0);
  copy.face('smile');copy.aR.rotation.set(-1.0-.25*sm(A('e3'),A('e3')+1.5,t),0,-.15);copy.aL.rotation.set(-.2,0,.1);face2.position.set(PX-.5,.8,-4);face2.intensity=3.5;red.intensity=1.2;drip(t,PX+.6,3.2,-4.1,WY);
  const sh=t<A('e3')+.25?.08*(h(t*60)-.5):0;const k=sm(A('e3')-.12,A('e4'),t);look(mix(4.7,5.2,k)+sh,mix(.4,.7,k)+sh,-4.05,PX+.4,3.4,-4.1,mix(52,44,k));
 }else if(t<A('f1')){ // it still isn't blinking
  late();prints();theo.G.visible=false;maya.G.visible=false;copy.G.visible=true;copy.G.position.set(PX+2.0,-1.5,-4.1);copy.G.rotation.set(.45,-Math.PI/2,0,'YXZ');copy.lL.rotation.set(1.57,0,0);copy.lR.rotation.set(1.57,0,0);copy.aR.rotation.set(-1.25,0,-.15);
  copy.face(t<A('e4')+1.3?'smile':'stare');copy.head.rotation.z=.25*sm(A('e4'),A('e4')+2,t);face2.position.set(PX-.8,1.6,-4);face2.intensity=3.2;red.intensity=1.2;drip(t,PX+.7,3.3,-4.1,WY);
  const k=sm(A('e4'),A('f1'),t);const hd=new T.Vector3(0,4.75,0).applyEuler(copy.G.rotation).add(copy.G.position);look(hd.x-mix(4.6,3.6,k),hd.y+.1,hd.z-.35,hd.x+.1,hd.y,hd.z-.4,44);
 }else if(t<A('f2')){ // she swims away and runs
  late();prints();theo.G.visible=false;copy.G.visible=true;copy.G.position.set(PX+2.0,-1.5,-4.1);copy.G.rotation.set(.45,-Math.PI/2,0,'YXZ');copy.lL.rotation.set(1.57,0,0);copy.lR.rotation.set(1.57,0,0);copy.aR.rotation.set(-1.25,0,-.15);
  const k=(t-A('f1'))/(A('f2')-A('f1'));if(k<.55){const x=mix(4,-5.5,k/.55);swim(maya,x,-4,-Math.PI/2,t*2.2);maya.face('scared');ripple(t,x,-4,2);look(x+5,3.4,3.5,x-1,.8,-4,50)}
  else{const q=(k-.55)/.45;maya.G.position.set(-PX-2,0,mix(-4,2,q));maya.G.rotation.y=0;const w=Math.sin(t*16)*.7;maya.lL.rotation.x=w;maya.lR.rotation.x=-w;maya.aL.rotation.x=-w;maya.aR.rotation.x=w;maya.face('scared');look(-PX-2.5,4.6,9,-PX-2,3.4,-2,46);black=sm(.8,1,q)*.9}
 }else if(t<A('g1')){ // that night: Theo's bed, empty
  sc=BR;const k=(t-A('f2'))/(A('g1')-A('f2'));look(mix(3.4,2.4,k),5.2,mix(9,7.6,k),0,1.6,-1,44);
 }else if(t<A('g2')){ // the next morning: Theo at the door, smiling, hair still wet
  sc=PH;theo2.G.position.set(0,0,-3.2);theo2.face(t<A('g1')+1.4?'calm':'stare');drops.forEach(q=>q.visible=false);theo2.aL.rotation.set(0,0,.3);
  const k=(t-A('g1'))/(A('g2')-A('g1'));look(mix(1.2,.6,k),4.6,mix(9.5,7.2,k),0,4.2,-3.2,44);
 }else if(t<A('g3')){ // back in the chair every night
  late();theo.G.visible=true;maya.G.visible=false;copy.G.visible=false;theo.face('calm');const k=(t-A('g2'))/1.9;look(mix(-2,-1,k),5,mix(4,3,k),CX-1,6,CZ,48);
 }else if(t<A('h1')){ // he blinks. exactly.
  late();maya.G.visible=false;theo.face(blinkAt(t,[BL0,BL0+3])?'shutflat':'stare');face2.position.set(CX-3,SY+3.6,CZ);face2.intensity=2.2;
  const k=sm(A('g3'),A('h1'),t);look(mix(6.2,7.4,k),SY+3.5,CZ+.1,CX-.2,SY+3.3,CZ,mix(40,34,k));if(t>A('g4')-.2)post.push(()=>watch(t));
 }else{ // turns to you
  late();maya.G.visible=false;theo.face(blinkAt(t,[BL0+3,BL0+6,BL0+9])?'shutflat':'smile');theo.head.rotation.y=-.25*sm(A('h1'),A('h1')+1.6,t);face2.position.set(CX-3,SY+3.6,CZ+1);face2.intensity=2.6;red.intensity=.8;
  const k=sm(A('h1'),END.t,t);look(mix(5.6,6.6,k),SY+3.4,CZ+mix(1.4,.8,k),CX-.2,SY+3.3,CZ,mix(40,33,k));post.push(()=>watch(t));if(t>END.t)post.push(()=>dark(.55*sm(END.t,END.t+.3,t)));
 }
 if(sc===P&&maya.G.visible){const hd=new T.Vector3(0,4.8,0).add(maya.G.position);mf.position.copy(cam.position).lerp(hd,.55);mf.intensity=2.6}else mf.intensity=0;
