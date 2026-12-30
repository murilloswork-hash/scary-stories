// The Elevator Says It's Full. New sets: a wood-and-brass apartment elevator (sliding doors, load screen, ceiling hatch),
// a retro burgundy-carpet corridor, a teal night bedroom (N). New looks: Zoe (ginger ponytail, round red glasses, teal star hoodie),
// Biscuit (a blocky corgi-ish dog that walks, wags and looks up), Mrs. Bell (grey bun, lavender robe, laundry basket),
// the Climber (charcoal, four long jointed arms, yellow eyes, crescent grin). New effects: load meter overlay, creeping floor shadow.
const A=k=>at[k].t,E=k=>at[k].t+at[k].d;
const natural=t=>{const n=Math.floor(t/2.3);const b=n*2.3+h(n)*1.6;return t>=b&&t<b+.13};
const HOOK2=A('a1')+1.72,T30=A('c1')+1.05,EYES=E('c3')-.02,T45=A('d2')+.05,T60=A('d3')-.1,DROP=A('e3')+.45,SHUT=E('e4')-.3,ARM1=A('f2')+.55,ARM2=A('f2')+1.45,T90=A('g1')-.12,T95=A('g1')+.72,FULL=A('g2')-.05,ZERO=A('h3')+1.25,OUT=A('h4')+1.75,REV=E('i2')-.1,FIN=E('i2')+1.15;
const FLASH=[EYES,DROP,FULL,ZERO,REV];
const END={t:FIN,lines:[]};
window.TOTAL=TL.total;R.toneMappingExposure=1.12;
const BM=(c,e)=>new T.MeshBasicMaterial({color:c,...(e||{})});
const pl=(w,hh,m,x,y,z,rx=0,ry=0)=>{const q=new T.Mesh(new T.PlaneGeometry(w,hh),m);q.position.set(x,y,z);q.rotation.set(rx,ry,0);q.receiveShadow=true;return q};
const bs=(...a)=>{const q=box(...a);q.castShadow=false;return q};
const V=(x,y,z)=>new T.Vector3(x,y,z),DN=V(0,-1,0);
const ORD=s=>{s.G.rotation.order='YXZ';return s};
const put3=(s,c,parts)=>{const m=M(c);parts.forEach(a=>{const b=bs(a[0],a[1],a[2],m,a[3],a[4],a[5],a[7]??.08);if(a[6])b.rotation.z=a[6];s.head.add(b)})};
const headW=(s,y=.75,z=0)=>{s.G.updateMatrixWorld(true);return s.head.localToWorld(V(0,y,z))};
// ---------- faces (all on the same base, so expressions change cleanly)
const FB=(k,f)=>{faces[k]=ctex(512,512,g=>{g.lineCap='round';g.lineJoin='round';f(g)})};
const eyeW=(g,x,y,r,p,dx=0,dy=0)=>{g.fillStyle='#fff';g.strokeStyle='#17110f';g.lineWidth=9;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.stroke();g.fillStyle='#17110f';g.beginPath();g.arc(x+dx,y+dy,p,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+dx+p*.35,y+dy-p*.4,p*.3,0,7);g.fill()};
const eyeD=(g,x,y)=>{g.fillStyle='#17110f';g.beginPath();g.ellipse(x,y,25,35,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+8,y-13,9,0,7);g.fill()};
const brow=(g,a,b,c,d)=>{g.strokeStyle='#17110f';g.lineWidth=15;g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()};
const mouth=(g,pts,w=14)=>{g.strokeStyle='#17110f';g.lineWidth=w;g.beginPath();g.moveTo(pts[0],pts[1]);g.quadraticCurveTo(pts[2],pts[3],pts[4],pts[5]);g.stroke()};
const omouth=(g,y,rx,ry)=>{g.fillStyle='#3b1512';g.strokeStyle='#17110f';g.lineWidth=11;g.beginPath();g.ellipse(256,y,rx,ry,0,0,7);g.fill();g.stroke()};
FB('zhappy',g=>{eyeD(g,170,222);eyeD(g,342,222);mouth(g,[190,350,256,410,322,350])});
FB('zblink',g=>{for(const x of[170,342])mouth(g,[x-28,226,x,242,x+28,226],12);mouth(g,[200,356,256,384,312,356])});
FB('zflat',g=>{eyeD(g,170,222);eyeD(g,342,222);brow(g,130,132,196,124);brow(g,382,132,316,124);mouth(g,[210,368,256,360,302,368])});
FB('zup',g=>{eyeW(g,170,222,48,20,0,-16);eyeW(g,342,222,48,20,0,-16);brow(g,118,130,190,106);brow(g,394,130,322,106);mouth(g,[214,372,256,352,298,372])});
FB('zdown',g=>{eyeW(g,170,222,48,20,0,20);eyeW(g,342,222,48,20,0,20);brow(g,118,130,190,106);brow(g,394,130,322,106);omouth(g,384,24,20)});
FB('zfear',g=>{eyeW(g,170,222,52,15);eyeW(g,342,222,52,15);brow(g,108,128,184,98);brow(g,404,128,328,98);omouth(g,390,40,46)});
FB('zside',g=>{eyeW(g,170,222,50,17,26,0);eyeW(g,342,222,50,17,26,0);brow(g,108,128,184,98);brow(g,404,128,328,98);omouth(g,386,26,24)});
FB('zrelief',g=>{eyeD(g,170,226);eyeD(g,342,226);brow(g,126,146,194,118);brow(g,386,146,318,118);mouth(g,[196,352,256,398,316,352])});
FB('bkind',g=>{eyeD(g,170,226);eyeD(g,342,226);brow(g,132,158,198,150);brow(g,380,158,314,150);mouth(g,[192,352,256,406,320,352])});
FB('bup',g=>{eyeW(g,166,222,56,17,0,-30);eyeW(g,346,222,56,17,0,-30);brow(g,104,112,184,84);brow(g,408,112,328,84);omouth(g,390,30,30)});
FB('bfear',g=>{eyeW(g,166,222,60,14,0,-36);eyeW(g,346,222,60,14,0,-36);brow(g,98,104,180,72);brow(g,414,104,332,72);omouth(g,396,50,64)});
const climbF=(open)=>ctex(640,512,g=>{for(const[x,y,r]of[[176,190,62],[464,190,62]]){const q=g.createRadialGradient(x,y,r*.6,x,y,r*1.7);q.addColorStop(0,'rgba(255,190,20,.75)');q.addColorStop(1,'rgba(255,170,0,0)');g.fillStyle=q;g.fillRect(x-130,y-130,260,260);g.fillStyle='#ffd21a';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle='#1a0d00';g.beginPath();g.arc(x,y,13,0,7);g.fill()}
 if(open){g.beginPath();g.moveTo(70,300);g.quadraticCurveTo(320,430,570,300);g.quadraticCurveTo(320,640,70,300);g.closePath();g.fillStyle='#fffbe8';g.fill();g.save();g.clip();g.strokeStyle='#2a1a08';g.lineWidth=6;for(let i=0;i<=16;i++){const x=70+i*500/16;g.beginPath();g.moveTo(x,290);g.lineTo(320+(x-320)*.8,520);g.stroke()}g.restore()}});
const cfOpen=climbF(1),cfShut=climbF(0);
// ---------- people
const mkZoe=()=>{const HC=0xc9562a,s=avatar({kind:'bare',skin:0xf0c09a,top:0x1fa79a,pant:0x3a3f78,shoe:0xf5f0e0});
 put3(s,HC,[[1.62,.4,1.54,0,1.46,-.03,0,.14],[1.6,1.1,.32,0,.92,-.67],[.2,.72,1.2,.78,1.08,-.1],[.2,.72,1.2,-.78,1.08,-.1],[.62,.3,.24,-.36,1.32,.7,.18],[.72,.3,.24,.28,1.34,.7,-.14]]);
 const p=new T.Group();p.position.set(0,1.3,-.85);const hm=M(HC);p.add(bs(.46,.46,.4,M(0xf2d21a),0,.05,-.05,.1),bs(.6,1.5,.5,hm,0,-.55,-.42,.16));p.rotation.x=.12;s.head.add(p);s.pony=p;
 const gm=M(0xb3202c);for(const x of[-.215,.215]){const r=new T.Mesh(new T.TorusGeometry(.185,.028,8,26),gm);r.position.set(x,.81,.755);s.head.add(r)}s.head.add(bs(.08,.05,.05,gm,0,.84,.755,.01),bs(.04,.05,.7,gm,.74,.84,.42,.01),bs(.04,.05,.7,gm,-.74,.84,.42,.01));
 s.G.add(bs(1.5,.5,.5,M(0x1a9186),0,3.95,-.55,.15),bs(1.25,.55,.1,M(0x188a80),0,2.45,.5,.04));
 const st=new T.Mesh(new T.PlaneGeometry(.9,.9),new T.MeshLambertMaterial({transparent:true,map:ctex(128,128,g=>{g.fillStyle='#ffe066';g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?26:60;g.lineTo(64+Math.cos(a)*r,64+Math.sin(a)*r)}g.fill()})}));st.position.set(0,3.25,.512);s.G.add(st);return s};
const mkBell=()=>{const s=avatar({kind:'bare',skin:0x7a4a30,top:0xa48ad0,pant:0xa48ad0,shoe:0xf08aa8});const w=0xb9bcc6;
 put3(s,w,[[1.62,.42,1.54,0,1.44,-.04,0,.16],[1.6,1.0,.32,0,.95,-.67],[.2,.75,1.1,.78,1.05,-.15],[.2,.75,1.1,-.78,1.05,-.15],[.85,.75,.8,0,1.98,-.15,0,.26],[1.3,.24,.2,0,1.3,.68,0]]);
 const rb=M(0x9379c2);for(const l of[s.lL,s.lR])l.add(bs(1.02,1.2,1.02,rb,0,-.5,0,.05));s.G.add(bs(2.06,.28,1.06,M(0xf2ecff),0,2.1,0,.04),bs(.5,1.7,.08,M(0xf2ecff),0,3.15,.5,.03),bs(1.5,.3,1.1,M(0xf2ecff),0,3.98,0,.12));return s};
