// Never End Hide and Seek While Someone's Still Hiding. New sets: farmhouse front room with a grandfather clock whose glass door opens, the pantry from inside, the farm in a storm. New looks: Tess, Ollie, Grandpa, the Hider. New overlay: SEEKER / HIDING tracker.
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
// ---------- timing
const KN=[E('c1')+.08,E('c1')+.4,E('c1')+.72];const WIN=E('c3')-.32,OUTL=A('d1')+.78;
// word timing the same way caps() splits a caption: returns [index of chunk, chunk start]
const chunkAt=(id,t)=>{const l=at[id],ws=l.cap.split(' ');const ch=[];let c=[];for(const w of ws){if(w=='|'){if(c.length)ch.push(c);c=[];continue}if(c.length&&(c.length>=3||[...c,w].join(' ').length>15)){ch.push(c);c=[]}c.push(w)}ch.push(c);const tot=ws.join('').length+ws.length;let q=l.t,ci=-1,st=l.t;const starts=[];ch.forEach((c,i)=>{starts.push(q);c.forEach(w=>{q+=(w.length+1)/tot*l.d})});starts.forEach((s,i)=>{if(t>=s-.04){ci=i;st=s}});return[ci,st,starts]};
const CSK=A('m1_5'),GSK=A('g3_5'),DRAG=A('m1_6'),LEAN=A('m1_8'),G1=A('g3_1'),C8=CSK,G8=GSK;   // "EIGHT" in the clock count and in the fake Grandpa count
const FLASH=[CSK,GSK];const END={t:999,lines:[]};window.TOTAL=TL.total;R.toneMappingExposure=1.25;cam.near=.2;cam.far=200;
// ---------- extra faces
FB('yell',g=>{for(const x of[170,342])mouth(g,[x-30,236,x,206,x+30,236],13);g.fillStyle='#3b1512';g.strokeStyle='#17110f';g.lineWidth=11;g.beginPath();g.moveTo(186,320);g.quadraticCurveTo(256,300,326,320);g.quadraticCurveTo(326,440,256,446);g.quadraticCurveTo(186,440,186,320);g.closePath();g.fill();g.stroke()});
FB('smirk',g=>{eyeD(g,170,222);eyeD(g,342,222);brow(g,124,146,196,136);brow(g,388,132,316,140);mouth(g,[200,360,270,396,320,346])});
FB('warm',g=>{for(const x of[170,342])mouth(g,[x-30,230,x,210,x+30,230],12);mouth(g,[196,354,256,400,316,354])});
FB('warm2',g=>{for(const x of[170,342])mouth(g,[x-30,230,x,210,x+30,230],12);omouth(g,372,30,22)});
FB('count',g=>{eyeD(g,170,228);eyeD(g,342,228);brow(g,120,168,198,150);brow(g,392,168,314,150);omouth(g,376,14,12)});
const hiderF=(open)=>g=>{g.fillStyle='rgba(60,60,70,.35)';g.fillRect(0,0,512,512);for(const sx of[-1,1]){const x=256+sx*112;g.fillStyle='#030203';g.beginPath();g.ellipse(x,180,76,118,sx*.32,0,7);g.fill();const q=g.createRadialGradient(x+sx*4,196,1,x+sx*4,196,30);q.addColorStop(0,'#fff');q.addColorStop(.4,'#f6ffe8');q.addColorStop(1,'rgba(190,255,200,0)');g.fillStyle=q;g.beginPath();g.arc(x+sx*4,196,30,0,7);g.fill()}
 const y=352,w=236,d=open?96:40;g.beginPath();g.moveTo(256-w,y-40);g.quadraticCurveTo(256,y+d*.3,256+w,y-40);g.quadraticCurveTo(256,y+d+70,256-w,y-40);g.closePath();g.fillStyle='#070304';g.fill();g.save();g.clip();g.fillStyle='#efe8cf';for(let i=0;i<13;i++){const x=256-w+22+i*((2*w-44)/12);g.beginPath();g.moveTo(x-15,y-50);g.lineTo(x+15,y-50);g.lineTo(x,y-50+38+Math.sin(i/12*Math.PI)*22);g.fill();g.beginPath();g.moveTo(x-15,y+d+80);g.lineTo(x+15,y+d+80);g.lineTo(x,y+d+22-Math.sin(i/12*Math.PI)*16);g.fill()}g.restore();g.strokeStyle='#030203';g.lineWidth=10;g.beginPath();g.moveTo(256-w,y-40);g.quadraticCurveTo(256,y+d*.3,256+w,y-40);g.stroke()};
FB('hider',hiderF(0));FB('hider2',hiderF(1));
// ---------- people
const mkTess=()=>{const s=avatar({kind:'bare',skin:0xeec19a,top:0x3f8a5a,pant:0x35507e,shoe:0xf2efe6});const HC=0x5a2f1a;
 put3(s,HC,[[1.66,.44,1.58,0,1.46,-.03,0,.16],[1.66,1.25,.34,0,.86,-.68],[.24,1.15,1.2,.8,.9,-.12],[.24,1.15,1.2,-.8,.9,-.12],[1.52,.34,.28,0,1.3,.7,0,.08],[.5,.5,.5,0,1.15,-.95,0,.12]]);
 put3(s,0xe0a030,[[.5,.18,.2,.5,1.5,.74,.2,.06]]);
 const pl_=M(0x2f6a44);for(const x of[-.55,0,.55])s.G.add(bs(.08,2,1.02,pl_,x,3,0,.01));for(const y of[3.55,2.75])s.G.add(bs(2.02,.08,1.02,pl_,0,y,0,.01));return s};
const mkOllie=()=>{const s=avatar({kind:'bare',skin:0xf2c8a2,top:0x7cc46a,pant:0x7cc46a,shoe:0x3a5a2a});const HC=0xe2b84a;
 put3(s,HC,[[1.62,.4,1.54,0,1.46,-.03,0,.14],[1.6,.8,.3,0,1.05,-.67],[.2,.45,.9,.78,1.2,-.2],[.2,.45,.9,-.78,1.2,-.2],[.5,.36,.3,-.42,1.36,.7,.35],[.5,.36,.3,.08,1.38,.72,-.2],[.4,.3,.3,.52,1.34,.68,-.4],[.4,.34,.4,-.1,1.74,.1,.4],[.3,.3,.3,.35,1.72,-.25,-.3]]);
 const sp=M(0x3f8a3a);for(let i=0;i<4;i++){const b=bs(.34,.34,.34,sp,0,3.7-i*.5,-.55,.04);b.rotation.z=.78;s.G.add(b)}s.G.add(bs(.9,.6,.08,M(0xf4e8a0),0,3.2,.52,.05));return s};
const mkGramps=()=>{const s=avatar({kind:'bare',skin:0xe8b894,top:0xb8332c,pant:0x6a4a30,shoe:0x2a1a12});const HC=0xeeeeea;
 put3(s,HC,[[.26,.7,1.2,.8,1.0,-.12],[.26,.7,1.2,-.8,1.0,-.12],[1.6,.7,.3,0,.98,-.67],[.95,.2,.2,0,.5,.78,0,.08],[.34,.24,.2,-.4,.44,.78,-.3,.06],[.34,.24,.2,.4,.44,.78,.3,.06],[.5,.13,.16,-.36,1.2,.76,.12,.04],[.5,.13,.16,.36,1.2,.76,-.12,.04]]);
 const gm=M(0x2a2a2a);for(const x of[-.36,.36]){s.head.add(bs(.55,.06,.06,gm,x,.98,.79,.02),bs(.55,.06,.06,gm,x,.5,.79,.02),bs(.06,.5,.06,gm,x-.27,.74,.79,.02),bs(.06,.5,.06,gm,x+.27,.74,.79,.02))}
 const ch=M(0x7a1a18);for(const x of[-.66,0,.66])s.G.add(bs(.12,2,1.02,ch,x,3,0,.01));for(const y of[3.5,2.6])s.G.add(bs(2.02,.12,1.02,ch,0,y,0,.01));
 const su=M(0x2c3a5a);for(const x of[-.45,.45]){s.G.add(bs(.2,2.05,.08,su,x,3,.53,.02),bs(.2,2.05,.08,su,x,3,-.53,.02))}
 const du=s.dust=new T.Group();const dm=BM(0xbdb8ac,{transparent:true,opacity:.92});[[.7,.5,.04,-.45,3.7,.52],[.6,.4,.04,.5,2.9,.52],[.5,.45,.04,-.3,2.1,.52],[.6,.35,.04,.55,3.9,.52],[.8,.3,.04,.1,1.2,.52],[.55,.3,.04,-.4,5.1,.73],[.5,.25,.04,.45,4.3,.73],[1.0,.12,.9,-.1,5.6,.05],[.35,.6,.04,1.47,3.0,.47],[.35,.6,.04,-1.47,2.6,.47]].forEach(a=>du.add(bs(a[0],a[1],a[2],dm,a[3],a[4],a[5],.02)));s.G.add(du);du.visible=false;return s};
