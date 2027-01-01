// When the Clock Says 11:60, Don't Move. New set: a New Year's Eve rooftop over a city with a giant clock. New looks: Ruby, Gus, Uncle Ray, party guests, the balloon-headed thing. New overlay: a clock that passes 11:59:59.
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
const chunkAt=(id,t)=>{const l=at[id],ws=l.cap.split(' ');const ch=[];let c=[];for(const w of ws){if(w=='|'){if(c.length)ch.push(c);c=[];continue}if(c.length&&(c.length>=3||[...c,w].join(' ').length>15)){ch.push(c);c=[]}c.push(w)}ch.push(c);const tot=ws.join('').length+ws.length;let q=l.t,ci=-1,st=l.t;const starts=[];ch.forEach((c,i)=>{starts.push(q);c.forEach(w=>{q+=(w.length+1)/tot*l.d})});starts.forEach((s,i)=>{if(t>=s-.04){ci=i;st=s}});return[ci,st,starts]};
// ---------- timing
const FZ=A('d1'),CH=A('g1'),C61=chunkAt('h3',0)[2][1]??(A('h3')+.9);
const FLASH=[CH];const END={t:999,lines:[]};window.TOTAL=TL.total;R.toneMappingExposure=1.25;cam.near=.2;cam.far=260;
const p2=n=>String(Math.floor(n)).padStart(2,'0');
const clk=t=>{if(t<A('b1')-.05)return['11:60',p2(7+t*1.5),'DON\'T MOVE',1];if(t<A('b2')-.05)return['11:59',p2(Math.min(59,57+(t-A('b1'))*1.1)),'LAST YEAR',0];
 if(t<A('b3')-.05)return['11:60',p2((t-A('b2'))*3),'LAST YEAR',1];if(t<A('c1')-.05)return['12:00',p2((t-A('b3'))),'LAST YEAR',0];
 if(t<A('n3'))return['11:59',p2(57-Math.ceil(A('n3')-t)),'THIS YEAR',0];if(t<A('n2'))return['11:59','57','THIS YEAR',0];if(t<A('n1'))return['11:59','58','THIS YEAR',0];if(t<FZ)return['11:59','59','THIS YEAR',0];
 if(t<C61)return['11:60',p2(Math.min(59,(t-FZ)*60/(C61-FZ))),t>CH&&t<A('h1')-.05?'HAPPY NEW YEAR':'DON\'T MOVE',1];return['11:61',p2((t-C61)*1.5),'DON\'T MOVE',1]};
// ---------- faces
FB('yay',g=>{for(const x of[170,342])mouth(g,[x-32,236,x,200,x+32,236],14);g.fillStyle='#3b1512';g.strokeStyle='#17110f';g.lineWidth=11;g.beginPath();g.moveTo(182,322);g.lineTo(330,322);g.quadraticCurveTo(330,440,256,442);g.quadraticCurveTo(182,440,182,322);g.closePath();g.fill();g.stroke();g.fillStyle='#fff';g.fillRect(192,328,128,18)});
FB('yayopen',g=>{eyeW(g,170,216,46,20);eyeW(g,342,216,46,20);g.fillStyle='#3b1512';g.strokeStyle='#17110f';g.lineWidth=11;g.beginPath();g.moveTo(182,322);g.lineTo(330,322);g.quadraticCurveTo(330,440,256,442);g.quadraticCurveTo(182,440,182,322);g.closePath();g.fill();g.stroke();g.fillStyle='#fff';g.fillRect(192,328,128,18)});
FB('relief',g=>{eyeD(g,170,222);eyeD(g,342,222);brow(g,124,138,196,122);brow(g,388,138,316,122);g.fillStyle='#fff';g.strokeStyle='#17110f';g.lineWidth=11;g.beginPath();g.moveTo(186,340);g.lineTo(326,340);g.quadraticCurveTo(256,436,186,340);g.closePath();g.fill();g.stroke()});
const held=(dx,dy,tear)=>g=>{eyeW(g,170,222,54,16,dx,dy);eyeW(g,342,222,54,16,dx,dy);brow(g,106,126,184,96);brow(g,406,126,328,96);mouth(g,[214,378,256,372,298,378],15);if(tear){g.fillStyle='#8fd8ff';for(const x of[140,372]){g.beginPath();g.ellipse(x,296,11,20,0,0,7);g.fill()}}};
FB('held',held(0,0));FB('heldL',held(26,4));FB('heldR',held(-26,4));FB('heldU',held(0,-26));FB('heldT',held(0,0,1));FB('heldD',held(24,18));FB('heldUL',held(20,-18));
FB('sniff',g=>{eyeW(g,170,228,52,20,10,-10);eyeW(g,342,228,52,20,10,-10);brow(g,106,142,184,104);brow(g,406,142,328,104);g.strokeStyle='#17110f';g.lineWidth=14;g.beginPath();g.moveTo(198,384);for(let i=0;i<5;i++)g.quadraticCurveTo(210+i*24,384+(i%2?16:-16),222+i*24,384);g.stroke();g.fillStyle='#8fd8ff';for(const x of[132,380]){g.beginPath();g.ellipse(x,306,13,24,0,0,7);g.fill()}});
FB('hblink',g=>{for(const x of[170,342])mouth(g,[x-34,232,x,240,x+34,232],13);brow(g,106,126,184,96);brow(g,406,126,328,96);mouth(g,[214,378,256,372,298,378],15)});FB('wblink',g=>{for(const x of[170,342])mouth(g,[x-28,228,x,242,x+28,228],12);brow(g,124,150,196,124);brow(g,388,150,316,124);mouth(g,[206,372,256,350,306,372])});
faces.bal=ctex(768,768,g=>{g.lineCap='round';g.lineJoin='round';for(const sx of[-1,1]){const x=384+sx*150;g.fillStyle='#12030c';g.beginPath();g.ellipse(x,268,84,120,sx*-.12,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x-sx*14,286,19,0,7);g.fill();g.strokeStyle='#12030c';g.lineWidth=18;g.beginPath();g.moveTo(x-sx*90,140);g.quadraticCurveTo(x,90,x+sx*96,166);g.stroke()}
 g.beginPath();g.moveTo(110,440);g.quadraticCurveTo(384,560,658,440);g.quadraticCurveTo(620,690,384,700);g.quadraticCurveTo(148,690,110,440);g.closePath();g.fillStyle='#12030c';g.fill();g.save();g.clip();g.fillStyle='#fff6e0';for(let i=0;i<11;i++){const x=134+i*50,b=Math.sin(i/10*Math.PI);g.beginPath();g.roundRect(x-22,430+b*50,44,66,10);g.fill();g.beginPath();g.roundRect(x-20,620+b*34-30,40,90,10);g.fill()}g.restore();g.beginPath();g.moveTo(110,440);g.quadraticCurveTo(384,560,658,440);g.quadraticCurveTo(620,690,384,700);g.quadraticCurveTo(148,690,110,440);g.closePath();g.strokeStyle='#12030c';g.lineWidth=16;g.stroke()});
// ---------- people
const hatT={};const yearHat=(s,y,c,ink,sc_=1)=>{const T_=hatT[y+c]??=ctex(512,200,g=>{g.fillStyle=c;g.fillRect(0,0,512,200);g.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<9;i++)g.fillRect(i*60+8,6,18,10);g.strokeStyle=ink;g.lineWidth=12;g.strokeRect(8,8,496,184);g.fillStyle=ink;g.font='900 168px Montserrat';g.textAlign='center';g.textBaseline='middle';g.fillText(y,256,108)});
 const g=new T.Group();g.position.y=1.66;const m=M(c);g.add(bs(1.72,.4,1.66,m,0,0,0,.04));const pm=new T.MeshLambertMaterial({map:T_,emissive:0xffffff,emissiveMap:T_,emissiveIntensity:.25});const q=bs(2.0,.8,.1,m,0,.2,.88,.03);g.add(q);const f=new T.Mesh(new T.PlaneGeometry(1.94,.76),pm);f.position.set(0,.2,.94);g.add(f);for(let i=-1;i<=1;i++){const b=bs(.3,.3,.08,m,i*.6,.62,.88,.02);b.rotation.z=.785;g.add(b)}s.head.add(g);return g};
