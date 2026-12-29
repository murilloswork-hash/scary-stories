// Don't Answer Twice. New set: a classroom (C) in four lights (day, flicker, dark second roll, next morning).
// New looks: Ava (two buns, purple hoodie), Leo (orange curls, green sweater), Mr. Hale (bald, glasses, mustache, sweater vest, tie), 10 classmates.
const A=k=>at[k].t,E=k=>at[k].t+at[k].d;
const natural=t=>{const n=Math.floor(t/2.3);const b=n*2.3+h(n)*1.6;return t>=b&&t<b+.13};
const FLASH=[.02,A('c3')-.04,A('d3')+2.45,E('f3')+.28,A('g4')+1.3];
const END={t:E('h2')+.45,lines:[['WOULD YOU','#fff'],['ANSWER?','#ff3b30'],['FOLLOW FOR MORE','#ffd91a',54]]};
window.TOTAL=TL.total;
// ---------- helpers
const sign=(s,bg,fg,w=1024,hh=256,sz=150,font='Montserrat')=>ctex(w,hh,g=>{g.fillStyle=bg;g.fillRect(0,0,w,hh);g.fillStyle=fg;g.font=`900 ${sz}px ${font}`;g.textAlign='center';g.textBaseline='middle';g.fillText(s,w/2,hh/2+6)});
const plate=(tex,w,hh,basic)=>new T.Mesh(new T.PlaneGeometry(w,hh),basic?new T.MeshBasicMaterial({map:tex}):new T.MeshLambertMaterial({map:tex}));
const hair=(s,c,parts)=>{const m=M(c);parts.forEach(a=>{const b=box(a[0],a[1],a[2],m,a[3],a[4],a[5],.08);if(a[6])b.rotation.x=a[6];s.head.add(b)});return m};
faces.laugh=ctex(512,512,g=>{g.lineCap='round';g.strokeStyle='#17110f';g.lineWidth=15;for(const x of[166,346]){g.beginPath();g.moveTo(x-40,238);g.quadraticCurveTo(x,188,x+40,238);g.stroke()}
 g.lineWidth=17;g.beginPath();g.moveTo(120,150);g.lineTo(196,140);g.moveTo(392,150);g.lineTo(316,140);g.stroke();
 g.fillStyle='#3b1512';g.beginPath();g.moveTo(170,330);g.quadraticCurveTo(256,350,342,330);g.quadraticCurveTo(320,440,256,440);g.quadraticCurveTo(192,440,170,330);g.fill();g.lineWidth=11;g.stroke();
 g.fillStyle='#f7f3e4';g.fillRect(196,336,120,26)});
// ---------- CLASSROOM
const C=new T.Scene();C.background=new T.Color(0x05070d);C.fog=new T.Fog(0x080a12,24,60);
const tileF=ctex(512,512,g=>{for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.fillStyle=(i+j)%2?'#c9c3b2':'#9fa7a3';g.fillRect(i*64,j*64,64,64)}g.fillStyle='rgba(0,0,0,.18)';for(let i=0;i<8;i++){g.fillRect(i*64,0,2,512);g.fillRect(0,i*64,512,2)}});tileF.wrapS=tileF.wrapT=T.RepeatWrapping;tileF.repeat.set(4,4);
{const f=new T.Mesh(new T.PlaneGeometry(26,24),M(0xffffff,{map:tileF}));f.rotation.x=-Math.PI/2;f.position.z=-2.5;f.receiveShadow=true;C.add(f);
 const wm=M(0xffffff,{map:wallT('#d9cfa8','#d0c69e')});const lo=M(0x4f6f8a);
 const wl=(w,x,z,r)=>{const q=new T.Mesh(new T.PlaneGeometry(w,13),wm);q.position.set(x,6.5,z);q.rotation.y=r;q.receiveShadow=true;C.add(q);const b=new T.Mesh(new T.PlaneGeometry(w,3),lo);b.position.set(x+Math.sin(r)*.02,1.5,z+Math.cos(r)*.02);b.rotation.y=r;C.add(b)};
 wl(26,0,-14.5,0);wl(26,0,9.5,Math.PI);wl(24,-13,-2.5,Math.PI/2);wl(24,13,-2.5,-Math.PI/2);
 const ce=new T.Mesh(new T.PlaneGeometry(26,24),M(0xd8d8d0));ce.rotation.x=Math.PI/2;ce.position.set(0,13,-2.5);C.add(ce);
 for(const[x,z,r]of[[0,-14.45,0],[0,9.45,Math.PI]])C.add(Object.assign(box(26,.25,.2,M(0x2c3e50),x,3.05,z,.02),{}));
 // chalkboard frame
 C.add(box(15.2,6.0,.3,M(0x7a5232),0,7.2,-14.4,.05),box(15.2,.35,.9,M(0x7a5232),0,4.1,-14.1,.05));
 // teacher desk
 C.add(box(5.6,.35,2.8,M(0x6b4327),-6.5,3.4,-11.2,.05),box(5.4,3.2,.2,M(0x5b3a22),-6.5,1.7,-10,.03),box(.3,3.2,2.6,M(0x5b3a22),-9.1,1.7,-11.2,.03),box(.3,3.2,2.6,M(0x5b3a22),-3.9,1.7,-11.2,.03));
 C.add(box(.9,.9,.9,M(0xd23b2a),-7.6,4.05,-11.2,.25),box(.12,.4,.12,M(0x3a7a2a),-7.6,4.65,-11.2,.03),box(1.8,.5,1.3,M(0x2b4f8f),-5.4,3.83,-11.4,.04),box(1.7,.35,1.2,M(0xd8b04a),-5.4,4.25,-11.4,.04));
 // shelf on the back wall + backpacks
 C.add(box(12,2.6,1.6,M(0x8a6a44),2,1.3,8.6,.05));[0xd03a2a,0x2f7de0,0xf2b81c,0x2f9e5a,0x8a3fb0].forEach((c,i)=>C.add(box(1.2,1.5,.8,M(c),-2.5+i*2.2,3.35,8.6,.25)));
 // posters on the right wall
 [[13,-9,0xf2b81c,'READ!'],[13,-1,0x2f7de0,'MATH']].forEach(a=>{const p=plate(sign(a[3],'#'+a[2].toString(16).padStart(6,'0'),'#fff',512,512,140),2.6,2.6);p.position.set(a[0]-.06,7.4,a[1]);p.rotation.y=-Math.PI/2;C.add(p)});
}
// chalk text on the board (changes the next morning)
const boardC=document.createElement('canvas');boardC.width=1536;boardC.height=600;const boardT=new T.CanvasTexture(boardC);boardT.colorSpace=T.SRGBColorSpace;
let boardS='';const setBoard=s=>{if(s===boardS)return;boardS=s;const g=boardC.getContext('2d');g.fillStyle='#2f4a3a';g.fillRect(0,0,1536,600);g.fillStyle='rgba(255,255,255,.06)';for(let i=0;i<40;i++)g.fillRect(rnd()*1536,rnd()*600,160,30);g.fillStyle='#eef0e6';g.font='700 92px Montserrat';g.textAlign='left';s.split('\n').forEach((q,i)=>g.fillText(q,70,140+i*130));boardT.needsUpdate=true};
const board=new T.Mesh(new T.PlaneGeometry(14.4,5.4),new T.MeshLambertMaterial({map:boardT}));board.position.set(0,7.2,-14.22);C.add(board);
// wall clock (redrawn every frame)
const clockC=document.createElement('canvas');clockC.width=clockC.height=256;const clockT=new T.CanvasTexture(clockC);clockT.colorSpace=T.SRGBColorSpace;
const setClock=(hh,mm,ss)=>{const g=clockC.getContext('2d');g.fillStyle='#f6f3e8';g.beginPath();g.arc(128,128,124,0,7);g.fill();g.lineWidth=12;g.strokeStyle='#1d1d1d';g.stroke();g.fillStyle='#1d1d1d';for(let i=0;i<12;i++){const a=i/12*6.283;g.fillRect(128+Math.sin(a)*100-5,128-Math.cos(a)*100-5,10,10)}
 g.lineCap='round';const hand=(a,l,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(128,128);g.lineTo(128+Math.sin(a)*l,128-Math.cos(a)*l);g.stroke()};hand((hh+mm/60)/12*6.283,58,13,'#1d1d1d');hand(mm/60*6.283,90,9,'#1d1d1d');hand(ss/60*6.283,100,4,'#d22');g.fillStyle='#d22';g.beginPath();g.arc(128,128,9,0,7);g.fill();clockT.needsUpdate=true};