const mkHider=()=>{const s=avatar({kind:'bare',skin:0xcfcbc2,top:0x17141a,pant:0x17141a,shoe:0x100d10});s.head.scale.set(.95,1.25,1);
 s.aL.scale.set(.8,1.55,.8);s.aR.scale.set(.8,1.55,.8);s.face('hider',.5);
 const rag=M(0x0e0c10);for(let i=0;i<6;i++)s.G.add(bs(.36,.7+h(i)*.5,.3,rag,-.9+i*.36,1.95,.4,.03));s.G.add(bs(2.1,.5,1.1,M(0x222026),0,3.8,0,.05));return s};
const tess=mkTess(),ollie=mkOllie(),gp=mkGramps(),hid=mkHider();
const walk=(s,t,k=1,f=9)=>{const w=Math.sin(t*f)*.6*k;s.lL.rotation.x=w;s.lR.rotation.x=-w;s.aL.rotation.x=-w*.7;s.aR.rotation.x=w*.7;s.G.position.y+=Math.abs(Math.sin(t*f))*.1*k};
// ---------- textures
const paper=ctex(256,256,g=>{g.fillStyle='#6f7f5e';g.fillRect(0,0,256,256);g.fillStyle='#667655';for(let i=0;i<8;i++)g.fillRect(i*32,0,12,256);g.fillStyle='#8a9a72';for(let j=0;j<8;j++)for(let i=0;i<4;i++){g.beginPath();g.arc(i*64+(j%2)*32+22,j*32+16,4,0,7);g.fill()}});paper.wrapS=paper.wrapT=T.RepeatWrapping;paper.repeat.set(6,2);
const wain=ctex(256,128,g=>{g.fillStyle='#5a3620';g.fillRect(0,0,256,128);for(let i=0;i<8;i++){g.fillStyle='rgba(0,0,0,.35)';g.fillRect(i*32,0,3,128);g.fillStyle=`hsl(24,${30+h(i)*10}%,${22+h(i+3)*8}%)`;g.fillRect(i*32+3,0,29,128)}});wain.wrapS=T.RepeatWrapping;wain.repeat.set(8,1);
const rugT=ctex(256,256,g=>{g.fillStyle='#7a2a26';g.fillRect(0,0,256,256);g.strokeStyle='#d8b060';g.lineWidth=10;g.strokeRect(18,18,220,220);g.strokeStyle='#2a3a5a';g.lineWidth=14;g.strokeRect(44,44,168,168);g.fillStyle='#d8b060';g.beginPath();g.moveTo(128,78);g.lineTo(178,128);g.lineTo(128,178);g.lineTo(78,128);g.fill()});
const faceT=ctex(512,512,g=>{g.fillStyle='#efe6cc';g.beginPath();g.arc(256,256,250,0,7);g.fill();g.strokeStyle='#3a2a1a';g.lineWidth=12;g.stroke();g.fillStyle='#2a1a10';g.font='900 56px Montserrat';g.textAlign='center';g.textBaseline='middle';const R_=['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'];R_.forEach((r,i)=>{const a=i/12*Math.PI*2;g.save();g.translate(256+Math.sin(a)*190,256-Math.cos(a)*190);g.fillText(r,0,0);g.restore()});for(let i=0;i<60;i++){const a=i/60*Math.PI*2;g.fillRect(256+Math.sin(a)*232-2,256-Math.cos(a)*232-2,4,4)}});
const skyT=(a,b,moon,st)=>ctex(256,320,g=>{const q=g.createLinearGradient(0,0,0,320);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(0,0,256,320);if(moon){g.fillStyle=moon;g.beginPath();g.arc(180,120,40,0,7);g.fill()}g.fillStyle=st;for(let i=0;i<7;i++)g.fillRect(i*38,240+h(i)*40,34,120);g.fillStyle=st;g.beginPath();g.moveTo(40,260);g.lineTo(80,200);g.lineTo(120,260);g.fill()});
const SKY={storm:skyT('#121a2c','#2a3850',0,'#070a10'),flash:skyT('#c8d4ff','#eef2ff',0,'#1a2030'),dawn:skyT('#f2a070','#ffe0a0','#fff4d0','#5a3a40')};
// ---------- the farmhouse room F (back wall z=-10, faces +z)
const FR=new T.Scene();FR.background=new T.Color(0x040508);
const fw=new T.Mesh(new T.PlaneGeometry(28,30),M(0xffffff,{map:plank}));fw.rotation.x=-Math.PI/2;fw.position.z=3;fw.receiveShadow=true;FR.add(fw);
{const wm=M(0xffffff,{map:paper}),wn=M(0xffffff,{map:wain});const wall=(w,x,z,r)=>{const g=new T.Group();g.position.set(x,0,z);g.rotation.y=r;g.add(pl(w,9,wm,0,7.5,0),pl(w,3,wn,0,1.5,.01),bs(w,.3,.3,M(0x3a2212),0,3.05,.1,.02));FR.add(g)};
 wall(28,0,-10,0);wall(30,-14,3,Math.PI/2);wall(30,14,3,-Math.PI/2);wall(28,0,18,Math.PI);
 const ce=pl(28,30,M(0x3a2a1e),0,12,3,Math.PI/2);FR.add(ce);for(let i=-2;i<=2;i++)FR.add(bs(.7,.6,30,M(0x2a1a10),i*5.5,11.7,3,.04));}
FR.add(pl(9,7,M(0xffffff,{map:rugT}),1,.02,1,-Math.PI/2));
// window with curtains (back wall, right)
const fsky=pl(4,4.6,BM(0xffffff,{map:SKY.storm}),5,6.4,-9.95);FR.add(fsky);{const f=M(0xe8e0d0);[[4.6,.3,0,2.45],[4.6,.3,0,-2.45],[.3,5.2,2.15,0],[.3,5.2,-2.15,0],[.16,4.6,0,0],[4,.16,0,0]].forEach(a=>FR.add(box(a[0],a[1],.3,f,5+a[2],6.4+a[3],-9.8,.03)));FR.add(box(5,.3,.9,f,5,3.9,-9.6,.03));
 const ck=ctex(64,64,g=>{g.fillStyle='#c8403a';g.fillRect(0,0,64,64);g.fillStyle='rgba(255,255,255,.45)';g.fillRect(0,0,64,14);g.fillRect(0,32,64,14);g.fillRect(0,0,14,64);g.fillRect(32,0,14,64)});ck.wrapS=ck.wrapT=T.RepeatWrapping;ck.repeat.set(2,5);
 for(const sx of[-1,1])FR.add(box(1.3,6,.3,M(0xffffff,{map:ck}),5+sx*2.9,6.2,-9.55,.1));FR.add(box(7.4,.25,.25,M(0x3a2212),5,9.35,-9.5,.05));}