const GOLD='#ffc62e',INK='#3a1450',RED='#e8402a';
const hairShort=(s,c)=>put3(s,c,[[1.62,.5,1.54,0,1.3,-.03,0,.14],[1.6,.8,.3,0,1.0,-.67],[.2,.5,1,.78,1.15,-.2],[.2,.5,1,-.78,1.15,-.2]]);
const hairLong=(s,c)=>put3(s,c,[[1.66,.44,1.58,0,1.36,-.03,0,.16],[1.7,1.7,.36,0,.6,-.7],[.26,1.3,1.1,.82,.7,-.2],[.26,1.3,1.1,-.82,.7,-.2],[1.5,.26,.26,0,1.28,.7,0,.08]]);
const mkRuby=()=>{const s=avatar({kind:'bare',skin:0xc98a5e,top:0xd8266e,pant:0x23284a,shoe:0xffffff});hairShort(s,0x17110f);put3(s,0x17110f,[[.62,.62,.62,0,1.2,-1.0,0,.14],[.42,1.5,.42,0,.3,-1.25,0,.14],[.5,.3,.26,-.45,1.24,.72,.15],[.5,.3,.26,.1,1.26,.72,-.1],[.36,.3,.26,.56,1.2,.7,-.3]]);put3(s,0x35d0c0,[[.66,.2,.66,0,.98,-1.0,0,.05]]);
 s.G.add(bs(.14,1.9,.06,M(0xf4f4f4),0,3,.52,.02),bs(2.04,.26,1.04,M(0x23284a),0,2.1,0,.04));const w=M(0xf4f4f4);for(const a of[s.aL,s.aR])a.add(bs(.95,.2,.95,w,0,-.75,0,.03));yearHat(s,'2027',GOLD,INK);return s};
const mkGus=()=>{const s=avatar({kind:'bare',skin:0xc98a5e,top:0xf08a24,pant:0x3f6a4a,shoe:0x8a3a2a});hairShort(s,0x2a1a12);put3(s,0x2a1a12,[[.5,.34,.28,-.4,1.24,.72,.3],[.5,.34,.28,.12,1.26,.72,-.2],[.36,.3,.28,.54,1.22,.7,-.4]]);
 const st=M(0xffe27a);const a=bs(.62,.62,.05,st,0,3.05,.53,.02),b=bs(.62,.62,.05,st,0,3.05,.535,.02);b.rotation.z=.785;s.G.add(a,b);s.G.add(bs(1.3,.34,1.12,M(0x2f8fd0),0,3.95,0,.1),bs(.4,1.0,.16,M(0x2f8fd0),-.5,3.5,.6,.06));yearHat(s,'2027',GOLD,INK);return s};
const mkRay=()=>{const s=avatar({kind:'bare',skin:0xf0b48c,top:0x2fa8c8,pant:0xe8dcc0,shoe:0x6a4020});put3(s,0x8a4a20,[[.2,.6,.9,.78,.95,-.2],[.2,.6,.9,-.78,.95,-.2],[1.5,.5,.24,0,.85,-.66],[.9,.2,.18,0,.5,.78,0,.08],[.22,.34,.18,-.46,.36,.78,0,.06],[.22,.34,.18,.46,.36,.78,0,.06]]);
 const f=[0xffe060,0xff6a8a,0xffffff];for(let i=0;i<11;i++){const q=bs(.3,.3,.04,M(f[i%3]),-.78+(i%4)*.52,2.25+Math.floor(i/4)*.66+(i%2)*.12,.52,.01);q.rotation.z=i;s.G.add(q)}s.G.add(bs(.1,1.9,.05,M(0x1f7890),0,3,.53,.01));yearHat(s,'2026',RED,'#ffffff');return s};
const mkG=(sk,top,pant,hair,long,ex)=>()=>{const s=avatar({kind:'bare',skin:sk,top,pant,shoe:0x222222});(long?hairLong:hairShort)(s,hair);ex&&ex(s);s.hat=yearHat(s,'2027',GOLD,INK);return s};
const ruby=mkRuby(),gus=mkGus(),ray=mkRay();
const mom=mkG(0xc98a5e,0xf2c81e,0xf2c81e,0x2a1710,1,s=>s.G.add(bs(2.3,.9,1.3,M(0xf2c81e),0,1.8,0,.1)))(),dad=mkG(0xb87848,0x2f7a4a,0x3a3a48,0x120e0c,0,s=>put3(s,0x120e0c,[[1.5,.36,.2,0,.16,.68,0,.08],[.2,.6,.5,.76,.45,.4],[.2,.6,.5,-.76,.45,.4]]))();
const gA=mkG(0x7a4a2e,0x7a4ad0,0x26263a,0x120c0a,1)(),gB=mkG(0xf4cfae,0x3a7ae0,0x40404a,0xe8c050,0)(),gC=mkG(0xf0c8a8,0xb83a5a,0x5a3a4a,0xd8d4cc,1)(),gD=mkG(0xe8b894,0x20a090,0x33333f,0xb8481c,0)();
const crew=[mom,dad,gA,gB,gC,gD],CPOS=[[4.4,3],[-4.9,3.4],[-1.5,5.6],[2.3,6.4],[7,6.2],[-7.4,7]];
// last-year hats on the same people for the flashback
crew.concat([ruby,gus]).forEach(s=>{const h7=s.head.children[s.head.children.length-1];s.h7=h7;s.h6=yearHat(s,'2026',RED,'#ffffff');s.h6.visible=false});
// the thing with a balloon for a head
const mkBal=()=>{const s=avatar({kind:'bare',skin:0xf4f4f4,top:0x1c1828,pant:0x1c1828,shoe:0x0c0a10});s.head.children.forEach(q=>q.visible=false);s.aL.scale.set(.72,1.5,.72);s.aR.scale.set(.72,1.5,.72);
 s.G.add(bs(.9,1.7,.06,M(0xf0ecf4),0,3.1,.5,.02),bs(.34,.34,.12,M(0xffc62e),-.24,3.78,.56,.05),bs(.34,.34,.12,M(0xffc62e),.24,3.78,.56,.05),bs(.16,.2,.14,M(0xffc62e),0,3.78,.57,.03));for(const y of[3.3,2.8,2.4])s.G.add(bs(.12,.12,.06,M(0x1c1828),0,y,.55,.03));
 const bh=s.bh=new T.Group();s.G.add(bh);const bm=new T.MeshPhongMaterial({color:0xff3d9a,specular:0x554050,shininess:60,emissive:0x5a0a30,emissiveIntensity:.55});const sp=new T.Mesh(new T.SphereGeometry(1.5,40,30),bm);sp.scale.set(1,1.14,1);sp.castShadow=true;bh.add(sp);
 const fm=new T.MeshBasicMaterial({map:faces.bal,transparent:true,polygonOffset:true,polygonOffsetFactor:-3});const fa=new T.Mesh(new T.SphereGeometry(1.515,40,30,Math.PI/2-.95,1.9,Math.PI/2-.9,1.8),fm);fa.scale.set(1,1.14,1);bh.add(fa);s.fa=fa;
 const kn=new T.Mesh(new T.ConeGeometry(.24,.34,10),bm);kn.position.y=-1.82;bh.add(kn);const gl=new T.Mesh(new T.SphereGeometry(.24,12,10),BM(0xffffff,{transparent:true,opacity:.75}));gl.scale.set(.8,1.4,.4);gl.position.set(-.72,1.05,.9);bh.add(gl);
 const cone=s.cone=new T.Mesh(new T.ConeGeometry(.55,1.3,18),M(0x35d0c0));cone.position.set(.45,2.15,0);cone.rotation.z=-.28;bh.add(cone);const pom=bs(.3,.3,.3,M(0xffe27a),.66,2.85,0,.12);bh.add(pom);
 const st=s.str=bs(.06,1,.06,M(0xffffff),0,0,0,0);s.G.add(st);
 const ht=ctex(256,64,g=>{for(let i=0;i<8;i++){g.fillStyle=i%2?'#ffc62e':'#35d0c0';g.fillRect(i*32,0,32,64)}});ht.wrapS=T.RepeatWrapping;
 const hn=s.hn=new T.Group();hn.position.set(0,-.72,1.42);bh.add(hn);const hm=M(0xffffff,{map:ht});const tb=s.tb=new T.Mesh(new T.CylinderGeometry(.16,.16,1,14).rotateX(Math.PI/2).translate(0,0,.5),hm);hn.add(tb);const mp_=new T.Mesh(new T.CylinderGeometry(.2,.14,.4,12).rotateX(Math.PI/2),M(0xffffff));hn.add(mp_);const rl=s.rl=new T.Mesh(new T.CylinderGeometry(.5,.5,.34,18).rotateZ(Math.PI/2),hm);hn.add(rl);
 s.horn=(k,L=3.2)=>{const l=mix(.3,L,k);tb.scale.set(1,1,l);const r=mix(1,.3,k);rl.scale.set(1,r,r);rl.position.set(0,-.1,l+.2*r)};s.horn(0);
 s.ball=(t,lift=0,yaw=0,tilt=0)=>{const x=Math.sin(t*1.3)*.12,y=4.05+2.35+lift+Math.sin(t*2.1)*.08;bh.position.set(x,y,0);bh.rotation.set(tilt,yaw,Math.sin(t*1.7)*.07,'YXZ');span(st,V(0,4,0),V(x,y-1.9,0),.06)};return s};
