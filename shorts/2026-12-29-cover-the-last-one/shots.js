// Cover the Last One. New sets: neon arcade with a photo booth (AR), inside the booth (BO), the viewer's dark bedroom (VW).
// New looks: Nova (two braids with yellow ties, teal jacket), Dex (sandy mop, freckles, orange-striped sweater), the Photographer (long neck, long arms, red-eye pupils, bow tie).
// New overlays: real rendered photos on a strip (snap/strip/photo), a blocky thumb, a "comes true" checklist.
const A=k=>at[k].t,E=k=>at[k].t+at[k].d;
const natural=t=>{const n=Math.floor(t/2.3);const b=n*2.3+h(n)*1.6;return t>=b&&t<b+.13};
const CNT=['c1','c2','c3','c4'].map(k=>E(k)-.02);
const LAND=A('f2')+1.12,RED=A('g1')+1.18,PULL=A('d2')+2.0,SNAP=E('m1')+.62,DUCK=E('j4')+.5;
const FLASH=[.95,...CNT,SNAP,DUCK];
const END={t:DUCK+.75,lines:[['WHO TOOK','#fff'],['THIS ONE?','#ff3b30'],['FOLLOW FOR MORE','#ffd91a',54]]};
window.TOTAL=TL.total;
const BM=(c,e)=>new T.MeshBasicMaterial({color:c,...(e||{})});
const pl=(w,hh,m,x,y,z,rx=0,ry=0)=>{const q=new T.Mesh(new T.PlaneGeometry(w,hh),m);q.position.set(x,y,z);q.rotation.set(rx,ry,0);q.receiveShadow=true;return q};
const sign=(s,bg,fg,w=1024,hh=256,sz=150)=>ctex(w,hh,g=>{g.fillStyle=bg;g.fillRect(0,0,w,hh);g.fillStyle=fg;g.font=`900 ${sz}px Montserrat`;g.textAlign='center';g.textBaseline='middle';g.fillText(s,w/2,hh/2+6)});
// ---------- faces
const ink='#17110f',mkf=f=>ctex(512,512,g=>{g.lineCap='round';g.lineJoin='round';f(g)});
const dot=(g,x,y,rx,ry)=>{g.fillStyle=ink;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+rx*.3,y-ry*.4,rx*.36,0,7);g.fill()};
const arc=(g,x,y,w,d,lw=15)=>{g.strokeStyle=ink;g.lineWidth=lw;g.beginPath();g.moveTo(x-w,y);g.quadraticCurveTo(x,y+d,x+w,y);g.stroke()};
const open_=(g,y=332,w=78,d=96)=>{g.fillStyle='#3b1512';g.strokeStyle=ink;g.lineWidth=11;g.beginPath();g.moveTo(256-w,y);g.quadraticCurveTo(256,y+18,256+w,y);g.quadraticCurveTo(256+w*.8,y+d,256,y+d);g.quadraticCurveTo(256-w*.8,y+d,256-w,y);g.fill();g.stroke();g.fillStyle='#fff';g.fillRect(256-w*.68,y+10,w*1.36,20)};
faces.joy=mkf(g=>{dot(g,166,218,27,38);dot(g,346,218,27,38);open_(g)});
faces.laugh=mkf(g=>{arc(g,166,236,40,-60);arc(g,346,236,40,-60);open_(g,326,88,112)});
faces.tongue=mkf(g=>{dot(g,166,218,27,38);arc(g,346,218,38,26);open_(g,326,70,84);g.fillStyle='#ef7d8a';g.beginPath();g.ellipse(262,420,34,46,0,0,7);g.fill();g.lineWidth=8;g.stroke()});
faces.kiss=mkf(g=>{arc(g,166,222,38,24);arc(g,346,222,38,24);g.fillStyle='#d9606b';g.beginPath();g.ellipse(256,362,26,30,0,0,7);g.fill();g.lineWidth=9;g.strokeStyle=ink;g.stroke()});
faces.scream=mkf(g=>{for(const x of[156,356]){g.fillStyle='#fff';g.strokeStyle=ink;g.lineWidth=9;g.beginPath();g.arc(x,206,60,0,7);g.fill();g.stroke();g.fillStyle=ink;g.beginPath();g.arc(x,206,13,0,7);g.fill()}g.strokeStyle=ink;g.lineWidth=16;g.beginPath();g.moveTo(86,122);g.lineTo(176,94);g.moveTo(426,122);g.lineTo(336,94);g.stroke();g.fillStyle='#3b1512';g.lineWidth=12;g.beginPath();g.ellipse(256,392,74,86,0,0,7);g.fill();g.stroke();g.fillStyle='#fff';g.fillRect(216,318,80,18);g.fillStyle='#c94f58';g.beginPath();g.ellipse(256,446,44,24,0,0,7);g.fill()});
faces.down=mkf(g=>{for(const x of[166,346]){g.fillStyle='#fff';g.beginPath();g.ellipse(x,232,40,26,0,0,Math.PI);g.fill();g.fillStyle=ink;g.beginPath();g.ellipse(x,244,17,15,0,0,7);g.fill();arc(g,x,232,44,-14,15)}arc(g,166,160,38,-14,13);arc(g,346,160,38,-14,13);g.lineWidth=12;g.beginPath();g.moveTo(222,366);g.lineTo(290,366);g.stroke()});
faces.up=mkf(g=>{for(const x of[160,352]){g.fillStyle='#fff';g.strokeStyle=ink;g.lineWidth=9;g.beginPath();g.arc(x,220,54,0,7);g.fill();g.stroke();g.fillStyle=ink;g.beginPath();g.arc(x,186,17,0,7);g.fill()}g.lineWidth=16;g.beginPath();g.moveTo(98,132);g.lineTo(178,104);g.moveTo(414,132);g.lineTo(334,104);g.stroke();g.fillStyle='#3b1512';g.lineWidth=10;g.beginPath();g.ellipse(256,376,26,30,0,0,7);g.fill();g.stroke()});
faces.side=mkf(g=>{for(const x of[160,352]){g.fillStyle='#fff';g.strokeStyle=ink;g.lineWidth=9;g.beginPath();g.arc(x,220,54,0,7);g.fill();g.stroke();g.fillStyle=ink;g.beginPath();g.arc(x-26,240,18,0,7);g.fill()}g.lineWidth=16;g.beginPath();g.moveTo(98,140);g.lineTo(178,112);g.moveTo(414,140);g.lineTo(334,112);g.stroke()});
const cheese=(g,wide_)=>{const Y=wide_?292:306;for(const x of[142,370]){g.fillStyle='#120a14';g.beginPath();g.ellipse(x,184,80,84,0,0,7);g.fill();const q=g.createRadialGradient(x,188,4,x,188,52);q.addColorStop(0,'#fff');q.addColorStop(.22,'#ffd0c0');q.addColorStop(.42,'#ff2a1c');q.addColorStop(.7,'#c40c10');q.addColorStop(1,'rgba(120,0,0,0)');g.fillStyle=q;g.beginPath();g.arc(x,188,54,0,7);g.fill()}
 const w=226,d=wide_?100:74,y=Y;g.beginPath();g.moveTo(256-w,y-26);g.quadraticCurveTo(256,y+d*.62,256+w,y-26);g.quadraticCurveTo(256+w*.7,y+d*1.75,256,y+d*1.85);g.quadraticCurveTo(256-w*.7,y+d*1.75,256-w,y-26);g.closePath();g.fillStyle='#fbf6e2';g.fill();g.save();g.clip();g.strokeStyle='#5a3a44';g.lineWidth=6;for(let i=-8;i<=8;i++){g.beginPath();g.moveTo(256+i*28,y-30);g.lineTo(256+i*25,y+d*2);g.stroke()}g.beginPath();g.moveTo(256-w,y-20);g.quadraticCurveTo(256,y+d*1.55,256+w,y-20);g.stroke();g.restore();g.strokeStyle='#120a14';g.lineWidth=13;g.stroke()};