// rain streaks outside the window
const rainW=new T.InstancedMesh(new T.BoxGeometry(.025,.5,.01),BM(0xa8b8d8,{transparent:true,opacity:.55}),60);rainW.frustumCulled=false;FR.add(rainW);
// grandfather clock CK
const CK=new T.Group();CK.position.set(-3,0,-9.05);FR.add(CK);const cw=M(0x4a2616),ct=M(0x6e3c20),brass=M(0xd8a83a,{emissive:0x2a1a00});
CK.add(box(2.6,2.1,1.8,cw,0,1.05,0,.06),box(2.8,.25,1.95,ct,0,2.2,0,.04),box(2.0,4.8,.2,M(0x140a06),0,4.7,-.62,.02),box(.24,4.8,1.5,cw,-.92,4.7,0,.03),box(.24,4.8,1.5,cw,.92,4.7,0,.03),box(2.8,.25,1.95,ct,0,7.15,0,.04),box(2.7,2.6,1.8,cw,0,8.55,0,.06),box(3.0,.35,2.0,ct,0,9.95,0,.05),box(1.3,.55,.9,ct,0,10.4,0,.1));
const cface=new T.Mesh(new T.CircleGeometry(.98,40),M(0xffffff,{map:faceT,emissive:0x000000,emissiveMap:faceT,emissiveIntensity:0}));cface.position.set(0,8.55,.91);CK.add(cface);
const handH=bs(.09,.55,.04,M(0x1a1008),0,0,0,0),handM=bs(.06,.82,.04,M(0x1a1008),0,0,0,0);const hH=new T.Group(),hM=new T.Group();hH.add(handH);handH.position.y=.24;hM.add(handM);handM.position.y=.36;hH.position.set(0,8.55,.94);hM.position.set(0,8.55,.95);CK.add(hH,hM);
const PD=new T.Group();PD.position.set(0,6.8,-.25);PD.add(bs(.08,3.1,.08,brass,0,-1.55,0,0));{const d=new T.Mesh(new T.CylinderGeometry(.42,.42,.1,28),brass);d.rotation.x=Math.PI/2;d.position.y=-3.2;PD.add(d)}CK.add(PD);
const CD=new T.Group();CD.position.set(-.82,4.7,.74);CK.add(CD);{const f=ct;CD.add(bs(1.64,.2,.12,f,.82,2.2,0,.02),bs(1.64,.2,.12,f,.82,-2.2,0,.02),bs(.16,4.6,.12,f,.08,0,0,.02),bs(.16,4.6,.12,f,1.56,0,0,.02),bs(.1,.34,.16,brass,1.5,.2,.1,.02));const gl=pl(1.48,4.2,BM(0x9fb8d8,{transparent:true,opacity:.14,depthWrite:false}),.82,0,0);CD.add(gl)}
// the thing folded up inside: head and long fingers (clock-local)
const HK=new T.Group();CK.add(HK);const hkm=M(0xcfcbc2);const hkFace=new T.MeshLambertMaterial({map:faces.hider,transparent:true,emissive:0xffffff,emissiveMap:faces.hider,emissiveIntensity:.5,polygonOffset:true,polygonOffsetFactor:-2});
const HKh=new T.Group();HKh.position.set(.25,5.5,-.05);HK.add(HKh);HKh.add(box(1.14,1.6,1.0,hkm,0,0,0,.18));{const p=new T.Mesh(new T.PlaneGeometry(1.08,1.2),hkFace);p.position.set(0,-.02,.51);HKh.add(p)}
const fing=[];for(let i=0;i<4;i++){const g=new T.Group();g.position.set(.8,3.7+i*.3,.78);g.add(bs(.55,.13,.14,hkm,.27,0,0,.05),bs(.13,.13,.45,hkm,.56,0,-.2,.05),bs(.15,.15,.14,M(0x1a1614),.56,0,-.46,.04));HK.add(g);fing.push(g)}
HK.visible=false;
// pantry door (back wall, left) and oil lamp, armchair, basket, cellar trapdoor
const PDR=new T.Group();PDR.position.set(-10.7,0,-9.85);FR.add(PDR);PDR.add(box(3.3,7.1,.25,M(0x6a4a2e),1.65,3.6,0,.04));[[.85,5.3],[2.45,5.3],[.85,2.0],[2.45,2.0]].forEach(a=>PDR.add(bs(1.2,2.4,.08,M(0x5a3c24),a[0],a[1],.14,.03)));const knob=bs(.34,.34,.34,brass,2.85,3.6,.3,.12);PDR.add(knob);
{const f=M(0xe8e0d0);FR.add(box(.4,7.6,.5,f,-10.95,3.8,-9.85,.04),box(.4,7.6,.5,f,-7.15,3.8,-9.85,.04),box(4.2,.4,.5,f,-9.05,7.7,-9.85,.04))}
FR.add(box(2.6,2.6,2.2,M(0x5a3620),9.4,1.3,-7.4,.05));const lampG=new T.Group();lampG.position.set(9.4,2.6,-7.4);FR.add(lampG);lampG.add(bs(1.0,.5,1.0,brass,0,.25,0,.15),bs(.2,.5,.2,brass,0,.7,0,.05));const chim=bs(.7,1.2,.7,BM(0xffe0a0,{transparent:true,opacity:.9}),0,1.5,0,.25);lampG.add(chim);const lampH_=halo(0xffa850,7);lampH_.position.y=1.5;lampG.add(lampH_);
const lampL=new T.PointLight(0xffa860,30,26,1.2);lampL.position.set(9.0,4.6,-6.2);lampL.castShadow=true;lampL.shadow.mapSize.set(1024,1024);lampL.shadow.normalBias=.05;FR.add(lampL);
const chair=new T.Group();chair.position.set(7.2,0,-3.6);chair.rotation.y=-.5;FR.add(chair);{const c=M(0x3f6a5a);chair.add(box(3.4,1.6,3,c,0,1.2,0,.2),box(3.4,3.2,.9,c,0,3,-1.2,.2),box(.8,2.2,3,c,-1.6,1.8,0,.2),box(.8,2.2,3,c,1.6,1.8,0,.2))}
const BK=new T.Group();BK.position.set(-8.6,0,-3.2);FR.add(BK);{const wk=M(0xc8a060),w2=M(0xa88040);BK.add(box(3,.2,2.4,w2,0,.1,0,.04));for(const sx of[-1,1]){BK.add(box(.2,1.9,2.4,wk,sx*1.4,.95,0,.04),box(3,1.9,.2,wk,0,.95,sx*1.1,.04))}for(let i=0;i<4;i++)BK.add(bs(2.8,.08,2.42,w2,0,.35+i*.45,0,.01));[[0xe8e8f0,-.6,.2],[0x5a7ab8,.5,-.3],[0xe8c040,.1,.4]].forEach(a=>BK.add(bs(1.4,.6,1.2,M(a[0]),a[1],1.55,a[2],.25)))}
const TD=new T.Group();TD.position.set(3.4,.03,5.6);FR.add(TD);const tdl=new T.Group();TD.add(tdl);tdl.add(box(3,.2,2.6,M(0x5a3a22),0,.1,1.3,.03),bs(.5,.08,.5,M(0x333333),0,.24,2.2,.05));const tdh=pl(2.8,2.4,BM(0x050302),0,.0,1.3,-Math.PI/2);TD.add(tdh);tdh.visible=false;TD.add(bs(.2,.2,2.2,M(0x6a4a30),-.9,-.02,1.3,0));
const lant=new T.Group();lant.add(bs(.55,.75,.55,BM(0xffd070),0,.5,0,.06),bs(.66,.14,.66,M(0x1a1a1a),0,.9,0,.03),bs(.66,.14,.66,M(0x1a1a1a),0,.1,0,.03));lant.position.set(1.4,.05,6.6);FR.add(lant);lant.visible=false;
// lights
const fh=new T.HemisphereLight(0xffd8b0,0x2a1a14,.55);FR.add(fh);
const fk=new T.SpotLight(0xfff0e0,22,45,.8,.7,1);fk.position.set(2,10,10);fk.castShadow=true;fk.shadow.mapSize.set(1024,1024);fk.shadow.normalBias=.04;FR.add(fk,fk.target);
const fl=new T.DirectionalLight(0xbcd0ff,0);fl.position.set(5,8,-14);FR.add(fl,fl.target);fl.target.position.set(0,0,0);
const ff=new T.PointLight(0xdfe6f0,0,14,1);FR.add(ff);  // neutral face fill near camera
const fsun=new T.DirectionalLight(0xffc890,0);fsun.position.set(6,9,-16);fsun.castShadow=true;fsun.shadow.mapSize.set(1024,1024);Object.assign(fsun.shadow.camera,{left:-16,right:16,top:16,bottom:-16});FR.add(fsun,fsun.target);
const dust=new T.InstancedMesh(new T.BoxGeometry(.05,.05,.05),BM(0xfff0c8,{transparent:true,opacity:.7}),90);dust.frustumCulled=false;FR.add(dust);
[tess,ollie,gp,hid].forEach(s=>FR.add(s.G));
// ---------- the pantry P (inside). The door is in the wall x=+3.2, facing -x; kids sit against the back shelves
const P=new T.Scene();P.background=new T.Color(0x020203);
{const pf=pl(14,14,M(0xffffff,{map:plank}),0,0,0,-Math.PI/2);P.add(pf);const wm=M(0x5a5040);P.add(pl(14,9,wm,0,4.5,-4,0,0),pl(14,9,wm,-3.4,4.5,0,0,Math.PI/2));
 const dw=new T.Group();dw.position.set(3.2,0,0);P.add(dw);dw.add(pl(5,9,wm,0,4.5,-4.3,0,-Math.PI/2),pl(6,9,wm,0,4.5,4.6,0,-Math.PI/2),pl(3.6,1.8,wm,0,8.1,.15,0,-Math.PI/2));
 const sh=M(0x6a4a2e);for(const y of[2.2,4.2,6.2])P.add(box(6.6,.2,1.5,sh,-.1,y,-3.2,.03));const jc=[0xc84a2a,0xe8b83a,0x6a9a3a,0x8a3a6a,0xd87a2a,0x4a7ab0];for(let i=0;i<18;i++){const y=[2.3,4.3,6.3][i%3],x=-3+((i*7)%18)*.34;const j=new T.Group();j.position.set(x,y,-3.1);j.add(bs(.55,.8,.55,M(jc[i%6],{transparent:true,opacity:.92}),0,.4,0,.12),bs(.58,.15,.58,M(0xd8c8a0),0,.86,0,.05));P.add(j)}
 P.add(box(1.8,1.4,1.4,M(0xc8b490),-2.2,.7,1.2,.1),box(1.6,1.1,1.2,M(0xb09a70),-2.1,.55,3.1,.1));}