const bal=mkBal();
const walk=(s,t,k=1,f=9)=>{const w=Math.sin(t*f)*.6*k;s.lL.rotation.x=w;s.lR.rotation.x=-w;s.aL.rotation.x=-w*.7;s.aR.rotation.x=w*.7;s.G.position.y+=Math.abs(Math.sin(t*f))*.1*k};
// ---------- the roof. Everyone faces the clock (-z); the stairs are at +z
const X=new T.Scene();const skyG=(a,b,c)=>ctex(64,512,g=>{const q=g.createLinearGradient(0,0,0,512);q.addColorStop(0,a);q.addColorStop(.55,b);q.addColorStop(1,c);g.fillStyle=q;g.fillRect(0,0,64,512)}),SKN=skyG('#0a0820','#2a1858','#6a2f78'),SKI=skyG('#03161c','#0a3a42','#1f6a68');X.background=SKN;
const brick=ctex(256,256,g=>{g.fillStyle='#4a2a26';g.fillRect(0,0,256,256);for(let j=0;j<8;j++)for(let i=-1;i<4;i++){g.fillStyle=`hsl(${10+h(i+j*7)*8},${38+h(i*3+j)*12}%,${27+h(i+j*3)*9}%)`;g.fillRect(i*64+(j%2)*32+2,j*32+2,60,28)}});brick.wrapS=brick.wrapT=T.RepeatWrapping;const bk=(x,y)=>{const q=brick.clone();q.repeat.set(x,y);q.needsUpdate=true;return q};
const deck=plank.clone();deck.repeat.set(3,3);deck.needsUpdate=true;X.add(pl(28,28,M(0xb8a8b8,{map:deck}),0,0,1.5,-Math.PI/2));
const cap=M(0xb8b0b8);{const a=M(0xffffff,{map:bk(7,.7)});for(const[w,d,x,z]of[[28.6,.8,0,-12.5],[28.6,.8,0,15.5],[.8,28,-14,1.5],[.8,28,14,1.5]]){X.add(box(w,2.6,d,a,x,1.3,z,0),box(w+.3,.3,d+.3,cap,x,2.7,z,.04))}}
// stair house
X.add(box(6.5,8.4,5,M(0xffffff,{map:bk(2,2.4)}),9.5,4.2,12.4,0),box(7,.4,5.6,cap,9.5,8.5,12.3,.05));X.add(pl(3.2,6.6,BM(0x020204),9,3.3,9.87,0,Math.PI));
const SD=new T.Group();SD.position.set(10.7,0,9.78);X.add(SD);SD.add(box(3.4,6.8,.22,M(0x3a8a8a),-1.7,3.4,0,.04),bs(.9,.2,.3,M(0xd8d8d8),-2.6,3.4,-.2,.05),bs(1.6,1.4,.06,BM(0xffe0a0),-1.7,5.2,-.1,.02));const sl=bs(1.2,.3,.5,BM(0xffe0a0),9,7.5,9.7,.05);X.add(sl);
// party table, speaker, banner, string lights
{const tb=new T.Group();tb.position.set(-10.5,0,3);X.add(tb);tb.add(box(3.6,.25,7,M(0xf4f0fa),0,2.7,0,.05),box(3.4,2.4,6.6,M(0x6a2a8a),0,1.3,0,.05));const cc=[0xff3d9a,0x35d0c0,0xffc62e];for(let i=0;i<9;i++)tb.add(bs(.4,.6,.4,M(cc[i%3]),-1+(i%3),3.1,-2.6+i*.62,.08));tb.add(bs(1.5,.8,1.5,M(0xffffff),.4,3.2,2.4,.15),bs(1.5,.25,1.5,M(0xff3d9a),.4,3.7,2.4,.1))}
const SPK=new T.Group();SPK.position.set(-3.2,0,11.5);X.add(SPK);SPK.add(box(4,3.4,2.6,M(0x1a1a24),0,1.7,0,.08));for(const x of[-1,1]){const c=new T.Mesh(new T.CircleGeometry(.75,24),M(0x44445a));c.position.set(x,1.7,-1.32);c.rotation.y=Math.PI;SPK.add(c)}
const bulbs=[],WIRES=new T.Group();X.add(WIRES);{const poles=[[-13,-11],[13,-11],[-13,14],[13,14],[0,14]];for(const[x,z]of poles)X.add(box(.25,10.6,.25,M(0x2a2430),x,5.3,z,0));const wire=(a,b)=>{let p0=null;for(let i=0;i<=14;i++){const u=i/14,p=a.clone().lerp(b,u);p.y-=Math.sin(u*Math.PI)*1.5;if(p0){const s=bs(1,1,1,BM(0x181420),0,0,0,0);span(s,p0,p,.04);WIRES.add(s)}p0=p;if(i%1==0&&i>0&&i<14){const q=bs(.26,.34,.26,BM(0xffe0a0),p.x,p.y-.2,p.z,.1);bulbs.push(q);WIRES.add(q)}}};wire(V(-13,10.5,-11),V(0,10.5,14));wire(V(13,10.5,-11),V(0,10.5,14));wire(V(-13,10.5,14),V(13,10.5,14));wire(V(-13,10.5,-11),V(-13,10.5,14));wire(V(13,10.5,-11),V(13,10.5,14))}
// city
{const wt=[0,1,2].map(k=>{const t=ctex(128,256,g=>{g.fillStyle=['#0e0e26','#14102e','#0a1428'][k];g.fillRect(0,0,128,256);for(let j=0;j<16;j++)for(let i=0;i<8;i++)if(h(i*3.3+j*7.7+k*31)>.52){g.fillStyle=h(i+j*9+k)>.3?'#e8b860':'#8ab8e8';g.globalAlpha=.35+h(i*5+j)*.6;g.fillRect(i*16+4,j*16+4,8,9);g.globalAlpha=1}});t.wrapS=t.wrapT=T.RepeatWrapping;return t});
 for(let i=0;i<46;i++){const a=i/46*Math.PI*2+h(i)*.1,r=36+h(i*2)*44,x=Math.sin(a)*r,z=Math.cos(a)*r;if(z<0&&Math.abs(x)<17)continue;const w=9+h(i*4)*7,top=-6+h(i*5)*20,hh=50;const m=wt[i%3].clone();m.repeat.set(Math.round(w/5),6);m.needsUpdate=true;X.add(box(w,hh,w,BM(0xffffff,{map:m}),x,top-hh/2,z,0))}
 const m=wt[1].clone();m.repeat.set(4,7);m.needsUpdate=true;X.add(box(24,70,14,BM(0x9a9ab0,{map:m}),0,-14,-45,0));}