faces.cheese=mkf(g=>cheese(g,0));faces.cheese2=mkf(g=>cheese(g,1));
// ---------- people
const put3=(s,c,parts)=>{const m=M(c);parts.forEach(a=>{const b=box(a[0],a[1],a[2],m,a[3],a[4],a[5],a[7]??.08);if(a[6])b.rotation.z=a[6];b.castShadow=false;s.head.add(b)})};
const ORD=s=>{s.G.rotation.order='YXZ';return s};
const mkNova=()=>{const s=avatar({kind:'bare',skin:0x9a6242,top:0x14a89a,pant:0x3a2f6b,shoe:0xffd23f});
 put3(s,0x20130f,[[1.6,.34,1.5,0,1.42,-.04],[1.58,1.0,.32,0,.95,-.66],[.18,.6,1.0,.77,1.08,-.18],[.18,.6,1.0,-.77,1.08,-.18],[1.4,.2,.22,0,1.33,.66]]);
 for(const k of[-1,1]){put3(s,0x2c1a14,[0,1,2,3].map(i=>[.44-.02*i,.42,.44-.02*i,k*(.92+.03*i),.72-i*.36,.12+i*.1,k*(i%2?.25:-.25),.14]));put3(s,0xffd23f,[[.48,.16,.48,k*1.0,-.62,.5,0,.05]]);put3(s,0x2c1a14,[[.36,.34,.36,k*1.0,-.84,.52,0,.12]])}
 put3(s,0xff5a9a,[[.5,.2,.1,.42,1.34,.8,.12,.05],[.2,.42,.1,.42,1.34,.81,.12,.05]]);
 const w=M(0xf6f2ea);s.G.add(box(.72,1.9,.06,w,0,3,.5,.02),box(.1,1.9,.05,M(0x0c6f66),.4,3,.52,.02),box(.1,1.9,.05,M(0x0c6f66),-.4,3,.52,.02),box(.34,.34,.05,M(0xff5a9a),0,3.25,.54,.1),box(1.6,.36,.4,M(0x0f8e82),0,3.95,-.5,.12));return s};
const mkDex=()=>{const s=avatar({kind:'bare',skin:0xf2c6a0,top:0x24356e,pant:0x6b5a44,shoe:0xf0f0f0});
 put3(s,0xd9a441,[[1.64,.46,1.56,0,1.44,-.03],[1.6,.85,.32,0,1.02,-.67],[.2,.55,1.0,.79,1.1,-.15],[.2,.55,1.0,-.79,1.1,-.15],[.5,.34,.28,-.5,1.3,.68,.18],[.5,.4,.28,-.05,1.3,.7,-.1],[.45,.32,.28,.45,1.32,.68,-.3],[.4,.4,.4,.1,1.74,.1,.5],[.36,.36,.4,-.4,1.72,-.2,-.4]]);
 const f=M(0xc98a62);for(const[x,y]of[[-.5,.6],[-.38,.52],[.5,.6],[.38,.52]]){const b=box(.07,.07,.03,f,x,y,.715,0);b.castShadow=false;s.head.add(b)}
 s.G.add(box(2.03,.55,1.03,M(0xff8a1f),0,2.95,0,.05),box(1.1,.2,.7,M(0xff8a1f),0,3.96,.05,.05));return s};
const crownG=()=>{const g=new T.Group(),m=M(0xffcf2e,{emissive:0x5a3c00}),r=.86;for(let i=0;i<8;i++){const a=i/8*Math.PI*2,b=box(.7,.42,.07,m,Math.sin(a)*r,.2,Math.cos(a)*r,.01);b.rotation.y=a;const c=new T.Mesh(new T.ConeGeometry(.33,.55,4),m);c.scale.z=.12;c.rotation.y=0;const w=new T.Group();w.position.set(Math.sin(a)*r,.66,Math.cos(a)*r);w.rotation.y=a;const p=new T.Mesh(new T.CircleGeometry(.4,3,Math.PI/2),M(0xffcf2e,{emissive:0x5a3c00,side:T.DoubleSide}));p.scale.y=.95;p.position.y=-.04;w.add(p);g.add(b,w)}return g};
const mkPh=()=>{const s=avatar({kind:'bare',skin:0xb9a9c8,top:0x1d1426,pant:0x1d1426,shoe:0x0c0810});
 s.head.position.y=5.5;s.head.scale.set(1.25,1.38,1.2);s.G.add(box(.55,2.0,.5,M(0xa898b8),0,4.8,0,.1));
 put3(s,0x120a18,[[1.54,.18,1.44,0,1.44,0],[.75,.12,.1,-.36,1.32,.7,.12],[.75,.12,.1,.36,1.32,.7,-.12]]);
 const r=M(0xc4161c);s.G.add(box(.55,.42,.16,r,-.36,3.86,.56,.05),box(.55,.42,.16,r,.36,3.86,.56,.05),box(.24,.26,.2,M(0x8a0c12),0,3.86,.58,.04),box(.8,1.6,.05,M(0xe8e2ee),0,3.1,.5,.02));
 for(const a of[s.aL,s.aR])a.scale.set(.6,2.3,.6);s.body=s.G.children.filter(q=>q!==s.head);s.long=box(.5,9,.46,M(0xa898b8),0,1.4,0,.1);s.long.visible=false;s.G.add(s.long);s.selfie=()=>{s.body.forEach(q=>q.visible=false);s.long.visible=true};return s};
// a lone arm + hand for the corner of a selfie, built along -y from its shoulder
const mkArm=()=>{const g=new T.Group(),sk=M(0xcbbcd8,{emissive:0x2a2030}),sl=M(0x2a1d38,{emissive:0x0a0610});g.add(box(.62,2.0,.62,sl,0,-1,0,.08),box(.68,.22,.68,M(0xe8e2ee),0,-2.05,0,.04),box(.4,3.6,.4,sk,0,-3.9,0,.1),box(.56,.6,.46,sk,0,-5.8,0,.1));for(let i=0;i<4;i++)g.add(box(.11,.85,.14,sk,-.2+i*.135,-6.4,0,.04));return g};
// ---------- NEON ARCADE
const AR=new T.Scene();AR.background=new T.Color(0x07040f);
const carpet=ctex(512,512,g=>{g.fillStyle='#1a1240';g.fillRect(0,0,512,512);const C=['#ff4fa0','#29d6e8','#ffd23f','#8a5cff'];g.lineCap='round';for(let i=0;i<26;i++){g.strokeStyle=g.fillStyle=C[i%4];g.lineWidth=9;const x=30+rnd()*450,y=30+rnd()*450,a=rnd()*6;if(i%3==0){g.beginPath();g.arc(x,y,16,0,7);g.stroke()}else if(i%3==1){g.beginPath();for(let k=0;k<4;k++)g.lineTo(x+Math.cos(a)*k*20+Math.sin(a)*(k%2?12:-12),y+Math.sin(a)*k*20-Math.cos(a)*(k%2?12:-12));g.stroke()}else{g.beginPath();for(let k=0;k<3;k++)g.lineTo(x+Math.cos(a+k*2.1)*20,y+Math.sin(a+k*2.1)*20);g.fill()}}});carpet.wrapS=carpet.wrapT=T.RepeatWrapping;carpet.repeat.set(3,3);
const wallA=ctex(512,512,g=>{const q=g.createLinearGradient(0,0,0,512);q.addColorStop(0,'#2b1d5e');q.addColorStop(1,'#46308c');g.fillStyle=q;g.fillRect(0,0,512,512);g.strokeStyle='rgba(130,220,255,.16)';g.lineWidth=4;for(let i=0;i<8;i++){g.beginPath();g.moveTo(i*64,0);g.lineTo(i*64,512);g.stroke();g.beginPath();g.moveTo(0,i*64);g.lineTo(512,i*64);g.stroke()}});
const scr=(f,a)=>ctex(256,220,g=>{g.fillStyle='#05060f';g.fillRect(0,0,256,220);f(g,a)});
const S1=a=>scr((g,a)=>{for(let i=0;i<5;i++)for(let j=0;j<3;j++){g.fillStyle=['#ff5fa8','#5fe0ff','#b7ff5f'][j];g.fillRect(24+i*42+a*12,24+j*34,24,16)}g.fillStyle='#fff';g.fillRect(110-a*30,186,40,12);g.fillRect(126-a*30,130-a*20,6,22)},a);
const S2=a=>scr((g,a)=>{g.fillStyle='#1c4fd0';g.fillRect(0,0,256,130);g.fillStyle='#2f9e5a';g.fillRect(0,130,256,90);g.fillStyle='#555';g.beginPath();g.moveTo(112,130);g.lineTo(144,130);g.lineTo(230,220);g.lineTo(26,220);g.fill();g.fillStyle='#ffd23f';for(let i=0;i<3;i++)g.fillRect(124,140+i*28+a*12,8,12);g.fillStyle='#ff3b30';g.fillRect(100+a*20,170,50,30)},a);
const S3=a=>scr((g,a)=>{for(let y=0;y<8;y++)for(let x=0;x<7;x++)if(h(x*7+y*13+a)>.62-.05*y){g.fillStyle=['#ff9a2e','#8a5cff','#29d6e8','#ff4fa0'][(x+y)%4];g.fillRect(24+x*30,8+y*26,27,23)}},a);
const SCR=[[S1(0),S1(1)],[S2(0),S2(1)],[S3(0),S3(1)]];
const smileT=scr(g=>{g.fillStyle='#ff2a1c';for(const x of[80,176]){g.beginPath();g.arc(x,76,24,0,7);g.fill()}g.strokeStyle='#ff2a1c';g.lineWidth=16;g.beginPath();g.moveTo(36,124);g.quadraticCurveTo(128,230,220,124);g.stroke()});
const cabs=[];const cab=(x,z,ry,c,i)=>{const g=new T.Group(),b=M(c),d=M(0x17131f);g.add(box(2.9,7.4,2.8,d,0,3.7,-.3,.08),box(.2,7.6,3.2,b,-1.5,3.8,-.1,.06),box(.2,7.6,3.2,b,1.5,3.8,-.1,.06),box(2.8,.5,1.2,b,0,3.3,1.3,.08));
 const mq=new T.Mesh(new T.PlaneGeometry(2.7,.95),BM(0xffffff,{map:sign(['ZAP!','VROOM','BLOX','PIXEL','COMET','DRIFT'][i%6],['#ff4fa0','#29b6e8','#ff9a2e','#8a5cff','#2fbf6a','#e0452f'][i%6],'#fff',512,180,120)}));mq.position.set(0,6.85,1.14);const s=new T.Mesh(new T.PlaneGeometry(2.4,2.1),BM(0xffffff,{map:SCR[i%3][0]}));s.position.set(0,5.1,1.12);
 g.add(mq,s,box(.14,.5,.14,d,-.7,3.75,1.35,.03),box(.3,.3,.3,M(0xff3b30),-.7,4.05,1.35,.12));for(const[k,q]of[[.2,0xffd23f],[.6,0x29d6e8],[1,0xff4fa0]])g.add(box(.24,.14,.24,M(q),k,3.6,1.35,.05));g.position.set(x,0,z);g.rotation.y=ry;AR.add(g);cabs.push({s,mq,i})};