const clock=new T.Mesh(new T.CircleGeometry(1.15,40),new T.MeshBasicMaterial({map:clockT,color:0xb0b0b0}));clock.position.set(9.2,10.6,-14.35);C.add(clock);C.add(box(2.6,2.6,.15,M(0x1d1d1d),9.2,10.6,-14.45,1.2));
// windows on the left wall: day and night skies
const daySky=ctex(256,320,g=>{const q=g.createLinearGradient(0,0,0,320);q.addColorStop(0,'#9fc3e0');q.addColorStop(1,'#dfe9ee');g.fillStyle=q;g.fillRect(0,0,256,320);g.fillStyle='#e9eff2';for(let i=0;i<5;i++){g.beginPath();g.ellipse(rnd()*256,40+rnd()*90,50,16,0,0,7);g.fill()}g.fillStyle='#4f7a3a';g.fillRect(0,250,256,70);g.fillStyle='#2f5a2a';for(let i=0;i<7;i++){g.beginPath();g.arc(i*42+10,250,26+rnd()*12,Math.PI,0);g.fill()}});
const nightSky=ctex(256,320,g=>{const q=g.createLinearGradient(0,0,0,320);q.addColorStop(0,'#030305');q.addColorStop(1,'#1a0605');g.fillStyle=q;g.fillRect(0,0,256,320);g.fillStyle='#050404';for(let i=0;i<7;i++){g.beginPath();g.arc(i*42+10,250,26+rnd()*12,Math.PI,0);g.fill()}g.fillRect(0,250,256,70)});
const wins=[-9,-3.5,2].map(z=>{const g=new T.Group();const d=new T.Mesh(new T.PlaneGeometry(4,5),new T.MeshBasicMaterial({map:daySky}));const n=new T.Mesh(new T.PlaneGeometry(4,5),new T.MeshBasicMaterial({map:nightSky}));n.position.z=.01;g.add(d,n);const f=M(0xeeeae0);[[4.5,.3,0,2.6],[4.5,.3,0,-2.6],[.3,5.4,2.1,0],[.3,5.4,-2.1,0],[.16,5,0,0],[4,.16,0,0]].forEach(a=>g.add(box(a[0],a[1],.3,f,a[2],a[3],.1,.03)));g.position.set(-12.9,7.2,z);g.rotation.y=Math.PI/2;g.scale.set(.85,.85,.85);C.add(g);return n});
// door with window + exit sign on the right wall, near the back
{const g=new T.Group();g.add(box(.3,7.4,3.4,M(0x8a5a38),0,3.7,0,.04),box(.3,.3,.3,M(0xe0b040),-.25,3.6,-1.2,.1));const wn=new T.Mesh(new T.PlaneGeometry(1.2,1.8),new T.MeshBasicMaterial({color:0x1d2430}));wn.position.set(-.17,5.3,.3);wn.rotation.y=-Math.PI/2;g.add(wn);g.position.set(12.85,0,5.5);C.add(g)}
const exitS=plate(sign('EXIT','#3a0806','#ff3b30',512,256,170),1.6,.8,1);exitS.position.set(12.85,8.4,5.5);exitS.rotation.y=-Math.PI/2;C.add(exitS);
// perfect attendance poster (left wall, between the back windows) with gold stars
const pa=plate(ctex(512,640,g=>{g.fillStyle='#fffaf0';g.fillRect(0,0,512,640);g.fillStyle='#1d3f8f';g.fillRect(0,0,512,150);g.fillStyle='#fff';g.font='900 62px Montserrat';g.textAlign='center';g.fillText('PERFECT',256,72);g.fillText('ATTENDANCE',256,134);
 const star=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<10;i++){const a=i/10*6.283-1.5708,q=i%2?r*.45:r;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.fill()};star(256,300,120,'#f2b81c');g.fillStyle='#1d1d1d';g.font='900 120px Montserrat';g.fillText('LEO',256,540);for(const x of[80,432])star(x,600,26,'#f2b81c')}),2.6,3.25);