const cc_=document.createElement('canvas');cc_.width=1024;cc_.height=420;const cg=cc_.getContext('2d'),cT=new T.CanvasTexture(cc_);cT.colorSpace=T.SRGBColorSpace;let cLast='';
const setClock=(s,red)=>{const k=s+red;if(k==cLast)return;cLast=k;cg.fillStyle='#06040c';cg.fillRect(0,0,1024,420);cg.strokeStyle=red?'#ff3a2a':'#ffc62e';cg.lineWidth=18;cg.strokeRect(14,14,996,392);cg.font='900 330px Montserrat';cg.textAlign='center';cg.textBaseline='middle';cg.fillStyle=red?'#ff4a38':'#ffd860';cg.fillText(s,512,226);cg.fillStyle='rgba(0,0,0,.28)';for(let y=0;y<420;y+=10)cg.fillRect(0,y,1024,3);cT.needsUpdate=true};
const BB=new T.Group();BB.position.set(0,13.5,-36);X.add(BB);BB.add(bs(19,8.4,1,M(0x15121e),0,0,-.6,.05));{const q=new T.Mesh(new T.PlaneGeometry(18,7.4),new T.MeshBasicMaterial({map:cT}));q.position.z=0;BB.add(q)}const bbH=halo(0xffb040,34);bbH.position.z=-1.5;BB.add(bbH);
// fireworks
const FW=[[-9,27,-62,9,0xff4fa0],[11,31,-66,10,0xffd040],[1,38,-70,11,0x50e0ff],[-10,24,60,9,0xffd040],[9,28,64,10,0xff4fa0],[0,36,66,11,0x50e0ff],[-20,34,66,9,0xa070ff],[21,34,62,9,0x70ff90],[-24,32,-60,9,0xa070ff],[25,24,-62,9,0x70ff90],[1,58,56,12,0xff4fa0],[-15,47,58,10,0xffd040],[15,49,58,10,0x50e0ff],[-60,28,10,11,0xffd040],[60,28,0,11,0x50e0ff]],FN=90;
const fwM=new T.InstancedMesh(new T.BoxGeometry(.24,1,.24),BM(0xffffff,{fog:false}),FW.length*FN);fwM.frustumCulled=false;X.add(fwM);FW.forEach((f,i)=>{for(let j=0;j<FN;j++)fwM.setColorAt(i*FN+j,new T.Color(j%4==0?0xffffff:f[4]))});const fwH=FW.map(f=>{const q=halo(f[4],20);q.position.set(f[0],f[1],f[2]);X.add(q);return q});
const mt=new T.Matrix4(),mq=new T.Quaternion(),ms=new T.Vector3(1,1,1),mp=new T.Vector3(),UP=V(0,1,0);
const fire=(tt,k=1)=>{FW.forEach((f,i)=>{const P=2.0,age=(((tt-FZ)/P+.34+h(i*3)*.22+((i%3)*.0))%1+1)%1,r=f[3]*(1-Math.pow(1-age,2.6)),s=age<.03?0:Math.pow(1-age,.7)*k;for(let j=0;j<FN;j++){const y=1-2*(j+.5)/FN,a=j*2.39996,q=Math.sqrt(1-y*y);const d=V(Math.cos(a)*q,y,Math.sin(a)*q);mp.set(f[0]+d.x*r,f[1]+d.y*r-age*age*3,f[2]+d.z*r);mq.setFromUnitVectors(UP,d);ms.set(s*(.7+.6*h(j)),s*(2.2+1.6*h(j+3)),s*(.7+.6*h(j)));mt.compose(mp,mq,ms);fwM.setMatrixAt(i*FN+j,mt)}fwH[i].material.opacity=.5*s;fwH[i].scale.setScalar(r*2.6+4)});fwM.instanceMatrix.needsUpdate=true;ms.set(1,1,1)};
// confetti
const CN=520,cf=new T.InstancedMesh(new T.BoxGeometry(.2,.03,.3),new T.MeshLambertMaterial({color:0xffffff,emissive:0x444444}),CN);cf.frustumCulled=false;X.add(cf);{const c=[0xff3d9a,0xffc62e,0x35d0c0,0xffffff,0x8a5aff,0xff7a2a];for(let i=0;i<CN;i++)cf.setColorAt(i,new T.Color(c[i%6]))}
let cTT=0,cHide=0;const conf=tt=>{cTT=tt};const confDraw=()=>{const tt=cTT;for(let i=0;i<CN;i++){const sp=1.3+h(i*3)*1.1;mp.set((h(i*1.7)-.5)*25+Math.sin(tt*1.5+i)*.4,12-((h(i*2.9)*12+tt*sp)%12),-10+h(i*4.1)*23+Math.cos(tt*1.2+i)*.3);mq.setFromEuler(new T.Euler(tt*3+i,tt*2+i*2,i));const nr=mp.z>-4.6&&mp.z<1&&((Math.abs(mp.x-.9)<1.5&&mp.y>3.7&&mp.y<6.4)||(Math.abs(mp.x+1.85)<1.2&&mp.y>2.4&&mp.y<4.8));const hz=(cHide==1&&Math.abs(mp.x+3)<2.6&&mp.z>2)||(cHide==2&&Math.abs(mp.x)<2.6&&mp.z<-5);ms.setScalar(nr||hz?.001:Math.max(.001,sm(3.2,5,mp.distanceTo(cam.position))));mt.compose(mp,mq,ms);ms.setScalar(1);cf.setMatrixAt(i,mt)}cf.instanceMatrix.needsUpdate=true};
const nearC=[...Array(14)].map((_,i)=>{const q=bs(.34,.05,.5,M([0xff3d9a,0xffc62e,0x35d0c0,0xffffff,0x8a5aff][i%5],{emissive:0x333333}),0,0,0,0);q.visible=false;X.add(q);return q});
const NP=[[2.5,5.6,-3.6],[2.7,4.5,-4.2],[2.2,3.9,-3.2],[-.5,5.9,-3.4],[-.7,4.9,-4],[-.4,3.8,-3.6],[.9,6.9,-3.4],[1.9,6.6,-4],[0,6.6,-3.8],[1.5,3.4,-4],[.5,3.2,-3.6],[3.3,5.3,-3],[-1.5,5.5,-3.2],[3.1,6.5,-3.4]];
// lights
const hm=new T.HemisphereLight(0xffffff,0x403050,.7);X.add(hm);const ky=new T.SpotLight(0xffffff,30,60,.8,.7,1);ky.castShadow=true;ky.shadow.mapSize.set(1024,1024);ky.shadow.normalBias=.05;X.add(ky,ky.target);
const ffl=new T.PointLight(0xf0ecf4,0,16,1);X.add(ffl);const pA=new T.PointLight(0xff3d9a,0,26,1),pB=new T.PointLight(0x35d0ff,0,26,1);pA.position.set(-9,7,6);pB.position.set(9,7,4);X.add(pA,pB);const rim2=new T.DirectionalLight(0x80ffe8,0);rim2.position.set(4,9,16);X.add(rim2);
const fillL=(x,y,z,k=6)=>{ffl.position.set(x,y,z);ffl.intensity=k};
const beat=t=>.5+.5*Math.pow(Math.abs(Math.cos(t*Math.PI*2.1/2)),3);
const party=t=>{X.background=SKN;hm.color.set(0xffdcc8);hm.groundColor.set(0x50305a);hm.intensity=.75;ky.color.set(0xfff0e0);ky.intensity=24;ky.position.set(-3,14,-9);ky.target.position.set(0,2,3);pA.intensity=12*beat(t);pB.intensity=10*beat(t+.24);rim2.intensity=.3;rim2.color.set(0xffb070);bulbs.forEach((b,i)=>b.material.color.set((Math.floor(t*2.1)+i)%3?0xffd890:0xff9ad0));sl.material.color.set(0xffe0a0);bbH.material.color.set(0xffb040)};
const froze=t=>{X.background=SKI;hm.color.set(0x8fd8d0);hm.groundColor.set(0x1a3038);hm.intensity=.72;ky.color.set(0xf4f6f0);ky.intensity=20;ky.position.set(-4,14,-9);ky.target.position.set(0,2,3);pA.intensity=pB.intensity=0;rim2.intensity=.5;rim2.color.set(0x90e8e0);bulbs.forEach(b=>b.material.color.set(0x5a9a94));sl.material.color.set(0x5a9a94);bbH.material.color.set(0xff3a2a)};
[ruby,gus,ray,bal,...crew].forEach(s=>X.add(s.G));
const cup=new T.Group();cup.add(bs(.42,.62,.42,M(0xff3d9a),0,.3,0,.08));X.add(cup);
// ---------- overlay: the clock
const TK=[A('b1')-.05,A('b2')-.05,A('b3')-.05,A('c1')-.05,A('n3'),A('n2'),A('n1'),FZ,C61];
const tracker=t=>{const v=clk(t),last=TK.filter(q=>q<=t).pop()||0,f=t-last<.5?1-(t-last)/.5:0,red=v[3],col=red?'#ff4a38':'#ffd23a';const big=(t>FZ&&t<FZ+1)||(t>C61&&t<C61+1)?1:0;
 scaled(540,300,1+.14*f,()=>{const j=(h(Math.floor(t*30))-.5)*(red?24*f+(big?16:0):0);o.save();o.translate(j,0);rr(210,224,660,158,38,'rgba(10,8,18,.94)');o.lineWidth=7;o.strokeStyle=col;o.stroke();F(31,700);tx(v[2],540,268,red?'#ffb0a8':'#c8b8d8','center');F(92);o.textAlign='left';const w1=o.measureText(v[0]).width;F(54);const w2=o.measureText(':'+v[1]).width;const x0=540-(w1+w2)/2;F(92);tx(v[0],x0,360,col);F(54);tx(':'+v[1],x0+w1,360,red?'#d88078':'#b8a060');o.restore()})};