const booth=new T.Group(),slotLit=pl(1.5,.5,BM(0x9fffe8),1.95,4.7,2.47);
const curtT=c=>ctex(256,256,g=>{for(let i=0;i<16;i++){g.fillStyle=i%2?c[0]:c[1];g.fillRect(i*16,0,16,256)}});
const curt=new T.Mesh(new T.PlaneGeometry(2.9,5.2),M(0xffffff,{map:curtT(['#c21f4e','#e0386a'])}));
const phSign=BM(0xffffff,{map:sign('PHOTOS','#fff4d8','#e0306a',1024,240,190)});
const innerGlow=pl(3.1,6.3,BM(0xfff2c8),-1.35,3.6,-1.3);
{AR.add(pl(32,32,M(0xffffff,{map:carpet}),0,0,2,-Math.PI/2),pl(32,14,M(0xffffff,{map:wallA}),0,7,-12),pl(32,14,M(0xffffff,{map:wallA}),-15,7,2,0,Math.PI/2),pl(32,14,M(0xffffff,{map:wallA}),15,7,2,0,-Math.PI/2),pl(32,14,M(0xffffff,{map:wallA}),0,7,18,0,Math.PI),pl(32,32,M(0x1c1436),0,14,2,Math.PI/2));
 const w=M(0xf2ecf8),p=M(0xe0306a);booth.add(box(.3,8,4.9,w,-3.1,4,0,.06),box(.3,8,4.9,w,3.1,4,0,.06),box(6.4,8,.3,w,0,4,-2.4,.06),box(6.6,.4,5.1,p,0,8,0,.08),box(2.9,8,.3,w,1.62,4,2.3,.06),box(3.2,1.2,.3,w,-1.4,7.4,2.3,.06),box(6.5,.5,.4,p,0,.3,2.35,.05));
 const sg=new T.Mesh(new T.PlaneGeometry(6,1.4),phSign);sg.position.set(0,9.1,2.4);booth.add(box(6.4,1.8,.6,p,0,9.1,2.05,.12),sg,innerGlow);curt.position.set(-1.4,4.3,2.32);booth.add(curt,box(3.1,.12,.12,M(0xd0c8dc),-1.4,6.85,2.42,.04),box(2.8,.5,1.8,M(0x5a3fa8),-1.4,1.9,-1,.08));
 booth.add(slotLit,box(1.1,.34,.12,M(0x120a18),1.95,4.7,2.48,.04),box(1.9,2.4,.1,M(0x2a1d48),1.7,6.2,2.45,.05));booth.position.set(-5.2,0,-8);AR.add(booth);
 [[0,-10,0],[3.4,-10,0],[6.8,-10,0],[10.2,-10,0]].forEach((a,i)=>cab(a[0]+.8,a[1],a[2],[0xff4fa0,0x29b6e8,0xff9a2e,0x8a5cff][i],i));
 [-5,-1.4,2.2,5.8].forEach((z,i)=>cab(13.2,z,-Math.PI/2,[0x2fbf6a,0xe0452f,0xffd23f,0xff4fa0][i],i+4));[-3,.6,4.2,7.8].forEach((z,i)=>cab(-13.2,z,Math.PI/2,[0x29b6e8,0x8a5cff,0xff9a2e,0x2fbf6a][i],i+2));
 [5,1.4,-2.2,-5.8].forEach((x,i)=>cab(x,16.4,Math.PI,[0xff9a2e,0xff4fa0,0x29b6e8,0x2fbf6a][i],i+1));}
const tubes=[[-9.5,0xff4fa0],[0,0x29d6e8],[9.5,0x8a5cff]].map(([x,c])=>{const m=BM(c);m.toneMapped=false;const q=new T.Mesh(new T.BoxGeometry(.3,.3,26),m);q.position.set(x,13.2,2);AR.add(q);return{m,c}});
const nl=[[-8,9,0,0xff5fb0],[8,9,0,0x3fd0ff]].map(([x,y,z,c])=>{const l=new T.PointLight(c,10,34,1);l.position.set(x,y,z);AR.add(l);return{l,c}});
const ah=new T.HemisphereLight(0xc8b8ff,0x4a2a5a,1.2);AR.add(ah);
const ak=new T.DirectionalLight(0xfff0e0,1.5);ak.position.set(5,13,9);ak.castShadow=true;ak.shadow.mapSize.set(2048,2048);ak.shadow.normalBias=.05;Object.assign(ak.shadow.camera,{left:-14,right:14,top:14,bottom:-14});AR.add(ak,ak.target);
const af=new T.PointLight(0xfff0e0,0,14,1);AR.add(af);
const bfl=new T.PointLight(0xffffff,0,20,1);bfl.position.set(-6.6,5,-4.5);AR.add(bfl);
const nova=ORD(mkNova()),dex=ORD(mkDex()),ph=ORD(mkPh());AR.add(nova.G,dex.G,ph.G);const crown=crownG();AR.add(crown);
const armA=mkArm();AR.add(armA);
const clip=[new T.Plane(new T.Vector3(0,-1,0),4.72)];R.localClippingEnabled=true;
const stC=document.createElement('canvas');stC.width=160;stC.height=740;const stT=new T.CanvasTexture(stC);stT.colorSpace=T.SRGBColorSpace;const stM=BM(0xffffff,{map:stT,side:T.DoubleSide});const stripG=new T.Mesh(new T.PlaneGeometry(.55,2.54),stM);AR.add(stripG);
const cdM=BM(0xffffff,{side:T.DoubleSide,map:ctex(256,256,g=>{g.fillStyle='#fdfaf2';g.fillRect(0,0,256,256);g.fillStyle='#14060a';g.fillRect(20,20,216,216);g.fillStyle='#ff3b30';g.font='900 170px Montserrat';g.textAlign='center';g.fillText('6',128,190)})});const card=new T.Mesh(new T.PlaneGeometry(.95,.95),cdM);AR.add(card);
const emerge=(o_,hh,k)=>{o_.visible=true;o_.scale.setScalar(1);o_.quaternion.identity();o_.material.clippingPlanes=clip;o_.position.set(-3.25,4.72+hh/2-hh*k,-5.43)};
// ---------- INSIDE THE BOOTH (seen from its camera)
const BO=new T.Scene();BO.background=new T.Color(0x0a0610);
const backT=ctex(512,512,g=>{g.fillStyle='#2aa7b8';g.fillRect(0,0,512,512);g.fillStyle='#38c0cf';for(let i=0;i<8;i++)g.fillRect(i*64,0,32,512);g.fillStyle='#ffe27a';for(let i=0;i<12;i++){const x=40+(i%4)*140+(i>>2)%2*60,y=70+(i>>2)*170;g.beginPath();for(let k=0;k<10;k++){const a=k/10*6.283-1.57,r=k%2?10:24;g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}g.fill()}});
const bcL=new T.Mesh(new T.PlaneGeometry(4.4,10),M(0xffffff,{map:backT})),bcR=new T.Mesh(new T.PlaneGeometry(4.4,10),M(0xffffff,{map:backT}));bcL.position.set(-2.2,5,-1.6);bcR.position.set(2.2,5,-1.6);
BO.add(bcL,bcR,pl(12,14,BM(0x3a0610),0,5,-6),pl(10,10,M(0xe8def0),-3.6,5,2,0,Math.PI/2),pl(10,10,M(0xe8def0),3.6,5,2,0,-Math.PI/2),box(7.2,.6,2.2,M(0x5a3fa8),0,1.2,0,.1),pl(8,10,M(0x3a2a5a),0,0,2,-Math.PI/2));
const bh2=new T.HemisphereLight(0xffffff,0x8a7a9a,1.5);BO.add(bh2);const bkl=new T.PointLight(0xfff4e0,5,16,1);bkl.position.set(0,7.5,5);BO.add(bkl);const bred=new T.PointLight(0xff4a3a,0,8,1);bred.position.set(0,6.6,-.9);BO.add(bred);
const bn=ORD(mkNova()),bx=ORD(mkDex()),bp_=ORD(mkPh());BO.add(bn.G,bx.G,bp_.G);
const seat=s=>{s.lL.rotation.set(-1.57,0,.04);s.lR.rotation.set(-1.57,0,-.04)};
const pose=(i,t)=>{idle(bn,t);idle(bx,t);seat(bn);seat(bx);bn.G.position.set(-1.22,0,.35);bx.G.position.set(1.22,0,-.35);
 if(i==0){bn.face('joy');bx.face('joy');bn.aR.rotation.set(-2.9,0,-.25);bx.aL.rotation.set(-2.9,0,.25);bn.head.rotation.z=-.1;bx.head.rotation.z=.1}
 if(i==1){bn.face('tongue');bx.face('laugh');bn.aR.rotation.set(-1.2,0,-1.2);bx.aL.rotation.set(-1.2,0,1.2);bn.head.rotation.z=.16;bx.head.rotation.z=.2}
 if(i==2){bn.face('kiss');bx.face('kiss');bn.head.rotation.set(0,.5,0);bx.head.rotation.set(0,-.5,0);}
 if(i==3){bn.face('laugh');bx.face('tongue');bn.aR.rotation.set(-2.7,0,-.6);bn.aL.rotation.set(-.2,0,.05);bx.aL.rotation.set(-2.7,0,.6);bx.head.rotation.z=-.18;bn.head.rotation.x=-.12}};