pa.position.set(-12.85,6.6,5.6);pa.rotation.y=Math.PI/2;C.add(pa);
// ceiling lights
const panels=[];for(const x of[-5.5,5.5])for(const z of[-9,-2,5]){const b=new T.Mesh(new T.BoxGeometry(3.6,.2,1.3),new T.MeshBasicMaterial({color:0xf4f8ff}));b.position.set(x,12.85,z);C.add(b);const l=new T.PointLight(0xfff6e6,9,22,1);l.position.set(x,11.6,z);C.add(l);panels.push({b,l})}
const setPanels=(k,mask)=>panels.forEach((p,i)=>{const on=mask?mask[i]:1;p.b.material.color.set(on&&k>0?0xf4f8ff:0x1d1f22);p.l.intensity=on?9*k:0});
const ch=new T.HemisphereLight(0xe8eef8,0x504840,1.0);C.add(ch);
const sun=new T.DirectionalLight(0xfff0d8,1.4);sun.position.set(-14,12,4);sun.target.position.set(0,0,-2);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.04;Object.assign(sun.shadow.camera,{left:-16,right:16,top:16,bottom:-16});C.add(sun,sun.target);
const red=new T.PointLight(0xff2a1a,0,40,1);red.position.set(0,9,-12.5);C.add(red);const exitL=new T.PointLight(0xff3020,0,10,1);exitL.position.set(12,8,5.5);C.add(exitL);
const fc=new T.PointLight(0xdfe8ff,0,10,1);C.add(fc);
// ---------- desks
const XS=[-6.3,-2.1,2.1,6.3],ZS=[-6,-1.5,3];
const blankT=ctex(256,320,g=>{g.fillStyle='#fbfbf6';g.fillRect(0,0,256,320);g.fillStyle='#1d1d1d';g.font='700 30px Montserrat';g.fillText('Name:',18,44);g.fillStyle='#9ab';for(let i=0;i<7;i++)g.fillRect(18,90+i*32,220,3);g.fillRect(110,48,128,3)});
const hereT=ctex(256,320,g=>{g.fillStyle='#fbfbf6';g.fillRect(0,0,256,320);g.fillStyle='#9ab';for(let i=0;i<7;i++)g.fillRect(18,90+i*32,220,3);g.save();g.translate(128,170);g.rotate(-.12);g.fillStyle='#c4161c';g.font='900 96px Montserrat';g.textAlign='center';g.textBaseline='middle';g.fillText('HERE',0,0);g.restore()});
const desks=[],papers=[];
for(const z of ZS)for(const x of XS){const d=new T.Group();const top=M(0xc89a62),leg=M(0x5a5f66),seat=M(0x2f6fb0);
 d.add(box(3.2,.25,2.0,top,0,3.08,-2.2,.04));for(const[a,b]of[[-1.45,-1.35],[1.45,-1.35],[-1.45,-3.05],[1.45,-3.05]])d.add(box(.16,2.95,.16,leg,a,1.47,b,0));
 d.add(box(2.2,.22,2.0,seat,0,1.32,.05,.05),box(2.2,1.9,.22,seat,0,3.1,1.0,.05));for(const[a,b]of[[-.95,-.8],[.95,-.8],[-.95,.9],[.95,.9]])d.add(box(.14,1.3,.14,leg,a,.65,b,0));
 const p=new T.Mesh(new T.PlaneGeometry(1.25,1.56),new T.MeshLambertMaterial({map:blankT}));p.rotation.x=-Math.PI/2;p.rotation.z=(h(x*3+z)-.5)*.3;p.position.set(x>0?-.85:.85,3.215,-2.3);d.add(p);
 d.position.set(x,0,z);C.add(d);desks.push(d);papers.push(p)}