const zoe=ORD(mkZoe()),bell=ORD(mkBell());
// ---------- Biscuit
const mkDog=()=>{const G=new T.Group(),c=M(0xd98a3a),w=M(0xfff4e2),b=M(0x1a1210),d={G};G.rotation.order='YXZ';
 G.add(box(1.15,1.05,2.3,c,0,1.4,0,.2),box(1.0,.75,.5,w,0,1.3,1.0,.18),box(.9,.3,1.6,w,0,.9,0,.1));
 d.legs=[[.36,.8],[-.36,.8],[.36,-.8],[-.36,-.8]].map(([x,z])=>{const g=new T.Group();g.position.set(x,1.05,z);g.add(box(.36,.75,.4,c,0,-.35,0,.08),box(.4,.34,.46,w,0,-.87,.02,.08));G.add(g);return g});
 const H_=d.head=new T.Group();H_.rotation.order='YXZ';H_.position.set(0,2.0,1.05);G.add(H_);H_.add(box(1.25,1.1,1.05,c,0,.35,.15,.2),box(.36,.9,.1,w,0,.45,.66,.04),box(.7,.46,.55,w,0,.1,.85,.14),box(.28,.2,.14,b,0,.27,1.12,.06));
 for(const x of[-.36,.36]){H_.add(bs(.2,.28,.06,b,x,.48,.68,.03),bs(.07,.08,.03,M(0xffffff,{emissive:0x888888}),x+.04,.55,.715,.01));const e=new T.Group();e.position.set(x*1.25,.85,.05);e.rotation.z=-x*.55;e.add(box(.4,.72,.22,c,0,.25,0,.1),bs(.22,.46,.05,M(0xf0b0a0),0,.22,.11,.03));H_.add(e);(d.ears??=[]).push(e)}
 const tg=d.tongue=bs(.22,.3,.06,M(0xf07a8a),0,-.2,1.02,.03);H_.add(tg);
 G.add(bs(1.0,.22,.9,M(0x7a3fd0),0,1.88,.85,.08),bs(.24,.28,.08,M(0xffd040),0,1.62,1.32,.06));
 const tl=d.tail=new T.Group();tl.position.set(0,1.8,-1.1);tl.add(box(.3,.85,.3,c,0,.35,0,.12),box(.26,.3,.26,w,0,.78,0,.1));G.add(tl);
 d.pose=(t,o={})=>{const wk=o.walk||0;d.legs.forEach((l,i)=>l.rotation.set(Math.sin(t*11+(i==0||i==3?0:Math.PI))*.55*wk,0,0));tl.rotation.set(-.5,0,Math.sin(t*(o.wag??9))*(o.wagA??.45));H_.rotation.set(-(o.up||0),o.yaw||0,o.tilt||0);d.ears.forEach((e,i)=>e.rotation.x=-(o.back||0));tg.visible=!!o.tongue;G.position.y=(o.y||0)+Math.abs(Math.sin(t*11))*.07*wk};return d};
const dog=mkDog();
// leash
const leash=new T.Mesh(new T.BoxGeometry(1,1,1),M(0x7a3fd0));leash.castShadow=false;
const span=(q,a,b,w,d=w)=>{const v=b.clone().sub(a),L=v.length();q.position.copy(a).addScaledVector(v,.5);q.quaternion.setFromUnitVectors(V(0,1,0),v.normalize());q.scale.set(w,L,d)};
// ---------- the Climber
const mkClimb=()=>{const G=new T.Group(),m=M(0x2a2733),m2=M(0x35313f),c={G};const u=(mm=m)=>{const q=new T.Mesh(new RB(1,1,1,2,.12),mm);G.add(q);return q};
 c.arms=[0,1,2,3].map(()=>{const up=u(),lo=u(m2),j=bs(.62,.62,.62,m,0,0,0,.2),hd=new T.Group();hd.add(bs(.85,.75,.32,m2,0,-.3,0,.1));for(let i=0;i<4;i++){const f=new T.Group();f.position.set(-.33+i*.22,-.62,0);f.add(bs(.15,.75,.17,m2,0,-.35,0,.05));const f2=new T.Group();f2.position.y=-.7;f2.add(bs(.13,.65,.14,m,0,-.3,0,.04));f2.rotation.x=.55;f.add(f2);f.rotation.z=(i-1.5)*.2;hd.add(f);(hd.f??=[]).push(f)}G.add(j,hd);return{up,lo,j,hd,set(a,e,b,dir,nrm){span(up,a,e,.46);span(lo,e,b,.38);j.position.copy(e);hd.position.copy(b);const y=dir.clone().normalize().negate(),z=nrm.clone().addScaledVector(y,-nrm.dot(y)).normalize(),x=y.clone().cross(z);hd.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z))},vis(v){up.visible=lo.visible=j.visible=hd.visible=v}}});
 c.body=bs(2.0,1.1,3.4,m,0,0,0,.3);c.neck=u();G.add(c.body);
 const H_=c.head=new T.Group();H_.rotation.order='YXZ';H_.add(bs(2.15,1.75,1.5,m2,0,0,0,.32));const fm=c.fm=new T.MeshBasicMaterial({map:cfOpen,transparent:true,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2});H_.add((()=>{const p=new T.Mesh(new T.PlaneGeometry(2.15,1.72),fm);p.position.z=.765;return p})());const gl=halo(0xffb020,3.4);gl.position.set(0,.2,.6);gl.material.opacity=.35;H_.add(gl);G.add(H_);
 c.face=o_=>{fm.map=o_?cfOpen:cfShut};return c};
const cr=mkClimb();
// ---------- WORLD: elevator car + corridor
const X=new T.Scene();X.background=new T.Color(0x050304);X.fog=new T.Fog(0x0c0608,30,70);
const HT=9.6,woodT=ctex(512,512,g=>{for(let i=0;i<4;i++){g.fillStyle=`hsl(${22+i%2*3},52%,${30+i%2*4}%)`;g.fillRect(i*128,0,128,512);for(let j=0;j<26;j++){g.strokeStyle=`rgba(40,14,4,${.08+rnd()*.14})`;g.lineWidth=1+rnd()*3;const x=i*128+rnd()*128;g.beginPath();g.moveTo(x,0);g.bezierCurveTo(x+rnd()*20-10,170,x+rnd()*20-10,340,x+rnd()*16-8,512);g.stroke()}g.fillStyle='rgba(20,6,0,.7)';g.fillRect(i*128,0,5,512)}});
const wood=M(0xffffff,{map:woodT}),cream=M(0xf0dfba),brass=M(0xd8a640,{emissive:0x2a1a00}),steel=M(0xa9adb6),dk=M(0x24201e);
const checkT=ctex(256,256,g=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.fillStyle=(i+j)%2?'#c9b48a':'#8a3a34';g.fillRect(i*64,j*64,64,64)}});
const car=new T.Group();X.add(car);
car.add(pl(8,7.4,M(0xffffff,{map:checkT}),0,.01,0,-Math.PI/2));
const extF=pl(8,7.4,M(0xffffff,{map:checkT}),0,.01,7.4,-Math.PI/2);car.add(extF);const wallE=(w,x,z,ry)=>{const g=new T.Group();g.position.set(x,0,z);g.rotation.y=ry;g.add(pl(w,4.6,wood,0,2.3,0),pl(w,HT-4.6,cream,0,4.6+(HT-4.6)/2,0),bs(w,.22,.2,brass,0,4.6,.06,.05),bs(w,.5,.16,dk,0,.25,.05,.03),bs(w-.8,.2,.24,brass,0,3.5,.42,.09));for(let i=-1;i<=1;i++)g.add(bs(w*.27,3.4,.1,M(0xe2cd9f),i*w*.31,7.15,.03,.05));car.add(g);return g};
wallE(8,0,-3.7,0);wallE(7.4,-4,0,Math.PI/2);wallE(7.4,4,0,-Math.PI/2);
// ceiling with a hatch hole (x -1.7..1.7, z -2.1..1.0)
const ceM=M(0xe8dcc0);const hx=1.7,hz0=-2.1,hz1=1.0;
car.add(bs(8-hx-4+.0,.2,7.4,ceM,-(4+hx)/2,HT+.1,0,0),bs(4-hx,.2,7.4,ceM,(4+hx)/2,HT+.1,0,0),bs(2*hx,.2,hz0+3.7,ceM,0,HT+.1,(hz0-3.7)/2,0),bs(2*hx,.2,3.7-hz1,ceM,0,HT+.1,(hz1+3.7)/2,0));
{const f=dk;car.add(bs(2*hx+.5,.16,.25,f,0,HT-.05,hz0,.03),bs(2*hx+.5,.16,.25,f,0,HT-.05,hz1,.03),bs(.25,.16,hz1-hz0,f,-hx,HT-.05,(hz0+hz1)/2,.03),bs(.25,.16,hz1-hz0,f,hx,HT-.05,(hz0+hz1)/2,.03))}
const shaft=new T.Mesh(new T.BoxGeometry(2*hx,6,hz1-hz0),new T.MeshBasicMaterial({color:0x050406,side:T.BackSide}));shaft.position.set(0,HT+3.05,(hz0+hz1)/2);{const g=shaft.geometry;g.setIndex([...g.index.array].filter((_,i)=>Math.floor(i/6)!=3))}car.add(shaft);
const lid=bs(2*hx,.18,hz1-hz0,M(0xd2c4a4),0,HT+.05,(hz0+hz1)/2,.03);lid.add(bs(.7,.1,.2,brass,0,-.12,1.1,.04));car.add(lid);
const lidOpen=k=>{lid.position.x=-k*3.3;lid.position.y=HT+(k>.01?.32:.05);lid.rotation.y=k*.12};
const tubeM=BM(0xfff0cc);tubeM.toneMapped=false;const tubesE=[-3,3].map(x=>{const q=bs(.7,.12,5,tubeM,x,HT-.06,0,.03);car.add(q);return q});
// button panel, right wall
{const p=new T.Group();p.position.set(3.86,4.6,2.2);p.rotation.y=-Math.PI/2;p.add(bs(1.3,3.4,.12,steel,0,0,0,.05));for(let i=0;i<9;i++)p.add(bs(.3,.3,.1,M(0xfff2c8,{emissive:i==0?0xaa7700:0x222222}),(i%2-.5)*.6,-1.2+Math.floor(i/2)*.6,.1,.1));car.add(p)}
// front wall with doors (hidden for shots taken from the door side)
const DW=2.7,DH=7.7;const front=new T.Group();car.add(front);
for(const sx of[-1,1])front.add(bs(4-DW,HT,.3,wood,sx*(4+DW)/2,HT/2,3.75,.02),bs(.22,DH,.42,brass,sx*DW,DH/2,3.75,.03));front.add(bs(2*DW,HT-DH,.3,dk,0,(HT+DH)/2,3.75,.02));
const doorM=M(0xb9bdc6,{map:ctex(256,512,g=>{const q=g.createLinearGradient(0,0,256,0);q.addColorStop(0,'#c9ccd4');q.addColorStop(.5,'#eef0f4');q.addColorStop(1,'#b4b8c2');g.fillStyle=q;g.fillRect(0,0,256,512);g.strokeStyle='rgba(120,124,136,.6)';g.lineWidth=6;g.strokeRect(34,40,188,432);for(let i=0;i<120;i++){g.fillStyle=`rgba(90,95,110,${rnd()*.07})`;g.fillRect(rnd()*256,0,1.5,512)}})});
const doors=new T.Group();X.add(doors);const dL=bs(DW,DH,.16,doorM,-DW/2,DH/2,3.95,.02),dR=bs(DW,DH,.16,doorM,DW/2,DH/2,3.95,.02);doors.add(dL,dR);
const doorsOpen=k=>{dL.position.x=-DW/2-k*DW*.97;dR.position.x=DW/2+k*DW*.97};
// the load screens (inside, and outside above the doors)
const scC=document.createElement('canvas');scC.width=1024;scC.height=400;const scT=new T.CanvasTexture(scC);scT.colorSpace=T.SRGBColorSpace;const scM=BM(0xffffff,{map:scT});scM.toneMapped=false;
let scK='';const colL=v=>v>=100?'#ff3b30':v>=60?'#ff8a1a':v>=25?'#ffd21a':'#5fe085';
{const g=plank.image.getContext('2d');g.globalCompositeOperation='destination-over';g.fillStyle='#5a3a26';g.fillRect(0,0,1024,1024);plank.needsUpdate=true}
const setScreen=(v,fl,bad,bl)=>{const k=v+'|'+fl+'|'+bad+'|'+bl;if(k==scK)return;scK=k;const g=scC.getContext('2d'),c=colL(v);g.fillStyle='#0a0705';g.fillRect(0,0,1024,400);if(v>=100&&bl){g.fillStyle='#7a0f0a';g.fillRect(0,0,1024,400)}g.textBaseline='middle';g.textAlign='left';g.shadowColor=c;g.shadowBlur=18;const j=bad?(h(v*3+bad)-.5)*40:0;
 g.fillStyle='#ffb84a';g.font='900 130px Montserrat';g.fillText('▼'+fl,40,120);g.font='900 60px Montserrat';g.fillText('LOAD',44,262);g.fillStyle=c;g.textAlign='right';g.font=`900 ${v>=100?250:270}px Montserrat`;g.fillText(v>=100?'FULL':v+'%',990+j,165);
 g.shadowBlur=0;g.fillStyle='#3a322a';g.fillRect(40,316,944,48);g.fillStyle=c;g.fillRect(40,316,944*Math.max(.004,v/100),48);g.fillStyle='rgba(0,0,0,.32)';for(let i=0;i<400;i+=8)g.fillRect(0,i,1024,2);scT.needsUpdate=true};