const gap=g=>{bcL.position.x=-2.2-g;bcR.position.x=2.2+g};
// ---------- THE VIEWER'S ROOM
const VW=new T.Scene();VW.background=new T.Color(0x03040a);
{VW.add(pl(22,20,M(0x5a5a78,{map:plank}),0,0,0,-Math.PI/2));const wm=M(0xffffff,{map:wallT('#39406a','#333a60')});VW.add(pl(24,14,wm,0,7,-6));for(const s of[-1,1]){const q=pl(20,14,wm,s*9,7,2,0,-s*Math.PI/2);VW.add(q)}
 VW.add(box(8.6,1.6,8,M(0x4a3020),0,.8,-1.6,.1),box(8.4,.9,7.8,M(0xcfd2e2),0,1.9,-1.6,.25),box(8.8,5.4,.5,M(0x5b3a22),0,3.2,-5.6,.15),box(3,1.6,.8,M(0xf0f0f6),-1.7,3.3,-4.9,.3),box(3,1.6,.8,M(0xf0f0f6),1.7,3.3,-4.9,.3),box(8.6,.5,4,M(0x2f6f7f),0,2.5,1.0,.2));window_(VW,-5.6,8.4,-5.9);VW.add(box(2.2,2.8,.1,M(0x8a3f6a),4.2,8.6,-5.95,.02),box(1.6,2.2,.12,M(0xd9a441),4.2,8.6,-5.93,.02));}
const vwh=new T.HemisphereLight(0x7088d0,0x1a1430,.75);VW.add(vwh);const vwm=new T.DirectionalLight(0x88aaff,.55);vwm.position.set(-6,9,6);VW.add(vwm);const vwp=new T.PointLight(0xbfe0ff,9,9,1);VW.add(vwp);const vwf=new T.PointLight(0xffd8d0,0,12,1);VW.add(vwf);
const you=ORD(avatar({kind:'bare',skin:0xc9a183,top:0x7a7f8c,pant:0x3b3b44,shoe:0xdddddd}));put3(you,0x7a7f8c,[[1.8,.5,1.7,0,1.52,-.05,0,.16],[1.8,1.7,.4,0,.8,-.72],[.26,1.6,1.36,.84,.8,-.08],[.26,1.6,1.36,-.84,.8,-.08]]);put3(you,0x2a1a14,[[1.3,.26,.2,0,1.3,.64]]);VW.add(you.G);
const vph=phoneGeo();VW.add(vph);const phV=ORD(mkPh());VW.add(phV.G);const armV=mkArm();VW.add(armV);
const youPose=(t)=>{idle(you,t);you.G.position.set(0,.55,-3);you.lL.rotation.set(-1.5,0,.12);you.lR.rotation.set(-1.5,0,-.12);hold(you,vph,t);you.head.rotation.x=.12;you.face('down');vph.position.y-=.25;vwp.position.set(0,4.4,.4)};
// ---------- selfie camera helpers
const DN=new T.Vector3(0,-1,0),_v=new T.Vector3();
const cs=(x,y,d)=>{cam.updateMatrixWorld(true);return new T.Vector3(x,y,-d).applyMatrix4(cam.matrixWorld)};     // camera space -> world
const armIn=(arm,a,b)=>{const p=cs(...a),q=cs(...b);arm.position.copy(p);_v.copy(q).sub(p);const L=_v.length();arm.quaternion.setFromUnitVectors(DN,_v.normalize());const k=L/6.8;arm.scale.set(k*1.5,k,k*1.5)};
const faceCam=(s,x,y,d,roll=0)=>{const p=cs(x,y,d);const G=s.G;const c=cam.position.clone();G.rotation.set(0,0,0);G.position.copy(p);G.lookAt(c);G.rotateZ(roll);const off=new T.Vector3(0,s.head.position.y+.9,0).applyQuaternion(G.quaternion);G.position.sub(off)};
const mouthOf=(s,y=.42,z=.98)=>{s.G.updateMatrixWorld(true);return s.head.localToWorld(new T.Vector3(0,y,z))};
const armTo=(s,arm,w,k=1)=>{s.G.updateMatrixWorld(true);_v.copy(w);s.G.worldToLocal(_v).sub(arm.position);const L=_v.length();_v.normalize();const q=new T.Quaternion().setFromUnitVectors(DN,_v);arm.quaternion.slerp(q,k);arm.scale.set(mix(1,.62,k),mix(1,Math.max(.6,(L+.05)/1.95),k),mix(1,.62,k))};
const palm=(s,c)=>{const g=new T.Group(),m=M(c);g.add(box(.46,.62,.24,m,.42,0,0,.08));for(let i=0;i<4;i++)g.add(box(.72,.15,.2,m,-.08-(i==0||i==3?-.05:0),.235-i*.157,.01,.05));g.traverse(q=>q.castShadow=false);g.position.set(.02,.27,.86);g.rotation.z=.1;s.head.add(g);s.palm=g;g.visible=false};palm(nova,0x9a6242);palm(dex,0xf2c6a0);
const cover=(s,k=1)=>{s.aL.position.x=mix(1.47,1.25,k);s.G.updateMatrixWorld(true);armTo(s,s.aL,s.head.localToWorld(new T.Vector3(.72,.2,.86)),k);s.palm.visible=k>.97};
const kids=(x0=0,z0=0,ry=0)=>{nova.G.position.set(x0-1.4,0,z0+.55);dex.G.position.set(x0+1.4,0,z0-.55);nova.G.rotation.set(0,.08+ry,0);dex.G.rotation.set(0,-.08+ry,0)};
const selfie=(aspect)=>{look(.5,9.0,5.6,.15,3.9,-.2,50)};
const crownOn=()=>{dex.G.updateMatrixWorld(true);crown.visible=true;crown.position.copy(dex.head.localToWorld(new T.Vector3(0,1.55,0)));dex.head.getWorldQuaternion(crown.quaternion);crown.rotateZ(-.1)};
const red=k=>{ah.color.lerpColors(new T.Color(0xc8b8ff),new T.Color(0xff5a48),k);ah.groundColor.lerpColors(new T.Color(0x4a2a5a),new T.Color(0x4a0a10),k);ah.intensity=mix(1.2,.8,k);ak.color.lerpColors(new T.Color(0xfff0e0),new T.Color(0xff6a50),k);ak.intensity=mix(1.5,1.1,k);nl.forEach(q=>{q.l.color.set(k>.5?0xff2a1c:q.c)});tubes.forEach(q=>q.m.color.set(k>.5?0xff2a1c:q.c));cabs.forEach(c=>{c.mq.material.color.set(k>.5?0x7a1410:0xffffff);c.s.material.color.set(k>.5?0xd03020:0xffffff)});phSign.color.set(k>.5?0xff4030:0xffffff);innerGlow.material.color.set(k>.5?0x7a0c08:0xfff2c8)};
const reset=t=>{[nova,dex,ph,bn,bx,bp_,phV].forEach(s=>{idle(s,t);s.G.visible=true;s.G.scale.setScalar(1);s.aL.position.x=1.47;s.aR.position.x=-1.47});nova.palm.visible=dex.palm.visible=false;[nova,dex,bn,bx].forEach(s=>{s.aL.scale.set(1,1,1);s.aR.scale.set(1,1,1)});ph.G.visible=bp_.G.visible=phV.G.visible=false;armA.visible=false;armV.visible=true;crown.visible=false;stripG.visible=card.visible=false;stM.clippingPlanes=cdM.clippingPlanes=null;stripG.scale.setScalar(.8);stripG.rotation.set(0,0,0);curt.visible=true;curt.scale.x=1;curt.position.x=-1.4;af.intensity=0;af.distance=14;af.color.set(0xfff0e0);bfl.intensity=0;vwf.intensity=0;bred.intensity=0;gap(0);nova.face(natural(t+.3)?'shut':'calm');dex.face(natural(t+1.1)?'shut':'calm');red(0);
 const fr=Math.floor(t*3)%2;cabs.forEach(c=>{c.s.material.map=SCR[c.i%3][(fr+c.i)%2]})};