const PG=new T.Group();PG.position.set(3.2,0,-1.6);P.add(PG);const pleaf=new T.Group();PG.add(pleaf);pleaf.add(box(.25,7.1,3.3,M(0x6a4a2e),0,3.6,1.65,.04));[[5.3,.85],[5.3,2.45],[2.0,.85],[2.0,2.45]].forEach(a=>pleaf.add(bs(.08,2.4,1.2,M(0x5a3c24),-.14,a[0],a[1],.03)));const pknob=bs(.34,.34,.34,brass,-.3,3.6,2.85,.12);pleaf.add(pknob);
const pslit=pl(.5,3.3,BM(0x9fb4e0),3.15,.06,0,-Math.PI/2);P.add(pslit);const pslH=halo(0x90a8ff,1);pslH.scale.set(2,5,1);pslH.position.set(3.0,.3,0);P.add(pslH);
const feet=[-.6,.55].map(z=>{const q=bs(.6,.02,.55,BM(0x010101),3.15,.08,z,0);P.add(q);return q});
// outside the pantry door (seen when it opens): hall floor and wall
P.add(pl(10,10,M(0xffffff,{map:plank}),8.3,-.01,0,-Math.PI/2),pl(12,10,M(0xffffff,{map:paper}),11,5,0,0,-Math.PI/2));
const ph=new T.HemisphereLight(0x8090c0,0x100c08,.25);P.add(ph);const pk=new T.PointLight(0xdfe6f0,10,12,1);P.add(pk);const pd=new T.PointLight(0x90a8ff,6,8,1);pd.position.set(2.6,.6,0);P.add(pd);
const psun=new T.SpotLight(0xffc890,0,30,.7,.5,1);psun.position.set(10,6,0);psun.target.position.set(-2,2,0);P.add(psun,psun.target);
const tessP=mkTess(),ollieP=mkOllie(),gpP=mkGramps(),hidP=mkHider();[tessP,ollieP,gpP,hidP].forEach(s=>P.add(s.G));
// ---------- exterior X: farmhouse in the storm
const X=new T.Scene();X.background=new T.Color(0x0b1220);X.fog=new T.Fog(0x0b1220,30,90);
{const gr=pl(200,200,M(0x1e2a22),0,0,0,-Math.PI/2);X.add(gr);const hw=M(0xe8e0cc),rf=M(0x3a2a2a),tr=M(0xf4f0e6);
 X.add(box(16,9,10,hw,0,4.5,0,.05));for(const sx of[-1,1]){const r=box(11.6,.5,11,rf,sx*4,11.3,0,.05);r.rotation.z=-sx*.62;X.add(r)}X.add(box(12,.6,.6,tr,0,9,5.1,.02));
 const gable=new T.Mesh(new T.ShapeGeometry(new T.Shape([new T.Vector2(-8,0),new T.Vector2(8,0),new T.Vector2(0,5.6)])),hw);gable.position.set(0,9,5.01);X.add(gable);
 const win=(x,y)=>{X.add(box(2.4,3,.2,BM(0xffc870),x,y,5.05,.02),bs(2.8,.25,.3,tr,x,y+1.6,5.1,.02),bs(2.8,.25,.3,tr,x,y-1.6,5.1,.02),bs(.15,3,.3,tr,x,y,5.12,0))};win(-4.5,5.6);win(4.5,5.6);win(0,11.2);
 X.add(box(18,.5,4,M(0x5a4a3a),0,.8,7,.03));for(let i=0;i<6;i++)X.add(box(.4,4.6,.4,tr,-8+i*3.2,3.3,8.6,.03));X.add(box(18,.4,4.6,rf,0,5.6,7,.03));X.add(box(2.6,4.4,.2,M(0x5a3a2a),0,3.2,5.05,.03));
 const bn=new T.Group();bn.position.set(-22,0,-10);X.add(bn);bn.add(box(12,9,12,M(0x8a2a22),0,4.5,0,.05));for(const sx of[-1,1]){const r=box(8.6,.5,12.6,rf,sx*3,10.6,0,.05);r.rotation.z=-sx*.75;bn.add(r)}
 for(let i=0;i<12;i++)X.add(box(.3,2,.3,M(0x5a4a3a),-14+i*4,1,20,.03));X.add(box(48,.25,.2,M(0x5a4a3a),8,1.6,20,.02));
 for(let i=0;i<5;i++){const x=16+i*5,z=-8-h(i)*10;X.add(box(1,6,1,M(0x2a1e16),x,3,z,.05),box(5,5,5,M(0x14261a),x,7.5,z,.5))}}