const sIn=pl(4.4,1.72,scM,0,8.65,3.56,0,Math.PI),sOut=pl(4.4,1.72,scM,0,8.95,4.42);front.add(sIn,bs(4.7,1.95,.1,dk,0,8.65,3.62,.04));
// corridor
const cor=new T.Group();X.add(cor);const CZ0=4.2,CL=44;
const carpT=ctex(512,512,g=>{g.fillStyle='#7a1f2c';g.fillRect(0,0,512,512);for(let i=0;i<4;i++)for(let j=0;j<4;j++){const x=i*128+64,y=j*128+64;g.strokeStyle='#d99a3a';g.lineWidth=9;g.beginPath();g.moveTo(x,y-46);g.lineTo(x+46,y);g.lineTo(x,y+46);g.lineTo(x-46,y);g.closePath();g.stroke();g.fillStyle='#1f5a5a';g.fillRect(x-14,y-14,28,28)}});carpT.wrapS=carpT.wrapT=T.RepeatWrapping;carpT.repeat.set(1.25,5.5);
const papT=ctex(256,256,g=>{g.fillStyle='#d9a84a';g.fillRect(0,0,256,256);g.fillStyle='#cc9638';for(let i=0;i<4;i++)g.fillRect(i*64,0,30,256)});papT.wrapS=papT.wrapT=T.RepeatWrapping;papT.repeat.set(9,1);
const papM=M(0xffffff,{map:papT}),papM2=papM.clone();
cor.add(pl(10,CL,M(0xffffff,{map:carpT}),0,.02,CZ0+CL/2,-Math.PI/2),pl(10,CL,M(0xcfc0a0),0,10.4,CZ0+CL/2,Math.PI/2));
for(const sx of[-1,1]){cor.add(pl(CL,10.4,papM,sx*5,5.2,CZ0+CL/2,0,-sx*Math.PI/2),bs(.16,2.6,CL,wood,sx*4.95,1.3,CZ0+CL/2,.02),bs(.24,.2,CL,brass,sx*4.92,2.7,CZ0+CL/2,.04))}
const papF=ctex(256,256,g=>{g.fillStyle='#d9a84a';g.fillRect(0,0,256,256);g.fillStyle='#cc9638';for(let i=0;i<4;i++)g.fillRect(i*64,0,30,256)});
const wf=M(0xffffff,{map:papF});cor.add(bs(5-DW,10.4,.3,wf,-(5+DW)/2,5.2,4.2,0),bs(5-DW,10.4,.3,wf,(5+DW)/2,5.2,4.2,0),bs(2*DW,10.4-DH,.3,wf,0,(10.4+DH)/2,4.2,0));
for(const sx of[-1,1])cor.add(bs(.3,DH+.2,.5,brass,sx*(DW+.05),DH/2,4.25,.04));cor.add(bs(2*DW+.4,.3,.5,brass,0,DH+.1,4.25,.04),bs(4.75,2.05,.2,dk,0,8.95,4.3,.05),sOut);
cor.add(pl(10,10.4,papM2,0,5.2,CZ0+CL,0,Math.PI));{const w=pl(4,5,BM(0xffffff,{map:sky}),0,6,CZ0+CL-.1,0,Math.PI);cor.add(w,bs(4.5,.3,.3,cream,0,3.4,CZ0+CL-.15,.03),bs(4.5,.3,.3,cream,0,8.6,CZ0+CL-.15,.03),bs(.3,5.4,.3,cream,2.1,6,CZ0+CL-.15,.03),bs(.3,5.4,.3,cream,-2.1,6,CZ0+CL-.15,.03),bs(.16,5,.2,cream,0,6,CZ0+CL-.15,.02))}
const aptD=M(0x2f6f6a),aptP=M(0x24564f);for(let i=0;i<5;i++)for(const sx of[-1,1]){const z=10+i*8+(sx>0?0:3);cor.add(bs(.24,7,3.2,aptD,sx*4.92,3.5,z,.04),bs(.3,2.2,2.2,aptP,sx*4.86,5.2,z,.04),bs(.3,2.2,2.2,aptP,sx*4.86,2.2,z,.04),bs(.3,.3,.3,brass,sx*4.72,3.6,z+1.2,.1),bs(.3,.4,.4,brass,sx*4.8,6.2,z,.06))}
const scon=[7,17,27,37].map(z=>{const m=BM(0xffe2a0);const hs=[];for(const sx of[-1,1]){cor.add(bs(.4,.9,.6,m,sx*4.7,7.2,z,.12));const q=halo(0xffb050,4);q.position.set(sx*4.5,7.2,z);cor.add(q);hs.push(q)}const l=new T.PointLight(0xffc070,12,17,1);l.position.set(0,7.8,z);X.add(l);return{m,hs,l,on:k=>{m.color.set(k>.3?0xffe2a0:0x2a2420);hs.forEach(q=>q.material.opacity=k);l.intensity=12*k}}});
const flC=document.createElement('canvas');flC.width=flC.height=128;const flT=new T.CanvasTexture(flC);flT.colorSpace=T.SRGBColorSpace;let flK='';const setFloor=n=>{if(flK==n)return;flK=n;const g=flC.getContext('2d');g.fillStyle='#d8a640';g.fillRect(0,0,128,128);g.fillStyle='#3a1a10';g.font='900 104px Montserrat';g.textAlign='center';g.textBaseline='middle';g.fillText(n,64,70);flT.needsUpdate=true};
cor.add(pl(1.5,1.5,M(0xffffff,{map:flT,emissive:0x332200}),3.85,6.2,4.38));
// plant
{const g=new T.Group();g.add(bs(1.1,1.2,1.1,M(0xb5532e),0,.6,0,.1));for(let i=0;i<9;i++){const l=bs(.3,2.2,.12,M(i%2?0x3f8a4a:0x2f6f3c),Math.cos(i*.7)*.35,2.0,Math.sin(i*.7)*.35,.06);l.rotation.set(Math.sin(i*.7)*.4,0,-Math.cos(i*.7)*.4);g.add(l)}g.position.set(-4,0,6);cor.add(g)}
// laundry
const bask=new T.Group();{const bmM=M(0xe8c58a);bask.add(bs(2.2,.2,1.5,bmM,0,0,0,.05),bs(2.3,1.1,.16,bmM,0,.55,.75,.04),bs(2.3,1.1,.16,bmM,0,.55,-.75,.04),bs(.16,1.1,1.5,bmM,1.1,.55,0,.04),bs(.16,1.1,1.5,bmM,-1.1,.55,0,.04),bs(2.4,.18,1.7,M(0xc79a5a),0,1.05,0,.05))}X.add(bask);
const cloth=[[0xf25a5a,-.6,0],[0x5ab0f2,.1,.2],[0xffffff,.6,-.1],[0x8fd66a,-.2,-.3],[0xf2d04a,.35,.3],[0xf08ac0,-.5,.3]].map(([c,x,z],i)=>{const q=box(.75,.32,.6,M(c),0,0,0,.12);X.add(q);return{q,x,z,i}});
const laundry=(p,k,t)=>{bask.visible=true;const y=k<=0?p.y:Math.max(.12,p.y-9*k*k);const land=k>0?cl((k-.55)/.5):0;bask.position.set(p.x,y,p.z);bask.rotation.set(land*.0,0,land?-.25*Math.exp(-(k-.55)*4)*Math.cos((k-.55)*18):0);cloth.forEach(({q,x,z,i})=>{q.visible=true;const a=i*1.05+.4,r=land*(1.3+h(i)*1.5);q.position.set(p.x+x+Math.cos(a)*r,Math.max(.2,y+1.05+(i%3)*.14+Math.sin(land*Math.PI)*1.2-land*1.9),p.z+z+Math.sin(a)*r);q.rotation.set(land*2*h(i+3),i+land*3,land*1.5*h(i+7))})};
// floor shadow (canvas, grows an arm at a time)
const shC=document.createElement('canvas');shC.width=shC.height=512;const shT=new T.CanvasTexture(shC);const shP=pl(8,7.4,new T.MeshBasicMaterial({map:shT,transparent:true,depthWrite:false}),0,.05,0,-Math.PI/2);shP.receiveShadow=false;car.add(shP);
const shadow=(b,a1,a2,t)=>{shP.visible=true;const g=shC.getContext('2d');g.clearRect(0,0,512,512);g.fillStyle='rgba(8,2,4,.86)';g.strokeStyle='rgba(8,2,4,1)';g.lineCap='round';g.lineJoin='round';g.filter='blur(4px)';g.globalAlpha=.88;
 const wob=Math.sin(t*3)*6;g.beginPath();g.ellipse(256+wob*.4,250,70*b,56*b,0,0,7);g.fill();
 const arm=(k,sx,sy)=>{if(k<=0)return;const ex=256+sx*150*Math.min(1,k*1.6),ey=250+sy*20-40*Math.min(1,k*1.6),k2=cl((k-.4)/.6),hx_=ex+sx*24*k2,hy=ey+140*k2;g.lineWidth=26;g.beginPath();g.moveTo(256,250);g.lineTo(ex,ey);if(k2>0)g.lineTo(hx_,hy);g.stroke();if(k2>0){g.lineWidth=9;for(let i=0;i<4;i++){const a=Math.PI/2+(i-1.5)*.32-sx*.1,L=74*k2;g.beginPath();g.moveTo(hx_,hy);g.lineTo(hx_+Math.cos(a)*L,hy+Math.sin(a)*L+Math.sin(t*9+i)*4);g.stroke()}}};
 arm(a1,-1,0);arm(a2,1,1);g.filter='none';g.globalAlpha=1;shT.needsUpdate=true};