// ---------- per frame helpers
const at3=(s,x,z,ry=Math.PI,y=0)=>{s.G.visible=true;s.G.position.set(x,y,z);s.G.rotation.set(0,ry,0)};
const face2=(s,t,k,o_=0)=>s.face(natural(t,o_)?'blink':k);
// party pose; called with the frozen time it holds still. Each guest is caught in a different pose
const dance=(s,i,tt)=>{const p=(tt-FZ)*5.2+[1.35,1.57,.4,2.2,.9,1.9][i],j=Math.abs(Math.sin(p));s.G.position.y=j*[.5,1.25,.35,.7,.3,.9][i];const w=Math.sin(p)*.25;
 if(i%3==0){s.aL.rotation.set(-2.8+w,0,.25);s.aR.rotation.set(-.5,0,-.2)}else if(i%3==1){s.aL.rotation.set(-2.9+w,0,.4);s.aR.rotation.set(-2.9-w,0,-.4);s.lL.rotation.x=-.5*j;s.lR.rotation.x=.4*j}else{s.aR.rotation.set(-2.7+w,0,-.3);s.aL.rotation.set(-1.2,0,.1)}s.head.rotation.set(-.12,.1*Math.sin(i*3),.06*Math.sin(p));s.face(i%2?'yay':'yayopen')};