// ---------- people
const seatPose=s=>{s.lL.rotation.set(-1.57,0,.04);s.lR.rotation.set(-1.57,0,-.04);s.aL.rotation.set(-1.15,0,.12);s.aR.rotation.set(-1.15,0,-.12)};
const kid=(p,hc,parts)=>{const s=avatar({kind:'bare',...p});hair(s,hc,parts);C.add(s.G);return s};
const ava=kid({skin:0xf3c9a4,top:0x7a4fd8,pant:0x34507a,shoe:0xffffff},0x3a2418,[[1.62,.42,1.55,0,1.44,-.02],[1.6,1.0,.3,0,.95,-.68],[.2,.7,1.1,.79,1.08,-.12],[.2,.7,1.1,-.79,1.08,-.12],[1.5,.26,.26,0,1.36,.66],[.62,.62,.62,.58,1.86,-.15],[.62,.62,.62,-.58,1.86,-.15]]);
ava.G.add(box(1.6,.55,.55,M(0x6a3fc6),0,3.95,-.6,.15));
const leo=kid({skin:0xd29a6e,top:0x2f9e5a,pant:0x2b2b33,shoe:0xd03a2a},0xc8571d,[[1.62,.45,1.55,0,1.45,-.02],[1.6,.8,.3,0,1.05,-.68],[.2,.6,1.1,.79,1.1,-.12],[.2,.6,1.1,-.79,1.1,-.12],[1.5,.24,.26,0,1.4,.66],[.42,.42,.42,-.45,1.74,.35],[.42,.42,.42,.1,1.78,.45],[.42,.42,.42,.52,1.73,.2],[.42,.42,.42,-.3,1.8,-.25],[.42,.42,.42,.35,1.8,-.35]]);
leo.G.add(box(2.02,.36,1.02,M(0xf2f2f2),0,3.85,0,.05));
const KIDS=[[0xb87d52,0xe0662a,0x1b1614],[0xeab98c,0x2f7de0,0xd9b45a],[0x8d5a3b,0xf2b81c,0x120c0a],[0xf1d0b0,0xd23b6a,0x7a4a2a],[0xc68a5c,0x3aa3a0,0x2a1a10],[0xe2b08a,0x8a3fb0,0xa33a1a],[0x9a6040,0x5f7d2a,0x0f0b09],[0xf0c8a0,0xc0392b,0xe8d48a],[0xb07850,0x34495e,0x3a2114],[0xe8bc94,0xf08a24,0x241812]];
const kids=KIDS.map((k,i)=>kid({skin:k[0],top:k[1],pant:[0x2b3a5a,0x3b3b44,0x4a3a2a][i%3],shoe:[0x222222,0xeeeeee,0x8a2a2a][i%3]},k[2],i%2?[[1.62,.45,1.55,0,1.45,-.02],[1.6,.9,.3,0,1.0,-.68],[.2,.6,1.1,.79,1.1,-.12],[.2,.6,1.1,-.79,1.1,-.12]]:[[1.62,.4,1.55,0,1.42,-.02],[1.6,.5,.3,0,1.2,-.68]]));
const SEATS=[];ZS.forEach((z,r)=>XS.forEach((x,c)=>SEATS.push([x,z,r,c])));
const avaSeat=SEATS.find(s=>s[0]==2.1&&s[1]==3),leoSeat=SEATS.find(s=>s[0]==-2.1&&s[1]==3);
const others=SEATS.filter(s=>s!==avaSeat&&s!==leoSeat);
const sitAt=(s,q)=>{s.G.position.set(q[0],0,q[1]);s.G.rotation.set(0,Math.PI,0);seatPose(s)};
const hale=avatar({kind:'bare',skin:0xe6b48e,top:0x6b2238,pant:0x3d3d46,shoe:0x3b2414});C.add(hale.G);hale.G.scale.setScalar(1.15);
hair(hale,0x8c8c8c,[[.2,.55,1.0,.78,.86,-.18],[.2,.55,1.0,-.78,.86,-.18],[1.56,.55,.26,0,.88,-.68]]);
{const gm=M(0x1a1a1a);for(const x of[-.25,.25]){hale.head.add(box(.46,.05,.05,gm,x,1.0,.74,0),box(.46,.05,.05,gm,x,.66,.74,0),box(.05,.38,.05,gm,x-.21,.83,.74,0),box(.05,.38,.05,gm,x+.21,.83,.74,0))}hale.head.add(box(.06,.05,.05,gm,0,.92,.74,0),box(.6,.11,.08,M(0x6a6a6a),0,.58,.745,.03));
 hale.G.add(box(1.05,.28,.12,M(0xf4f4f0),0,3.88,.52,.03),box(.28,1.3,.07,M(0xd8a21c),0,3.15,.54,.02))}
const book=new T.Group();{const cv=M(0x8a1a1a),pg=M(0xf6f2e4);const l=box(1.1,.08,1.4,pg,-.58,0,0,.02),r=box(1.1,.08,1.4,pg,.58,0,0,.02);l.rotation.z=.12;r.rotation.z=-.12;book.add(box(2.4,.06,1.5,cv,0,-.07,0,.02),l,r)}
book.position.set(0,3.15,1.55);book.rotation.x=-.75;hale.G.add(book);
const haleHold=(t)=>{hale.aL.rotation.set(-1.05,0,-.42);hale.aR.rotation.set(-1.05,0,.42);hale.head.rotation.x=.12};
// ---------- 2D overlays
const NAMES=['AVA','BEN','CHLOE','DEV','ELLA','FINN','LEO','MIA','NOAH','RUBY','SAM','ZOE'];
const tick=(x,y,k,c='#1f6b2a')=>{if(k<=0)return;o.save();o.strokeStyle=c;o.lineWidth=9;o.lineCap='round';o.beginPath();const a=cl(k*2),b=cl(k*2-1);o.moveTo(x,y);o.lineTo(x+16*a,y+16*a);if(b>0)o.lineTo(x+16+30*b,y+16-40*b);o.stroke();o.restore()};
const redX=(x,y,k,s=1)=>{if(k<=0)return;o.save();o.strokeStyle='#d0101a';o.lineWidth=13*s;o.lineCap='round';const a=cl(k*2),b=cl(k*2-1);o.beginPath();o.moveTo(x-22*s,y-22*s);o.lineTo(x-22*s+44*s*a,y-22*s+44*s*a);if(b>0){o.moveTo(x+22*s,y-22*s);o.lineTo(x+22*s-44*s*b,y-22*s+44*s*b)}o.stroke();o.restore()};
// st: {c1:n ticks in column 1 (with tick times), x:[row,t0] red Xs, ptr:row (float), ptrCol, dim, red}
function bookPage(t,t0,st){scaled(540,720,pop(t,t0,.2),()=>{o.save();o.translate(Math.sin(t*1.2)*5,Math.sin(t*.9)*4);o.rotate(-.02+Math.sin(t*.7)*.006);
 o.shadowColor='rgba(0,0,0,.7)';o.shadowBlur=50;rr(150,236,780,960,18,st.dark?'#d8d0b8':'#f7f2e2');o.shadowBlur=0;
 o.fillStyle='#8a1a1a';o.fillRect(150,236,780,108);F(50);tx('ATTENDANCE',540,306,'#fff','center');
 F(30,700);tx('NAME',196,394,'#7a6a5a');tx('1',688,394,'#7a6a5a','center');tx('2',836,394,st.red?'#b01018':'#7a6a5a','center');
 o.fillStyle='rgba(30,60,140,.25)';for(let i=0;i<=12;i++)o.fillRect(180,410+i*62,720,3);o.fillStyle='rgba(200,40,40,.4)';o.fillRect(616,372,3,790);o.fillRect(762,372,3,790);
 if(st.ptr!=null){const y=410+st.ptr*62;o.fillStyle=st.red?'rgba(220,30,30,.22)':'rgba(255,215,40,.35)';o.fillRect(182,y+3,718,59)}
 NAMES.forEach((n,i)=>{F(40,700);tx(n,200,456+i*62,'#1d2433')});
 (st.c1||[]).forEach((q,i)=>tick(670,425+i*62,(t-q)/.25));(st.c2||[]).forEach((q,i)=>q!=null&&tick(818,425+i*62,(t-q)/.25));
 (st.x||[]).forEach(([r,q])=>redX(836,441+r*62,(t-q)/.45,1.05));
 if(st.ptr!=null){const y=441+st.ptr*62,px=st.ptrCol==2?905:760;o.save();o.translate(px,y);o.rotate(-.6);o.fillStyle=st.red?'#5a0d10':'#2a2a2a';o.fillRect(0,-9,150,18);o.fillStyle=st.red?'#d0101a':'#f2b81c';o.fillRect(20,-9,130,18);o.fillStyle='#e8c89a';o.beginPath();o.moveTo(0,-9);o.lineTo(-28,0);o.lineTo(0,9);o.fill();o.restore()}
 o.restore()})}