// lights
const xh=new T.HemisphereLight(0xfff0dc,0x5a3a30,1.0);X.add(xh);
const ek=new T.SpotLight(0xfff0da,55,30,.8,.6,1);ek.castShadow=true;ek.shadow.mapSize.set(1024,1024);ek.shadow.bias=-.002;ek.shadow.normalBias=.04;X.add(ek,ek.target);
const eTop=new T.PointLight(0xffe2b0,10,14,1);eTop.position.set(0,8.6,2.2);X.add(eTop);
const eRed=new T.PointLight(0xff2a1c,0,16,1);eRed.position.set(0,8.5,-1);X.add(eRed);
const fkey=new T.PointLight(0xfff2e4,0,12,1);X.add(fkey);
const crk=new T.PointLight(0xffd8a8,0,9,1);X.add(crk);
// ---------- BEDROOM
const N=new T.Scene();N.background=new T.Color(0x04070c);const NH=10;
{const f=new T.Mesh(new T.PlaneGeometry(16,18),M(0xd8b8a0,{map:plank}));f.rotation.x=-Math.PI/2;f.position.z=1;f.receiveShadow=true;N.add(f);const wt=ctex(256,256,g=>{g.fillStyle='#2f7a7a';g.fillRect(0,0,256,256);g.fillStyle='#4a9a94';for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.beginPath();g.arc(i*64+32+(j%2)*32,j*64+32,6,0,7);g.fill()}});wt.wrapS=wt.wrapT=T.RepeatWrapping;wt.repeat.set(4,2.5);const wm=M(0xffffff,{map:wt});
 N.add(pl(16,NH,wm,0,NH/2,-8),pl(18,NH,wm,-8,NH/2,1,0,Math.PI/2),pl(18,NH,wm,8,NH/2,1,0,-Math.PI/2),pl(16,NH,wm,0,NH/2,10,0,Math.PI),pl(16,18,M(0xd6d2c6),0,NH,1,Math.PI/2),bs(16,.6,.25,cream,0,.3,-7.9,.03),bs(.25,.6,18,cream,-7.9,.3,1,.03),bs(.25,.6,18,cream,7.9,.3,1,.03));
 N.add(bs(6,.08,7,M(0xe0a050),1.5,.05,1.5,.03),bs(5.4,.1,6.4,M(0x8a2f3a),1.5,.07,1.5,.03));
 // bed on legs (open underneath)
 const fr=M(0x7a4a2c);N.add(bs(5.4,.5,8.2,fr,-3.2,2.2,-3.6,.1),bs(5.4,4.6,.4,fr,-3.2,2.6,-7.7,.1),bs(5.1,.8,7.8,M(0xf2ead8),-3.2,2.75,-3.6,.2),bs(5.3,.5,5.4,M(0xe8743a),-3.2,3.05,-2.3,.2),bs(5.32,.52,.7,M(0xffd9a0),-3.2,3.06,-4.7,.15),bs(3.4,.7,1.5,M(0xffffff),-3.2,3.4,-6.6,.25));for(const x of[-5.7,-.7])for(const z of[-7.4,.2])N.add(bs(.4,2.1,.4,fr,x,1.05,z,.05));
 window_(N,3.4,6,-7.9);
 N.add(bs(1.8,2.4,1.6,M(0x5b3a22),.9,1.2,-7,.06));}