const xh=new T.HemisphereLight(0x6a80b0,0x101410,.7);X.add(xh);const xl=new T.DirectionalLight(0xc8d4ff,.3);xl.position.set(-10,30,20);X.add(xl);const xw=new T.PointLight(0xffb060,18,22,1);xw.position.set(0,5,9);X.add(xw);
const rain=new T.InstancedMesh(new T.BoxGeometry(.04,1.1,.04),BM(0x9fb0d0,{transparent:true,opacity:.5}),700);rain.frustumCulled=false;X.add(rain);
const mt=new T.Matrix4(),mq=new T.Quaternion(),ms=new T.Vector3(1,1,1),mp=new T.Vector3();
const setRain=(t,m,n,cx,cy,cz,sx,sy,sz,sp)=>{for(let i=0;i<n;i++){const y=cy+sy-((h(i*3.1)*sy*2+t*sp)%(sy*2));mp.set(cx+(h(i*1.7)-.5)*sx*2,y,cz+(h(i*2.3)-.5)*sz*2);mq.setFromAxisAngle(V(0,0,1),.12);mt.compose(mp,mq,ms);m.setMatrixAt(i,mt)}m.instanceMatrix.needsUpdate=true};
// ---------- lightning: natural flicker plus strong strikes at story beats
const STRIKES=[.05,1.9,A('b1')+.35,A('d1')+1.3,A('m1_2')+.3,C8,A('f1')+.4,G8+.05,A('h1')+1.45];
const bolt=t=>{let k=0;for(const s of STRIKES){const u=t-s;if(u>=0&&u<.5)k=Math.max(k,(u<.06?1:u<.12?.25:u<.18?.8:0)*Math.exp(-u*3))}const n=Math.floor(t/3.7);const b=n*3.7+h(n*1.9)*2.4;const u=t-b;if(u>=0&&u<.3)k=Math.max(k,(u<.05?.55:u<.1?.1:u<.15?.35:0));return k};
// ---------- the tracker overlay
const JH=chunkAt('j1',0)[2][3];const trk=t=>{if(t<A('b1')+1.75)return null;if(t<A('b2')+.75)return['GRANDPA','2',0];if(t<A('b2')+2.55)return['GRANDPA','1',0];if(t<KN[0])return['GRANDPA','0',0];if(t<WIN)return['GRANDPA','1?',1];if(t<E('g4')-.25)return['???','3',2];if(t<JH)return['???','0',2];return['NOBODY','1',3]};
const trkT=[A('b1')+1.75,A('b2')+.75,A('b2')+2.55,KN[0],WIN,E('g4')-.25,JH];
const eyeIcon=(x,y,s,red)=>{o.save();o.translate(x,y);o.fillStyle=red?'#ff4a3a':'#8fd694';o.beginPath();o.ellipse(s/2,s/2,s*.48,s*.28,0,0,7);o.fill();o.fillStyle='#0a0d14';o.beginPath();o.arc(s/2,s/2,s*.2,0,7);o.fill();o.fillStyle='#fff';o.beginPath();o.arc(s*.56,s*.44,s*.06,0,7);o.fill();o.restore()};
const tracker=t=>{const v=trk(t);if(!v)return;const last=trkT.filter(q=>q<=t).pop()||0,f=t-last<.6?1-(t-last)/.6:0,red=v[2]==1||v[2]==2,gl=(v[2]==2&&(Math.abs(t-C8)<.5||Math.abs(t-G8)<.5))?1:0;
 scaled(540,300,pop(t,A('b1')+1.75,.2)*(1+.12*f),()=>{const j=(h(Math.floor(t*30))-.5)*(26*f+34*gl);o.save();o.translate(j,0);rr(150,234,780,134,36,'rgba(12,10,8,.93)');o.lineWidth=6;o.strokeStyle=v[2]==3?'#c9a04a':red?'#ff4a3a':'#8fd694';o.stroke();eyeIcon(176,252,98,red||v[2]==3);
  F(32,700);tx('SEEKER',296,284,'#b8a890');F(50);tx(v[0],296,340,v[0]=='???'?'#ff5a48':v[0]=='NOBODY'?'#e8d8b0':'#fff');F(32,700);tx('HIDING',740,284,'#b8a890','center');F(84);tx(v[1],740,352,red||v[2]==3?'#ff5a48':'#ffd23a','center');o.restore()})};
// ---------- per frame
const at3=(s,sc,x,z,ry=0,y=0)=>{s.G.visible=true;sc.add(s.G);s.G.position.set(x,y,z);s.G.rotation.set(0,ry,0)};
const face2=(s,t,k,o_=0)=>s.face(natural(t,o_)?'blink':k);
const handsEyes=s=>{s.aL.rotation.set(-2.32,0,-.78,'XYZ');s.aR.rotation.set(-2.32,0,.78,'XYZ')};
const lampOn=k=>{lampL.intensity=k?30:0;chim.material.color.set(k?0xffe0a0:0x2a2418);lampH_.visible=!!k};
const warm=t=>{const b=bolt(t);fh.color.set(0xffd8b0);fh.groundColor.set(0x2a1a14);fh.intensity=.55;fk.intensity=20;fk.color.set(0xfff0e0);lampOn(1);fsky.material.map=b>.3?SKY.flash:SKY.storm;fl.intensity=b*2.5;fsun.intensity=0;cface.material.emissiveIntensity=0;dust.visible=false;ff.intensity=0};
const nite=(t,k=1)=>{const b=bolt(t);fh.color.set(0x6a7ab0);fh.groundColor.set(0x0a0a14);fh.intensity=.3;fk.intensity=0;lampOn(0);fsky.material.map=b>.3?SKY.flash:SKY.storm;fl.intensity=.25+b*5*k;fsun.intensity=0;cface.material.emissiveIntensity=.22;dust.visible=false};
const dawn=t=>{fh.color.set(0xffd0b0);fh.groundColor.set(0x5a3a2a);fh.intensity=.75;fk.intensity=7;fk.color.set(0xffe0c0);lampOn(0);fsky.material.map=SKY.dawn;fl.intensity=0;fsun.intensity=2.4;cface.material.emissiveIntensity=0;dust.visible=true;ff.intensity=0;
 for(let i=0;i<90;i++){mp.set(-2+h(i)*12+Math.sin(t*.3+i)*.4,1+h(i+7)*8+Math.sin(t*.2+i*2)*.3,-8+h(i+3)*12);mt.compose(mp,mq.identity(),ms);dust.setMatrixAt(i,mt)}dust.instanceMatrix.needsUpdate=true};
const fillL=(x,y,z,k=5)=>{ff.position.set(x,y,z);ff.intensity=k};
const clockTick=(t,run=1)=>{PD.rotation.z=.22*Math.sin(t*Math.PI)*run;hM.rotation.z=-t*.02;hH.rotation.z=-1.9-t*.002};
const doorRattle=(t,ts,k=.06)=>ts.reduce((m,q)=>{const u=t-q;return u>=0&&u<.25?Math.max(m,k*(1-u/.25)*Math.sin(u*80)):m},0);
const reset=t=>{[tess,ollie,gp,hid,tessP,ollieP,gpP,hidP].forEach((s,i)=>{s.G.visible=false;resetArm(s.aL);resetArm(s.aR);idle(s,t+i);s.G.scale.setScalar(1);s.G.rotation.order='YXZ';s.face('flat')});
 [ollie,ollieP].forEach(s=>s.G.scale.setScalar(.72));[hid,hidP].forEach(s=>{s.G.scale.setScalar(1.32);s.aL.scale.set(.8,1.55,.8);s.aR.scale.set(.8,1.55,.8);s.face('hider',.5)});gp.dust.visible=gpP.dust.visible=false;
 HK.visible=false;CD.rotation.y=0;fing.forEach(q=>q.visible=false);HKh.position.set(.18,5.5,-.05);HKh.rotation.set(0,0,0);hkFace.map=hkFace.emissiveMap=faces.hider;hkFace.needsUpdate=true;
 PDR.rotation.y=0;knob.rotation.z=0;tdl.rotation.x=0;tdh.visible=false;lant.visible=false;clockTick(t);
 pleaf.rotation.y=0;pknob.rotation.x=0;feet.forEach(f=>f.visible=false);pslit.visible=pslH.visible=true;psun.intensity=0;pd.intensity=6;ph.intensity=.25;ph.color.set(0x8090c0);P.background.set(0x020203);
 setRain(t,rain,700,0,14,14,40,16,20,38);setRain(t,rainW,60,5,6.4,-9.88,2,2.3,.01,14);ff.intensity=0};