function paper(t,t0,kind){scaled(540,720,pop(t,t0,.2),()=>{o.save();const j=kind=='here'&&t-t0<.5?(h(Math.floor(t*30))-.5)*16:0;o.translate(Math.sin(t*1.1)*5+j,Math.sin(t*.8)*4);o.rotate(kind=='here'?.025:-.025);
 o.shadowColor='rgba(0,0,0,.7)';o.shadowBlur=50;rr(170,250,740,930,12,kind=='old'?'#f4ecd6':'#fbfbf6');o.shadowBlur=0;
 F(34,700);tx('SPELLING TEST',540,330,'#6a7a8a','center');F(44,700);tx('Name:',220,450,'#1d1d1d');o.fillStyle='#1d1d1d';o.fillRect(370,462,480,4);o.fillStyle='rgba(30,60,140,.3)';for(let i=0;i<7;i++)o.fillRect(220,560+i*80,640,3);
 if(kind=='old'||kind=='leo'){F(86,900);tx('Leo',400,448,'#1a3fa8');o.strokeStyle='#1a3fa8';o.lineWidth=8;o.beginPath();o.arc(640,420,36,0,7);o.stroke();o.fillStyle='#1a3fa8';o.beginPath();o.arc(628,410,6,0,7);o.arc(652,410,6,0,7);o.fill();o.beginPath();o.arc(640,424,20,.3,2.84);o.stroke();
  F(40,700);['1. friend','2. school','3. answer'].forEach((s,i)=>tx(s,240,550+i*80,'#1a3fa8'))}
 if(kind=='here'){o.save();o.translate(560,760);o.rotate(-.1);F(230,900);o.textAlign='center';o.fillStyle='#c4161c';o.fillText('HERE',0,40);o.restore();F(70,900);tx('HERE',380,448,'#c4161c')}
 o.restore()})}
// ---------- modes
const mode=(m,t)=>{for(const n of wins)n.visible=m=='dark';exitL.intensity=0;
 if(m=='day'){setPanels(1);ch.intensity=1.0;ch.color.set(0xe8eef8);sun.intensity=1.4;sun.color.set(0xfff0d8)}
 if(m=='morning'){setPanels(.8);ch.intensity=1.05;ch.color.set(0xfff2dc);sun.intensity=2.2;sun.color.set(0xffd8a0)}
 if(m=='flicker'){const n=Math.floor(t*14),on=h(n)>.45?1:h(n+3)>.7?.25:0;setPanels(on,[1,h(n+1)>.3,1,h(n+2)>.5,1,1]);ch.intensity=.35+.6*on;sun.intensity=.5+.8*on}
 if(m=='dark'){setPanels(0);ch.intensity=.32;ch.color.set(0x7f8fb8);sun.intensity=0;if(!red.intensity)red.intensity=2.2;exitL.intensity=3}};