const nlamp=new T.Mesh(new T.CylinderGeometry(.5,.85,1,16),BM(0xffe0a8));nlamp.position.set(.9,3.7,-7);N.add(nlamp,bs(.2,.9,.2,dk,.9,2.8,-7,.04));const nh=halo(0xffb060,6);nh.position.set(.9,3.7,-6.5);N.add(nh);
// bedroom door + closet on the right wall
const ndoor=(()=>{const g=new T.Group();g.position.set(7.8,0,2);g.rotation.y=-Math.PI/2;g.add(bs(3.4,7.2,.3,M(0xf2e6cc),0,3.6,0,.04),bs(2.4,2.4,.1,M(0xdccba6),0,5.2,.18,.04),bs(2.4,2.4,.1,M(0xdccba6),0,2.1,.18,.04),bs(.35,.35,.35,brass,-1.25,3.5,.3,.12),bs(.5,.5,.2,brass,-1.25,4.5,.2,.08));const b=bs(.9,.24,.24,M(0xffd860,{emissive:0x332200}),-1.35,4.5,.36,.06);g.add(b);g.bolt=b;const f=M(0x8a5a38);g.add(bs(.35,7.7,.5,f,-1.9,3.85,0,.04),bs(.35,7.7,.5,f,1.9,3.85,0,.04),bs(4.2,.35,.5,f,0,7.7,0,.04));N.add(g);return g})();
const clos=new T.Group();clos.position.set(5.4,0,-7.6);clos.scale.setScalar(1);N.add(clos);
const cIn=new T.Group();cIn.position.set(-7.6,0,4.4);cIn.rotation.y=Math.PI/2;{const f=M(0x8a5a38);cIn.add(bs(5,7.6,.1,M(0x1a1210),0,3.8,.02,0),bs(.4,7.8,1,f,-2.6,3.9,.3,.05),bs(.4,7.8,1,f,2.6,3.9,.3,.05),bs(5.6,.4,1,f,0,7.7,.3,.05),bs(4.8,.16,.16,brass,0,6.9,.42,.04));[0xe0524a,0x4a8ae0,0xf2d04a,0x6ac07a,0xb07ae0,0xf08a4a].forEach((c,i)=>cIn.add(bs(.34,2.9,.5,M(c),-1.9+i*.76,5.2,.42,.08)));cIn.add(bs(1.2,.7,.4,M(0xb5532e),-1.3,.4,.35,.06),bs(.9,.5,.4,M(0x4a6ab0),.6,.3,.35,.06))}N.add(cIn);
const cDoor=[-1,1].map(s=>{const p=new T.Group();p.position.set(s*2.5,0,.85);p.add(bs(2.45,7.3,.18,M(0xf2e6cc),-s*1.22,3.75,0,.04),bs(1.6,6,.08,M(0xdccba6),-s*1.22,3.75,.12,.04),bs(.25,.25,.25,brass,-s*2.2,3.6,.2,.08));cIn.add(p);return{p,s}});
const nhm=new T.HemisphereLight(0x9ab8e8,0x4a3428,1.0);N.add(nhm);const nl=new T.PointLight(0xffb870,16,20,1);nl.position.set(1.2,5,-5.2);N.add(nl);
const nk=new T.SpotLight(0xfff0dc,50,34,.8,.7,1);nk.position.set(5,8.6,7);nk.target.position.set(-1,2.5,-2);nk.castShadow=true;nk.shadow.mapSize.set(1024,1024);nk.shadow.normalBias=.05;N.add(nk,nk.target);
const nmoon=new T.PointLight(0x8ab0ff,8,16,1);nmoon.position.set(3.4,7,-5.5);N.add(nmoon);const nc=new T.PointLight(0xffd8a0,0,12,1);N.add(nc);
X.add(leash);
// ---------- helpers per frame
const load=t=>{const st=(a,b,t0,d=.22)=>Math.round(mix(a,b,cl((t-t0)/d)));if(t<A('b1'))return 100;if(t<T30)return 9;if(t<T45)return st(9,30,T30);if(t<T60)return st(30,45,T45);if(t<A('e1'))return st(45,60,T60);if(t<ARM1)return 60;if(t<ARM2)return st(60,72,ARM1);if(t<T90)return st(72,84,ARM2);if(t<T95)return st(84,90,T90);if(t<FULL)return st(90,95,T95);if(t<A('h1'))return 100;return 0};
const meter=(t,t0=0,y=236)=>{const v=load(t),c=colL(v),bump=[T30,T45,T60,ARM1,ARM2,T90,T95,FULL,ZERO].reduce((m,q)=>t>=q&&t<q+.35?Math.max(m,1-(t-q)/.35):m,0);scaled(540,y+70,pop(t,t0,.2)*(1+.09*bump),()=>{const jx=v>=100?(h(Math.floor(t*30))-.5)*10:0;o.save();o.translate(jx,0);rr(120,y,840,146,40,v>=100&&Math.floor(t*6)%2?'rgba(110,10,8,.95)':'rgba(14,9,6,.92)');o.lineWidth=6;o.strokeStyle=c;o.stroke();F(34);tx('ELEVATOR LOAD',160,y+56,'#e9d6b0');F(82);tx(v>=100?'FULL':v+'%',920,y+84,c,'right');rr(160,y+84,480,32,16,'#3a322a');if(v>0){o.save();rr(160,y+84,480,32,16);o.clip();o.fillStyle=c;o.fillRect(160,y+84,480*v/100,32);o.restore()}o.restore()})};
const zAt=(s,x,y,z,ry=0)=>{s.G.visible=true;s.G.position.set(x,y,z);s.G.rotation.set(0,ry,0)};
const walk=(s,t,sp=9,a=.6)=>{const w=Math.sin(t*sp)*a;s.lL.rotation.x=w;s.lR.rotation.x=-w;s.aL.rotation.x=-w*.8;s.aR.rotation.x=w*.8;s.G.position.y+=Math.abs(Math.cos(t*sp))*.1;if(s.pony)s.pony.rotation.z=Math.sin(t*sp)*.25};
const leashOn=(k=1)=>{leash.visible=true;zoe.G.updateMatrixWorld(true);dog.G.updateMatrixWorld(true);const a=zoe.aL.localToWorld(V(0,-1.95,.1)),b=dog.G.localToWorld(V(0,2.0,.7));span(leash,a,b,.09)};
const inCar=(t)=>{zAt(zoe,-1.1,0,-.7,0);dog.G.visible=true;dog.G.position.set(1.35,0,.1);dog.G.rotation.set(0,-.1,0);dog.pose(t,{});zoe.aL.rotation.x=-.35};
const fore=new T.Group();fore.add(bs(1.75,.72,.82,M(0x1fa79a),-.75,0,0,.1),bs(.62,.74,.84,M(0xf0c09a),.4,0,0,.1),bs(.95,.95,.95,M(0x1fa79a),-1.45,.12,-.12,.12));zoe.G.add(fore);fore.position.set(0,1.98,1.22);fore.visible=false;let carried=false;
const armTo=(s,arm,w,k=1)=>{s.G.updateMatrixWorld(true);const v=w.clone();s.G.worldToLocal(v).sub(arm.position);const L=v.length();arm.quaternion.setFromUnitVectors(DN,v.normalize());arm.scale.set(.9,L/1.95,.9)};
const carry=(t,run=1)=>{const w=run;zoe.aL.rotation.set(-.72,-.5,0,'YXZ');zoe.aR.rotation.set(-.5,0,-.03,'YXZ');fore.visible=true;carried=true;dog.G.visible=true;zoe.G.updateMatrixWorld(true);const p=zoe.G.localToWorld(V(.12,1.42,1.2));dog.G.position.copy(p);dog.G.rotation.set(0,zoe.G.rotation.y+Math.PI/2,0);const y=p.y;dog.legs.forEach((l,i)=>l.rotation.set((i<2?-1:1)*1.15+Math.sin(t*14+i)*.08*w,0,0));dog.tail.rotation.set(-.3,0,0);dog.head.rotation.set(-.1,-.9,0);dog.tongue.visible=false;dog.G.position.y=y;leash.visible=false};
// Climber poses in the car. o: {eyes, a1, a2, head 0..1, back}
const climbCar=(t,s={})=>{cr.G.visible=true;X.add(cr.G);const hd=s.head||0,cz=(hz0+hz1)/2;cr.body.visible=cr.neck.visible=true;cr.body.position.set(0,mix(12.2,10.3,hd),cz-.3);cr.body.rotation.set(.3*hd,0,0);
 const hp=V(Math.sin(t*1.3)*.12,mix(11.0,s.hy??7.7,hd),mix(cz+.2,s.hz??.1,hd));cr.head.position.copy(hp);cr.head.rotation.set(s.hx??mix(.9,.22,hd),s.yaw||0,(s.roll||0)+Math.sin(t*1.7)*.05);span(cr.neck,V(0,cr.body.position.y-.2,cz+.4),hp.clone().add(V(0,.4,-.5)),.7);
 const F_=(arm,k,sx,i)=>{const root=V(sx*.8,11.2-hd*.6,cz),grip=V(sx*1.5,HT-.15,mix(cz,hz1,.75)+(i?-1.6:0)),wall=V(sx*3.6,(i?6.6:5.9)+Math.sin(t*2+i)*.05,i?-2.4:.9);if(k<=0){const e=V(sx*1.1,11,cz+.4);arm.set(root,e,V(sx*1.15,HT+.25,grip.z),V(sx*.25,-1,.15),V(0,.15,1))}else{const b=grip.clone().lerp(wall,k);b.y+=Math.sin(k*Math.PI)*.5;const e=root.clone().lerp(b,.5).add(V(sx*.4*k,.9*k+.2,.5*k));e.x=sx*Math.min(3.4,Math.abs(e.x)+.8*k);if(e.y>HT-.4&&Math.abs(e.x)>hx-.3)e.y=HT-.5;arm.set(root.setY(mix(root.y,HT-.2,k)),e,b,V(sx*.15,-1,.25),V(-sx*k,0,1-k*.6))}};
 F_(cr.arms[0],s.a1||0,-1,0);F_(cr.arms[1],s.a2||0,1,0);cr.arms[0].vis(s.grip!==0||s.a1>0);cr.arms[1].vis(s.grip!==0||s.a2>0);const b3=s.a3||0;cr.arms[2].vis(b3>0);cr.arms[3].vis(b3>0);if(b3>0){F_(cr.arms[2],b3,-1,1);F_(cr.arms[3],b3,1,1)}
 cr.face(s.open??(hd>.3));};
const reset=t=>{fore.visible=false;fore.position.set(0,1.98,1.22);carried=false;zoe.aL.scale.set(1,1,1);for(const s of[zoe,bell]){idle(s,t);s.G.visible=false;s.G.scale.setScalar(1)}X.add(zoe.G,bell.G,dog.G,cr.G);zoe.face(natural(t)?'zblink':'zhappy');bell.face('bkind');zoe.pony.rotation.z=Math.sin(t*2)*.05;dog.G.visible=false;dog.pose(t,{});cr.G.visible=false;leash.visible=false;shP.visible=false;lidOpen(0);doorsOpen(0);doors.visible=front.visible=true;car.visible=cor.visible=true;bask.visible=false;cloth.forEach(c=>c.q.visible=false);scon.forEach(s=>s.on(1));
 xh.intensity=1.0;xh.color.set(0xfff0dc);ek.intensity=55;ek.position.set(1.5,8.8,8);ek.target.position.set(0,2.5,-1);eTop.intensity=9;eTop.color.set(0xffe2b0);eRed.intensity=0;fkey.intensity=0;fkey.distance=12;crk.intensity=0;tubeM.color.set(0xfff0cc);car.position.set(0,0,0);setFloor('9');nc.intensity=0;nl.intensity=16;nk.intensity=50;nhm.intensity=1};
