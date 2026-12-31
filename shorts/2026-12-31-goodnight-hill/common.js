// Goodnight Hill (Kai & Benji, user-approved script). Shared sets, cast and overlays for short/ and tiktok/.
// New set: a row of blocky village houses facing one huge green hill with two round lakes high on its face
// (the lakes are its eyes: eyelids, pupils and a mouth line below them), fields, a dirt road, power line with birds,
// Kai's house with a real window and a warm kitchen inside (table, cup), Benji's roof next door, a dog and doghouse.
// New looks: Grandma (grey bun, glasses, lavender cardigan) and six villagers. Kai and Benji keep their usual look.
// Colour scheme: peach-violet dusk turning to cold teal moonlight (new for the channel).
const A=k=>at[k].t,E=k=>at[k].t+at[k].d,S2=(t,a,b)=>cl((t-a)/(b-a));
const V=(x,y,z)=>new T.Vector3(x,y,z),DN=V(0,-1,0),_v=V(0,0,0);
const BM=(c,e)=>new T.MeshBasicMaterial({color:c,...(e||{})});
const bs=(...a)=>{const q=box(...a);q.castShadow=false;return q};
const pl=(w,hh,m,x,y,z,rx=0,ry=0)=>{const q=new T.Mesh(new T.PlaneGeometry(w,hh),m);q.position.set(x,y,z);q.rotation.set(rx,ry,0);q.receiveShadow=true;return q};
const put3=(s,c,parts)=>{const m=M(c);s.mats.push(m);parts.forEach(a=>{const b=bs(a[0],a[1],a[2],m,a[3],a[4],a[5],a[7]??.08);if(a[6])b.rotation.z=a[6];s.head.add(b)})};
const natural=(t,o=0)=>{const n=Math.floor((t+o)/2.6);const b=n*2.6+h(n+o)*1.8-o;return t>=b&&t<b+.13};
const shake=(t,a)=>{cam.position.x+=a*(h(t*60)-.5);cam.position.y+=a*(h(t*61)-.5);cam.updateMatrixWorld()};
R.toneMappingExposure=1.25;cam.far=600;
// ---------- faces (one base eye style, so expressions swap cleanly)
const FB=(k,f)=>{faces[k]=ctex(512,512,g=>{g.lineCap='round';g.lineJoin='round';f(g)})};
const eyeD=(g,x,y,dx=0,dy=0)=>{g.fillStyle='#17110f';g.beginPath();g.ellipse(x+dx,y+dy,25,35,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+dx+8,y+dy-13,9,0,7);g.fill()};
const eyeW=(g,x,y,r,p,dx=0,dy=0)=>{g.fillStyle='#fff';g.strokeStyle='#17110f';g.lineWidth=9;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.stroke();g.fillStyle='#17110f';g.beginPath();g.arc(x+dx,y+dy,p,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+dx+p*.35,y+dy-p*.4,p*.3,0,7);g.fill()};
const brow=(g,a,b,c,d)=>{g.strokeStyle='#17110f';g.lineWidth=15;g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()};
const mouth=(g,p,w=14)=>{g.strokeStyle='#17110f';g.lineWidth=w;g.beginPath();g.moveTo(p[0],p[1]);g.quadraticCurveTo(p[2],p[3],p[4],p[5]);g.stroke()};
const omouth=(g,y,rx,ry)=>{g.fillStyle='#3b1512';g.strokeStyle='#17110f';g.lineWidth=11;g.beginPath();g.ellipse(256,y,rx,ry,0,0,7);g.fill();g.stroke()};
FB('happy',g=>{eyeD(g,170,222);eyeD(g,342,222);mouth(g,[190,350,256,410,322,350])});
FB('blink',g=>{for(const x of[170,342])mouth(g,[x-28,226,x,242,x+28,226],12);mouth(g,[200,356,256,384,312,356])});
FB('flat',g=>{eyeD(g,170,222);eyeD(g,342,222);brow(g,130,140,196,132);brow(g,382,140,316,132);mouth(g,[210,368,256,362,302,368])});
FB('worry',g=>{eyeD(g,170,226);eyeD(g,342,226);brow(g,124,150,196,124);brow(g,388,150,316,124);mouth(g,[206,372,256,350,306,372])});
FB('up',g=>{eyeW(g,170,222,46,19,0,-17);eyeW(g,342,222,46,19,0,-17);brow(g,118,132,190,108);brow(g,394,132,322,108);omouth(g,384,22,20)});
FB('fear',g=>{eyeW(g,170,222,52,15);eyeW(g,342,222,52,15);brow(g,108,128,184,98);brow(g,404,128,328,98);omouth(g,390,40,46)});
FB('whisper',g=>{eyeW(g,170,222,48,17,0,-8);eyeW(g,342,222,48,17,0,-8);brow(g,112,134,186,106);brow(g,400,134,326,106);omouth(g,380,18,14)});
FB('call',g=>{eyeD(g,170,222);eyeD(g,342,222);brow(g,128,150,196,138);brow(g,384,150,316,138);omouth(g,378,34,30)});
FB('roll',g=>{eyeW(g,170,222,40,16,-6,-22);eyeW(g,342,222,40,16,-6,-22);brow(g,128,148,196,140);brow(g,384,140,316,148);mouth(g,[206,368,280,374,318,346])});
FB('smirk',g=>{eyeD(g,170,222);eyeD(g,342,222);brow(g,130,146,196,140);brow(g,382,136,316,146);mouth(g,[206,368,280,374,318,340])});
FB('cheer',g=>{for(const x of[170,342])mouth(g,[x-30,236,x,206,x+30,236],13);g.fillStyle='#3b1512';g.strokeStyle='#17110f';g.lineWidth=11;g.beginPath();g.moveTo(180,340);g.quadraticCurveTo(256,350,332,340);g.quadraticCurveTo(256,450,180,340);g.fill();g.stroke()});
FB('stern',g=>{eyeD(g,170,226);eyeD(g,342,226);brow(g,124,160,200,180);brow(g,388,160,312,180);mouth(g,[214,374,256,366,298,374])});
FB('sideL',g=>{eyeW(g,170,222,48,18,-24,0);eyeW(g,342,222,48,18,-24,0);brow(g,116,134,188,112);brow(g,396,134,324,112);mouth(g,[210,370,256,356,302,370])});
// ---------- skies
const skyTex=(top,mid,bot,moon)=>ctex(256,512,g=>{const q=g.createLinearGradient(0,0,0,512);q.addColorStop(0,top);q.addColorStop(.55,mid);q.addColorStop(1,bot);g.fillStyle=q;g.fillRect(0,0,256,512);for(let i=0;i<60;i++){g.fillStyle=`rgba(255,255,255,${(.2+rnd()*.6)*(moon?1:.35)})`;g.fillRect(rnd()*256,rnd()*260,rnd()<.2?2:1,rnd()<.2?2:1)}if(moon){g.fillStyle='#f3efd6';g.beginPath();g.arc(206,70,17,0,7);g.fill();g.fillStyle='rgba(243,239,214,.12)';g.beginPath();g.arc(206,70,34,0,7);g.fill()}});
const SKY_D=skyTex('#2a1f52','#a2508a','#f3a46e',0),SKY_N=skyTex('#02060c','#0b2230','#1d4a52',1);
// ---------- village scene VG
const VG=new T.Scene();VG.background=SKY_D;VG.fog=new T.Fog(0x1b2a38,60,320);
const grassT=ctex(512,512,(g,w)=>{g.fillStyle='#3d6a34';g.fillRect(0,0,w,w);for(let i=0;i<900;i++){const v=rnd();g.fillStyle=`hsla(${95+v*30},${35+v*20}%,${18+v*18}%,.55)`;g.fillRect(rnd()*w,rnd()*w,3+rnd()*10,3+rnd()*10)}});grassT.wrapS=grassT.wrapT=T.RepeatWrapping;grassT.repeat.set(40,40);
const dirtT=ctex(256,512,(g)=>{g.fillStyle='#7a6346';g.fillRect(0,0,256,512);for(let i=0;i<400;i++){g.fillStyle=`rgba(${rnd()<.5?60:140},${rnd()<.5?46:118},${rnd()<.5?30:86},.4)`;g.fillRect(rnd()*256,rnd()*512,3+rnd()*8,3+rnd()*8)}});dirtT.wrapS=dirtT.wrapT=T.RepeatWrapping;dirtT.repeat.set(1,12);
const town=new T.Group();VG.add(town);
town.add(pl(700,700,M(0xffffff,{map:grassT}),0,0,-150,-Math.PI/2));
town.add(pl(5,90,M(0xffffff,{map:dirtT}),0,.03,-45,-Math.PI/2),pl(120,4.5,M(0xffffff,{map:dirtT}),0,.03,-5.5,-Math.PI/2));
// fence posts along the field
for(let x=-40;x<=40;x+=3.2){if(Math.abs(x)<4)continue;town.add(bs(.3,1.6,.3,M(0x6a4a2c),x,.8,-11,.03))}for(const y of[.7,1.3])for(const s of[-1,1])town.add(bs(36,.18,.12,M(0x7a5634),s*22,y,-11,.02));
// ---------- the hill (it is a head): centre C, radius HR
const HC=V(0,-30,-120),HR=60;
const hill=new T.Group();hill.position.copy(HC);VG.add(hill);
{const g=new T.IcosahedronGeometry(HR,4);const p=g.attributes.position;for(let i=0;i<p.count;i++){const v=V(p.getX(i),p.getY(i),p.getZ(i));const n=1+.018*Math.sin(v.x*.21)*Math.cos(v.z*.17)+.012*Math.sin(v.y*.3+v.x*.1);v.multiplyScalar(n);p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();
 const hm=new T.Mesh(g,M(0x356a30,{flatShading:true}));hill.add(hm)}
const onHill=(x,y)=>{const dy=y-HC.y,dz=Math.sqrt(Math.max(1,HR*HR-x*x-dy*dy));return V(x,dy,dz)};// local point on surface, facing +z
const nrm=p=>p.clone().normalize();
const pine=(s=1)=>{const g=new T.Group();g.add(bs(.5*s,1.4*s,.5*s,M(0x4a3020),0,.7*s,0,.03));const c=M(0x1f4a2a,{flatShading:true});for(let i=0;i<3;i++){const q=new T.Mesh(new T.ConeGeometry((1.9-i*.5)*s,2.2*s,6),c);q.position.y=(2+i*1.2)*s;g.add(q)}return g};
const LAKES=[-9,9].map(x=>{const p=onHill(x,14),n=nrm(p);const g=new T.Group();g.position.copy(p).addScaledVector(n,.25);g.lookAt(p.clone().addScaledVector(n,10));hill.add(g);
 const rim=new T.Mesh(new T.CircleGeometry(4.7,40),M(0x6d5a3c));rim.position.z=-.05;g.add(rim);
 const water=new T.Mesh(new T.CircleGeometry(4.1,40),BM(0xffffff,{map:ctex(256,256,q=>{const gr=q.createRadialGradient(128,128,10,128,128,128);gr.addColorStop(0,'#2a5a78');gr.addColorStop(1,'#0c2236');q.fillStyle=gr;q.fillRect(0,0,256,256)})}));g.add(water);
 const iris=new T.Mesh(new T.CircleGeometry(2.3,32),BM(0xb9c27a));iris.position.z=.05;g.add(iris);const pup=new T.Mesh(new T.CircleGeometry(1.35,32),BM(0x05070a));pup.position.z=.09;g.add(pup);
 const glint=new T.Mesh(new T.CircleGeometry(.75,20),BM(0xf4f3e0,{transparent:true,opacity:.9}));glint.scale.set(1.5,.7,1);glint.position.set(1.4,1.6,.14);g.add(glint);
 const lid=new T.Mesh(new T.CircleGeometry(4.75,40),M(0x356a30));lid.position.z=.2;g.add(lid);
 const lash=new T.Mesh(new T.PlaneGeometry(9.6,.45),M(0x2a4a24));lash.position.z=.24;g.add(lash);
 const reeds=[];for(let i=0;i<14;i++){const a=i/14*Math.PI*2,q=bs(.18,.9+h(i+x)*.7,.18,M(0x3a5a2a),Math.cos(a)*4.6,Math.sin(a)*4.6,.3,.03);g.add(q);reeds.push(q)}
 return{g,iris,pup,glint,lid,lash,p,n}});
// eyes(k_closed, eyeMode 0..1 (pupils visible), look dx,dy)
const eyes=(shut=0,eye=0,dx=0,dy=0)=>LAKES.forEach(L=>{L.iris.visible=L.pup.visible=eye>0;L.iris.material.color.setRGB(mix(.06,.86,eye),mix(.16,.84,eye),mix(.25,.3,eye));L.pup.scale.set(mix(.6,.42,eye),mix(.6,1.25,eye),1);for(const q of[L.iris,L.pup])q.position.set(dx,dy,q.position.z);
 const s=Math.max(.001,shut);L.lid.visible=shut>.01;L.lid.scale.set(1,s,1);L.lid.position.y=4.75*(1-s);L.lash.visible=shut>.01;L.lash.position.y=4.75*(1-2*s);L.glint.visible=shut<.7});
// mouth line below the eyes
const MO=(()=>{const p=onHill(0,4),n=nrm(p);const g=new T.Group();g.position.copy(p).addScaledVector(n,.3);g.lookAt(p.clone().addScaledVector(n,10));hill.add(g);
 const m=new T.Mesh(new T.PlaneGeometry(22,3),BM(0xffffff,{transparent:true,map:ctex(512,128,q=>{q.fillStyle='#06070a';q.beginPath();q.moveTo(10,64);q.quadraticCurveTo(256,40,502,64);q.quadraticCurveTo(256,128,10,64);q.fill();const gr=q.createLinearGradient(0,60,0,100);gr.addColorStop(0,'rgba(255,90,40,.0)');gr.addColorStop(1,'rgba(255,90,40,.35)');q.fillStyle=gr;q.beginPath();q.moveTo(60,66);q.quadraticCurveTo(256,52,452,66);q.quadraticCurveTo(256,110,60,66);q.fill()})}));g.add(m);return{g,m}})();
const mouthOpen=k=>{MO.m.visible=k>.01;MO.m.scale.set(mix(.6,1,k),Math.max(.01,k),1)};
// trees and rocks on the hill (kept clear of the face)
for(let i=0;i<90;i++){const x=(h(i*3.1)-.5)*100,y=-6+h(i*7.7)*34;if(Math.abs(x)<15&&y<22)continue;if(Math.abs(x)<26&&y<-1)continue;if(x*x+(y+30)*(y+30)>HR*HR*.92)continue;const p=onHill(x,y),n=nrm(p);const tr=pine(1.2+h(i)*1.4);tr.position.copy(p);tr.quaternion.setFromUnitVectors(V(0,1,0),V(n.x*.35,1,n.z*.35).normalize());hill.add(tr)}
const ROCKS=[];for(let i=0;i<10;i++){const x=(h(i*5.3)-.5)*40,y=25+h(i*2.2)*3,p=onHill(x,y);const r=bs(1.6+h(i)*1.4,1.2+h(i*2)*1,1.6,M(0x6e6a62),p.x,p.y+.5,p.z,.1);hill.add(r);ROCKS.push({r,p})}
// ---------- houses (fronts face the hill, -z)
const HCOL=[[0xd9c29a,0x6a2e2a],[0x8fb0c4,0x2f3b52],[0xe3a978,0x4a2c1a],[0xb4c896,0x3a4a2a],[0xcf9a9a,0x4a2a3a],[0xa79fd0,0x2e2850],[0xe8dcc0,0x3a5a72]];
let KSH=[];const HX=[-30,-20,-10,0,10,20,30];const KX=-10,BX=0;// Kai's house, Benji's house
const houses=HX.map((x,i)=>{const[bc,rc]=HCOL[i];const g=new T.Group();g.position.set(x,0,0);g.rotation.y=Math.PI;town.add(g);const kai=x===KX;const wall=M(bc);
 if(kai){// open front wall with a window hole, real room inside
  g.add(box(6,5,.3,wall,0,2.5,-2.6,.04),box(.3,5,5.5,wall,-2.85,2.5,0,.04),box(.3,5,5.5,wall,2.85,2.5,0,.04));
  g.add(box(1.8,5,.3,wall,-2.1,2.5,2.6,.04),box(1.8,5,.3,wall,2.1,2.5,2.6,.04),box(2.4,1.6,.3,wall,0,.8,2.6,.04),box(2.4,1.1,.3,wall,0,4.45,2.6,.04));
  g.add(bs(2.8,.22,.6,M(0xf2ead8),0,1.66,2.75,.03),bs(2.8,.18,.4,M(0xf2ead8),0,3.95,2.7,.03),bs(.18,2.3,.4,M(0xf2ead8),-1.3,2.8,2.7,.03),bs(.18,2.3,.4,M(0xf2ead8),1.3,2.8,2.7,.03));
  const sh=M(0x4a5f8a);const s1=bs(.9,2.3,.12,sh,-1.8,2.8,2.86,.02),s2=bs(.9,2.3,.12,sh,1.8,2.8,2.86,.02);g.add(s1,s2);KSH=[s1,s2];
  g.add(pl(5.4,5.4,M(0x8a6a4a,{map:plank}),0,.02,0,-Math.PI/2),pl(5.4,5.2,M(0x5a5048),0,4.95,0,Math.PI/2));
  const iw=M(0xffffff,{map:wallT('#c9a77a','#bc9a6e')});g.add(pl(5.4,4.9,iw,0,2.5,-2.4),pl(5.2,4.9,iw,-2.66,2.5,0,0,Math.PI/2),pl(5.2,4.9,iw,2.66,2.5,0,0,-Math.PI/2));
 }else{g.add(box(6,5,5.5,wall,0,2.5,0,.08))}
 const rf=new T.Mesh(new T.ConeGeometry(4.7,3.2,4),M(rc,{flatShading:true}));rf.rotation.y=Math.PI/4;rf.position.y=6.6;rf.scale.z=.92;rf.castShadow=true;g.add(rf);g.add(box(.8,2,.8,M(0x55505a),1.8,7.4,-.6,.05));
 if(!kai){g.add(box(1.7,3.1,.25,M(0x5a3a24),0,1.55,2.8,.05),box(.22,.22,.2,M(0xe0b040),.55,1.5,2.98,.05),box(2.2,.3,.6,M(0x6a6f80),0,.15,3.1,.03))}
 const wm=BM(0xffd27a);const wins=(kai?[]:[-1.95,1.95]).map(wx=>{const w=new T.Mesh(new T.PlaneGeometry(1.3,1.3),wm);w.position.set(wx,3.05,2.77);g.add(w);g.add(bs(1.6,.16,.18,M(0xeee6d6),wx,3.75,2.82,.02),bs(1.6,.16,.18,M(0xeee6d6),wx,2.35,2.82,.02),bs(.12,1.3,.16,M(0xeee6d6),wx,3.05,2.83,.02));const ha=halo(0xffb860,3);ha.position.set(wx,3.05,3.2);g.add(ha);return ha});
 const pt=new T.PointLight(0xffb060,kai?0:2.5,9,1.2);pt.position.set(0,3,4.2);g.add(pt);
 return{g,x,wm,wins,pt,on:k=>{wm.color.set(k?0xffd27a:0x0b0f1c);wins.forEach(w=>w.visible=!!k);pt.intensity=k?2.5:0}}});
// Kai's kitchen: table, cup, lamp
const KH=houses[2].g;const tbm=M(0x6a4428);KH.add(box(2.6,.2,1.6,tbm,.4,1.9,-.6,.03));for(const[a,b]of[[-.7,-1.2],[1.5,-1.2],[-.7,0],[1.5,0]])KH.add(bs(.18,1.8,.18,tbm,a,.9,b,.02));
const cup=new T.Group();cup.add(box(.38,.48,.38,M(0xd94a3a),0,.24,0,.08),bs(.1,.26,.24,M(0xd94a3a),.24,.26,0,.03));KH.add(cup);const cupAt=k=>cup.position.set(mix(-.5,1.25,k),2.0,-.5);cupAt(0);
const klamp=new T.PointLight(0xffc27a,9,12,1.1);klamp.position.set(0,4.3,-.5);KH.add(klamp);const kbulb=new T.Mesh(new T.BoxGeometry(.6,.3,.6),BM(0xffe3b0));kbulb.position.set(0,4.7,-.5);KH.add(kbulb,bs(.06,.5,.06,M(0x222222),0,4.95,-.5,0));
const kitchen=k=>{klamp.intensity=9*k;kbulb.material.color.set(k?0xffe3b0:0x202024)};
// power line with birds in front of the houses
const PZ=-8;[-26,-6,14,34].forEach(x=>town.add(box(.45,9,.45,M(0x4a3420),x,4.5,PZ,.04),bs(2.6,.25,.3,M(0x4a3420),x,8.6,PZ,.02)));
town.add(bs(64,.07,.07,M(0x111111),4,8.35,PZ,0),bs(64,.07,.07,M(0x111111),4,8.0,PZ-.0,0));
const BIRDS=[...Array(11)].map((_,i)=>{const g=new T.Group();g.position.set(-14+i*2.1+(h(i)-.5)*.6,8.5,PZ);const c=M(i%3?0x3e4a66:0x4a3e5a);const body=box(.55,.5,.75,c,0,.3,0,.12);const hd=new T.Group();hd.position.set(0,.68,.22);hd.add(box(.38,.36,.38,c,0,0,0,.1),bs(.12,.1,.24,M(0xe0a030),0,-.02,.28,.02),bs(.07,.07,.02,BM(0xffffff),.12,.06,.2,0),bs(.07,.07,.02,BM(0xffffff),-.12,.06,.2,0));g.add(body,hd,bs(.3,.1,.45,c,0,.25,-.5,.02));town.add(g);return{g,hd,i}});
const birds=(t,stop,fly=0)=>BIRDS.forEach(b=>{b.g.visible=true;const s=stop;b.hd.rotation.set(0,0,0);b.g.rotation.y=Math.PI;b.g.position.y=8.5;
 if(!s){b.hd.rotation.x=Math.max(0,Math.sin(t*9+b.i*1.7))*.5;b.hd.rotation.y=Math.sin(t*3+b.i)*.4;b.g.position.y+=Math.max(0,Math.sin(t*6+b.i*2.3))*.08}else{b.hd.rotation.x=-.32;b.hd.rotation.y=0}
 if(fly>0){const k=cl(fly-b.i*.05);b.g.position.y+=k*k*12;b.g.position.x+=k*k*6*(b.i%2?1:-1);b.g.visible=k<.98}});
// dog and doghouse in Benji's yard
const DGX=BX+5.2,DGZ=-6.5;{const dh=new T.Group();dh.position.set(DGX+2.6,0,DGZ+2);dh.rotation.y=-.5;dh.add(box(2.4,1.9,2.4,M(0xb0543a),0,.95,0,.05),bs(1,1.2,.1,BM(0x060606),0,.7,1.22,.02));const r=new T.Mesh(new T.ConeGeometry(2.1,1.2,4),M(0x5a2a1e,{flatShading:true}));r.rotation.y=Math.PI/4;r.position.y=2.5;dh.add(r);town.add(dh)}
const DOG=(()=>{const g=new T.Group(),c=M(0x8a5a32),d=M(0x3a2414);g.add(box(.9,.8,1.8,c,0,1.0,0,.12));const hd=new T.Group();hd.position.set(0,1.6,.95);hd.add(box(.8,.75,.8,c,0,0,0,.14),box(.4,.3,.4,M(0xe0c090),0,-.15,.45,.08),bs(.16,.14,.1,BM(0x111111),0,-.05,.66,.03),bs(.12,.12,.04,BM(0x111111),.2,.15,.41,.02),bs(.12,.12,.04,BM(0x111111),-.2,.15,.41,.02),bs(.2,.5,.3,d,.42,.12,0,.05),bs(.2,.5,.3,d,-.42,.12,0,.05));g.add(hd);
 const legs=[[.3,.6],[-.3,.6],[.3,-.6],[-.3,-.6]].map(([x,z])=>{const l=new T.Group();l.position.set(x,.65,z);l.add(box(.26,.65,.26,c,0,-.33,0,.06));g.add(l);return l});const tail=bs(.15,.15,.6,d,0,1.3,-1.1,.04);tail.rotation.x=.6;g.add(tail);town.add(g);return{g,hd,legs,tail}})();
const dog=(t,run=0)=>{const g=DOG.g;g.visible=run<.99;const k=sm(0,1,run);const x0=DGX-4,z0=DGZ+1.2,x1=DGX+2.6,z1=DGZ+2;g.position.set(mix(x0,x1,k),0,mix(z0,z1,k));g.rotation.y=run>0?Math.atan2(x1-x0,z1-z0):Math.PI;const f=run>0?14:3;DOG.legs.forEach((l,i)=>l.rotation.x=Math.sin(t*f+i*Math.PI*(i<2?1:0)+i)*(run>0?.7:.05));DOG.tail.rotation.y=Math.sin(t*(run>0?4:12))*.5;DOG.hd.rotation.x=run>0?.2:-.25};
// ---------- lights
const th=new T.HemisphereLight(0xd9a0c0,0x1c2a1c,.95);VG.add(th);
const moon=new T.DirectionalLight(0xffc49a,1.0);moon.position.set(-40,60,40);moon.castShadow=true;moon.shadow.mapSize.set(2048,2048);moon.shadow.normalBias=.04;Object.assign(moon.shadow.camera,{left:-40,right:40,top:30,bottom:-30,far:200});moon.target.position.set(0,0,-5);VG.add(moon,moon.target);
const hillL=new T.DirectionalLight(0xffb48a,.9);hillL.position.set(30,40,60);hillL.target.position.set(0,0,-110);VG.add(hillL,hillL.target);
const fk=new T.SpotLight(0xfff0e0,70,40,.55,.7,1);VG.add(fk,fk.target);// neutral face key, aimed per shot
const keyL=(x,y,z,tx,ty,tz,i=70)=>{fk.position.set(x,y,z);fk.target.position.set(tx,ty,tz);fk.intensity=i};
const dusk=()=>{VG.background=SKY_D;VG.fog.color.set(0x6a4a6a);th.color.set(0xd9a0c0);th.intensity=.95;moon.color.set(0xffc49a);moon.intensity=1.0;hillL.color.set(0xffb48a);hillL.intensity=.9;R.toneMappingExposure=1.25};
const night=()=>{VG.background=SKY_N;VG.fog.color.set(0x10232c);th.color.set(0x7fb0c0);th.intensity=.75;moon.color.set(0xa8d4ff);moon.intensity=1.05;hillL.color.set(0x9fd8e8);hillL.intensity=.85;R.toneMappingExposure=1.3};
// ---------- cast
const mk=(p,hair,extra)=>{const s=avatar({kind:'bare',...p});s.G.rotation.order='YXZ';if(hair)put3(s,hair[0],hair[1]);if(extra)extra(s);return s};
const KAI=avatar(KP),BEN=avatar({...BP,pack:0});KAI.G.rotation.order=BEN.G.rotation.order='YXZ';
const GRAN=mk({skin:0xf0cfb4,top:0xa48ac8,pant:0x4a4a5a,shoe:0x5a3a2a},[0xd6d6dc,[[1.62,.42,1.54,0,1.45,-.03,0,.14],[1.6,.9,.32,0,.95,-.67],[.2,.6,1.0,.78,1.0,-.15],[.2,.6,1.0,-.78,1.0,-.15],[.8,.7,.7,0,1.75,-.55,0,.3]]],s=>{const gm=M(0x9a8a6a);for(const x of[-.215,.215]){const r=new T.Mesh(new T.TorusGeometry(.2,.035,8,24),gm);r.position.set(x,.8,.76);s.head.add(r)}s.head.add(bs(.08,.05,.05,gm,0,.83,.76,.01));const cd=M(0xf0e6d8);s.G.add(bs(.24,1.7,.08,cd,.3,3.05,.53,.02),bs(.24,1.7,.08,cd,-.3,3.05,.53,.02));for(const y of[3.5,3.0,2.5])s.G.add(bs(.12,.12,.06,M(0xe0b040),0,y,.56,.02))});
const vil=[
 mk({skin:0xc68a5e,top:0x2f6f5a,pant:0x3a3046,shoe:0x1a1a1a},[0x111015,[[1.62,.42,1.54,0,1.45,-.03,0,.14],[1.62,1.6,.32,0,.6,-.67],[.2,1.1,1.1,.78,.8,-.12],[.2,1.1,1.1,-.78,.8,-.12]]],s=>{s.head.add(bs(1.66,.3,1.58,M(0xd23a4a),0,1.3,0,.08))}),
 mk({skin:0xe8c3a0,top:0x5a6a8a,pant:0x3a3a40,shoe:0x2a1a12},[0x6a4024,[[1.6,.3,.4,0,.95,-.6],[1.3,.5,.3,0,.25,.72,0,.12],[.3,.5,.3,.6,.5,.72],[.3,.5,.3,-.6,.5,.72]]],s=>{const b=M(0x2a6a9a);s.head.add(bs(1.62,.7,1.56,b,0,1.5,0,.2),bs(.4,.4,.4,M(0xf0f0f0),0,1.95,0,.18))}),
 mk({skin:0x8d5a3b,top:0xe8b040,pant:0x2f4a6a,shoe:0xeeeeee},[0x1a100c,[[1.62,.45,1.54,0,1.44,-.03,0,.14],[1.6,1.0,.32,0,.95,-.67],[.34,1.2,.34,.84,.4,-.35],[.34,1.2,.34,-.84,.4,-.35],[.42,.2,.42,.84,-.25,-.35],[.42,.2,.42,-.84,-.25,-.35]]],s=>{s.G.scale.setScalar(.84)}),
 mk({skin:0xf1c7a0,top:0x7a3a2a,pant:0x4a4030,shoe:0x3a2414},[0x9a9a9a,[[1.6,.3,1.4,0,1.38,-.1,0,.1],[.9,.22,.15,0,.38,.72,0,.06]]],s=>{}),
 mk({skin:0xa8714a,top:0x3a7a9a,pant:0x55565e,shoe:0x2a2a2a},[0x2a1a10,[[1.6,.4,1.5,0,1.35,-.05,0,.12],[1.5,.7,.3,0,.2,.6,0,.15]]],s=>{const c=M(0x2a3a5a);s.head.add(bs(1.62,.4,1.54,c,0,1.55,0,.1),bs(1.5,.12,.8,c,0,1.4,.95,.04))}),
 mk({skin:0xf3d2b8,top:0xc85a8a,pant:0x5a5a64,shoe:0x7a4a3a},[0xd8c08a,[[1.62,.42,1.54,0,1.45,-.03,0,.14],[1.6,1.1,.32,0,.92,-.67],[.2,.7,1.2,.78,1.08,-.1],[.2,.7,1.2,-.78,1.08,-.1],[.5,1.4,.5,0,.2,-1.0,0,.2]]]),
];
const CAST=[KAI,BEN,GRAN,...vil];CAST.forEach(s=>town.add(s.G));
// villagers stand in front of their houses, facing the hill (yaw PI)
const VPOS=[[-30,-4.2],[-16.6,-6.8],[-13.6,-5.9],[10,-4.2],[20,-4.2],[30,-4.2]];
const place=(s,x,z,yaw=Math.PI,y=0)=>{s.G.position.set(x,y,z);s.G.rotation.set(0,yaw,0);s.G.visible=true};
const walk=(s,t,k=1,f=9)=>{const w=Math.sin(t*f)*.5*k;s.lL.rotation.x=w;s.lR.rotation.x=-w;s.aL.rotation.x=-w*.7;s.aR.rotation.x=w*.7};
const armTo=(s,arm,w,k=1)=>{s.G.updateMatrixWorld(true);_v.copy(w);s.G.worldToLocal(_v).sub(arm.position);const L=_v.length();_v.normalize();const q=new T.Quaternion().setFromUnitVectors(DN,_v);arm.quaternion.slerp(q,k);arm.scale.set(1,mix(1,Math.min(1.25,Math.max(.6,(L+.05)/1.95)),k),1)};
const resetArm=a=>{a.quaternion.identity();a.scale.set(1,1,1)};
const callOut=(s,t,k=1,o=0)=>{s.aL.rotation.set(-.5*k,0,.5*k+Math.sin(t*3+o)*.05);s.aR.rotation.set(-.5*k,0,-.5*k-Math.sin(t*3+o)*.05);s.head.rotation.x=-.15*k};
const villagers=(t,mood='call',lean=0)=>vil.forEach((s,i)=>{const[x,z]=VPOS[i];idle(s,t+i);place(s,x,z);s.G.rotation.x=lean;if(mood=='call'){callOut(s,t,1,i);s.face('call')}else{s.face(mood=='blink'?(natural(t,i)?'blink':'flat'):mood);s.head.rotation.x=-.12}});
// Kai and Grandma inside the window (world x KX, house front at z=-2.6 in world)
const inWindow=(t,lean=.12)=>{idle(KAI,t);idle(GRAN,t+1);place(KAI,KX-.75,-1.55);place(GRAN,KX+.85,-1.35);KAI.G.rotation.x=lean;GRAN.G.rotation.x=lean*.8;KAI.G.scale.setScalar(.66);GRAN.G.scale.setScalar(.7);KAI.aL.rotation.set(-.9,0,.15);KAI.aR.rotation.set(-.9,0,-.15);GRAN.aL.rotation.set(-.8,0,.12);GRAN.aR.rotation.set(-.8,0,-.12)};
// Benji on his roof ridge
const onRoof=(t)=>{idle(BEN,t);place(BEN,BX,-.4,Math.PI,7.05);BEN.G.scale.setScalar(.8)};
// breathing: the town heaves, the hill swells
let BREATH=0;
const breathe=(t,k)=>{BREATH=k*Math.sin(t*2.1);town.position.y=BREATH*.55;town.rotation.x=BREATH*.006;hill.position.y=HC.y+BREATH*1.4;hill.scale.setScalar(1+BREATH*.006);houses.forEach((q,i)=>{q.g.position.y=k*Math.max(0,Math.sin(t*2.1-i*.5))*.35;q.g.rotation.z=k*Math.sin(t*2.1-i*.5)*.015})};
const front=(s,d=5.6,f=44,sd=0,dy=.25,ty=4.75,ki=60)=>{s.G.updateMatrixWorld(true);const y=s.G.rotation.y,p=s.G.getWorldPosition(V(0,0,0)),sc=s.G.scale.x,hy=p.y+ty*sc,cx=p.x+Math.sin(y)*d+Math.cos(y)*sd,cz=p.z+Math.cos(y)*d-Math.sin(y)*sd;look(cx,hy+dy,cz,p.x,hy,p.z,f);keyL(cx+Math.cos(y)*1.5,hy+3.5,cz-Math.sin(y)*1.5,p.x,hy,p.z,ki)};
const eyeW_=(i)=>hill.localToWorld(LAKES[i].p.clone());
// ---------- overlays
const sepia=(k)=>{o.save();o.globalCompositeOperation='color';o.fillStyle=`rgba(190,140,80,${.22*k})`;o.fillRect(0,0,W,H);o.restore();o.save();const g=o.createRadialGradient(540,900,380,540,900,1100);g.addColorStop(0,'rgba(255,240,210,0)');g.addColorStop(1,`rgba(255,236,200,${.75*k})`);o.fillStyle=g;o.fillRect(0,0,W,H);o.restore()};
function clock(t,t0,txt='8:00 PM',red=0){scaled(540,320,pop(t,t0),()=>{rr(300,236,480,150,40,'rgba(10,12,22,.9)');o.lineWidth=6;o.strokeStyle=red?'#ff3b30':'#e8a060';o.stroke();o.save();o.translate(392,311);o.strokeStyle=red?'#ff6a5e':'#ffd9a0';o.lineWidth=7;o.beginPath();o.arc(0,0,38,0,7);o.stroke();o.lineWidth=8;o.beginPath();o.moveTo(0,0);o.lineTo(0,-26);o.moveTo(0,0);o.lineTo(-18,6);o.stroke();o.restore();F(78);tx(txt,452,340,'#fff')})}
// summer photo: Kai swimming in a round lake on the hill (a memory, drawn as a polaroid)
function swimPhoto(t,t0,cx=540,cy=640,rot=-.05){const s=pop(t,t0,.25);if(s<=0)return;scaled(cx,cy,s,()=>{o.save();o.translate(cx,cy);o.rotate(rot+Math.sin(t*1.3)*.015);o.shadowColor='rgba(0,0,0,.6)';o.shadowBlur=40;o.fillStyle='#f6f1e6';o.fillRect(-230,-250,460,540);o.shadowBlur=0;o.save();o.beginPath();o.rect(-200,-220,400,380);o.clip();
 let q=o.createLinearGradient(0,-220,0,160);q.addColorStop(0,'#8cc8f0');q.addColorStop(.35,'#cfe8f5');q.addColorStop(.36,'#6fae4a');q.addColorStop(1,'#4f8a38');o.fillStyle=q;o.fillRect(-200,-220,400,380);
 o.fillStyle='#7a6346';o.beginPath();o.ellipse(0,40,170,92,0,0,7);o.fill();q=o.createRadialGradient(0,40,10,0,40,160);q.addColorStop(0,'#5ab4d8');q.addColorStop(1,'#2a7aa8');o.fillStyle=q;o.beginPath();o.ellipse(0,40,152,80,0,0,7);o.fill();
 o.fillStyle='rgba(255,255,255,.5)';o.beginPath();o.ellipse(-60,20,50,10,0,0,7);o.fill();o.fillStyle='#ff5a4a';o.beginPath();o.ellipse(10,58,64,26,0,0,7);o.fill();o.fillStyle='#3a90c0';o.beginPath();o.ellipse(10,58,30,12,0,0,7);o.fill();
 icon('Kai',-34,-24,84);o.fillStyle='#ffd94a';o.beginPath();o.arc(150,-170,30,0,7);o.fill();o.restore();F(40,800);o.textAlign='center';o.fillStyle='#2a2420';o.fillText('SUMMER',0,240);o.restore()})}
const resetAll=t=>{CAST.forEach((s,i)=>{s.G.visible=false;resetArm(s.aL);resetArm(s.aR);idle(s,t+i);s.op(1);s.G.scale.setScalar(1);s.G.rotation.x=0;s.face(natural(t,i*.7)?'blink':'flat');s.G.position.y=0});vil[2].G.scale.setScalar(.84);
 KAI.face(natural(t)?'blink':'worry');BEN.face(natural(t,.9)?'blink':'smirk');GRAN.face(natural(t,.4)?'blink':'flat');fk.intensity=0;houses.forEach(q=>q.on(1));kitchen(1);cupAt(0);eyes(0,0);mouthOpen(0);breathe(t,0);BIRDS.forEach(b=>b.g.visible=true);birds(t,0);dog(t,0);hill.rotation.set(0,0,0);ROCKS.forEach(q=>q.r.position.set(q.p.x,q.p.y+.5,q.p.z));night()};

const shutters=k=>{if(KSH.length){KSH[0].position.x=-1.8-k*.0;KSH[1].position.x=1.8;KSH[0].visible=KSH[1].visible=true;KSH[0].position.set(mix(-.45,-1.8,k),2.8,2.86);KSH[1].position.set(mix(.45,1.8,k),2.8,2.86)}};
// ---------- shared shots (k = 0..1 progress through the shot)
const EYEC=V(0,14,-80);
const shotEyes=(t,k,d0=72,d1=62,f=40,ey=1,dx=0,dy=0,shut=0)=>{night();eyes(shut,ey,dx,dy);look(0,mix(12.5,13.4,k),EYEC.z+mix(d0,d1,k),0,13.6,EYEC.z,f)};
const shotTownWide=(t,k,dk=1)=>{dk?dusk():night();villagers(t,'call');inWindow(t);onRoofOff();look(mix(16,12,k),mix(7,8.2,k),mix(12,9,k),0,12,-80,50,mix(.02,0,k))};
const onRoofOff=()=>{};
const shotRow=(t,k,mood='call',x0=-34,x1=-6)=>{villagers(t,mood);inWindow(t);if(mood=='call'){KAI.face('call');GRAN.face('call')}else{KAI.face(mood=='whisper'?'whisper':'fear');GRAN.face(mood=='whisper'?'whisper':'fear')}const x=mix(x0,x1,k);look(x,4.6,-17,x+1,3.4,-3,50);keyL(x+1,10,-16,x+1,3.6,-3,90)};
const shotWindow=(t,k,kf='call',gf='call',d=7.5)=>{inWindow(t);KAI.face(kf);GRAN.face(gf);const cx=KX+.05;look(cx+mix(-.6,.5,k),3.3,-2.6-mix(d,d-1.2,k),cx,3.1,-1.6,44);keyL(cx-2,8,-11,cx,3.2,-1.6,110)};
const shotBenjiRoof=(t,k,face='call',arms=0)=>{onRoof(t);BEN.face(face);if(arms){BEN.aL.rotation.set(0,0,2.5+Math.sin(t*10)*.12);BEN.aR.rotation.set(0,0,-2.5-Math.sin(t*10+1)*.12)}else callOut(BEN,t,1);look(BX+mix(-6,-5,k),mix(3.2,3.8,k),-14,BX,7.6,-1.6,46);keyL(BX-3,12,-12,BX,8,-1.6,120)};
const shotBirds=(t,k,stop)=>{birds(t,stop);look(mix(-5,-3.5,k),7.4,PZ-mix(12,10.5,k),-4,8.7,PZ,44);keyL(-4,13,PZ-9,-4,8.7,PZ,170)};
const shotStreet=(t,k,b=1)=>{breathe(t,b);villagers(t,'fear');inWindow(t);KAI.face('fear');GRAN.face('fear');look(mix(-26,-20,k),2.6,-19,mix(-19,-14,k),4.2,-2,58,Math.sin(t*2.1)*.02*b);keyL(-20,12,-16,-18,3.5,-4,160)};
const shotHillBreath=(t,k)=>{breathe(t,1);villagers(t,'fear');inWindow(t);look(mix(6,3,k),mix(6,7,k),mix(14,11,k),0,mix(13,15,k),-80,54)};

// opening: through the gap between two houses, villagers calling, the whole town heaving under the hill (lakes visible, no comment)
const shotGap=(t,k)=>{dusk();noBirds();breathe(t+.75,1.1);villagers(t,'call');inWindow(t);look(-15+mix(-.5,.4,k),mix(10.6,9.2,k),mix(9,1.5,k),-9,mix(7.5,10.5,k),-80,mix(56,48,k),Math.sin(t*2.1+1.6)*.02);keyL(-15,10,2,-17.6,4,-4.6,60)};
const noBirds=()=>BIRDS.forEach(b=>b.g.visible=false);