const haleAt=()=>{hale.G.position.set(0,0,-10.6);hale.G.rotation.set(0,0,0);haleHold()};
const hface=[0,5.45,-9.68];
window.frame=t=>{let sc=C,blur=0,black=0,chB=0;const post=[];
 red.intensity=0;fc.intensity=0;fc.distance=10;fc.color.set(0xdfe8ff);[ava,leo,...kids,hale].forEach(s=>{idle(s,t);s.G.visible=true});sitAt(ava,avaSeat);sitAt(leo,leoSeat);kids.forEach((s,i)=>{sitAt(s,others[i]);s.face(natural(t+i*.7)?'shut':'calm')});haleAt();
 ava.face(natural(t+.3)?'shut':'calm');leo.face(natural(t+1.1)?'shut':'calm');hale.face('calm');papers.forEach(p=>p.material.map=blankT);
 setBoard('SPELLING TEST\nfriend  school  answer');setClock(2,12,(t*1+20)%60);let m='day';
 const ecu=(face,k,dx=0,roll=0)=>{hale.face(face);m='dark';red.intensity=3;fc.position.set(.3,5.2,-7.6);fc.color.set(0xffd0c0);fc.intensity=1.6;const sh=t%1<.0?0:0;look(.25+dx,5.55,mix(-5.6,-6.2,k),0,5.42,-9.7,mix(36,33,k),roll)};
 if(t<A('a2')){ // HOOK: Mr. Hale, second roll
  m='dark';hale.face('evil',.4);red.intensity=3.4;fc.position.set(.3,5.2,-7.4);fc.color.set(0xffc0b0);fc.intensity=1.8;
  if(t<1.85){const k=t/1.85;look(mix(.4,.2,k),5.5,mix(-4.4,-5.2,k),0,4.9,-10,mix(44,40,k),.03)}else{const k=sm(1.85,A('a2'),t);look(.2,5.5,mix(-5.8,-6.4,k),0,5.4,-9.7,mix(34,31,k),-.04)}
 }else if(t<A('b1')){ // wide: the class
  const k=(t-A('a2'))/(A('b1')-A('a2'));look(mix(10.5,8.5,k),10.5,8.4,mix(-1,0,k),3.6,-7,58);
 }else if(t<A('b2')){ // Mr. Hale opens the book (normal)
  const k=(t-A('b1'))/(A('b2')-A('b1'));if(t<A('b1')+1.5){look(mix(.5,-.2,k),5.4,-3.9,0,4.8,-10.4,46)}else{look(1,5,-5.4,0,4.6,-10.4,44);blur=6;post.push(()=>{dark(.25);bookPage(t,A('b1')+1.5,{ptr:0})})}
 }else if(t<A('b3')){ // "Ava?"
  hale.head.rotation.x=-.05;const k=(t-A('b2'))/(A('b3')-A('b2'));look(.7,5.5,mix(-5.4,-5.9,k),0,5.35,-9.7,36);
 }else if(t<A('b4')){ // Ava: "Here."
  const r=sm(A('b3')-.15,A('b3')+.2,t);ava.aR.rotation.set(mix(-1.15,-2.9,r),0,-.12);ava.face('calm');fc.position.set(2.6,5.4,.4);fc.intensity=1.2;look(2.5,6.2,mix(-.9,-.6,(t-A('b3'))/.6),2.1,4.8,2.3,44);
 }else if(t<A('b5')){ // book: tick Ava, point at Leo
  look(1,5,-5.4,0,4.6,-10.4,44);blur=6;post.push(()=>{dark(.25);bookPage(t,A('b4')-.5,{c1:[A('b4')-.4],ptr:mix(0,6,sm(A('b4')-.1,A('b4')+.4,t))})});
 }else if(t<A('c1')){ // Leo: "Here!"
  const r=sm(A('b5')-.15,A('b5')+.15,t);leo.aL.rotation.set(mix(-1.15,-3.0,r),0,.12+Math.sin(t*14)*.08*r);leo.face('calm');fc.position.set(-1.6,5.4,.4);fc.intensity=1.2;look(-1.7,6.2,mix(-.9,-.6,(t-A('b5'))/.8),-2.1,4.9,2.3,44);
 }else if(t<A('c2')){ // lights flicker, clock stops
  m='flicker';const stop=A('c1')+1.75;
  if(t<A('c1')+1.05){const k=(t-A('c1'))/1.05;look(0,7.5,mix(5,4,k),0,6,-12,56)}
  else{const s0=(t*1+20)%60;const ss=t<stop?Math.floor(s0):Math.floor((stop+20)%60);setClock(2,13,ss);const k=sm(A('c1')+1.05,A('c2'),t);look(mix(8.4,8.8,k),10.4,mix(-9.4,-10.2,k),9.2,10.6,-14.3,mix(42,36,k))}
 }else if(t<A('c3')){ // dark. he opens the book again
  m='dark';setClock(2,13,33);hale.face('stare');book.rotation.x=-.75;const k=sm(A('c2'),A('c3'),t);fc.position.set(0,5,-6.5);fc.intensity=1;look(mix(.3,0,k),5.1,mix(-3.4,-5.0,k),0,4.9,-10.2,46);
 }else if(t<A('c4')){ // "Ava." (2nd time)
  setClock(2,13,33);const k=sm(A('c3'),A('c4'),t);ecu('evil',k);hale.face('evil',.5);
 }else if(t<A('c5')){ // nobody moves: front row faces, then the finger goes down the list
  m='dark';setClock(2,13,33);kids.forEach(s=>s.face('nervous'));ava.face('nervous');leo.face('nervous');
  if(t<A('c4')+1.8){const k=(t-A('c4'))/1.8;hale.G.visible=false;chB=.35;fc.position.set(mix(-5,5,k),5,-9);fc.intensity=2.2;look(mix(-6,6,k),5.5,-10.6,mix(-6,6,k),4.6,-6,50)}
  else{look(1,5,-5.4,0,4.6,-10.4,44);blur=7;const q=cl((t-A('c4')-1.8)/(A('c6')-A('c4')-1.8));post.push(()=>{dark(.45);bookPage(t,A('c4')+1.8,{dark:1,red:1,c1:NAMES.map(()=>-9),ptrCol:2,ptr:6*Math.pow(q,.6)})})}
 }else if(t<A('c6')){ // the finger slows down at Leo
  m='dark';look(1,5,-5.4,0,4.6,-10.4,44);blur=7;const q=cl((t-A('c4')-1.8)/(A('c6')-A('c4')-1.8));post.push(()=>{dark(.45);bookPage(t,A('c4')+1.8,{dark:1,red:1,c1:NAMES.map(()=>-9),ptrCol:2,ptr:6*Math.pow(q,.6)})});
 }else if(t<A('c7')){ // "Leo." (2nd time): low angle
  m='dark';hale.face('evil',.5);red.intensity=3;fc.position.set(.3,4.6,-7.6);fc.color.set(0xffd0c0);fc.intensity=1.6;const k=sm(A('c6'),A('c7'),t);look(.1,mix(4.5,4.7,k),mix(-6.0,-6.4,k),0,5.5,-9.7,40,.06);
 }else if(t<A('d1')){ // perfect attendance poster, then Leo's hand twitches
  m='dark';leo.face('nervous');ava.face('nervous');
  if(t<A('c7')+1.9){const k=(t-A('c7'))/1.9;exitL.intensity=0;fc.position.set(-10,6.6,5.6);fc.color.set(0xffe6c0);fc.intensity=2.4;look(-8.6,6.2,mix(6.6,6.2,k),-12.9,5.9,5.6,mix(62,56,k))}
  else{const r=sm(A('c7')+2.4,A('d1'),t);leo.aL.rotation.set(mix(-1.15,-1.6,r)+Math.sin(t*20)*.04,0,.12);leo.head.rotation.x=-.08;fc.position.set(-1.6,5.4,.6);fc.color.set(0xcfe0ff);fc.intensity=1.3;look(-1.7,6.2,-.9,-2.1,4.8,2.3,44)}
 }else if(t<A('d2')){ // Ava grabs his sleeve (high two-shot)
  m='dark';ava.face('scared');leo.face('nervous');const g=sm(A('d1'),A('d1')+.5,t);ava.aL.rotation.set(-.2,0,mix(.12,1.28,g));ava.head.rotation.y=mix(0,-.5,g);leo.aL.rotation.set(-1.6,0,.12);fc.position.set(0,7,0);fc.intensity=1.6;
  const k=(t-A('d1'))/(A('d2')-A('d1'));chB=.45;fc.position.set(0,7,6.5);fc.distance=20;fc.intensity=2.6;look(mix(.4,0,k),7.6,8.9,0,4.0,1.2,mix(74,70,k));
 }else if(t<A('d3')){ // Leo: "Here."
  m='dark';leo.face('calm');ava.face('scared');ava.aL.rotation.set(-.2,0,1.28);ava.head.rotation.y=-.5;const r=sm(A('d2')-.2,A('d2')+.15,t);leo.aL.rotation.set(mix(-1.6,-3.0,r),0,.12);fc.position.set(-1.6,5.2,.4);fc.color.set(0xffc8b8);fc.intensity=1.4;red.intensity=3;
  const k=sm(A('d2'),A('d3'),t);look(mix(-1.3,-1.6,k),6.0,mix(-.9,-.5,k),-2.1,5.0,2.3,mix(46,40,k));
 }else if(t<A('e1')){ // he smiles, red X
  m='dark';if(t<A('d3')+1.35){const k=sm(A('d3'),A('d3')+1.35,t);ecu('smile',k,-.3);hale.face('smile')}
  else{look(1,5,-5.4,0,4.6,-10.4,44);blur=7;post.push(()=>{dark(.45);bookPage(t,A('d3')+1.35,{dark:1,red:1,c1:NAMES.map(()=>-9),ptrCol:2,ptr:6,x:[[6,A('d3')+1.85]]})})}
 }else if(t<A('f1')){ // lights back on, Leo laughs
  setClock(2,14,(t*1)%60);leo.face('laugh');leo.head.rotation.x=-.1+Math.sin(t*9)*.06;leo.head.rotation.y=.35;ava.face('nervous');
  const k=(t-A('e1'))/(A('f1')-A('e1'));if(t<A('e1')+.25)m='flicker';fc.position.set(-1.4,5.4,.2);fc.intensity=.9;look(mix(-1.3,-1.5,k),6.0,mix(-.9,-.6,k),-2.1,4.9,2.3,44);
 }else if(t<A('f2')){ // next morning: Leo already in his seat, smiling
  m='morning';setBoard('SPELLING TEST\nfriend  school  answer\n\nRETAKE TODAY');setClock(8,5,(t*1)%60);ava.G.visible=false;kids.forEach((s,i)=>s.G.visible=i<3);hale.G.visible=false;leo.face('smile');
  if(t<A('f1')+1.6){const k=(t-A('f1'))/1.6;look(mix(9.5,8.8,k),9.5,mix(-8,-7,k),-2.1,4,2.4,50)}else{const k=sm(A('f1')+1.6,A('f2'),t);fc.position.set(-1.8,5.4,.6);fc.color.set(0xfff0d8);fc.intensity=1.1;look(-1.8,mix(6.0,5.7,k),mix(-1.2,-.6,k),-2.1,4.95,2.3,mix(48,42,k))}
 }else if(t<A('f3')){ // memory: his old paper
  m='morning';setClock(8,5,(t*1)%60);ava.G.visible=false;hale.G.visible=false;leo.face('smile');look(-1.8,5.6,-.6,-2.1,4.95,2.3,44);blur=8;post.push(()=>{dark(.35,'40,25,5');paper(t,A('f2')-.05,'old')});
 }else if(t<A('g1')){ // today's paper: HERE
  m='morning';setClock(8,6,(t*1)%60);ava.G.visible=false;hale.G.visible=false;leo.face('smile');papers.forEach((p,i)=>p.material.map=SEATS[i]===leoSeat?hereT:blankT);
  const rv=E('f3')+.28;if(t<rv){const k=sm(A('f3'),rv,t);fc.position.set(-1.9,5.4,.8);fc.color.set(0xfff0d8);fc.intensity=1.2;look(-2.0,5.6,mix(-.9,-.3,k),-2.1,4.95,2.3,mix(46,38,k))}
  else{look(-1.8,5.6,-.6,-2.1,4.95,2.3,44);blur=6;post.push(()=>{dark(.3);paper(t,rv,'here')})}
 }else if(t<A('g2')){ // he takes attendance... then again
  setBoard('SPELLING TEST\nfriend  school  answer\n\nRETAKE TODAY');const again=A('g1')+1.55;
  if(t<again){m='morning';setClock(8,6,(t*1)%60);look(1,5,-5.4,0,4.6,-10.4,44);blur=6;post.push(()=>{dark(.25);bookPage(t,A('g1')-.1,{c1:NAMES.map((n,i)=>A('g1')+.1+i*.1),ptr:Math.min(11,(t-A('g1'))*8)})})}
  else{m='dark';setClock(8,6,52);hale.face('stare');const k=sm(again,A('g2'),t);fc.position.set(0,5,-6.5);fc.intensity=1;look(mix(-.3,0,k),5.2,mix(-3.2,-4.8,k),0,4.9,-10.2,46)}
 }else if(t<A('g3')){ // "Ava." (third time): closest
  setBoard('SPELLING TEST\nfriend  school  answer\n\nRETAKE TODAY');setClock(8,6,52);const k=sm(A('g2'),A('g3'),t);ecu('evil',k,0,-.06);hale.face('evil',.6);look(.1,5.5,mix(-5.4,-5.9,k),0,5.45,-9.7,mix(36,33,k),-.06);
 }else if(t<A('g4')){ // Ava stays silent; he keeps going, every kid answers
  m='dark';setClock(8,6,52);
  if(t<A('g3')+1.35){ava.face('nervous');fc.position.set(2.6,5.4,.4);fc.color.set(0xcfe0ff);fc.intensity=1.4;const k=(t-A('g3'))/1.35;look(2.4,6.1,mix(-.9,-.5,k),2.1,4.85,2.3,mix(44,40,k))}
  else{const t1=A('g3')+1.45,dt=(E('g3')-.2-t1)/11;look(1,5,-5.4,0,4.6,-10.4,44);blur=7;post.push(()=>{dark(.45);bookPage(t,t1-.1,{dark:1,red:1,c1:NAMES.map(()=>-9),x:NAMES.slice(1).map((n,i)=>[i+1,t1+i*dt]),ptrCol:2,ptr:Math.min(11,Math.max(1,1+(t-t1)/dt))})})}
 }else if(t<A('g5')){ // the whole class turns around (Ava's view)
  m='dark';setClock(8,6,52);hale.G.visible=false;const t0=A('g4')+.25;[leo,...kids].forEach((s,i)=>{const q=sm(t0+h(i*7)*.7,t0+h(i*7)*.7+.45,t);s.head.rotation.y=Math.PI*q;s.head.rotation.x=-.3*q;s.face(q>.5?'smile':'nervous')});
  chB=.55;red.intensity=3;const k=sm(A('g4'),A('g5'),t);ava.G.visible=false;fc.position.set(2.1,6.5,2.5);fc.color.set(0xffd8c8);fc.distance=28;fc.intensity=2.4;look(.6,mix(8.2,8.6,k),mix(3.6,3.3,k),mix(.2,-.4,k),3.3,-3.5,mix(64,60,k));
 }else if(t<A('h1')){ // every paper says HERE
  m='dark';hale.G.visible=false;setClock(8,6,52);papers.forEach((p,i)=>p.material.map=SEATS[i]===avaSeat?blankT:hereT);[leo,...kids].forEach(s=>{s.head.rotation.y=Math.PI;s.head.rotation.x=-.3;s.face('smile')});red.intensity=3;
  const k=(t-A('g5'))/(A('h1')-A('g5'));ava.G.visible=false;fc.position.set(2.1,6.5,2.5);fc.distance=28;fc.color.set(0xffe0d0);fc.intensity=2.4;chB=.5;look(.6,8.8,3.3,mix(-4,4,k),2.8,-4,60);
 }else if(t<A('h2')){ // Ava: the last one
  m='dark';setClock(8,6,52);papers.forEach((p,i)=>p.material.map=SEATS[i]===avaSeat?blankT:hereT);[leo,...kids].forEach(s=>{s.head.rotation.y=Math.PI;s.head.rotation.x=-.3;s.face('smile')});ava.face('scared');ava.head.rotation.y=Math.sin(t*3)*.12;
  chB=.3;fc.position.set(2.6,5.6,.4);fc.color.set(0xdfe8ff);fc.intensity=1.8;const k=sm(A('h1'),A('h2'),t);look(mix(2.5,2.3,k),6.1,mix(-1.1,-.5,k),2.1,4.85,2.3,mix(48,40,k));
 }else{ // he takes attendance twice, every day
  m='dark';setClock(8,6,52);hale.face('evil',.6);red.intensity=3.4;fc.position.set(.3,5.2,-7.4);fc.color.set(0xffc0b0);fc.intensity=1.8;
  if(t<A('h2')+1.3||t>END.t-.05){const k=sm(A('h2'),A('h2')+1.3,t)*(1-sm(END.t-.05,TL.total,t)*.0)+sm(END.t,TL.total,t)*.3;look(mix(1.2,.4,k),5.4,mix(-5,-6.6,k),0,5.3,-9.7,mix(40,34,k))}
  else{look(1,5,-5.4,0,4.6,-10.4,44);blur=7;post.push(()=>{dark(.45);bookPage(t,A('h2')+1.3,{dark:1,red:1,c1:NAMES.map(()=>-9),x:NAMES.slice(1).map((n,i)=>[i+1,-9]),ptrCol:2,ptr:0})})}
  if(t>END.t)post.push(()=>dark(.6*sm(END.t,END.t+.3,t)));
 }
 mode(m,t);ch.intensity+=chB;board.material.color.set(m=='dark'?0x3a3a3a:0xffffff);
 if(['c3','c6','g2'].some(k=>t>=A(k)&&t<A(k)+.3)){const d=.05*(h(t*60)-.5);cam.position.x+=d;cam.position.y+=d}