const redK=(k,t)=>{const p=.6+.4*Math.sin(t*9);eRed.intensity=14*k*p;eTop.intensity=9*(1-.75*k);xh.intensity=mix(1,.55,k);ek.intensity=mix(55,34,k);tubeM.color.lerpColors(new T.Color(0xfff0cc),new T.Color(0xff5040),k)};
const shake=(t,a)=>{cam.position.x+=a*(h(t*60)-.5);cam.position.y+=a*(h(t*61)-.5)};
const S2=(t,a,b)=>cl((t-a)/(b-a));
window.frame=t=>{let sc=X,blur=0,black=0;const post=[];reset(t);sOut.visible=!(t>=A('h1')&&t<ZERO)||(t>ZERO-.35&&t<ZERO&&h(Math.floor(t*24))>.55);
 const v=load(t),fl=t<A('b1')?4:t<A('c2')?9:t<A('d1')+1?8:t<A('f1')?7:t<A('f2')+1?6:t<FULL?5:4;const sig=[T30,T45,T60].some(q=>t>q-.25&&t<q+.1);setScreen(v,fl,sig?1+Math.floor(t*24):0,Math.floor(t*6)%2);
 if(t<HOOK2){ // HOOK: FULL, and the thing right above them
  const k=t/HOOK2;front.visible=doors.visible=cor.visible=false;inCar(t);zoe.face('zfear');dog.pose(t,{up:.75,wagA:.05,back:.4});lidOpen(1);redK(.6,t);climbCar(t,{head:sm(-1.6,.5,k),a1:1,a2:1,a3:1,hy:mix(7.9,7.1,k),hz:.0,hx:.16,roll:mix(-.1,.14,k),open:1});crk.position.set(0,6.6,4.2);crk.intensity=7;fkey.position.set(0,5,6);fkey.intensity=5;
  look(mix(.5,.1,k),mix(4.2,4.6,k),mix(11.2,9.0,k),0,mix(5.6,5.75,k),-.4,mix(60,58,k),mix(.05,-.03,k));post.push(()=>meter(t,-1));
 }else if(t<A('a2')){ // get out: doors slide, over her shoulder
  const k=S2(t,HOOK2,A('a2'));inCar(t);zoe.G.position.set(-2.0,0,1.6);dog.G.visible=false;redK(.5,t);setFloor('4');doorsOpen(sm(.25,.75,k));ek.position.set(0,9,16);ek.target.position.set(0,3,2);look(mix(1.6,1.0,k),mix(5.6,5.4,k),-3.4,mix(-.3,-.1,k),mix(6.6,6.2,k),3.6,mix(74,66,k),.03);
 }else if(t<A('b1')){ // don't look up
  const k=S2(t,A('a2'),A('b1'));front.visible=doors.visible=cor.visible=false;inCar(t);dog.G.visible=false;zoe.G.position.set(0,.5,-.4);zoe.face(k>.45?'zup':'zfear');lidOpen(1);redK(.45,t);climbCar(t,{head:1,a1:1,a2:1,a3:1,hy:mix(7.2,6.75,k),hz:-.1,hx:.3,roll:mix(.05,-.12,k),open:1});crk.position.set(0,6.2,4);crk.intensity=6;fkey.position.set(-.8,5,5);fkey.intensity=5;
  look(mix(-.3,.1,k),mix(4.7,4.9,k),mix(8.4,7.2,k),0,mix(5.95,5.95,k),0,52,.02);post.push(()=>meter(t,-1));
 }else if(t<A('b2')){
  const c=A('b1')+1.75;setFloor('9');
  if(t<c){const k=S2(t,A('b1'),c);const z=mix(23,16,k);zAt(zoe,-1.0,0,z,Math.PI);walk(zoe,t);zoe.aL.rotation.set(-.5,0,.1);dog.G.visible=true;dog.G.position.set(1.4,0,z-2.4);dog.G.rotation.set(0,Math.PI,0);dog.pose(t,{walk:1,tongue:1,wag:14});leashOn();ek.position.set(2,9.4,4.6);ek.target.position.set(0,2,z);ek.intensity=60;look(mix(2.6,2.0,k),mix(3.4,3.8,k),mix(9.4,5.6,k),0,mix(3.2,3.5,k),z,mix(52,54,k),.02)}
  else{const k=S2(t,c,A('b2'));const z=mix(13.6,11.6,k);zAt(zoe,-1.7,0,z+2.2,Math.PI);walk(zoe,t);dog.G.visible=true;dog.G.position.set(.3,0,z);dog.G.rotation.set(0,Math.PI+.1,0);dog.pose(t,{walk:1,tongue:1,wag:16,tilt:Math.sin(t*4)*.12,yaw:.1});zoe.aL.rotation.set(-.4,0,.1);leashOn();ek.position.set(2,9,3);ek.target.position.set(0,1,z);look(mix(1.4,.9,k),2.7,z-mix(8.4,7.8,k),-.15,mix(2.5,2.5,k),z,mix(46,43,k),-.02)}
 }else if(t<A('c1')){
  const c=A('b2')+1.65;const tm=()=>meter(t,A('b2')-.05);
  if(t<c){const k=S2(t,A('b2'),c);inCar(t);zoe.G.position.set(-1.9,0,1.0);dog.G.visible=false;ek.position.set(0,8.8,-3);ek.target.position.set(0,5,3.6);ek.intensity=30;look(mix(.6,.2,k),mix(6.0,6.6,k),-3.2,0,mix(7.0,7.6,k),3.6,mix(72,64,k))}
  else{const k=S2(t,c,A('c1'));front.visible=doors.visible=cor.visible=false;inCar(t);dog.pose(t,{wag:16,tongue:1,yaw:-.45,up:.2,tilt:.12*Math.sin(t*3)});zoe.head.rotation.y=mix(0,.4,sm(.1,.4,k));zoe.head.rotation.x=.15;leashOn();look(mix(-.4,.4,k),4.6,mix(9.4,8.6,k),.1,2.9,-.3,mix(56,53,k),-.02);post.push(tm)}
 }else if(t<A('c2')){ // thirty
  const k=S2(t,A('c1'),A('c2'));inCar(t);zoe.G.position.set(-1.7,0,.4);dog.pose(t,{wagA:t>T30?.05:.4,yaw:.2});ek.position.set(0,8.8,-3);ek.target.position.set(0,5,3.6);ek.intensity=30;const fk=t>T30-.3&&t<T30+.15&&h(Math.floor(t*24))>.5?.3:1;eTop.intensity*=fk;ek.intensity*=fk;look(mix(.9,.5,k),mix(5.6,6.6,k),-3.2,-.1,mix(6.9,7.7,k),3.6,t>T30?mix(70,63,sm(T30,T30+.3,t)):72,t>T30?.03:0);
 }else if(t<A('c3')){ // nobody else in here: high corner view
  const k=S2(t,A('c2'),A('c3'));inCar(t);zoe.face('zflat');zoe.head.rotation.y=Math.sin(k*5.5)*.7;zoe.head.rotation.x=-.1;dog.pose(t,{wagA:.1,yaw:-.3});front.visible=doors.visible=cor.visible=false;leashOn();look(mix(3.2,2.4,k),mix(8.2,7.7,k),mix(6.6,6.0,k),-.2,2.0,-1.2,mix(66,62,k),mix(-.06,.02,k));post.push(()=>meter(t,-1));
 }else if(t<EYES){ // Biscuit looks up
  const k=S2(t,A('c3'),EYES);front.visible=doors.visible=cor.visible=false;inCar(t);const u=sm(.3,.62,k);dog.pose(t,{wagA:.4*(1-u),up:.72*u,back:.35*u,tilt:.1*u});zoe.face('zflat');leashOn();fkey.position.set(1.4,4,5.4);fkey.intensity=4;look(mix(1.7,1.5,k),mix(3.0,3.4,k),mix(7.4,6.6,k),1.15,mix(1.9,2.2,k),.6,mix(46,44,k),.02);post.push(()=>meter(t,-1));
 }else if(t<A('d1')){ // the hatch: a gap, and two eyes
  const k=S2(t,EYES,A('d1'));inCar(t);zoe.G.visible=dog.G.visible=false;lidOpen(mix(.5,.62,k));climbCar(t,{head:.03,open:0,hx:1.05,grip:0,hz:.3});cr.head.position.x=.8;look(.4,mix(4.0,4.8,k),1.9,.6,HT,-.5,mix(48,42,k),.08);ek.intensity=20;redK(.0,t);
 }else if(t<A('d2')){ // I didn't. I watched the number
  const k=S2(t,A('d1'),A('d2'));front.visible=doors.visible=cor.visible=false;inCar(t);zoe.face('zup');zoe.G.position.x=-.7;zoe.G.position.y=.3;zoe.head.rotation.x=-.06;zoe.head.rotation.z=Math.sin(t*22)*.012;dog.G.position.x=1.6;dog.pose(t,{up:.95,wagA:.04,back:.4});lidOpen(mix(.5,.85,k));climbCar(t,{head:mix(.6,.66,k),open:0,hx:.45,hz:.3,grip:0});crk.position.set(0,7,3);crk.intensity=3;fkey.position.set(-.8,5,5);fkey.intensity=3;look(mix(-.5,-.3,k),mix(3.6,3.4,k),mix(9.2,8.6,k),0,mix(6.0,6.3,k),-.4,mix(60,60,k),.02);post.push(()=>meter(t,-1));
 }else if(t<A('d3')){ // 45
  const k=S2(t,A('d2'),A('d3'));inCar(t);zoe.G.position.set(-1.7,0,.4);dog.pose(t,{up:.9,wagA:.03});ek.position.set(0,8.8,-3);ek.target.position.set(0,5,3.6);ek.intensity=26;look(mix(.4,.1,k),6.4,mix(-3.2,-2.6,k),0,mix(7.9,8.1,k),3.6,mix(68,60,k),mix(-.03,-.05,k));
 }else if(t<A('e1')){ // 60: fingers curl over the edge of the hatch
  const k=S2(t,A('d3'),A('e1'));front.visible=doors.visible=cor.visible=false;inCar(t);zoe.G.position.y=.55;zoe.face('zup');dog.pose(t,{up:1,wagA:.03,back:.4});lidOpen(1);climbCar(t,{head:mix(.6,.68,k),open:0,hx:.4,hz:.4,a1:.16*sm(0,.5,k),a2:.16*sm(.3,.8,k)});crk.position.set(0,7,4);crk.intensity=6;ek.intensity=40;look(mix(.7,.4,k),mix(3.0,3.2,k),mix(9.4,8.8,k),0,mix(6.6,6.8,k),-.4,58,mix(.06,.03,k));post.push(()=>meter(t,-1));
 }else if(t<A('e2')){ // seven: Mrs. Bell
  const c=A('e1')+2.2;setFloor('7');bell.G.visible=true;zAt(bell,.5,0,9.6,Math.PI);bell.aL.rotation.set(-1.05,-.22,0,'YXZ');bell.aR.rotation.set(-1.05,.22,0,'YXZ');laundry(V(.5,2.5,7.8),0,t);
  if(t<c){const k=S2(t,A('e1'),c);inCar(t);zoe.G.visible=dog.G.visible=false;front.visible=true;doorsOpen(sm(.08,.5,k));fkey.position.set(0,6,3);fkey.intensity=9;fkey.distance=14;ek.position.set(-1,8.6,1);ek.target.position.set(.5,3,9);look(mix(.2,.35,k),4.9,mix(-2.6,.2,k),.45,mix(4.3,4.2,k),9.6,mix(56,50,k),0);bell.head.rotation.z=.08*Math.sin(t*3)}
  else{const k=S2(t,c,A('e2'));doorsOpen(1);inCar(t);dog.pose(t,{up:1,wagA:.03,back:.4});zoe.face('zflat');front.visible=true;bell.G.visible=false;bask.visible=false;cloth.forEach(q=>q.q.visible=false);ek.position.set(1,8,12);ek.target.position.set(0,3,-1);lidOpen(1);climbCar(t,{head:.84,open:0,a1:.16,a2:.16});look(mix(.3,.1,k),mix(3.6,3.5,k),mix(12.4,11.6,k),0,mix(5.75,5.7,k),-.5,mix(48,46,k),.0);post.push(()=>meter(t,-1))}
 }else if(t<A('e3')){ // at me... then over my head
  const k=S2(t,A('e2'),A('e3'));const u=sm(A('e2')+1.15,A('e2')+1.7,t);setFloor('7');doorsOpen(1);zAt(bell,.4,0,9.4,Math.PI);bell.aL.rotation.set(-1.05,-.22,0,'YXZ');bell.aR.rotation.set(-1.05,.22,0,'YXZ');laundry(V(.4,2.5,7.6),0,t);bell.face(u>.3?'bup':'bkind');bell.head.rotation.x=-.3*u;front.visible=false;fkey.position.set(.6,5.4,4.6);fkey.intensity=9;ek.position.set(-1,8.6,1);ek.target.position.set(.4,3,9);const z=mix(2.4,3.4,k);look(mix(.7,.5,k),mix(4.9,4.6,k),z,.4,mix(4.3,4.6,k),9.4,mix(48,42,k),.02*u);
 }else if(t<A('e4')){ // drops the basket; behind the doors we see why
  setFloor('7');doorsOpen(1);const k=S2(t,A('e3'),A('e4')),kd=(t-DROP);zAt(bell,1.95,0,9.0,Math.PI+.1);bell.face('bfear');bell.head.rotation.x=-.25;const r=sm(DROP-.05,DROP+.2,t);bell.aL.rotation.set(mix(-1.05,-2.35,r),mix(-.22,-.4,r),0,'YXZ');bell.aR.rotation.set(mix(-1.05,-2.35,r),mix(.22,.4,r),0,'YXZ');laundry(V(1.8,2.5,7.2),kd,t);
  inCar(t);zoe.G.position.x=-1.0;zoe.face(t>DROP+.1?'zfear':'zflat');dog.G.position.x=1.0;dog.pose(t,{up:1,wagA:.03,back:.4});lidOpen(1);climbCar(t,{head:.85,open:1,a1:.45,a2:.45,hy:7.6,hz:.4});crk.position.set(0,6.6,4);crk.intensity=7;ek.position.set(-2,8.5,10);ek.target.position.set(0,3,-1);look(mix(-1.7,-1.3,k),mix(2.7,2.9,k),mix(19.6,17.6,k),mix(.75,.7,k),mix(4.8,4.9,k),4,mix(46,45,k),.02);
 }else if(t<A('f1')){ // the doors close
  const k=S2(t,A('e4'),A('f1'));setFloor('7');const d=1-sm(SHUT-1.0,SHUT,t);doorsOpen(d);inCar(t);zoe.G.position.set(-.2,0,.4);zoe.face('zside');zoe.head.rotation.y=Math.sin(t*2.6)*.18;dog.G.position.set(1.7,0,.4);dog.pose(t,{up:1,wagA:.03,back:.4});laundry(V(2.1,2.5,8.2),3,t);zAt(bell,2.9,0,9.4,Math.PI+.2);bell.aR.rotation.set(-1.7,0,0);bell.face('bfear');lidOpen(1);climbCar(t,{head:.85,a1:.5,a2:.5,open:1,hy:7.6});ek.position.set(-1,8.5,11);ek.target.position.set(0,3,-1);if(t<SHUT+.22){const k2=S2(t,A('e4'),SHUT+.22);look(mix(-.7,-.4,k2),mix(3.0,3.2,k2),mix(13.4,11.8,k2),mix(.2,0,k2),mix(4.7,4.9,k2),2,mix(48,46,k2),.02);if(t>SHUT)shake(t,.14)}else{const k2=S2(t,SHUT+.22,A('f1'));zAt(bell,.6,0,mix(11.4,10.9,sm(0,.4,k2)),Math.PI);bell.aR.rotation.set(-1.5,.15,0,'YXZ');bell.aL.rotation.set(-.3,0,.1);bell.head.rotation.x=0;bell.head.rotation.z=.06;laundry(V(.6,2.5,9.6),3,t);fkey.position.set(0,6,5);fkey.intensity=6;ek.position.set(-1,9,5);ek.target.position.set(.5,3,11);look(mix(.9,.6,k2),mix(4.6,4.7,k2),mix(4.6,5.2,k2),.5,mix(3.9,4.1,k2),11,mix(58,52,k2),.02)}
 }else if(t<A('f2')){ // the shadow (seen from above)
  const k=S2(t,A('f1'),A('f2'));front.visible=doors.visible=cor.visible=false;inCar(t);zoe.G.position.set(-1.3,0,-2.2);zoe.head.rotation.x=.35;zoe.face('zdown');dog.G.position.set(2.3,0,-1.7);dog.pose(t,{up:.9,wagA:.02,back:.4});shadow(sm(0,.4,k)*1.15,sm(.12,.75,k),sm(.55,1.1,k)*.9,t);ek.castShadow=false;ek.position.set(0,9,4);fkey.position.set(-.5,4.5,4);fkey.intensity=4;look(mix(.5,.3,k),mix(8.8,8.4,k),mix(8.0,7.4,k),0,mix(1.7,1.6,k),-.6,mix(60,57,k),mix(-.05,.03,k));
 }else if(t<A('g1')){ // climbing in: one arm, then the other
  const c=ARM2-.12;front.visible=doors.visible=cor.visible=false;inCar(t);zoe.face(t<ARM1+.2?'zdown':'zside');zoe.head.rotation.x=.05;dog.pose(t,{up:.95,wagA:.02,back:.5});lidOpen(1);const a1=sm(ARM1-.3,ARM1+.05,t),a2=sm(ARM2-.3,ARM2+.05,t);climbCar(t,{head:mix(.72,.92,sm(ARM1,A('g1'),t)),open:1,a1:mix(.5,1,a1),a2:mix(.5,1,a2),hx:.3,hy:7.7});crk.position.set(0,6.8,4);crk.intensity=6;fkey.position.set(-.8,5,5.4);fkey.intensity=3;ek.intensity=36;
  if(t<c){const k=S2(t,A('f2'),c);look(mix(.9,.6,k),mix(3.2,3.4,k),mix(10.4,9.8,k),-.1,6.0,-.3,mix(58,56,k),.05)}else{const k=S2(t,c,A('g1'));look(mix(-.8,-.4,k),mix(3.2,3.4,k),mix(10.0,9.2,k),.0,6.1,-.3,mix(58,56,k),-.05)}
  if((t>ARM1&&t<ARM1+.22)||(t>ARM2&&t<ARM2+.22))shake(t,.16);post.push(()=>meter(t,-1));
 }else if(t<A('g2')){ // ninety, ninety-five: right behind her
  const k=S2(t,A('g1'),A('g2'));front.visible=doors.visible=cor.visible=false;inCar(t);dog.G.visible=false;zoe.G.position.set(-.2,.6,-.2);zoe.face('zside');zoe.head.rotation.z=Math.sin(t*26)*.015;lidOpen(1);redK(.25,t);climbCar(t,{head:1,a1:1,a2:1,a3:sm(0,.4,k),hy:mix(7.5,6.9,k),hz:mix(-.4,0,k),hx:.32,yaw:0,roll:mix(.2,-.05,k),open:1});crk.position.set(0,6.4,4.4);crk.intensity=6;fkey.position.set(-.8,5,5);fkey.intensity=4;look(mix(.9,.5,k),mix(4.6,4.6,k),mix(8.8,7.6,k),-.05,mix(6.15,6.05,k),-.1,mix(54,52,k),mix(.06,.02,k));post.push(()=>meter(t,-1));
 }else if(t<A('g3')){ // FULL
  const k=S2(t,A('g2'),A('g3'));inCar(t);zoe.G.position.set(-1.6,0,.6);dog.G.visible=false;redK(.8,t);ek.position.set(0,8.8,-3);ek.target.position.set(0,5,3.6);ek.intensity=16;look(mix(.4,0,k),6.4,mix(-3.3,-2.4,k),0,mix(7.7,8.1,k),3.6,mix(72,62,k),mix(.05,-.02,k));if(t<FULL+.35)shake(t,.22);
 }else if(t<A('h1')){ // run!
  const c=A('g3')+1.45;setFloor('4');redK(.5,t);
  if(t<c){const k=S2(t,A('g3'),c);doorsOpen(sm(0,.32,k));const r=sm(.35,.95,k);inCar(t);zoe.G.position.set(-.9,0,0);dog.G.position.set(1.15,0,.5);dog.pose(t,{up:.9*(1-r),wagA:.03,back:.4,yaw:-.5*r});zoe.face('zfear');zoe.G.rotation.y=.5*r;zoe.G.rotation.x=.42*r;zoe.head.rotation.x=-.2*r;zoe.aL.rotation.set(mix(-.35,-1.1,r),0,.1);zoe.aR.rotation.set(mix(0,-1.1,r),0,.25*r);lidOpen(1);climbCar(t,{head:1,a1:1,a2:1,a3:1,hy:7.2,hz:mix(0,1.0,k),open:1});crk.position.set(0,6.4,4);crk.intensity=6;ek.position.set(1,8.6,14);ek.target.position.set(0,3,0);ek.intensity=50;look(mix(.9,.5,k),mix(4.0,4.2,k),mix(14.0,12.6,k),0,mix(4.5,4.6,k),0,mix(48,50,k),.03);if(k>.3)shake(t,.06)}
  else{const k=S2(t,c,A('h1'));const z=mix(9,24,k);doorsOpen(1);zAt(zoe,-.2+Math.sin(t*3)*.2,0,z,0);zoe.face('zfear');walk(zoe,t,15,.95);carry(t);ek.position.set(1.5,9.2,z+9);ek.target.position.set(0,3,z);ek.intensity=60;look(mix(1.7,-1.3,k),mix(2.8,3.6,k),z+mix(8.6,7.6,k),-.1,3.6,z,mix(63,60,k),mix(-.06,.05,k));shake(t,.09)}
 }else if(t<A('h2')){ // halfway: she stops and looks back
  const k=S2(t,A('h1'),A('h2'));setFloor('4');doorsOpen(1);const z=mix(24,26,sm(0,.4,k));const b=sm(.42,.72,k);zAt(zoe,-.8,0,z,mix(0,.7,b));zoe.face(b>.3?'zside':'zfear');zoe.head.rotation.y=mix(0,.4,b);walk(zoe,t,13,.7*(1-sm(.2,.45,k)));carry(t);ek.position.set(3.4,9.2,33);ek.target.position.set(0,3,z);ek.intensity=60;look(mix(1.6,2.2,k),mix(4.2,4.6,k),z+mix(9,7.4,k),mix(-.2,.2,k),4.0,z-1,mix(54,52,k),.02);
 }else if(t<A('h3')){ // empty. We made it.
  const c=A('h2')+1.3;setFloor('4');doorsOpen(1);front.visible=true;
  if(t<c){const k=S2(t,A('h2'),c);ek.position.set(0,8,13);ek.target.position.set(0,2,-2);look(mix(1.0,.3,k),4.0,mix(21,15.5,k),0,mix(4.2,4.3,k),2,mix(44,42,k),0)}
  else{const k=S2(t,c,A('h3'));zAt(zoe,-.2,0,26,Math.PI);zoe.face('zrelief');carry(t);dog.head.rotation.set(-.1,-.9,0);zoe.head.rotation.x=.1*sm(.2,.6,k);ek.position.set(-1.5,9.2,17);ek.target.position.set(0,3,26);ek.intensity=55;look(mix(.4,.1,k),4.6,mix(16.6,17.4,k),-.55,mix(3.7,3.8,k),26,mix(50,47,k),0)}
 }else if(t<A('h4')){ // the screen: 0%
  const k=S2(t,A('h3'),A('h4'));setFloor('4');doorsOpen(1);ek.position.set(0,8,15);ek.target.position.set(0,5,3);const u=sm(A('h3')+.1,A('h3')+.95,t),z=t>=ZERO?1:0;look(mix(.4,0,u),mix(4.0,6.4,u),z?mix(12.4,11.6,k):mix(13,12.4,u),0,mix(3.4,8.4,u),4.2,mix(48,60,u)-z*3,z?.02:0);if(z&&t<ZERO+.35)shake(t,.18);
 }else if(t<A('i1')){ // it got out when we did
  setFloor('4');doorsOpen(1);
  if(t<OUT){const k=S2(t,A('h4'),OUT);zAt(zoe,-.2,0,26,Math.PI);zoe.face(k<.5?'zflat':'zside');carry(t);dog.head.rotation.set(-.1-.5*sm(.45,.75,k),-.9,0);dog.G.position.y-=.4;dog.G.position.x-=.35;fore.position.y=1.58;fore.position.x=.25;ek.position.set(-1.5,9.2,17);ek.target.position.set(0,3,26);ek.intensity=mix(55,40,k);look(mix(-1.8,-1.5,k),4.4,mix(16.8,17.4,k),-.85,mix(3.9,4.1,k),26,mix(54,52,k),mix(0,.03,k))}
  else{const u=t-OUT,k=S2(t,OUT,A('i1'));scon.forEach((s,i)=>s.on(u>.05+i*.33?.04:1));zAt(zoe,-1.0,0,25,0);zoe.head.rotation.y=0;zoe.face('zfear');carry(t);dog.head.rotation.set(-.6,-.9,0);dog.G.position.y-=.5;dog.G.position.x+=.5;fore.position.y=1.48;fore.position.x=.35;ek.position.set(2,7,36);ek.target.position.set(0,3,25);ek.intensity=34;xh.intensity=mix(1,.45,k);
   cr.G.visible=true;cr.body.visible=cr.neck.visible=false;const rz=mix(14.5,22.6,k);cr.arms.forEach((a,i)=>{const sx=i%2?1:-1,z=rz+(i>1?-2.6:0)+Math.sin(t*9+i*1.6)*.9;a.vis(true);a.set(V(sx*.6,10.2,rz-1.6),V(sx*2.4,9.2,rz-.5),V(sx*2.5+Math.sin(t*6+i)*.2,9.9,z+1.6),V(0,-.05,1),V(0,-1,0))});{const hz=rz+.4;cr.head.position.set(1.25+Math.sin(t*5)*.12,9.0,hz);cr.head.rotation.set(.42,-.05,mix(.1,.32,sm(A('h5'),A('h5')+.5,t)));cr.face(t>A('h5')-.05);cr.neck.visible=true;span(cr.neck,V(.4,9.9,rz-1.4),V(1.2,9.2,hz-.5),.7)}cr.body.visible=true;cr.body.position.set(0,10,rz-1.8);cr.body.rotation.set(0,0,0);crk.position.set(0,7,rz+4);crk.intensity=13;
   look(mix(1.5,1.2,k),mix(2.2,2.0,k),mix(33.2,32.4,k),0,mix(5.0,5.5,k),24,mix(58,60,k),.04)}
 }else{ // HOME
  sc=N;N.add(zoe.G,dog.G,cr.G);const d1=1.75,c1=A('i1')+d1,c2=c1+1.35;
  if(t<c1){const k=S2(t,A('i1'),c1);const b=sm(.5,.62,k);ndoor.bolt.position.x=mix(-.9,-1.75,b);zAt(zoe,5.0,0,2.3,Math.PI/2);zoe.face('zside');zoe.head.rotation.y=.75;zoe.G.position.x-=.12*sm(.45,.5,k)*(1-sm(.6,.7,k));armTo(zoe,zoe.aL,V(7.35,4.5,mix(1.1,.25,b)));dog.G.visible=true;dog.G.position.set(3.9,0,.9);dog.G.rotation.set(0,Math.PI-.1,0);dog.pose(t,{up:.85,wagA:.03,back:.3});nk.position.set(5.6,8.6,-7);nk.target.position.set(5,3,2.5);look(mix(4.2,4.5,k),mix(6.6,6.7,k),mix(-6.6,-6.0,k),mix(5.9,6.2,k),3.6,1.4,mix(54,51,k),.02)}
  else if(t<c2){const k=S2(t,c1,c2);const u=sm(.12,.4,k);cDoor.forEach(q=>q.p.rotation.y=q.s*1.9*u);zAt(zoe,-2.4,0,4.9,-Math.PI/2);zoe.aL.rotation.set(-1.0*(1-u),0,.15);zoe.aR.rotation.set(-1.0*(1-u),0,-.15);zoe.head.rotation.y=-.5*sm(.5,.9,k);dog.G.visible=false;nc.position.set(-3.6,5.6,4.4);nc.intensity=8;nk.position.set(5,8.6,6);nk.target.position.set(-6,4,4.4);look(mix(3.4,2.8,k),mix(5.4,5.2,k),mix(.6,1.0,k),-5,4.0,4.0,mix(54,50,k),-.02)}
  else if(t<A('i2')){const k=S2(t,c2,A('i2'));const u=sm(0,.22,k);zAt(zoe,mix(-1.7,-2.75,u),.6,6.1,Math.PI);zoe.G.rotation.x=1.5;zoe.head.rotation.order='YXZ';zoe.head.rotation.set(-1.3,Math.sin(k*5)*.25,.12);zoe.face('zside');zoe.aL.rotation.set(-2.5,0,.35);zoe.aR.rotation.set(-2.5,0,-.35);nc.position.set(-2.8,1.6,-1.4);nc.intensity=6;dog.G.visible=true;dog.G.position.set(.5,0,4.0);dog.G.rotation.set(0,Math.PI+.2,0);dog.pose(t,{up:.9,wagA:.03,back:.3});nk.position.set(2,4,-1);nk.target.position.set(-3,1,4);nk.intensity=22;look(mix(-2.7,-2.3,k),.95,mix(-6.2,-5.4,k),-2.5,1.0,2.6,mix(48,46,k),.03)}
  else{ // Biscuit is still looking up... and so do we
   const u=t-A('i2'),e=sm(REV-.55,REV+.02,t);zoe.G.visible=true;zAt(zoe,-2.1,1.85,-1.45,.25);zoe.lL.rotation.x=zoe.lR.rotation.x=-1.57;zoe.face(t>REV-.5?'zup':'zflat');zoe.aR.rotation.set(-.5,0,-.1);zoe.aL.rotation.set(-.7,0,-.25);dog.G.visible=true;dog.G.position.set(.7,0,1.6);dog.G.rotation.set(0,-.1,0);dog.pose(t,{up:1.0,wagA:.02,back:.4});
   cr.G.visible=true;cr.body.visible=true;cr.neck.visible=true;const jx=Math.sin(t*1.8)*.05;cr.body.position.set(-.6,9.45,-2.2);cr.body.rotation.set(0,0,0);const g=t>=REV+.0;const hp=V(-.6+jx,mix(8.7,8.1,sm(REV,FIN,t)),mix(.2,.9,sm(REV,FIN,t)));cr.head.position.copy(hp);cr.head.rotation.set(.35,.1,mix(0,.3,sm(REV+.2,REV+.7,t)));span(cr.neck,V(-.6,9.3,-1),hp.clone().add(V(0,.3,-.5)),.7);cr.face(g);cr.arms.forEach((a,i)=>{const sx=i%2?1:-1,f=i<2;a.vis(true);const w=Math.sin(t*2+i)*.05;a.set(V(-.6+sx*.8,9.4,f?-1.2:-3.2),V(-.6+sx*2.6,8.5,f?-.4:-4.0),V(-.6+sx*(f?3.3:3.9)+w,9.85,f?1.7:-5.6),V(sx*.3,0,f?1:-1),V(0,-1,0))});nc.position.set(.5,6.4,4.5);nc.intensity=mix(0,9,e);nk.intensity=50;nk.position.set(4,8,8);nk.target.position.set(-1,3,-1);
   const p=sm(0,1.0,u/1.2);look(mix(1.4,.6,e)-.2*p,mix(4.2,5.0,e),mix(9.4,7.6,e)-.4*p-sm(REV,FIN+.6,t)*.7,mix(-.4,-.6,e),mix(3.3,6.9,e),mix(-.4,-.4,e),mix(52,56,e),mix(0,.04,e));if(t>REV&&t<REV+.4)shake(t,.16);if(t>FIN-.1)post.push(()=>{dark(.4*sm(FIN-.1,FIN+.3,t));[['DID YOU LOOK UP?',84,'#ffd21a',1330],['FOLLOW FOR MORE',56,'#fff',1425]].forEach(([q,z,c,y],i)=>scaled(540,y-30,pop(t,FIN+.1+i*.25),()=>{F(z);o.textAlign='center';o.lineJoin='round';o.lineWidth=22;o.strokeStyle='#000';o.strokeText(q,540,y);tx(q,540,y,c,'center')}))})}
 }
if(sc===X&&zoe.G.visible&&dog.G.visible&&!carried)leashOn(); extF.visible=!cor.visible;const travel=(t>A('b2')&&t<A('e1'))||(t>SHUT&&t<A('g3'));if(sc===X&&travel){cam.position.y+=Math.sin(t*11)*.012;cam.position.x+=Math.sin(t*7)*.01}