// the fake cheer: every body moves in exactly the same way
const sync=(s,t,k=1)=>{const p=(t-CH)*6.6,j=Math.abs(Math.sin(p));s.G.position.y=j*.95*k;s.aL.rotation.set(-2.2-.75*j,0,.3);s.aR.rotation.set(-2.2-.75*j,0,-.3);s.head.rotation.set(-.1*j,0,0);s.face('yayopen')};
const crowd=(f,skip=[])=>crew.forEach((s,i)=>{if(skip.includes(s))return;at3(s,CPOS[i][0],CPOS[i][1]);f(s,i)});
const hands=(sq=0)=>{const m=V(-.62,1.95+sq*.08,-.25+(-.1));armTo(ruby,ruby.aL,m,1);armTo(gus,gus.aR,m.clone().add(V(-.32,-.12,-.12)),1)};
const pair=(rf,gf)=>{at3(ruby,.9,0);at3(gus,-1.85,-.3);ruby.face(rf);gus.face(gf);hands()};
const balAt=(x,z,ry,t,yaw=0,lift=0,tilt=0)=>{at3(bal,x,z,ry);bal.ball(t,lift,yaw,tilt)};
const reset=t=>{[ruby,gus,ray,bal,...crew].forEach((s,i)=>{s.G.visible=false;resetArm(s.aL);resetArm(s.aR);idle(s,0);s.G.scale.setScalar(1);s.G.rotation.order='YXZ';if(s.h7){s.h7.visible=true;s.h6.visible=false}});gus.G.scale.setScalar(.72);bal.G.scale.setScalar(1.3);bal.aL.scale.set(.72,1.5,.72);bal.aR.scale.set(.72,1.5,.72);bal.horn(0);bal.hn.visible=true;SD.rotation.y=0;cup.visible=false;nearC.forEach(q=>q.visible=false);ffl.intensity=0;cf.visible=true};
const lastYear=()=>[ruby,gus,...crew].forEach(s=>{s.h7.visible=false;s.h6.visible=true});
window.frame=t=>{const sc=X;let blur=0,black=0;const post=[];reset(t);const c=clk(t);setClock(c[0],c[3]);
 const ice=t<A('b1')-.05||t>=FZ;
 if(t<A('b1')-.05){froze(t);fire(FZ);conf(FZ)}
 if(t<A('a2')-.1){ // HOOK: it leans at the camera and the horn unrolls into the lens, 11:60 behind it
  const u=S2(t,0,A('a2')-.1);crew.forEach((s,i)=>{if(i<2){at3(s,i?-4.6:5.2,i?-5.2:-6.2,i?.9:-.8);dance(s,i,FZ)}});
  const hk=Math.max(sm(.0,.28,t)*(1-sm(.75,1.05,t)),sm(1.35,1.6,t)*(1-sm(2.3,2.6,t)));balAt(.2,-7.5,0,t,.18*Math.sin(t*1.1),0,.12+.1*u);bal.G.rotation.x=.1;bal.horn(hk,3.6);bal.aL.rotation.set(-.9,0,.35);bal.aR.rotation.set(-.9,0,-.35);bal.aL.scale.set(.72,1.3,.72);bal.aR.scale.set(.72,1.3,.72);
  fillL(-1,8,0,8);look(mix(1.5,.9,u),mix(6.6,7.2,u),mix(3.6,1.8,u),.45,mix(7.5,7.8,u),-7.5,mix(54,50,u),mix(.05,-.03,u));
 }else if(t<A('a2')+1.75){ // the frozen party, a girl in mid-air, drinks in the air: camera glides past
  const u=S2(t,A('a2')-.1,A('a2')+1.75);crowd((s,i)=>dance(s,i,FZ));fillL(0,6,-5,6);look(mix(6.5,1.5,u),5.4,mix(-6.4,-7.0,u),mix(1.5,-2.2,u),4.6,4,56,.02);
 }else if(t<A('b1')-.05){ // something lives in it: it strolls between them
  const u=S2(t,A('a2')+1.75,A('b1'));crowd((s,i)=>dance(s,i,FZ),[gA]);balAt(mix(3.4,-1.6,u),1.2,-1.2,t,-1.0*sm(.35,.75,u)-.6,0,0);walk(bal,t,.6,5);
  fillL(0,7,-6,8);look(mix(1.4,.2,u),6.2,mix(-8.4,-7.6,u),mix(1.6,-.9,u),mix(7.0,7.5,u),2,62,-.02);
 }else if(t<A('b2')-.05){ // the party
  party(t);fire(t);conf(t);lastYear();const u=S2(t,A('b1'),A('b2'));crowd((s,i)=>dance(s,i,t));pair('yay','yay');
  ruby.aR.rotation.set(-2.7+.2*Math.sin(t*8),0,-.3);gus.aL.rotation.set(-2.7+.2*Math.sin(t*9),0,.3);ruby.G.position.y=.3*Math.abs(Math.sin(t*5.2));gus.G.position.y=.4*Math.abs(Math.sin(t*5.2+1));hands();
  fillL(0,6,-6,5);at3(ray,mix(3.4,3.2,u),-1.2,Math.PI+.1,.35*Math.abs(Math.sin(t*5.6)));ray.face('yay');ray.aL.rotation.set(-2.8,0,.3);ray.aR.rotation.set(-2.6+.2*Math.sin(t*9),0,-.3);look(mix(-2.5,.4,u),mix(7.4,5.6,u),mix(-13,-11.4,u),.5,mix(4.2,4.0,u),0,mix(62,60,u),mix(-.05,0,u));
 }else if(t<A('b2')+1.3){ // last year, 11:60: Uncle Ray sees the clock
  froze(t);fire(FZ);conf(FZ);lastYear();const u=S2(t,A('b2')-.05,A('b2')+1.3);crowd((s,i)=>dance(s,i,FZ),[gA]);at3(ray,.4,-1,Math.PI+.15);ray.face(u<.3?'yay':'fear');const d=sm(.25,.45,u);ray.aL.rotation.set(mix(-2.6,-.9,d),0,.3);ray.aR.rotation.set(mix(-2.6,-.9,d),0,-.3);ray.head.rotation.y=.5*Math.sin(t*6)*d;ray.head.rotation.x=-.15;
  fillL(0,6.4,-6,7);look(mix(-.5,.1,u),5.6,mix(-10.4,-9.0,u),.3,4.5,0,mix(50,47,u),.03);
 }else if(t<A('b3')-.05){ // he runs for the stairs, the clock behind him
  froze(t);fire(FZ);conf(FZ);lastYear();const u=S2(t,A('b2')+1.3,A('b3'));crew.forEach((s,i)=>{if(i==1||i==5){at3(s,i==1?-1.6:4.9,i==1?-4.5:-7.5,Math.PI);dance(s,i,FZ)}});at3(ray,mix(1.0,4.0,u),mix(-3.2,4.6,u),.36);walk(ray,t,1.4,15);ray.face('fear');
  fillL(mix(2.4,4.6,u),6.5,mix(1.2,8,u),11);look(mix(4.6,5.0,u),5.4,mix(11.4,12.4,u),mix(1.4,3.2,u),mix(5.4,4.9,u),-4,mix(56,52,u),.05*Math.sin(t*9));
 }else if(t<A('c1')-.05){ // at midnight he was gone: the door swings, his cup on the floor
  party(t);fire(t);conf(t);pA.intensity=pB.intensity=4;lastYear();const u=S2(t,A('b3')-.05,A('c1'));SD.rotation.y=-(1.3+.3*Math.sin(t*4)*(1-u));cup.position.set(7.3,.22,5.6);cup.rotation.set(Math.PI/2,0,.6+Math.sin(t*5)*.25*(1-u));
  at3(ruby,4.5,4.2,mix(Math.PI-.7,Math.PI-.1,sm(.3,.65,u)));ruby.face('worry');ruby.head.rotation.y=.3*Math.sin(t*2);
  fillL(3.5,6,-1,7);look(mix(5.0,5.2,u),5.4,mix(-6.0,-5.0,u),6.5,mix(3.7,3.6,u),8,mix(54,50,u),-.02);
 }else if(t<A('n3')-.05){ // this year: holding on to Gus
  party(t);fire(t);conf(t);const u=S2(t,A('c1')-.05,A('n3'));crowd((s,i)=>dance(s,i,t),[gA]);pair(natural(t)?'wblink':'worry','happy');ruby.head.rotation.set(.1,-.35*sm(.35,.6,u)*(1-sm(.8,1,u)),0);gus.head.rotation.set(-.15,.15*Math.sin(t*3),0);gus.aL.rotation.set(-2.7+.25*Math.sin(t*9),0,.3);
  fillL(-.5,5.5,-6,7);look(mix(-.6,-.3,u),4.7,mix(-12.2,-10.6,u),-.25,mix(3.9,3.7,u),0,mix(52,50,u),.02);
 }else if(t<A('n2')-.05){ // THREE: the crowd
  party(t);fire(t);conf(t);const u=S2(t,A('n3')-.05,A('n2'));crowd((s,i)=>{dance(s,i,t)});fillL(3,6,-5,6);look(mix(3.6,3.0,u),4.6,-5.6,mix(3.4,2.8,u),5.0,4,54,.05);
 }else if(t<A('n1')-.05){ // TWO: dad, gA
  party(t);fire(t);conf(t);const u=S2(t,A('n2')-.05,A('n1'));crowd((s,i)=>{dance(s,i,t)});fillL(-4,6,-4,6);look(mix(-4.0,-3.6,u),4.4,-5.0,mix(-4.2,-3.8,u),5.0,4,54,-.05);
 }else if(t<FZ-.03){ // ONE: the big clock
  party(t);fire(t);conf(t);const u=S2(t,A('n1')-.05,FZ);look(0,mix(6,6.5,u),mix(6,3,u),0,mix(13.5,14,u),-36,mix(44,36,u),0);
 }else if(t<A('d2')-.05){ // 11:60. Everything stops
  froze(t);fire(FZ);conf(FZ);const u=S2(t,FZ,A('d2'));const k=t-FZ<.35;look(0,6.5,mix(3,-1,u),0,14,-36,mix(40,37,u),k?.06*Math.sin(t*80):0);if(k){shake(t,.5);post.push(()=>dark(.18,'120,255,230'))}
 }else if(t<A('d2')+1.5){ // fireworks hanging in the sky over Ruby
  froze(t);fire(FZ);conf(FZ);const u=S2(t,A('d2')-.05,A('d2')+1.5);crowd((s,i)=>dance(s,i,FZ));pair('heldU','held');look(mix(-3.0,1.6,u),1.9,mix(-9.6,-10,u),mix(-.2,0,u),mix(7.4,8.0,u),4,mix(74,72,u),.03);fillL(0,4,-6,6);
 }else if(t<A('d3')-.05){ // confetti hanging: push through the pieces to Ruby
  froze(t);fire(FZ);conf(FZ);const u=S2(t,A('d2')+1.5,A('d3'));crowd((s,i)=>dance(s,i,FZ),[gA]);pair(u<.5?'heldL':'heldR','yayopen');gus.head.rotation.x=-.1;
  nearC.forEach((q,i)=>{q.visible=true;q.position.set(...NP[i]);q.rotation.set(i,i*2,i*.7)});fillL(1,5.6,-7,7);look(mix(2.8,1.4,u),5.1,mix(-9.4,-8.0,u),mix(.9,.7,u),4.9,0,mix(50,48,u),-.02);
 }else if(t<A('d3')+1.0){ // everyone froze: dad in mid-air
  froze(t);fire(FZ);conf(FZ);const u=S2(t,A('d3')-.05,A('d3')+1.0);crowd((s,i)=>dance(s,i,FZ));fillL(-4,5,-3,6);look(mix(-7.8,-5.6,u),mix(1.8,2.2,u),mix(-5.6,-6.4,u),-4.3,3.8,3.6,mix(58,56,u),.05);
 }else if(t<A('e1')-.05){ // everyone but me
  froze(t);fire(FZ);conf(FZ);const u=S2(t,A('d3')+1.0,A('e1'));crowd((s,i)=>dance(s,i,FZ),[gA]);pair(natural(t)?'hblink':u<.35?'heldL':u<.65?'heldR':'held','yayopen');gus.head.rotation.x=-.1;
  fillL(1.5,5.8,-5.6,7);look(mix(1.9,1.3,u),5.2,mix(-7.4,-5.9,u),.9,mix(5.1,4.95,u),0,46,.02);
 }else if(t<A('e1')+.95){ // I held still
  froze(t);fire(FZ);conf(FZ);const u=S2(t,A('e1')-.05,A('e1')+.95);crowd((s,i)=>dance(s,i,FZ),[gA]);pair('held','yayopen');gus.head.rotation.x=-.1;fillL(0,5.5,-6,7);look(mix(-2.6,-1.9,u),4.6,mix(-8.6,-8.0,u),-.3,4.3,0,50,-.02);
 }else if(t<A('e2')-.05){ // a balloon floats up over the edge, under the clock
  froze(t);fire(FZ);conf(FZ);const u=S2(t,A('e1')+.95,A('e2'));balAt(-1.5,-14.2,Math.PI,t,-.25+.2*Math.sin(t));bal.G.position.y=mix(-8.0,-4.6,sm(0,.95,u));bal.hn.visible=false;
  at3(ruby,4.0,-7.9);at3(gus,1.6,-8.1);ruby.face('held');gus.face('yayopen');armTo(ruby,ruby.aL,V(2.75,1.95,-8.2),1);armTo(gus,gus.aR,V(2.65,1.9,-8.2),1);fillL(1,7,-8,7);look(mix(1.2,.9,u),mix(7.2,7.0,u),mix(5.2,3.4,u),.7,mix(4.9,4.4,u),-13,mix(52,49,u),0);
 }else if(t<A('e3')-.05){ // it was a head: it turns round and the hands come over the wall
  froze(t);fire(FZ);conf(FZ);const u=S2(t,A('e2')-.05,A('e3')),T1=A('e2')+.95,tr=sm(T1-.25,T1+.12,t),cl_=sm(T1+.1,A('e3'),t);balAt(0,mix(-14.2,-13.6,cl_),0,t,Math.PI*(1-tr),0,.1);bal.G.position.y=mix(-5.0,-3.3,cl_);
  const g_=sm(.08,.3,u);armTo(bal,bal.aL,V(2.5,mix(1.2,3.0,g_),-12.4),1);armTo(bal,bal.aR,V(-2.5,mix(1.2,3.0,sm(.2,.4,u)),-12.4),1);
  fillL(0,8,-7,9);look(mix(.6,.1,u),mix(5.4,5.8,u),mix(-3.0,-5.2,u),0,mix(4.0,4.2,sm(.3,.8,u)),-13.4,mix(52,52,u),mix(-.03,.03,u));if(t>T1&&t<T1+.3)shake(t,.2);
 }else if(t<A('e3')+1.75){ // it blows a horn in every face (profile)
  froze(t);fire(FZ);conf(FZ);const u=S2(t,A('e3')-.05,A('e3')+1.75);at3(mom,1.9,1.0);dance(mom,0,FZ);mom.G.position.y=.1;mom.aL.rotation.set(.1,0,.12);mom.aR.rotation.set(-2.7,0,-.3);at3(gB,5.4,4.6);dance(gB,3,FZ);at3(gC,6.4,-.4);dance(gC,4,FZ);
  const hk=sm(.22,.36,u)*(1-sm(.72,.86,u));balAt(1.9,-4.0,0,t,0,-.7,.34);bal.G.rotation.x=.16;bal.horn(hk,1.75);bal.aL.rotation.x=.35;bal.aR.rotation.x=.35;
  fillL(-3,7,-2,8);look(mix(-10.2,-9.4,u),mix(6.0,5.9,u),mix(2.2,2.8,u),1.4,mix(5.0,4.9,u),-1.9,mix(62,59,u),.02);
 }else if(t<A('f1')-.05){ // if you flinch: it bends over dad, then the next one; seen over the faces
  froze(t);fire(FZ);conf(FZ);const u=S2(t,A('e3')+1.75,A('f1'));crowd((s,i)=>dance(s,i,FZ),[gA,gB]);const x=mix(-4.9,3.6,sm(.45,.95,u));balAt(x,6.6,Math.PI,t,0,-1.2,.25*(1-sm(.4,.6,u)));if(u>.45&&u<.95)walk(bal,t,.5,6);bal.horn(0);
  pair(u>.45?'heldD':'held','yayopen');ruby.face(u<.4?'heldL':u<.75?'held':'heldR');fillL(0,6.5,-4,9);look(mix(-1.6,.3,sm(.3,.9,u)),6.2,mix(-9.0,-8.4,u),mix(-2.4,1.0,sm(.3,.9,u)),4.6,4,mix(67,65,u),0);
 }else if(t<A('f1')+1.0){ // it blew one at me
  froze(t);fire(FZ);conf(FZ);const u=S2(t,A('f1')-.05,A('f1')+1.0);at3(mom,4.4,4);dance(mom,0,FZ);at3(gC,7,2);dance(gC,4,FZ);at3(ruby,.9,0);at3(gus,-1.85,-.3);hands();gus.face('yayopen');ruby.face('held');ruby.head.rotation.x=-.06;
  const hk=sm(.2,.42,u);balAt(.9,-5.1,0,t,0,-.7,.34);bal.G.rotation.x=.16;bal.horn(hk,1.8);bal.aL.rotation.x=.3;bal.aR.rotation.x=.3;gus.G.visible=false;ruby.aL.rotation.set(0,0,.05);ruby.aL.scale.set(1,1,1);
  fillL(-4,7,-3,8);look(mix(-10.8,-10.0,u),5.9,mix(1.0,1.6,u),.5,4.9,-2.7,mix(61,58,u),-.02);
 }else if(t<A('f2')-.05){ // I didn't blink: her face, the horn touching her nose
  froze(t);fire(FZ);conf(FZ);const u=S2(t,A('f1')+1.0,A('f2'));crowd((s,i)=>dance(s,i,FZ),[gA]);pair(u>.45?'heldT':'held','yayopen');ruby.G.position.x=.9+.012*Math.sin(t*50);
  balAt(3.6,-5.2,-.56,t,0,-.4,.36);bal.horn(1-sm(.6,.85,u),2.45);fillL(-.8,6.2,-5,7);look(mix(-1.2,-.7,u),5.2,mix(-6.6,-5.7,u),.95,4.9,0,mix(48,45,u),.03);
 }else if(t<A('f2')+1.3){ // Gus squeezed my hand: the hands, then up
  froze(t);fire(FZ);conf(FZ);const u=S2(t,A('f2')-.05,A('f2')+1.3);crowd((s,i)=>dance(s,i,FZ),[gA]);pair('heldD','yayopen');const sq=Math.sin(sm(.3,.55,u)*Math.PI);hands(sq*2);gus.aR.scale.x=gus.aR.scale.z=1+.14*sq;ruby.face(u<.45?'held':'heldL');
  fillL(-.5,4.5,-5,7);look(mix(-.6,-.45,u),mix(2.6,4.2,sm(.45,1,u)),mix(-5.2,-9.8,sm(.45,1,u)),-.6,mix(1.55,3.5,sm(.45,1,u)),0,mix(44,57,sm(.45,1,u)),0);
 }else if(t<A('f3')-.05){ // he wasn't frozen either
  froze(t);fire(FZ);conf(FZ);const u=S2(t,A('f2')+1.3,A('f3'));crowd((s,i)=>dance(s,i,FZ),[gA,dad]);pair('heldL',u<.25?'yayopen':'sniff');hands(0);gus.head.rotation.y=-.35*sm(.2,.45,u);
  balAt(mix(-4.0,-5.4,u),mix(6,8.5,u),.15,t);walk(bal,t,.5,5);fillL(-2.6,5,-5,7);look(mix(-2.7,-2.5,u),mix(4.2,4.1,u),mix(-6.6,-5.7,u),-1.9,mix(3.35,3.3,u),0,mix(50,48,u),-.02);
 }else if(t<A('f3')+1.15){ // it heard him sniffle: far behind them the balloon turns round
  froze(t);fire(FZ);conf(FZ);const u=S2(t,A('f3')-.05,A('f3')+1.15);crowd((s,i)=>dance(s,i,FZ),[gA,dad,gB]);pair('heldL','sniff');hands(0);gus.G.position.y=.05*Math.abs(Math.sin(t*16))*(1-sm(.3,.4,u));
  balAt(-4.1,7.4,.1,t,Math.PI*sm(.45,.75,u),-.6);fillL(-2,6,-4,8);look(mix(-.2,-.5,u),5.6,mix(-9.0,-8.4,u),-2.0,mix(4.2,4.3,u),3,mix(60,57,u),.02);
 }else if(t<CH-.03){ // it came back: right over Gus
  froze(t);fire(FZ);conf(FZ);const u=S2(t,A('f3')+1.15,CH);crowd((s,i)=>dance(s,i,FZ),[gA,dad,gB]);pair('heldUL','sniff');hands(0);gus.head.rotation.x=-.05;const z=mix(6.4,2.7,sm(0,.6,u));balAt(-2.2,z,Math.PI,t,0,mix(-.7,-1.55,sm(.2,.8,u)),mix(.05,.42,sm(.4,.9,u)));walk(bal,t,1-sm(.5,.62,u),6);bal.G.rotation.x=.13*sm(.4,.9,u);bal.horn(.25*sm(.75,1,u));
  fillL(-2,6.5,-4.5,9);look(mix(-1.6,-1.3,u),mix(5.2,5.0,u),mix(-9.6,-9.0,u),-1.1,mix(4.3,4.4,u),1,mix(62,60,u),0);
 }else if(t<A('g2')-.05){ // HAPPY NEW YEAR!
  party(t);fire(FZ);conf(FZ);const u=S2(t,CH,A('g2'));crowd((s,i)=>sync(s,t));pair('fear','fear');const d=sm(.3,.7,u);ruby.face(d>.5?'relief':'fear');gus.face(d>.5?'happy':'fear');
  fillL(0,6,-6,6);look(mix(-.6,-.3,u),mix(4.6,5.6,u),mix(-8.8,-11,u),-.35,mix(3.6,4.1,u),2,mix(58,60,u),.03*Math.sin(t*9));
 }else if(t<A('g2')+1.55){ // everyone cheered, we made it
  party(t);fire(FZ);conf(FZ);const u=S2(t,A('g2')-.05,A('g2')+1.55);at3(mom,3.8,2.2);sync(mom,t);at3(dad,-4.0,2.6);sync(dad,t);at3(gD,0,5.6);sync(gD,t);pair('relief','yay');fillL(0,5.5,-6,6);look(mix(2.4,1.2,u),5.0,mix(-10.4,-9.8,u),-.35,4.0,1,mix(58,55,u),.03);
 }else if(t<A('h1')-.05){ // I almost let go
  party(t);fire(FZ);conf(FZ);const u=S2(t,A('g2')+1.55,A('h1'));crowd((s,i)=>sync(s,t),[gA]);pair('relief','relief');const g_=sm(.25,.8,u);armTo(ruby,ruby.aL,V(-.62+.28*g_,1.95+.1*g_,-.35),1);fillL(-.5,4.5,-5,7);look(mix(-.2,-.45,u),mix(4.2,3.6,u),mix(-10.2,-9.4,u),-.45,mix(3.3,3.0,u),0,mix(56,55,u),-.02);
 }else if(t<A('h2')-.05){ // but the confetti wasn't falling
  party(t);fire(FZ);conf(FZ);const u=S2(t,A('h1')-.05,A('h2'));crowd((s,i)=>sync(s,t),[gA]);pair(u<.3?'relief':'heldU',u<.5?'relief':'held');ruby.head.rotation.x=-.1*sm(.25,.4,u);
  nearC.forEach((q,i)=>{q.visible=true;q.position.set(...NP[i]);q.rotation.set(i,i*2,i*.7)});fillL(.5,5.8,-7,7);look(mix(-.9,2.6,u),5.3,mix(-8.6,-8.4,u),.7,5.0,0,mix(50,48,u),0);
 }else if(t<A('h2')+1.35){ // the man leading the cheer
  party(t);fire(FZ);conf(FZ);const u=S2(t,A('h2')-.05,A('h2')+1.35);crowd((s,i)=>sync(s,t),[gA,gB]);at3(ray,-3.2,11.2,Math.PI,3.4);sync(ray,t,.8);ray.G.position.y+=3.4;fillL(-3,8,1,9);look(mix(-.6,-1.6,u),mix(6.2,7.2,u),mix(-7.6,-4.4,u),mix(-1.8,-3.0,u),mix(5.4,7.4,u),11,mix(56,46,u),.02);
 }else if(t<A('h3')-.05){ // Uncle Ray, last year's hat
  party(t);fire(FZ);conf(FZ);const u=S2(t,A('h2')+1.35,A('h3'));const hl=sm(.45,.55,u);at3(ray,-3.2,11.2,Math.PI,3.4);sync(ray,t,.45);ray.G.position.y+=3.4;fillL(-3,9.5,5,9);look(mix(-2.0,-2.7,u),8.9,mix(2.6,3.9,u),-3.2,mix(8.0,8.2,u),11.2,mix(50,47,u),-.03);
 }else if(t<A('i1')-.05){ // 11:61
  party(t);fire(FZ);conf(FZ);const u=S2(t,A('h3')-.05,A('i1'));if(t>=C61){froze(t);if(t<C61+.35){shake(t,.5);post.push(()=>dark(.18,'255,60,40'))}}bbH.material.color.set(0xff3a2a);look(mix(.4,0,u),6.4,mix(4,0,u),0,14,-36,mix(44,38,u),t>C61&&t<C61+.35?.06*Math.sin(t*80):0);
 }else if(t<A('i2')-.05){ // it conducts them: its hands go up, they all jump
  froze(t);fire(FZ);conf(FZ);const u=S2(t,A('i1')-.05,A('i2'));const P4=[[-3.9,1.6],[3.9,1.8],[-4.6,7.4],[4.8,7.6],[8.2,5],[-8.2,5.2]];crew.forEach((s,i)=>{at3(s,P4[i][0],P4[i][1]);sync(s,t)});
  const j=Math.abs(Math.sin((t-CH)*6.6));balAt(0,5,Math.PI,t,.35*Math.sin(t*2.4),0,.1);bal.aL.rotation.set(-1.6-1.1*j,0,.5);bal.aR.rotation.set(-1.6-1.1*j,0,-.5);bal.aL.scale.set(.72,1.35,.72);bal.aR.scale.set(.72,1.35,.72);
  fillL(0,8,-3,9);if(u<.5)look(mix(-1.6,0,u*2),mix(4.0,4.4,u*2),mix(-9.4,-8.8,u*2),0,mix(5.0,5.1,u*2),4,mix(64,62,u*2),.03);else{const w=u*2-1;look(mix(4.6,3.2,w),mix(6.6,6.2,w),mix(-4.6,-5.0,w),mix(.4,0,w),mix(6.0,6.4,w),5,mix(58,54,w),-.04)}
 }else if(t<A('i3')-.05){ // now everyone is moving
  froze(t);fire(FZ);conf(FZ);const u=S2(t,A('i2')-.05,A('i3'));crowd((s,i)=>sync(s,t),[gA]);at3(gA,-3.4,8.6);sync(gA,t);pair(u<.5?'heldR':'heldL',u<.5?'heldL':'held');hands(0);balAt(.1,7.2,Math.PI,t,1.5,0,0);
  fillL(0,6.5,-6,8);look(mix(1.2,.5,u),mix(6.4,5.8,u),mix(-12.2,-10.4,u),-.1,mix(5.2,5.0,u),2,mix(58,55,u),0);
 }else{ // except us: behind them the balloon turns, and the horn unrolls
  froze(t);fire(FZ);conf(FZ);const u=S2(t,A('i3')-.05,TOTAL),T0=A('i3');crowd((s,i)=>{sync(s,t)},[gA]);pair(u<.3?'heldR':'held',u<.3?'heldL':'sniff');hands(0);
  const tr=sm(T0+.7,T0+1.2,t),cm=sm(T0+1.25,T0+2.7,t);balAt(mix(.1,-.6,cm),mix(7.2,3.0,cm),Math.PI,t,1.5*(1-tr),-.75*cm,.28*cm);walk(bal,t,cm>0&&cm<1?.8:0,7);const HK=sm(T0+2.75,T0+3.1,t)*(1-sm(T0+3.7,T0+3.95,t));bal.horn(HK,3.4);
  fillL(0,6.8,-5.5,9);look(mix(.5,-.1,sm(0,.6,u)),mix(5.8,5.9,u),mix(-10.4,-9.0,sm(0,.6,u)),mix(-.1,-.35,cm),mix(5.0,4.75,cm),2,mix(56,62,cm),mix(0,-.03,u));
  const F0=TOTAL-2.0;if(t>F0)post.push(()=>{scaled(540,1480,pop(t,F0),()=>{F(84);o.textAlign='center';o.lineJoin='round';o.lineWidth=22;o.strokeStyle='#000';o.strokeText('FOLLOW FOR MORE',540,1505);tx('FOLLOW FOR MORE',540,1505,'#ffd23a','center')})});
 }
 BB.position.y=t>A('e1')+.9&&t<A('e3')-.05?21:13.5;cHide=t>A('h2')+1.3&&t<A('h3')-.05?1:t>A('e2')-.05&&t<A('e3')-.05?2:0;confDraw();WIRES.visible=!(t>A('h2')-.05&&t<A('h3')-.05);post.unshift(()=>tracker(t));if(X.background===SKI)post.unshift(()=>dark(.07,'30,210,200'));