window.frame=t=>{let sc=FR,blur=0,black=0;const post=[];reset(t);
 if(t<A('a2')-.1){ // HOOK: the grin in the cracked clock door, lightning
  const u=S2(t,0,A('a2'));nite(t);HK.visible=true;CD.rotation.y=-.62-.05*Math.sin(t*2);HKh.rotation.set(0,-.25+.08*Math.sin(t*1.3),.08);hkFace.map=hkFace.emissiveMap=(t>.9&&t<2.3)?faces.hider2:faces.hider;hkFace.needsUpdate=true;fing.forEach((f,i)=>f.rotation.y=.15*Math.sin(t*3+i));clockTick(0,0);
  fillL(-1,5.6,-5,5);look(mix(.6,-.9,u),mix(5.9,5.6,u),mix(-2.6,-4.3,u),-2.45,5.35,-8.7,mix(42,38,u),mix(.05,-.02,u));
 }else if(t<A('b1')-.05){ // whoever's still hiding gets to seek: fingers slide out, then it pulls back in
  const u=S2(t,A('a2')-.1,A('b1'));nite(t);HK.visible=true;const cl_=sm(.62,.95,u);CD.rotation.y=-.55*(1-cl_);HKh.position.z=-.05-.4*sm(.5,.8,u);fing.forEach((f,i)=>{f.rotation.y=.5*sm(0,.4,u-i*.04)-.9*sm(.45,.75,u);f.visible=false});clockTick(0,0);
  fillL(0,3.5,-4,6);look(mix(1.4,1.0,u),mix(3.0,3.4,u),mix(-3.6,-4.4,u),-2.3,mix(5.2,5.5,u),-8.5,mix(46,42,u),.04);
 }else if(t<A('b1')+1.6){ // the farm in the storm
  sc=X;const u=S2(t,A('b1'),A('b1')+1.6),b=bolt(t);X.background.set(b>.3?0x8a96c0:0x0b1220);xh.intensity=.7+b*3;xl.intensity=.3+b*4;
  look(mix(-14,-10,u),mix(6,7,u),mix(40,34,u),0,mix(7,7.5,u),0,mix(52,50,u),.02);
 }else if(t<A('b2')-.05){ // Grandpa was it
  const u=S2(t,A('b1')+1.6,A('b2'));warm(t);at3(gp,FR,1.2,-6.2,.15);gp.aR.rotation.set(-2.35,0,.82,'XYZ');gp.aL.rotation.set(-.3,0,.1);gp.face('count');gp.head.rotation.x=.08;
  at3(ollie,FR,-8.6,-3.2,.6);ollie.G.position.y=mix(0,-1.2,sm(0,.6,u));ollie.face('smirk');at3(tess,FR,6.6,-1.2,-.9);tess.face('smirk');tess.G.position.y=-.2;
  fillL(1.5,5,0,4);look(mix(3.4,2.9,u),6.0,mix(2.4,1.4,u),1.1,4.5,-6.2,mix(50,47,u),.02);
 }else if(t<A('b2')+1.65){ // found me (behind the armchair)
  const u=S2(t,A('b2'),A('b2')+1.65);warm(t);at3(tess,FR,10.4,-3.6,-.45);face2(tess,t,u<.35?'fear':'proud');at3(gp,FR,4.6,-3.4,.9);gp.face(natural(t)?'blink':'warm');armTo(gp,gp.aL,V(8.9,4.4,-3.4),sm(.1,.35,u));
  fillL(8,5.5,3,4);look(mix(6.4,6.8,u),5.2,mix(5.6,4.6,u),8.4,4.3,-3.6,mix(58,54,u),-.02);
 }else if(t<A('c1')-.05){ // Ollie pops out of the laundry basket
  const u=S2(t,A('b2')+1.65,A('c1'));warm(t);const up=sm(.2,.45,u);at3(ollie,FR,-8.6,-3.2,.5,mix(-3.4,-.4,up));ollie.face(up<.6?'smirk':'happy');ollie.aL.rotation.set(-2.6*up,0,.3);ollie.aR.rotation.set(-2.6*up,0,-.3);
  at3(tess,FR,-3.6,1.2,-.9);tess.face('happy');
  fillL(-5,5,3,4);look(mix(-4.8,-5.2,u),mix(4.8,4.6,u),mix(5.6,4.4,u),-7.2,mix(2.6,3.3,up),-3,mix(60,56,u),.01);
 }else if(t<A('c1')+1.35){ // something knocked: all three turn to the clock
  const u=S2(t,A('c1'),A('c1')+1.35);warm(t);const tr=sm(0,.28,u);
  at3(gp,FR,1.6,-2.6,mix(.2,Math.PI+.55,tr));at3(tess,FR,4.6,-.4,mix(-.5,Math.PI+.75,tr));at3(ollie,FR,2.6,1.4,mix(.3,Math.PI+.7,tr));[gp,tess,ollie].forEach((s,i)=>s.face(tr>.5?'fear':'happy'));
  fillL(-1,5,-6,6);look(mix(-2.2,-1.8,u),5.6,mix(-6.6,-6.2,u),2.8,mix(4.2,4.1,u),-.6,mix(66,63,u),.02);
 }else if(t<A('g1')-.05){ // from inside the grandfather clock (knocks rattle the glass)
  const u=S2(t,A('c1')+1.35,A('g1'));warm(t);const r=doorRattle(t,KN,.12);CD.rotation.y=-Math.abs(r);CK.position.x=-3+r*.2;PD.rotation.z=.22*Math.sin(t*Math.PI)*(1-sm(KN[0]-.5,KN[0],t));
  fillL(-2,6,-4,3);look(mix(-1.2,-1.8,u),mix(6.0,5.6,u),mix(-1.0,-2.6,u),-3,mix(6.4,5.6,u),-8.4,mix(44,40,u),0);
  if(KN.some(q=>t>q&&t<q+.12))shake(t,.08);
 }else if(t<A('c3')-.05){ // Grandpa: let it hide
  const u=S2(t,A('g1'),A('c3'));warm(t);clockTick(0,0);at3(gp,FR,1.0,-3.4,-.35);talk(gp,t,'g1','grave','grave2');gp.aR.rotation.set(-2.0,0,.3,'XYZ');
  fillL(2,5.5,4,4);look(mix(-.8,-.5,u),5.2,mix(3.2,2.4,u),.9,4.6,-3.4,mix(44,42,u),-.02);
 }else if(t<A('c3')+1.55){ // but Ollie is six
  const u=S2(t,A('c3'),A('c3')+1.55);warm(t);clockTick(0,0);at3(ollie,FR,2.2,-.6,.35);ollie.face('smirk');ollie.head.rotation.y=.2*Math.sin(t*3);at3(tess,FR,5.6,-3.6,-.5);face2(tess,t,'worry');
  fillL(3,4.5,5,4);look(mix(3.6,3.3,u),3.9,mix(6.6,5.6,u),2.6,3.2,-.8,mix(46,44,u),.02);
 }else if(t<A('d1')-.05){ // game over! you win!
  const u=S2(t,A('c3')+1.55,A('d1'));warm(t);clockTick(0,0);const j=Math.abs(Math.sin(t*9))*.6*sm(.2,.35,u);at3(ollie,FR,2.2,-.6,.35,j);ollie.face('yell');ollie.aL.rotation.set(-2.9,0,.35);ollie.aR.rotation.set(-2.9,0,-.35);
  at3(tess,FR,5.0,-2.6,-.7);tess.face('fear');armTo(tess,tess.aR,V(3.0,3.2,-1.0),sm(.3,.6,u));
  fillL(3,4.5,5,4);look(mix(3.0,2.8,u),mix(4.0,4.2,u),mix(7.6,8.4,u),3.0,3.6,-1.4,mix(54,58,u),-.02);
 }else if(t<A('d1')+1.55){ // the lights went out
  const u=S2(t,A('d1'),A('d1')+1.55);if(t<OUTL)warm(t);else nite(t);clockTick(0,0);
  at3(gp,FR,2.4,-2.2,Math.PI+.75);at3(tess,FR,5.2,-.6,Math.PI+.95);at3(ollie,FR,3.6,.9,Math.PI+.85);[gp,tess,ollie].forEach(s=>s.face('fear'));
  look(mix(-3.6,-3.2,u),6.0,mix(-7.2,-6.6,u),4.6,3.9,-2.6,mix(60,58,u),0);fillL(0,6,-5,t>OUTL?7:5);
 }else if(t<A('m1_1')-.05){ // the clock started counting: its face glows, the pendulum starts by itself
  const u=S2(t,A('d1')+1.55,A('m1_1'));nite(t);cface.material.emissiveIntensity=mix(.2,.9,u);PD.rotation.z=.3*Math.sin((t-A('d1')-1.55)*Math.PI*1.2)*sm(.2,.7,u);hM.rotation.z=-u*3;
  fillL(-2.6,8.6,-4,3);look(mix(-1.8,-2.2,u),mix(8.4,8.0,u),mix(-4.2,-5.0,u),-3,mix(8.4,7.4,u),-8.4,mix(40,44,u),0);
 }else if(t<CSK-.05){ // one two three: the door creaks open, eyes in the dark
  const u=S2(t,A('m1_1'),CSK);nite(t);cface.material.emissiveIntensity=.9;HK.visible=true;CD.rotation.y=-mix(.05,.5,sm(0,1,u));HKh.position.z=-.25;PD.rotation.z=.3*Math.sin(t*Math.PI*1.2);
  fillL(-1.5,5,-5.5,2.5);look(mix(-.4,-.8,u),5.4,mix(-3.4,-4.2,u),-2.6,5.4,-8.6,mix(44,40,u),.03);
 }else if(t<DRAG-.05){ // FIVE: it skipped four. The clock face glitches red
  const u=S2(t,CSK,DRAG);nite(t);cface.material.emissiveIntensity=1.2;hM.rotation.z=-t*8;hH.rotation.z=t*5;const g_=t-CSK<.4;
  fillL(-2.6,8.6,-4,3);look(mix(-2.2,-2.5,u),mix(8.2,8.4,u),mix(-4.6,-5.3,u),-3,8.5,-8.4,mix(42,38,u),g_?.08*Math.sin(t*70):.02);if(g_){shake(t,.25);post.push(()=>dark(.2,'255,40,30'))}
 }else if(t<LEAN-.05){ // six seven: Grandpa drags them across the dark room (seen from in front)
  const u=S2(t,DRAG,LEAN);nite(t);const x=mix(4,-1,u);at3(gp,FR,x,1.2,-1.0);walk(gp,t,1,12);gp.face('fear');at3(tess,FR,x+2.4,2.2,-1.0);walk(tess,t+.3,1,12);tess.face('fear');at3(ollie,FR,x+4.2,2.8,-1.0);walk(ollie,t+.6,1,14);ollie.face('fear');armTo(gp,gp.aL,tess.G.position.clone().add(V(-1.2,3.2,.4)),1);armTo(tess,tess.aL,ollie.G.position.clone().add(V(-.6,2.4,.3)),1);
  fillL(x-4,6,8,9);look(x-6.5,5.0,10.5,x+1.8,3.9,1.8,54,0);
 }else if(t<A('e1')-.05){ // eight nine ten: its head leans out of the clock
  const u=S2(t,LEAN,A('e1')),k=sm(LEAN+.2,E('m1_10'),t);nite(t);cface.material.emissiveIntensity=1.1;HK.visible=true;CD.rotation.y=-.75;HKh.position.z=-.1+.75*k;HKh.position.x=.18+.3*k;HKh.rotation.z=-.3*k;if(k>.3){hkFace.map=hkFace.emissiveMap=faces.hider2;hkFace.needsUpdate=true}
  fillL(-1.6,6,-4.8,3);look(mix(-.4,-.9,u),mix(7.0,5.4,u),mix(-3.0,-4.0,u),-2.7,mix(6.6,4.3,u),-8.6,46,.02);
 }else if(t<A('g2')-.05){ // into the pantry
  const u=S2(t,A('e1'),A('g2'));nite(t);PDR.rotation.y=-1.5*sm(0,.25,u);at3(gp,FR,-6.6,-6.4,.6);gp.face('fear');armTo(gp,gp.aR,V(-8.6,3.6,-8.6),1);
  at3(tess,FR,mix(-6.2,-8.8,u),mix(-5.6,-8.6,u),Math.PI-.7);walk(tess,t,1,11);at3(ollie,FR,mix(-4.6,-8.2,u),mix(-4.2,-7.6,u),Math.PI-.75);walk(ollie,t+.4,1,13);
  fillL(-5,6,-1,6);look(-3.2,6.4,mix(1.6,.8,u),-8.0,3.8,-7.6,mix(54,52,u),.02);
 }else if(t<A('f1')-.05){ // Grandpa in the doorway: I'll count to ten. Then the door shuts
  sc=P;const u=S2(t,A('g2'),A('f1')),sh_=sm(.82,.98,u);pleaf.rotation.y=mix(-1.45,0,sh_);pslit.visible=pslH.visible=sh_>.9;
  at3(gpP,P,5.0,0,-Math.PI/2-.35);talk(gpP,t,'g2','grave','grave2');gpP.head.rotation.x=.25;at3(tessP,P,-2.3,-2.4,1.2);tessP.face('fear');at3(ollieP,P,-2.2,-.9,1.5);ollieP.face('fear');
  ph.intensity=.6;pk.position.set(1,5.2,2);pk.intensity=12;pd.intensity=sh_>.9?6:0;psun.intensity=sh_<.9?14:0;psun.color.set(0x8aa0e0);
  look(mix(-1.2,-.7,u),mix(3.3,3.5,u),mix(1.9,1.4,u),5.0,mix(4.0,3.9,u),.2,mix(52,48,u),0);if(sh_>.98)black=.0;
 }else if(t<A('f1')+1.75){ // all night, something walked the house
  const u=S2(t,A('f1'),A('f1')+1.75);nite(t,1.3);const x=mix(6,-5,u);at3(hid,FR,x,-5.4,-1.57);walk(hid,t,.6,5);hid.aL.rotation.x*=.5;hid.aR.rotation.x*=.5;hid.head.rotation.y=1.05*sm(.2,.7,u);
  fillL(x-2.5,7,-1,12);look(x-4.5,5.2,3.6,x,5.8,-5.4,50,.01);
 }else if(t<A('g3')-.05){ // it tried every door: inside the pantry, the knob rattles
  sc=P;const u=S2(t,A('f1')+1.75,A('g3'));const rt=sm(.1,.2,u);pknob.rotation.x=.55*Math.sin(t*19)*rt;pleaf.rotation.y=.015*Math.sin(t*47)*rt;feet.forEach(q=>q.visible=true);
  at3(tessP,P,-1.5,-1.4,.85);tessP.face('fear');at3(ollieP,P,-1.0,.6,1.0);ollieP.face('fear');armTo(tessP,tessP.aL,ollieP.G.position.clone().add(V(-.3,2.2,-.2)),.9);
  pk.position.set(-1,5.4,5);pk.intensity=9;const b=bolt(t);pd.intensity=6+b*8;look(mix(-2.6,-2.2,u),mix(4.8,4.6,u),mix(9.6,8.8,u),.4,3.5,-.4,mix(60,58,u),.02);if(rt>.5)shake(t,.03);
 }else if(t<G1-.05){ // "It's safe now": the light under the door, two long shadows
  sc=P;const u=S2(t,A('g3'),G1);feet.forEach(f=>f.visible=true);feet.forEach((q,i)=>q.position.x=3.15+.04*Math.sin(t*2+i));const b=bolt(t);pd.intensity=2.5+b*3;pslit.material.color.set(b>.3?0xc8d4f4:0x7a8cb8);pk.intensity=3;pk.position.set(0,3,2);at3(ollieP,P,-.6,.8,1.35);ollieP.face('happy');
  look(mix(-.2,.3,u),1.3,mix(2.6,2.2,u),3.2,mix(.5,.4,u),0,mix(50,46,u),0);
 }else if(t<GSK-.05){ // one, two, three: Ollie relaxes, Tess counts along
  sc=P;const u=S2(t,G1,GSK);feet.forEach(f=>f.visible=true);at3(tessP,P,-1.3,-1.6,1.15);at3(ollieP,P,-.6,.8,1.35);
  const rise=sm(.1,.5,u);ollieP.G.position.y=rise*.35;ollieP.face('happy');tessP.face(u<.25?'worry':'count');tessP.head.rotation.y=-.35;
  pk.position.set(1.4,5.4,3.6);pk.intensity=9;const b=bolt(t);pd.intensity=5+b*6;look(mix(2.2,1.9,u),4.4,mix(6.6,5.8,u),-.9,3.8,-.5,mix(60,56,u),0);
 }else if(t<A('h1')-.05){ // FIVE: Tess freezes
  sc=P;const u=S2(t,GSK,A('h1'));feet.forEach(f=>f.visible=true);at3(tessP,P,-1.3,-1.6,1.15);tessP.face('fear');tessP.head.rotation.y=.4;at3(ollieP,P,-.6,.8,1.35);ollieP.G.position.y=.35;ollieP.face('worry');
  pk.position.set(2.2,5.4,-.6);pk.intensity=9;look(mix(3.2,3.0,u),4.9,mix(-2.7,-2.6,u),-1.3,4.2,-1.6,mix(58,55,u),0);if(t<GSK+.3)shake(t,.12);
 }else if(t<A('h2')-.05){ // it skipped four, just like the clock: outside the door, the thing, grinning
  const u=S2(t,A('h1'),A('h2'));nite(t);at3(hid,FR,-5.9,-8.3,1.15);hid.G.rotation.z=.18;hid.head.rotation.z=mix(.1,.3,u);hid.face(u>.5?'hider2':'hider',.6);armTo(hid,hid.aL,V(-7.85,3.7,-9.3),1);
  fillL(-3,6.4,-5,7);look(mix(-2.4,-2.9,u),mix(6.4,6.2,u),mix(-2.6,-3.4,u),-6.6,mix(5.6,5.7,u),-8.3,mix(64,58,u),-.04);if(t<A('h1')+.3)shake(t,.15);
 }else if(t<A('i1')-.05){ // Ollie reaches for the knob; I pull him back; it rattles
  sc=P;const u=S2(t,A('h2'),A('i1'));feet.forEach((f,i)=>f.visible=u<.78);const rt=sm(.66,.7,u)*(1-sm(.76,.8,u));pknob.rotation.x=.6*Math.sin(t*20)*rt;pleaf.rotation.y=.02*Math.sin(t*50)*rt;
  const back_=sm(.42,.6,u);at3(ollieP,P,mix(.9,-.4,back_),mix(.2,.7,back_),1.5);ollieP.face(back_>.3?'fear':'worry');armTo(ollieP,ollieP.aR,V(2.6,mix(2.7,1.8,back_),1.2),1-back_*.8);
  at3(tessP,P,mix(-1.3,-1.0,back_),-1.0,1.0);tessP.face('fear');armTo(tessP,tessP.aL,ollieP.G.position.clone().add(V(-.2,2.2,-.3)),sm(.3,.45,u));
  pk.position.set(0,5.6,4.6);pk.intensity=10;look(mix(-.6,-.3,u),4.8,mix(10,9.4,u),.2,3.2,-.4,mix(56,54,u),.01);if(rt>.5)shake(t,.06);
 }else if(t<A('g4')-.05){ // sunrise: the door opens, Grandpa covered in dust
  sc=P;const u=S2(t,A('i1'),A('g4')),op=sm(.15,.45,u);pleaf.rotation.y=-1.5*op;pslit.visible=pslH.visible=op<.05;psun.intensity=140*op;psun.color.set(0xffc890);ph.intensity=.25+.9*op;ph.color.set(0xffd0a0);P.background.set(0x2a1a10);
  at3(gpP,P,5.2,0,-Math.PI/2+.15);gpP.dust.visible=true;gpP.face(op>.5?'warm':'flat');at3(tessP,P,-1.2,-1.4,1.3);tessP.face(op>.6?'worry':'fear');at3(ollieP,P,-.7,.9,1.5);ollieP.face(op>.6?'worry':'fear');
  pk.position.set(-.5,5.4,4);pk.intensity=8;look(mix(-3.0,-2.6,u),mix(3.6,3.9,u),mix(4.0,3.0,u),4.8,mix(4.6,4.8,u),.2,mix(52,48,u),0);
 }else if(t<A('i2')-.05){ // five six seven eight nine ten
  sc=P;const u=S2(t,A('g4'),A('i2'));pleaf.rotation.y=-1.5;pslit.visible=pslH.visible=false;psun.intensity=140;psun.color.set(0xffc890);ph.intensity=1.1;ph.color.set(0xffd0a0);P.background.set(0x2a1a10);
  at3(gpP,P,3.6,0,-Math.PI/2+.15);gpP.dust.visible=true;talk(gpP,t,'g4','warm2','warm');gpP.aL.rotation.set(-1.0,0,.2);
  pk.position.set(0,5.4,2.5);pk.intensity=9;look(mix(-1.2,-.8,u),mix(4.8,4.9,u),mix(1.6,1.2,u),3.6,4.7,-.1,mix(44,42,u),0);
 }else if(t<A('j1')-.05){ // he'd hidden in the cellar: climbing out of the open hatch, dusty
  const u=S2(t,A('i2'),A('j1'));dawn(t);tdl.rotation.x=-1.75;tdh.visible=true;lant.visible=true;lant.position.set(1.2,.05,6.8);clockTick(t);at3(gp,FR,3.4,6.9,.35,mix(-2.6,-1.4,sm(0,.8,u)));gp.dust.visible=true;gp.face(natural(t)?'blink':'worry');gp.aL.rotation.set(-1.4,0,.2);gp.aR.rotation.set(-1.4,0,-.2);
  look(mix(5.0,4.6,u),mix(9.6,9.0,u),mix(14.6,13.8,u),3.0,mix(1.8,2.2,u),6.4,mix(44,42,u),.02);
 }else if(t<A('j2')-.05){ // it's hiding again now, somewhere in the house (slow push to the clock)
  const u=S2(t,A('j1'),A('j2'));dawn(t);clockTick(t);tdl.rotation.x=-1.75;tdh.visible=true;const w=sm(.15,.95,u);at3(ollie,FR,mix(.4,-2.6,w),mix(-2.2,-4.9,w),Math.PI+.55);if(w<1)walk(ollie,t,1-sm(.85,.95,u),10);ollie.face('flat');
  look(mix(6,1.4,u),mix(6.4,6.2,u),mix(8,0,u),mix(-1,-2.8,u),mix(5.2,6.0,u),-8.6,mix(52,48,u),0);
 }else{ // Ollie counts with his hands over his eyes; behind him the clock door opens a crack
  const u=S2(t,A('j2'),TOTAL);dawn(t);clockTick(t,1-sm(A('j2')+.6,A('j2')+1.0,t));at3(ollie,FR,-3.0,-5.2,.05);handsEyes(ollie);ollie.face('count');ollie.head.rotation.x=.12;
  const op=sm(A('j2')+.9,A('j2')+2.2,t);HK.visible=op>0;CD.rotation.y=-.42*op;HKh.position.z=-.25+.2*op;fing.forEach(f=>f.visible=false);fk.intensity=4;
  look(mix(-.6,-1.8,u),mix(5.0,5.4,u),mix(5.6,-1.2,u),-2.8,mix(4.2,5.2,u),-8.4,mix(54,44,u),0);
  const F0=TOTAL-2.1;if(t>F0)post.push(()=>{scaled(540,1395,pop(t,F0),()=>{F(84);o.textAlign='center';o.lineJoin='round';o.lineWidth=22;o.strokeStyle='#000';o.strokeText('FOLLOW FOR MORE',540,1420);tx('FOLLOW FOR MORE',540,1420,'#ffd23a','center')})});
 }
 PD.visible=!HK.visible;post.unshift(()=>tracker(t));