const selfieKids=()=>{kids(0,0);for(const s of[nova,dex]){s.face('scream');s.head.rotation.x=-.42}nova.aR.rotation.set(0,0,-2.5);nova.aL.rotation.set(-.3,0,.12);dex.aL.rotation.set(0,0,2.5);dex.aR.rotation.set(-.3,0,-.12);crownOn();red(1)};
// ---------- render the photos once
const PS=880,snap=(sc,f)=>{const c=document.createElement('canvas');c.width=c.height=PS;R.setSize(PS,PS,false);cam.aspect=1;f();cam.updateProjectionMatrix();R.render(sc,cam);const g=c.getContext('2d');g.drawImage(R.domElement,0,0,PS,PS);const v=g.createRadialGradient(PS/2,PS/2,PS*.4,PS/2,PS/2,PS*.75);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(10,0,10,.55)');g.fillStyle=v;g.fillRect(0,0,PS,PS);R.setSize(W,H,false);cam.aspect=W/H;return c};
const bcam=()=>look(0,5.3,6.4,0,4.5,0,46);
const ARM5=[[2.15,-.35,4.2],[.36,-1.2,1.75]],ARM6=[[2.15,-.3,4.2],[.36,-1.2,1.7]];
reset(0);
const PH=[0,1,2,3].map(i=>snap(BO,()=>{reset(0);pose(i,0);bcam()}));
{const g=stC.getContext('2d');g.fillStyle='#fdfaf2';g.fillRect(0,0,160,740);PH.forEach((c,i)=>g.drawImage(c,10,10+i*146,140,136));g.fillStyle='#14060a';g.fillRect(10,594,140,136);g.fillStyle='#ff3b30';g.font='900 110px Montserrat';g.textAlign='center';g.fillText('?',80,702);stT.needsUpdate=true}
const stT2=(()=>{const c=document.createElement('canvas');c.width=160;c.height=740;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t})();
const P5=snap(AR,()=>{reset(0);selfieKids();selfie(0);armA.visible=true;armIn(armA,...ARM5);af.position.set(0,8,5);af.intensity=4});
{const g=stT2.image.getContext('2d');g.drawImage(stC,0,0);g.drawImage(P5,10,594,140,136);stT2.needsUpdate=true}
const vcam=()=>look(.9,8.4,4.4,.45,3.9,-2.6,50);
const P6=snap(VW,()=>{reset(0);youPose(0);vcam();armIn(armV,...ARM6);vwf.position.set(1,7,3);vwf.intensity=1.4});
const P6B=snap(VW,()=>{reset(0);youPose(0);vcam();armIn(armV,...ARM6);phV.G.visible=true;phV.selfie();phV.face('cheese2',.45);faceCam(phV,.95,-.55,4.7,-.2);vwf.position.set(1,7,3);vwf.intensity=2.2});
// ---------- 2D
const blockThumb=(x,y,s=1,rot=0,c='#9a6242',d='#7a4a30')=>{o.save();o.translate(x,y);o.rotate(rot);o.scale(s,s);o.shadowColor='rgba(0,0,0,.55)';o.shadowBlur=30;rr(-150,-130,300,1900,70,c);o.shadowBlur=0;rr(-95,-98,190,170,44,'#e9b7a0');o.strokeStyle=d;o.lineWidth=8;for(const k of[150,176]){o.beginPath();o.moveTo(-70,k);o.lineTo(70,k);o.stroke()}o.restore()};
const Q5='q5';
// strip of frames; cx,y = top centre; w = frame size; n = how many; last: canvas | 'q5' (dark, "?")
function strip(imgs,cx,y,w,rot=0,o2={}){const p=w*.07,hh=imgs.length*(w+p)+p;o.save();o.translate(cx,y);o.rotate(rot);o.shadowColor='rgba(0,0,0,.7)';o.shadowBlur=50;o.fillStyle='#fdfaf2';o.fillRect(-w/2-p,0,w+2*p,hh);o.shadowBlur=0;imgs.forEach((im,i)=>{const yy=p+i*(w+p);if(im===Q5){o.fillStyle='#14060a';o.fillRect(-w/2,yy,w,w);const k=1+.08*Math.sin((o2.t||0)*12);F(w*.72*k);tx('?',0,yy+w*.76,'#ff3b30','center')}else o.drawImage(im,-w/2,yy,w,w)});o.restore()}
// one photo as a print. z,fx,fy: zoom into the picture
function photo(t,im,t0,{z=1,fx=.5,fy=.5,rot=0,jolt=0,circle=0,y=270,S=860,num}={}){scaled(540,y+S/2,t0==null?1:pop(t,t0,.18),()=>{o.save();const j=jolt?(h(Math.floor(t*30))-.5)*jolt:0;o.translate(540+j,y+S/2);o.rotate(rot+Math.sin(t*1.1)*.006);o.shadowColor='rgba(0,0,0,.75)';o.shadowBlur=60;o.fillStyle='#fdfaf2';o.fillRect(-S/2-32,-S/2-32,S+64,S+64);o.shadowBlur=0;const s=PS/z,sx=cl(fx*PS-s/2,0,PS-s),sy=cl(fy*PS-s/2,0,PS-s);o.drawImage(im,sx,sy,s,s,-S/2,-S/2,S,S);
 if(num){rr(-S/2+18,-S/2+18,132,112,28,'rgba(20,6,10,.85)');F(84);tx(num,-S/2+84,-S/2+104,'#ffd91a','center')}
 if(circle>0){const X=((.80*PS-sx)/s-.5)*S,Y=((.80*PS-sy)/s-.5)*S;o.strokeStyle='#ffd91a';o.lineWidth=16;o.lineCap='round';o.beginPath();o.ellipse(X,Y,S*.2*z,S*.2*z,-.5,-2,-2+6.5*circle);o.stroke()}
 o.restore()})}
// checklist chips: [label, t shown, t ticked]
const CK=[['RED LIGHTS',A('e1')+1.1,RED+.35],['CROWN',A('e2')+.6,LAND+.35],['SCREAM',A('e3')+.35,SNAP-1.1]];
function chips(t,y=236){const ws=[352,262,288],g=18;let x=540-(ws.reduce((a,b)=>a+b)+2*g)/2;CK.forEach(([s,a,b],i)=>{const w=ws[i],on=t>=b,k=pop(t,a,.18)*(on?1+.35*Math.exp(-(t-b)*6):1);scaled(x+w/2,y+41,k,()=>{rr(x,y,w,82,24,on?'#ff3b30':'rgba(14,10,28,.92)');o.lineWidth=5;o.strokeStyle=on?'#fff':'#8a7ab8';o.stroke();o.lineWidth=8;o.strokeStyle='#fff';o.lineCap='round';o.lineWidth=5;o.strokeRect(x+22,y+24,34,34);if(on){o.lineWidth=11;o.beginPath();o.moveTo(x+26,y+38);o.lineTo(x+38,y+54);o.lineTo(x+66,y+14);o.stroke()}F(34);tx(s,x+74,y+53,'#fff')});x+=w+g})}
const count=(t,n,t0)=>scaled(180,400,pop(t,t0,.14),()=>{F(260);o.lineJoin='round';o.lineWidth=30;o.strokeStyle='#000';o.textAlign='center';o.strokeText(n,190,470);tx(n,190,470,'#ffd91a','center')});
const walk=(s,t,f=8,a=.6)=>{const q=Math.sin(t*f);s.lL.rotation.x=q*a;s.lR.rotation.x=-q*a;s.aL.rotation.x=-q*a*.9;s.aR.rotation.x=q*a*.9;return Math.abs(Math.cos(t*f))*.16};
const holdStrip=(s,side=1,o_=stripG)=>{const a=side>0?s.aL:s.aR;a.rotation.set(-1.05,0,-side*.3);s.G.updateMatrixWorld(true);o_.visible=true;o_.position.copy(a.localToWorld(new T.Vector3(0,-2.0,.75)));o_.quaternion.copy(s.G.quaternion);o_.rotateX(-.35)};
const lurk=t=>{curt.scale.x=.62;curt.position.x=-1.95;ph.G.visible=true;ph.body.forEach(q=>q.visible=true);ph.long.visible=false;ph.face('cheese',.8);ph.G.scale.setScalar(.8);ph.G.position.set(-5.75,.35,-6.7);ph.G.rotation.y=.15;ph.head.rotation.z=.12*Math.sin(t*2.4);innerGlow.material.color.set(0x2a0610)};
window.frame=t=>{let sc=AR,blur=0,black=0;const post=[];reset(t);kids();stM.map=t>PULL?stT2:stT;
 const boothBG=(k=0)=>{nova.G.visible=dex.G.visible=false;look(-3.2+k,5.6,1.8,-4.2,5.2,-6,52);blur=9;post.push(()=>dark(.35,'10,4,24'))};
 if(t<A('a2')){ // HOOK
  if(t<.97){sc=BO;pose(0,t);const k=t/.97;gap(mix(1.55,1.75,k));bp_.G.visible=true;bp_.face('cheese2',.55);bp_.G.scale.setScalar(1.55);bp_.G.position.set(Math.sin(t*3)*.1,mix(-2.6,-2.1,k),mix(-3.3,-2.7,k));bp_.head.rotation.z=mix(-.16,.12,k);bred.intensity=3;bred.position.set(0,6.4,-.7);bkl.intensity=4;look(mix(.4,0,k),mix(6.0,6.2,k),mix(7.6,6.4,k),0,mix(5.0,5.15,k),-.6,mix(63,60,k),mix(.05,-.02,k))}
  else{const u=t-.97,k=u/(A('a2')-.97);sc=BO;bn.G.visible=bx.G.visible=false;gap(1.9);bp_.G.visible=true;bp_.face(t>A('a1')+2.5?'cheese2':'cheese',.55);bp_.G.scale.setScalar(1.55);bp_.G.position.set(.78,mix(-2.7,-2.5,k),mix(-3.2,-1.7,k));bp_.head.rotation.z=.14*Math.sin(t*2.2);bp_.head.rotation.y=-.25;bred.intensity=3;bred.position.set(.6,6.6,0);bkl.intensity=3;look(mix(-.2,0,k),6.0,6.6,-.35,5.5,-.6,58,-.03);
   const cv=sm(A('a1')+2.45,A('a1')+2.75,t);post.push(()=>{const y=mix(-760,215,sm(0,.8,u));strip([...PH,Q5],285,y,190,-.03+Math.sin(t*3)*.012,{t});if(cv>0)blockThumb(mix(-80,318,cv),mix(1560,1150,cv),.8,mix(.6,.16,cv))})}
 }else if(t<A('a3')){ // four flashes, then the slot keeps going
  const c=A('a2')+1.35;nova.G.visible=dex.G.visible=false;
  if(t<c){const u=(t-A('a2'))/1.3,n=Math.min(4,1+Math.floor(u*4)),f=u*4-Math.floor(u*4);bfl.intensity=26*Math.exp(-f*4);innerGlow.material.color.setScalar(1).multiplyScalar(.5+2*Math.exp(-f*4));look(mix(-3.6,-4.6,u),5.6,mix(6.4,4.6,u),-5.2,6.4,-7,mix(62,58,u));post.push(()=>{for(let i=0;i<4;i++){const on=i<n;rr(204+i*174,250,150,150,34,on?'#ffd91a':'rgba(14,10,28,.85)');F(96);tx(String(i+1),279+i*174,360,on?'#1a1020':'#6a5a98','center')}})}
  else{const k=(t-c)/(A('a3')-c);red(1);emerge(stripG,2.54,mix(.35,1,sm(0,.8,k)));af.position.set(-3,5.6,-2);af.intensity=.5;look(mix(-2.4,-2.9,k),4.4,mix(-.6,-1.4,k),-3.3,4.0,-5.5,48,.05);post.push(()=>{for(let i=0;i<5;i++){const L=i==4;const q=L?1+.12*Math.sin(t*14):1;scaled(192+i*174,325,q,()=>{rr(117+i*174,250,150,150,34,L?'#ff3b30':'#ffd91a');F(96);tx(String(i+1),192+i*174,360,L?'#fff':'#1a1020','center')})}})}
 }else if(t<A('b1')){ // Nova to camera, light turns red behind her
  const k=(t-A('a3'))/(A('b1')-A('a3'));red(t>A('a3')+.85?1:0);dex.G.visible=false;nova.G.position.set(0,0,0);nova.G.rotation.set(0,-.06,0);nova.face(t>A('a3')+.85?'nervous':'calm');nova.head.rotation.x=.05;af.position.set(.5,5.6,4);af.intensity=2;look(mix(-.6,-.2,k),5.4,mix(7.6,6.4,k),0,4.5,0,mix(46,44,k),-.03);
 }else if(t<A('c1')-.12){ // the arcade
  const c=A('b1')+1.75;if(t<c){const k=(t-A('b1'))/1.75,z=mix(-4.5,.6,k);const b=walk(nova,t),b2=walk(dex,t+.35);kids(1.2,z);nova.G.position.y=b;dex.G.position.y=b2;nova.face('joy');dex.face('laugh');dex.head.rotation.y=-.4;lurk(t);look(mix(2.6,1.4,k),mix(8.2,6.8,k),mix(12.8,11.6,k),mix(-1.5,-.4,k),mix(5.6,4.8,k),-1,mix(62,58,k))}
  else{const k=(t-c)/(A('c1')-c);kids(-1.6,mix(1.2,-.6,k),0);nova.G.rotation.y=Math.PI*1.15;dex.G.rotation.y=Math.PI*1.32;walk(nova,t,9,.4);walk(dex,t+.3,9,.4);dex.aL.rotation.set(-1.6,0,.15);dex.head.rotation.y=2.2;dex.face('joy');dex.head.rotation.y=0;lurk(t);look(mix(2.2,1.2,k),7.6,mix(11.6,10,k),mix(-2.4,-3.0,k),5.3,-5,mix(60,56,k),.02)}
 }else if(t<A('d1')){ // ONE TWO THREE FOUR
  sc=BO;let i=[1,2,3].filter(j=>t>=A('c'+(j+1))-.12).length;pose(i,t);const a=A('c'+(i+1))-.12,u=t-a;const f=t-CNT[i];const b=Math.exp(-u*7);bn.G.position.y=Math.abs(Math.sin(u*8))*.12*b;bx.G.position.y=Math.abs(Math.cos(u*8))*.12*b;if(f>0)bkl.intensity=5+16*Math.exp(-f*6);else bkl.intensity=5;
  if(i==3){gap(.42*sm(CNT[3]+.12,CNT[3]+.5,t))}
  if(i==3&&f>.12){bp_.G.visible=true;bp_.face('cheese',.9);bp_.G.position.set(0,-1.2,-3.6);bh2.intensity=1.3}
  look(mix(.12,0,cl(u*2)),5.3+(f>0?.0:.06*b),mix(7.0,6.6,cl(u*3)),0,4.35,0,mix(68,64,cl(u*1.6)),[.03,-.03,.02,-.02][i]);post.push(()=>count(t,String(i+1),a+.1));
 }else if(t<A('d2')){ // kept printing
  const k=(t-A('d1'))/(A('d2')-A('d1'));kids(-1.6,-2.4);nova.G.rotation.y=Math.PI*1.12;dex.G.rotation.y=Math.PI*1.25;
  if(t<A('d1')+.75){nova.G.visible=dex.G.visible=false;emerge(stripG,2.54,mix(.1,1,sm(0,.75,t-A('d1'))));af.position.set(-3,5.6,-2);af.intensity=.4;look(-2.6,4.7,mix(-.6,-1.4,k),-3.3,4.0,-5.5,48,.03)}
  else{nova.G.visible=dex.G.visible=false;boothBG(k);blur=9;const u=t-A('d1')-.75;post.push(()=>strip([...PH,Q5],540,mix(200,-1290,sm(-.1,1.05,u)),430,-.02,{t}))}
 }else if(t<A('e1')){ // thumb, then Dex pulls it away
  if(t<A('d2')+.72){const k=(t-A('d2'))/.72;boothBG(.6);const q=sm(.1,.6,k);post.push(()=>{strip([PH[3],Q5],540,250-0,450,-.02,{t});blockThumb(mix(980,560,q),mix(1700,890,q),1.75,mix(-.5,-.1,q))})}
  else if(t<PULL-.05){const k=(t-A('d2')-.72)/(PULL-A('d2')-.77);kids(0,0);nova.G.rotation.y=.5;dex.G.rotation.y=-.75;holdStrip(nova,1);nova.face('nervous');nova.head.rotation.y=.25;dex.face('joy');const r=sm(.35,.9,k);dex.aR.rotation.set(-1.5*r,0,.3*r);dex.G.position.x=mix(1.7,1.4,r);af.position.set(0,6,5);af.intensity=1.4;look(mix(.5,.1,k),5.8,mix(8.8,8.0,k),0,4.2,0,mix(62,58,k))}
  else{const u=t-PULL;boothBG(.6);red(sm(0,.5,u));post.push(()=>photo(t,P5,null,{rot:-.02,jolt:12*Math.exp(-u*5),num:'5',z:mix(1.12,1,sm(0,.5,u))}));if(u<.32)post.push(()=>blockThumb(mix(560,1300,sm(0,.3,u)),mix(890,1500,sm(0,.3,u)),1.75,mix(-.1,.7,sm(0,.3,u))))}
 }else if(t<A('f1')){ // the fifth picture
  boothBG(.6);red(1);let p;if(t<A('e1')+.95){const k=(t-A('e1'));p={z:mix(1,1.1,k),fx:.5,fy:.45,num:'5'}}else if(t<A('e2')-.05){const k=(t-A('e1')-.95);p={z:mix(2.0,1.7,k),fx:.62,fy:.1,jolt:4}}else if(t<A('e3')-.05){const k=(t-A('e2'))/1.6;p={z:mix(2.1,2.4,k),fx:.66,fy:.30}}else{const k=(t-A('e3'))/1.6;p={z:mix(1.22,1.36,k),fx:.45,fy:.42,jolt:5}}
  post.push(()=>{photo(t,P5,null,{rot:.012,...p});chips(t,1172)});
 }else if(t<A('f2')){ // Relax.
  const k=(t-A('f1'))/(A('f2')-A('f1'));kids();nova.G.rotation.y=.45;nova.face('nervous');nova.head.rotation.y=.25;holdStrip(nova,1);dex.face(k<.2?'joy':'laugh');dex.head.rotation.z=Math.sin(t*9)*.07;dex.aL.rotation.set(-2.3,0,.6);dex.aR.rotation.set(-.4,0,-.3);af.position.set(1,6.4,5);af.intensity=1.6;look(mix(.8,1.0,k),5.8,mix(8.8,7.8,k),mix(.2,.5,k),4.3,0,58,.02);post.push(()=>chips(t));
 }else if(t<A('g1')){ // the crown lands
  kids();nova.G.rotation.y=.45;nova.head.rotation.y=.3;const land=t>=LAND;nova.face(land?'scared':'nervous');dex.face(land?(t>LAND+.35?'up':'scared'):'joy');if(land)dex.head.rotation.x=.1*Math.exp(-(t-LAND)*6);
  af.position.set(1,6.8,5);af.intensity=1.6;
  if(land)crownOn();else{crown.visible=true;const u=cl((t-(LAND-.75))/.75);crown.position.set(1.4,mix(12,5.72,u*u),-.55);crown.rotation.set(Math.sin(t*6)*.3*(1-u),t*3,Math.cos(t*5)*.25*(1-u))}
  if(t<LAND+.42){const k=(t-A('f2'))/(LAND+.42-A('f2'));look(mix(.6,.8,k),mix(6.4,6.0,k),mix(9.0,8.2,k),mix(.3,.6,k),mix(5.4,4.6,sm(.2,.8,k)),0,60)}else{const k=(t-LAND-.42)/(A('g1')-LAND-.42);look(1.7,5.6,mix(6.4,5.6,k),1.4,4.95,-.5,48,-.04)}
  post.push(()=>chips(t));
 }else if(t<A('g2')){ // red lights
  kids();crownOn();const on=t>=RED;red(on?1:0);if(!on&&t>RED-.8){const f=h(Math.floor(t*16))>.5?1:.3;ah.intensity*=f;ak.intensity*=f}
  nova.face(on?'scared':'up');dex.face(on?'scared':'up');for(const s of[nova,dex])s.head.rotation.x=on?0:-.25;af.position.set(0,6,5);af.intensity=on?1.4:1;
  if(t<RED+.05){const k=(t-A('g1'))/1.2;look(mix(-2.5,-1.4,k),mix(8.6,8.2,k),mix(12.2,11.4,k),0,4.9,-2,mix(58,56,k),.03)}else{const k=(t-RED)/(A('g2')-RED);look(mix(.3,.1,k),5.6,mix(8.8,7.8,k),0,4.3,0,mix(62,60,k),-.03)}
  post.push(()=>chips(t));
 }else if(t<A('g3')){ // hands over mouths
  kids();crownOn();red(1);const n=sm(A('g2')+.35,A('g2')+.75,t),d=sm(A('g2')+1.45,A('g2')+1.85,t);nova.face(n>.5?'scared':'nervous');dex.face('scared');cover(nova,n);cover(dex,d);af.intensity=1.8;
  if(t<A('g2')+1.3){const k=(t-A('g2'))/1.3;af.position.set(-1.6,6,5);look(mix(-1.9,-1.6,k),5.4,mix(7.2,6.4,k),-1.35,4.35,.5,46,.03)}else{const k=(t-A('g2')-1.3)/(A('g3')-A('g2')-1.3);af.position.set(1.6,6,5);look(mix(1.9,1.6,k),5.6,mix(6.4,5.6,k),1.4,4.6,-.5,46,-.03)}
  post.push(()=>chips(t));
 }else if(t<A('h2')-.05){ // holding it in; working, until...
  kids();crownOn();red(1);nova.face('scared');dex.face('scared');const up=t>A('h1')+1.25?sm(A('h1')+1.25,A('h1')+1.7,t):0;cover(nova,1);cover(dex,1);
  if(up){holdStrip(nova,-1);nova.aR.rotation.x*=1;nova.face('side');nova.head.rotation.y=-.3*up;nova.head.rotation.x=.1*up;stripG.position.y+=.75;stripG.position.z-=.35;stripG.position.x-=.1;stripG.quaternion.identity();stripG.rotation.set(-.12,.12,.1);cover(nova,1)}
  af.position.set(0,6.4,5);af.intensity=1.8;
  if(t<A('h1')){const k=(t-A('g3'))/(A('h1')-A('g3'));look(mix(2.6,1.4,k),5.6,mix(8.8,8.0,k),.1,4.3,0,mix(62,60,k));nova.head.rotation.y=.12*Math.sin(t*4);dex.head.rotation.y=.12*Math.sin(t*4+1)}
  else if(t<A('h1')+1.2){const k=(t-A('h1'))/1.2;look(mix(-3.4,-2.8,k),7.6,mix(9.4,8.8,k),0,4.5,-.5,54,.02)}
  else{const k=(t-A('h1')-1.2)/(A('h2')-A('h1')-1.2);look(-1.1,5.6,mix(7.6,6.4,k),-1.4,4.2,.5,48)}
  if(t<A('h1'))post.push(()=>chips(t));
 }else if(t<A('h3')){ // the arm
  boothBG(.6);red(1);const k=(t-A('h2'))/(A('h3')-A('h2'));post.push(()=>photo(t,P5,null,{rot:.012,num:k<.25?'5':0,z:mix(1,1.75,sm(.1,.95,k)),fx:mix(.5,.82,sm(.1,.8,k)),fy:mix(.45,.8,sm(.1,.8,k)),circle:sm(.3,.5,k)}));
 }else if(t<A('h4')){ // the empty booth
  const k=(t-A('h3'))/(A('h4')-A('h3'));red(1);kids(-.6,2.6);nova.G.rotation.y=dex.G.rotation.y=Math.PI*1.12;crownOn();cover(nova,1);cover(dex,1);curt.scale.x=.35;curt.position.x=-2.5;innerGlow.material.color.set(0x1a0406);af.position.set(-3,6,0);af.intensity=2;look(mix(1.4,.6,k),8.2,mix(12.4,11,k),mix(-2.4,-2.9,k),5.2,-5,mix(60,55,k),.03);
 }else if(t<A('m1')-.35){ // It was a selfie: they look up, slowly
  const k=(t-A('h4'))/(A('m1')-.35-A('h4'));red(1);kids();crownOn();cover(nova,1);cover(dex,1);const u=sm(.35,.85,k);for(const s of[nova,dex]){s.head.rotation.x=-.4*u;s.face(u>.4?'up':'scared')}cover(nova,1);cover(dex,1);crownOn();af.position.set(0,7,5);af.intensity=1.8;look(mix(.3,.2,k),mix(5.2,4.6,k),mix(8.6,7.6,k),0,mix(4.3,4.6,k),0,62,.03);
 }else if(t<A('i1')){ // SMILE
  if(t<SNAP+.02){red(1);const a=A('m1')-.35,k=sm(a,a+.45,t)*(1-sm(SNAP-.26,SNAP-.04,t));selfieKids();const sc_=sm(A('m1')+.25,A('m1')+.5,t);if(sc_<.5){for(const q of[nova,dex]){q.face('up');q.aR.rotation.set(0,0,-.05);q.head.rotation.x=-.42;cover(q,1)}}
   look(mix(.5,.35,sm(a,SNAP,t)),9.9,6.6,.05,mix(3.1,2.8,k),-.2,mix(64,60,sm(a,SNAP,t)),mix(0,-.05,k));ph.G.visible=true;ph.selfie();ph.face(t>A('m1')-.02?'cheese2':'cheese',.4);const j=t>A('m1')?(h(Math.floor(t*30))-.5)*.05:0;faceCam(ph,mix(.9,.3,k)+j,mix(-4.6,-.42,k)+j,mix(5.9,5.3,sm(a+.4,SNAP,t)),mix(-.05,-.16,k));armA.visible=true;armIn(armA,[2.2,-1.2,5],[.35,-1.45,1.9]);af.position.set(.4,8.4,6.4);af.intensity=3}
  else{const u=t-SNAP;boothBG(.6);red(1);post.push(()=>{photo(t,P5,null,{rot:-.02,num:'5',jolt:14*Math.exp(-u*4),z:mix(1.18,1,sm(0,.4,u))});chips(t,1172)})}
 }else if(t<A('i2')){ // it was gone (every screen is smiling)
  kids();crownOn();nova.face('nervous');dex.face('nervous');const c=A('i1')+1.35;cabs.forEach(q=>{q.s.material.map=smileT});
  if(t<c){const k=(t-A('i1'))/1.35;const op=t<A('i1')+.8;nova.face(op?'shutflat':'nervous');dex.face(op?'shutflat':'nervous');cabs.forEach(q=>{q.s.material.map=SCR[q.i%3][0]});nova.head.rotation.x=dex.head.rotation.x=op?.12:0;crownOn();af.position.set(0,6,5);af.intensity=1.4;look(mix(-.4,-.1,k),5.6,mix(8.0,8.8,k),0,4.3,0,60)}
  else{const k=(t-c)/(A('i2')-c),z=-2.6,on=t>=E('i1')-.55;kids(3.4,z);crownOn();nova.face(natural(t)?'shut':'calm');dex.face('calm');nova.head.rotation.x=dex.head.rotation.x=.06*Math.sin(t*5);if(!on)cabs.forEach(q=>{q.s.material.map=SCR[q.i%3][0]});af.position.set(3.4,6,2);af.intensity=1.2;look(mix(3.9,3.5,k),mix(8.6,8.4,k),mix(6.4,5.4,k),3.4,4.6,-4.2,mix(60,56,k))}
 }else if(t<A('j1')){ // one more
  const k=(t-A('i2'))/(A('j1')-A('i2'));nova.G.visible=dex.G.visible=false;const f=t-A('i2')-.35;if(f>0)bfl.intensity=26*Math.exp(-f*5);
  if(t<A('i2')+.95){look(mix(-3.4,-3.8,k),5.6,mix(5.4,4.4,k),-5.0,5.6,-7,60,-.03)}else{const q=sm(A('i2')+.95,A('j1')-.1,t);emerge(card,.95,mix(.05,1,q));look(mix(-2.8,-3.0,q),4.7,mix(-1.6,-2.4,q),-3.3,4.3,-5.5,46,.04)}
 }else if(t<A('j2')){ // not in this one
  const k=(t-A('j1'))/(A('j2')-A('j1'));kids();nova.G.rotation.y=.22;dex.G.rotation.y=-.22;crownOn();nova.face('nervous');dex.face('nervous');nova.head.rotation.x=dex.head.rotation.x=.16;crownOn();holdStrip(nova,1,card);card.position.y+=.75;card.position.z-=.3;card.rotation.set(-.1,.1,-.06);if(k>.55){nova.face('scared');dex.face('scared')}af.position.set(0,6,5);af.intensity=1.6;look(mix(.2,.05,k),5.8,mix(8.6,7.6,k),0,4.2,0,mix(60,58,k));
 }else if(t<A('j3')){ // it's you
  boothBG(.6);blur=11;const k=(t-A('j2'))/(A('j3')-A('j2')),c=A('j2')+1.0;post.push(()=>{dark(.35);photo(t,P6,A('j2')-.05,t<c?{num:'6',rot:-.012,z:mix(1,1.1,k*2)}:{rot:-.012,z:mix(1.7,2.0,k),fx:.47,fy:.42})});
 }else if(t<A('j4')){ // too late to cover it
  const c=A('j3')+1.05;if(t<c){boothBG(.6);blur=11;const u=t-A('j3'),q=sm(.05,.55,u);post.push(()=>{dark(.35);photo(t,P6,null,{num:'6',rot:-.012});blockThumb(mix(1150,620,q),mix(1650,820,q),1.9,mix(-.6,-.25,q))})}
  else{const k=(t-c)/(A('j4')-c);dex.G.visible=false;nova.G.position.set(0,0,0);nova.G.rotation.set(0,0,0);nova.face('scared');red(sm(.5,.51,k));af.position.set(.4,5.8,4);af.intensity=1.8;look(mix(.3,.1,k),5.4,mix(7.0,6.0,k),0,4.4,0,46,.03)}
 }else{ // the arm... and who it belongs to
  boothBG(.6);blur=11;if(t<DUCK){const k=(t-A('j4'))/(DUCK-A('j4'));post.push(()=>{dark(.4);photo(t,P6,null,{rot:-.012,num:k<.25?'6':0,z:mix(1,1.7,sm(.12,.9,k)),fx:mix(.5,.8,sm(.12,.8,k)),fy:mix(.5,.8,sm(.12,.8,k)),circle:sm(.35,.6,k)})})}
  else{const u=t-DUCK;post.push(()=>{dark(.4);photo(t,P6B,null,{rot:.01,jolt:16*Math.exp(-u*3),z:mix(1,1.3,sm(0,3.8,u)),fx:.62,fy:.55,S:mix(860,540,sm(END.t-.1,END.t+.2,t)),y:mix(270,215,sm(END.t-.1,END.t+.2,t))})})}
 }
 if([[LAND,.3],[RED,.3],[A('m1'),.5]].some(([q,d])=>t>=q&&t<q+d)){cam.position.x+=.07*(h(t*60)-.5);cam.position.y+=.07*(h(t*61)-.5)}
