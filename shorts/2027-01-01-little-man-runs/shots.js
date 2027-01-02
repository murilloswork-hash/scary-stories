// If the Little Man in the Crosswalk Light Runs, RUN. New set: a rainy night crossing with a wet road that really reflects, shops, neon, rain. New looks: Juno, Remy, the Red Man (an LED pictogram with a floating head). New overlay: a working crosswalk signal.
const A=k=>at[k].t,E=k=>at[k].t+at[k].d,S2=(t,a,b)=>cl((t-a)/(b-a));
const V=(x,y,z)=>new T.Vector3(x,y,z),DN=V(0,-1,0),_v=V(0,0,0);
const BM=(c,e)=>new T.MeshBasicMaterial({color:c,...(e||{})});
const bs=(...a)=>{const q=box(...a);q.castShadow=false;return q};
const pl=(w,hh,m,x,y,z,rx=0,ry=0)=>{const q=new T.Mesh(new T.PlaneGeometry(w,hh),m);q.position.set(x,y,z);q.rotation.set(rx,ry,0);q.receiveShadow=true;return q};
const put3=(s,c,parts)=>{const m=M(c);s.mats.push(m);parts.forEach(a=>{const b=bs(a[0],a[1],a[2],m,a[3],a[4],a[5],a[7]??.08);if(a[6])b.rotation.z=a[6];if(a[8])b.rotation.x=a[8];s.head.add(b)})};
const shake=(t,a)=>{cam.position.x+=a*(h(t*60)-.5);cam.position.y+=a*(h(t*61)-.5);cam.updateMatrixWorld()};
const armTo=(s,arm,w,k=1)=>{s.G.updateMatrixWorld(true);_v.copy(w);s.G.worldToLocal(_v).sub(arm.position);const L=_v.length();_v.normalize();const q=new T.Quaternion().setFromUnitVectors(DN,_v);arm.quaternion.slerp(q,k);arm.scale.set(1,mix(1,Math.min(1.3,Math.max(.6,(L+.05)/1.95)),k),1)};
const resetArm=a=>{a.quaternion.identity();a.scale.set(1,1,1)};
const FB=(k,f)=>{faces[k]=ctex(512,512,g=>{g.lineCap='round';g.lineJoin='round';f(g)})};
const eyeD=(g,x,y,dx=0,dy=0)=>{g.fillStyle='#17110f';g.beginPath();g.ellipse(x+dx,y+dy,25,35,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+dx+8,y+dy-13,9,0,7);g.fill()};
const eyeW=(g,x,y,r,p,dx=0,dy=0)=>{g.fillStyle='#fff';g.strokeStyle='#17110f';g.lineWidth=9;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.stroke();g.fillStyle='#17110f';g.beginPath();g.arc(x+dx,y+dy,p,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+dx+p*.35,y+dy-p*.4,p*.3,0,7);g.fill()};
const brow=(g,a,b,c,d)=>{g.strokeStyle='#17110f';g.lineWidth=15;g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()};
const mouth=(g,p,w=14)=>{g.strokeStyle='#17110f';g.lineWidth=w;g.beginPath();g.moveTo(p[0],p[1]);g.quadraticCurveTo(p[2],p[3],p[4],p[5]);g.stroke()};
const omouth=(g,y,rx,ry)=>{g.fillStyle='#3b1512';g.strokeStyle='#17110f';g.lineWidth=11;g.beginPath();g.ellipse(256,y,rx,ry,0,0,7);g.fill();g.stroke()};
const chunkAt=(id)=>{const l=at[id],ws=l.cap.split(' ');const ch=[];let c=[];for(const w of ws){if(w=='|'){if(c.length)ch.push(c);c=[];continue}if(c.length&&(c.length>=3||[...c,w].join(' ').length>15)){ch.push(c);c=[]}c.push(w)}ch.push(c);const tot=ws.join('').length+ws.length;let q=l.t;const st=[];ch.forEach(c=>{st.push(q);c.forEach(w=>{q+=(w.length+1)/tot*l.d})});return st};
// ---------- faces (one base face per mood, blinks to match)
FB('happy',g=>{eyeD(g,170,222);eyeD(g,342,222);mouth(g,[190,350,256,410,322,350])});
FB('hblink',g=>{for(const x of[170,342])mouth(g,[x-28,226,x,242,x+28,226],12);mouth(g,[190,350,256,410,322,350])});
FB('talk',g=>{eyeD(g,170,222);eyeD(g,342,222);g.fillStyle='#3b1512';g.strokeStyle='#17110f';g.lineWidth=11;g.beginPath();g.moveTo(196,346);g.quadraticCurveTo(256,350,316,346);g.quadraticCurveTo(256,430,196,346);g.closePath();g.fill();g.stroke()});
FB('smirk',g=>{eyeD(g,170,226);eyeD(g,342,226);brow(g,126,168,196,160);brow(g,388,140,316,150);mouth(g,[206,368,270,386,320,344])});
FB('worry',g=>{eyeD(g,170,226);eyeD(g,342,226);brow(g,124,150,196,124);brow(g,388,150,316,124);mouth(g,[206,372,256,350,306,372])});
FB('wblink',g=>{for(const x of[170,342])mouth(g,[x-28,228,x,242,x+28,228],12);brow(g,124,150,196,124);brow(g,388,150,316,124);mouth(g,[206,372,256,350,306,372])});
FB('worryO',g=>{eyeD(g,170,226);eyeD(g,342,226);brow(g,124,150,196,124);brow(g,388,150,316,124);omouth(g,376,26,22)});
FB('fear',g=>{eyeW(g,170,222,52,15);eyeW(g,342,222,52,15);brow(g,108,128,184,98);brow(g,404,128,328,98);omouth(g,390,40,46)});
FB('fear2',g=>{eyeW(g,170,222,52,15);eyeW(g,342,222,52,15);brow(g,108,128,184,98);brow(g,404,128,328,98);omouth(g,376,34,12)});
FB('side',g=>{eyeW(g,170,222,50,17,26,0);eyeW(g,342,222,50,17,26,0);brow(g,108,128,184,98);brow(g,404,128,328,98);omouth(g,380,22,16)});
FB('sideL',g=>{eyeW(g,170,222,50,17,-26,0);eyeW(g,342,222,50,17,-26,0);brow(g,108,128,184,98);brow(g,404,128,328,98);omouth(g,380,22,16)});
FB('down',g=>{eyeW(g,170,228,46,17,0,20);eyeW(g,342,228,46,17,0,20);brow(g,118,140,190,118);brow(g,394,140,322,118);mouth(g,[214,376,256,370,298,376],13)});
FB('grave',g=>{eyeD(g,170,230);eyeD(g,342,230);brow(g,120,170,200,186);brow(g,392,170,312,186);mouth(g,[210,372,256,366,302,372],14)});
FB('graveO',g=>{eyeD(g,170,230);eyeD(g,342,230);brow(g,120,170,200,186);brow(g,392,170,312,186);omouth(g,374,24,20)});
FB('gblink',g=>{for(const x of[170,342])mouth(g,[x-28,232,x,244,x+28,232],12);brow(g,120,170,200,186);brow(g,392,170,312,186);mouth(g,[210,372,256,366,302,372],14)});
FB('sad',g=>{eyeD(g,170,232);eyeD(g,342,232);brow(g,126,160,194,134);brow(g,386,160,318,134);mouth(g,[206,382,256,354,306,382]);g.fillStyle='#8fd8ff';for(const x of[140,372]){g.beginPath();g.ellipse(x,300,11,20,0,0,7);g.fill()}});
FB('sblink',g=>{for(const x of[170,342])mouth(g,[x-28,234,x,246,x+28,234],12);brow(g,126,160,194,134);brow(g,386,160,318,134);mouth(g,[206,382,256,354,306,382])});
FB('yay',g=>{for(const x of[170,342])mouth(g,[x-32,236,x,200,x+32,236],14);g.fillStyle='#3b1512';g.strokeStyle='#17110f';g.lineWidth=11;g.beginPath();g.moveTo(182,322);g.lineTo(330,322);g.quadraticCurveTo(330,440,256,442);g.quadraticCurveTo(182,440,182,322);g.closePath();g.fill();g.stroke();g.fillStyle='#fff';g.fillRect(192,328,128,18)});
FB('laughO',g=>{for(const x of[170,342])mouth(g,[x-32,236,x,200,x+32,236],14);g.fillStyle='#3b1512';g.strokeStyle='#17110f';g.lineWidth=11;g.beginPath();g.moveTo(194,334);g.lineTo(318,334);g.quadraticCurveTo(310,404,256,406);g.quadraticCurveTo(202,404,194,334);g.closePath();g.fill();g.stroke()});
FB('upF',g=>{eyeW(g,170,222,52,16,0,-24);eyeW(g,342,222,52,16,0,-24);brow(g,108,122,184,92);brow(g,404,122,328,92);omouth(g,382,26,20)});
FB('run',g=>{eyeW(g,170,222,50,17);eyeW(g,342,222,50,17);brow(g,112,150,188,124);brow(g,400,150,324,124);g.fillStyle='#fff';g.strokeStyle='#17110f';g.lineWidth=11;g.beginPath();g.roundRect(196,350,120,50,18);g.fill();g.stroke();g.lineWidth=5;for(let i=1;i<5;i++){g.beginPath();g.moveTo(196+i*24,352);g.lineTo(196+i*24,398);g.stroke()}});
// ---------- the signal: LED pictograms drawn on a dot grid
const CS=384,PT=16;const cv=(w,hh)=>{const c=document.createElement('canvas');c.width=w;c.height=hh;return c};
const dotMask=cv(CS,CS);{const g=dotMask.getContext('2d');g.fillStyle='#fff';for(let y=PT/2;y<CS;y+=PT)for(let x=PT/2;x<CS;x+=PT){g.beginPath();g.arc(x,y,6.9,0,7);g.fill()}}
const mk=cv(CS,CS),mg=mk.getContext('2d',{willReadFrequently:false});mg.lineCap='round';mg.lineJoin='round';
const seg=(g,w,...p)=>{g.lineWidth=w;g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.stroke()};
const hole=(g,x,y,rx,ry)=>{g.globalCompositeOperation='destination-out';g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();g.globalCompositeOperation='source-over'};
const limb2=(g,w,x,y,a,b,l1,l2)=>{const kx=x+Math.sin(a)*l1,ky=y+Math.cos(a)*l1;seg(g,w,x,y,kx,ky,kx+Math.sin(b)*l2,ky+Math.cos(b)*l2)};
function drawMan(mode,ph){const g=mg;g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,CS,CS);g.fillStyle=g.strokeStyle='#fff';
 if(mode=='walk'||mode=='look'||mode=='run'){const r=mode=='run',k=r?.95:.42,s=Math.sin(ph),ln=r?-34:-6;const hx=204,hy=216-(r?Math.abs(Math.cos(ph))*16:0),sx=hx+ln,sy=hy-88;
  // faces left: negative x is forward
  limb2(g,34,hx,hy,-s*k-(r?.1:0),-s*k+(r?.25+.75*Math.max(0,s):.12+.3*Math.max(0,s)),62,66);limb2(g,34,hx,hy,s*k-(r?.1:0),s*k+(r?.25+.75*Math.max(0,-s):.12+.3*Math.max(0,-s)),62,66);
  limb2(g,26,sx,sy,s*k*1.1,s*k*1.1-(r?1.3:.35),46,46);limb2(g,26,sx,sy,-s*k*1.1,-s*k*1.1-(r?1.3:.35),46,46);seg(g,56,sx,sy+8,hx,hy-6);
  const lk=mode=='look'||r,hdx=sx+(lk?8:-6),hdy=sy-72;g.beginPath();g.arc(hdx,hdy,36,0,7);g.fill();if(lk){hole(g,hdx+6,hdy-4,8,11);hole(g,hdx+27,hdy-4,7,11)}
  if(lk)for(let i=0;i<2;i++){const q=((ph*.16+i*.5)%1);g.beginPath();g.arc(hdx+34+q*50,hdy-30-Math.sin(q*3)*22+q*26,7,0,7);g.fill()}
 }else if(mode=='pound'){const a=Math.sin(ph)*.5+.5,b=1-a;const j=Math.sin(ph*2)*4;g.translate(j,0);seg(g,38,170,226,164,340);seg(g,38,214,226,220,340);seg(g,74,192,150,192,214);
  seg(g,32,150,142,104,120-10*a,104+a*14,70-a*8);seg(g,32,234,142,280,120-10*b,280-b*14,70-b*8);g.beginPath();g.arc(104+a*14,62-a*6,22+a*12,0,7);g.arc(280-b*14,62-b*6,22+b*12,0,7);g.fill();
  g.beginPath();g.arc(192,74,46,0,7);g.fill();hole(g,175,66,9,13);hole(g,209,66,9,13);hole(g,192,98,11,13)
 }else if(mode=='stand'){seg(g,40,172,220,172,340);seg(g,40,212,220,212,340);seg(g,78,192,146,192,212);seg(g,28,138,134,134,226);seg(g,28,246,134,250,226);g.beginPath();g.arc(192,62,36,0,7);g.fill()
 }else if(mode=='pant'||mode=='pantE'){const b=Math.sin(ph)*.5+.5,y=b*20;seg(g,40,168,232,158,340);seg(g,40,216,232,226,340);seg(g,78+b*16,192,172-y,192,222);seg(g,28,140,164-y,112,212-y*.4,152,256);seg(g,28,244,164-y,272,212-y*.4,232,256);
  g.beginPath();g.arc(192,98-y*1.1,37,0,7);g.fill();if(mode=='pantE'){hole(g,179,98-y*1.1,8,11);hole(g,205,98-y*1.1,8,11)}
  for(let i=0;i<4;i++){const q=(ph*.11+i*.27)%1;g.beginPath();g.arc([126,262,170,226][i],[200,214,262,130][i]+q*q*190,7.5,0,7);g.fill()}}
 return mk}
const led=cv(CS,CS),lg=led.getContext('2d'),tmp=cv(CS,CS),tg=tmp.getContext('2d');
function cell(G,x,y,S_,col,draw,on,dim){ // one lens
 tg.globalCompositeOperation='source-over';tg.clearRect(0,0,CS,CS);tg.drawImage(dotMask,0,0);tg.globalCompositeOperation='source-in';tg.fillStyle=dim||'#1c1d22';tg.fillRect(0,0,CS,CS);
 G.fillStyle='#08080a';G.fillRect(x,y,S_,S_);G.drawImage(tmp,x,y,S_,S_);
 if(on>0){draw();lg.globalCompositeOperation='source-over';lg.clearRect(0,0,CS,CS);lg.drawImage(mk,0,0);lg.globalCompositeOperation='source-in';lg.fillStyle=col;lg.fillRect(0,0,CS,CS);
  G.save();G.beginPath();G.rect(x,y,S_,S_);G.clip();G.globalAlpha=.32*on;G.filter=`blur(${S_*.035}px)`;G.drawImage(led,x,y,S_,S_);G.filter='none';lg.globalCompositeOperation='destination-in';lg.drawImage(dotMask,0,0);G.globalAlpha=on;G.drawImage(led,x,y,S_,S_);G.restore()}}
const txt=(s)=>()=>{const g=mg;g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,CS,CS);g.fillStyle='#fff';g.font=`900 ${s.length>1?270:330}px Montserrat`;g.textAlign='center';g.textBaseline='middle';g.fillText(s,CS/2,CS/2+18)};
const GR='#3dffa0',RD='#ff3322',AM='#ffb52e';
const sigC=cv(CS,CS*3),sgx=sigC.getContext('2d');const sigT=new T.CanvasTexture(sigC);sigT.colorSpace=T.SRGBColorSpace;sigT.anisotropy=8;
function paint(st){cell(sgx,0,0,CS,RD,()=>drawMan(st.red||'stand',st.ph),st.red?1:0,st.hot?'#54150f':'#1c1d22');cell(sgx,0,CS,CS,GR,()=>drawMan(st.grn||'walk',st.ph),st.grn?1:0);cell(sgx,0,CS*2,CS,AM,txt(String(st.num??'')),st.num!=null?1:0);sigT.needsUpdate=true}
const staticT=ctex(CS,CS*3,g=>{cell(g,0,0,CS,RD,()=>drawMan('stand',0),1);cell(g,0,CS,CS,GR,()=>{},0);cell(g,0,CS*2,CS,AM,()=>{},0)});
// ---------- set
const X=new T.Scene();X.background=new T.Color(0x060a16);X.fog=new T.Fog(0x0a1122,26,90);
const lits=[];const LB=(c,k=1)=>{const m=BM(c);m.userData={c:new T.Color(c),k};lits.push(m);return m};const LT=map=>{const m=BM(0xffffff,{map});m.userData={c:new T.Color(0xffffff),k:1};lits.push(m);return m};const LE=(col,map,em)=>{const m=M(col,{map,emissive:0xffffff,emissiveMap:em,emissiveIntensity:1});m.userData={e:1};lits.push(m);return m};
const asph=ctex(512,512,g=>{g.fillStyle='#2b2e38';g.fillRect(0,0,512,512);for(let i=0;i<5200;i++){const v=30+h(i)*40;g.fillStyle=`rgba(${v},${v+3},${v+12},.6)`;g.fillRect(h(i+.2)*512,h(i+.4)*512,3,3)}});asph.wrapS=asph.wrapT=T.RepeatWrapping;asph.repeat.set(14,3);
X.add(pl(120,20.4,M(0xffffff,{map:asph}),0,0,0,-Math.PI/2));
{const wp=M(0xd9dde6);for(let i=-4;i<=4;i++)X.add(pl(8.4,1.05,wp,0,.012,i*2.05,-Math.PI/2));for(const x of[-5.4,5.4])X.add(pl(.35,20,wp,x,.011,0,-Math.PI/2));const yl=M(0xc9992e);for(const s of[-1,1])for(let i=0;i<6;i++)X.add(pl(4,.25,yl,s*(9+i*7),.012,0,-Math.PI/2));
 const pv=ctex(256,256,g=>{g.fillStyle='#565b6b';g.fillRect(0,0,256,256);g.strokeStyle='#3c404d';g.lineWidth=5;for(let i=0;i<=2;i++){g.beginPath();g.moveTo(0,i*128);g.lineTo(256,i*128);g.moveTo(i*128,0);g.lineTo(i*128,256);g.stroke()}});pv.wrapS=pv.wrapT=T.RepeatWrapping;pv.repeat.set(20,1.5);
 for(const s of[-1,1]){const sw=new T.Mesh(new T.BoxGeometry(120,.4,9),M(0xffffff,{map:pv}));sw.position.set(0,.15,s*14.7);sw.receiveShadow=true;X.add(sw);X.add(bs(120,.42,.4,M(0x8d93a3),0,.16,s*10.2,.03));X.add(bs(8,.03,1.5,M(0xd9a92e),0,.37,s*11.3,.01))}}
// wet road: real mirror reflections, rippled, strongest in puddles
const {Reflector}=await import('./node_modules/three/examples/jsm/objects/Reflector.js');
const wet=new Reflector(new T.PlaneGeometry(120,20),{textureWidth:540,textureHeight:960,multisample:0,clipBias:.003,shader:{name:'wet',uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uT:{value:0},uK:{value:1}},
 vertexShader:`uniform mat4 textureMatrix;varying vec4 vU;varying vec2 vP;void main(){vU=textureMatrix*vec4(position,1.);vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`#include <common>
uniform sampler2D tDiffuse;uniform float uT,uK;varying vec4 vU;varying vec2 vP;
float hh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
void main(){float pd=smoothstep(.42,.62,ns(vP*.33+3.)*.65+ns(vP*.9)*.35);vec2 uv=vU.xy/vU.w;float rp=(ns(vP*5.+vec2(uT*3.,-uT*2.))-.5);uv+=vec2(rp*.012,rp*.03)*(1.5-pd);
vec3 c=texture2D(tDiffuse,uv).rgb;if(pd<.99){c=(c+texture2D(tDiffuse,uv+vec2(0.,.018)).rgb+texture2D(tDiffuse,uv-vec2(0.,.018)).rgb+texture2D(tDiffuse,uv+vec2(.006,.034)).rgb)*.25;}
c=min(c,vec3(3.));gl_FragColor=vec4(c*mix(.34,.85,pd)*uK,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}});wet.rotation.x=-Math.PI/2;wet.position.y=.02;wet.material.transparent=true;wet.material.blending=T.AdditiveBlending;wet.material.depthWrite=false;X.add(wet);
// buildings
const facs=[];const facade=(w,hh,x,z,ry,wall,seed_,sign,sc)=>{const g=new T.Group();facs.push(g);g.position.set(x,.35,z);g.rotation.y=ry;const px=40,cw=Math.round(w*px/2),ch=Math.round(hh*px/2);
 const wn=[];const nx=Math.floor(w/3.2),ny=Math.floor((hh-7)/4.2);for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)wn.push([w/nx*(i+.5),hh-3-j*4.2,h(seed_+i*7+j*13)>.52,h(seed_+i+j*3)]);
 const draw=em=>ctex(cw,ch,q=>{q.scale(20,20);q.fillStyle=em?'#000':wall;q.fillRect(0,0,w,hh);if(!em){q.fillStyle='rgba(0,0,0,.16)';for(let r=0;r<hh*2;r++)for(let c=0;c<w;c++)if((r+c)%2)q.fillRect(c,r*.5,.96,.44)}
  for(const[a,b,on,v]of wn){const yy=hh-b-1.3;if(!em){q.fillStyle='#20222c';q.fillRect(a-.95,yy-.15,1.9,2.9);q.fillStyle='#1a2338';q.fillRect(a-.8,yy,1.6,2.6)}if(on){q.fillStyle=em?(v>.6?'#8a6a34':v>.3?'#a5762e':'#4a6a8a'):'#6a5a3a';q.fillRect(a-.8,yy,1.6,2.6);q.fillStyle=em?'#000':'#20222c';q.fillRect(a-.05,yy,.1,2.6)}}});
 const m=LE(0xffffff,draw(0),draw(1));const f=new T.Mesh(new T.PlaneGeometry(w,hh),m);f.position.y=hh/2;f.receiveShadow=true;g.add(f);g.add(bs(w+.4,.7,.8,M(0x3a3d4a),0,hh,.2,.05));
 // shop
 const sm_=ctex(512,256,q=>{const gr=q.createLinearGradient(0,0,0,256);gr.addColorStop(0,sc[1]);gr.addColorStop(1,sc[2]);q.fillStyle=gr;q.fillRect(0,0,512,256);q.fillStyle='rgba(10,10,20,.55)';for(let i=0;i<7;i++){const a=h(seed_+i);q.fillRect(20+i*70,256-50-a*70,46,130)}q.fillRect(0,110,512,5)});
 const sh=new T.Mesh(new T.PlaneGeometry(w*.56,4),LT(sm_));sh.position.set(-w*.12,2.9,.06);g.add(sh);g.add(bs(w*.56+.4,.25,.3,M(0x22242e),-w*.12,.85,.1,.03),bs(w*.56+.4,.25,.3,M(0x22242e),-w*.12,4.95,.1,.03),bs(2.3,5,.2,M(0x23252f),w*.32,2.5,.1,.04));const dr=new T.Mesh(new T.PlaneGeometry(1.6,3.4),LB(sc[2],.6));dr.position.set(w*.32,3,.22);g.add(dr);
 const aw=box(w*.6,.25,2,M(sc[0]),-w*.12,5.3,.9,.05);aw.rotation.x=.28;g.add(aw);
 const nt=ctex(640,160,q=>{q.fillStyle='#0a0a10';q.fillRect(0,0,640,160);q.strokeStyle=sc[3];q.lineWidth=8;q.shadowColor=sc[3];q.shadowBlur=22;q.strokeRect(16,16,608,128);q.fillStyle=sc[3];q.font='900 92px Montserrat';q.textAlign='center';q.textBaseline='middle';q.fillText(sign,320,86)});const ns_=new T.Mesh(new T.PlaneGeometry(6.4,1.6),LT(nt));ns_.position.set(-w*.12,6.5,.3);g.add(ns_);const hl=halo(sc[3],7);hl.position.set(-w*.12,6.5,.6);hl.material.opacity=.3;hl.material.userData={o:.3};lits.push(hl.material);g.add(hl);X.add(g)};
const P1=Math.PI;
facade(14,26,-1,-19,0,'#54405a',1,'NOODLES',['#8a2038','#ffcf7a','#c9702e','#ff5a7a']);facade(13,20,-15,-19,0,'#3d5266',5,'RECORDS',['#2a5a7a','#8fd6ff','#2e6a9a','#4ad8ff']);facade(15,23,14,-19,0,'#5e4a3c',9,'LAUNDRY',['#2a6a5a','#d6fff0','#4a9a8a','#7affd0']);facade(16,30,30,-19,0,'#454a66',14,'BOOKS',['#5a3a7a','#ffe0a0','#a0702e','#ffc04a']);facade(15,28,-30,-19,0,'#5a3c42',19,'PIZZA',['#7a2a2a','#ffd08a','#b0602e','#ff8a3a']);
facade(14,24,1,19,P1,'#40566a',23,'BAKERY',['#a0662a','#ffe2a8','#c9883e','#ffb84a']);facade(14,19,-14,19,P1,'#5a4460',28,'FLOWERS',['#7a2a6a','#ffc0e0','#a04a8a','#ff7ad0']);facade(15,27,16,19,P1,'#4a5a48',33,'GAMES',['#2a3a8a','#a0b8ff','#4a5ac0','#8a9aff']);facade(16,22,32,19,P1,'#5e4a3c',37,'DINER',['#8a2038','#ffcf7a','#c9702e','#ff5a5a']);facade(15,30,-30,19,P1,'#454a66',41,'TEA',['#2a6a3a','#e0ffc0','#6a9a3a','#9aff6a']);
for(const s of[-1,1]){const e=new T.Mesh(new T.PlaneGeometry(40,34),LT(ctex(400,340,q=>{const g=q.createLinearGradient(0,0,0,340);g.addColorStop(0,'#0a1226');g.addColorStop(1,'#22304e');q.fillStyle=g;q.fillRect(0,0,400,340);for(let i=0;i<10;i++){const a=60+h(i)*170;q.fillStyle='#0c1220';q.fillRect(i*40,340-a,38,a);q.fillStyle='#b98a3e';for(let k=0;k<9;k++)if(h(i*9+k)>.5)q.fillRect(i*40+6+(k%3)*10,352-a+Math.floor(k/3)*18,5,8)}})));e.position.set(s*52,17,0);e.rotation.y=-s*Math.PI/2;X.add(e)}
// lamps, parked cars, bins
const lampP=(x,z)=>{const g=new T.Group();g.position.set(x,.35,z);const m=M(0x22262f),s=-Math.sign(z);g.add(bs(.32,11,.32,m,0,5.5,0,.05),bs(.9,.6,.9,m,0,.3,0,.08),bs(.25,.25,2.6,m,0,11,s*1.2,.05),bs(.9,.25,1.3,m,0,10.95,s*2.5,.06));const b=new T.Mesh(new T.BoxGeometry(.7,.12,1.1),LB(0xffe0a8));b.position.set(0,10.78,s*2.5);g.add(b);const hl=halo(0xffb45a,6);hl.position.set(0,10.6,s*2.5);hl.material.opacity=.6;hl.material.userData={o:.6};lits.push(hl.material);g.add(hl);X.add(g)};
[[-9,-11.4],[9.5,-11.4],[-24,-11.4],[24,-11.4],[-9.5,11.4],[9,11.4],[-24,11.4],[24,11.4]].forEach(a=>lampP(...a));
const car=(x,z,c)=>{const g=new T.Group();g.position.set(x,0,z);const m=M(c),d=M(0x10131b),gl=M(0x24324a);g.add(box(7.4,1.5,3.2,m,0,1.25,0,.25),box(4,1.3,2.9,gl,-.3,2.5,0,.3),box(3.7,.2,2.8,m,-.3,3.2,0,.1));for(const a of[-2.3,2.3])for(const b of[-1.5,1.5]){const w=new T.Mesh(new T.CylinderGeometry(.7,.7,.4,16),d);w.rotation.x=Math.PI/2;w.position.set(a,.7,b);g.add(w)}X.add(g)};
car(-13,-8,0x7a2f3a);car(14,-8,0x2f5a7a);car(-15,8,0xb0902e);car(13,8,0x4a4f5e);car(25,-8,0x3a6a4a);car(-25,8,0x5a3a6a);
X.add(box(1.5,2.2,1.5,M(0x2e4a3e),-5.6,1.45,-12.6,.15),box(1.7,.3,1.7,M(0x22382f),-5.6,2.65,-12.6,.1),box(1.5,2.2,1.5,M(0x2e4a3e),6.2,1.45,13,.15),box(.9,1.7,.9,M(0xb0322e),6.6,1.2,-12,.2),box(.6,.5,.6,M(0xb0322e),6.6,2.2,-12,.2));
// signals (fa=+1 faces +z)
const mkSig=(x,z,fa,tex)=>{const g=new T.Group();g.position.set(x,.35,z);g.rotation.y=fa>0?0:Math.PI;const m=M(0x3a3f4c),dk=M(0x17181d);g.add(bs(.42,14.6,.42,m,3.2,7.3,0,.06),bs(1,.8,1,m,3.2,.4,0,.1),bs(3.2,.3,.3,m,1.7,14.1,0,.05),bs(.25,.8,.25,m,0,13.9,0,.03),box(2.9,8.1,.8,dk,0,9.6,0,.15));
 const f=new T.Mesh(new T.PlaneGeometry(2.45,7.35),BM(0xffffff,{map:tex}));f.position.set(0,9.6,.42);g.add(f);for(let i=0;i<3;i++){const y=9.6+2.45*(1-i)+1.2;g.add(bs(2.7,.12,.9,dk,0,y,.8,.02),bs(.12,1.3,.7,dk,-1.3,y-.6,.7,.02),bs(.12,1.3,.7,dk,1.3,y-.6,.7,.02))}
 g.add(bs(.6,.9,.35,M(0xd9a92e),3.2,4,.3,.06));X.add(g);return g};
const sF=mkSig(1.2,-11.6,1,sigT),sN=mkSig(-1.2,11.6,-1,sigT);const LENS=V(1.2,12.4,-11),LENSN=V(-1.2,12.4,11);
const extra=[[-8,-11.9],[-16,-11.9],[-24,-11.9],[16,-11.9]].map(a=>mkSig(a[0],a[1],1,staticT));extra.forEach(e=>e.visible=false);
// rain
const RN=620,rP=new Float32Array(RN*6),rG=new T.BufferGeometry();rG.setAttribute('position',new T.BufferAttribute(rP,3));const rain=new T.LineSegments(rG,new T.LineBasicMaterial({color:0xa9c2ea,transparent:true,opacity:.34,depthWrite:false}));rain.frustumCulled=false;X.add(rain);
const ringG=new T.RingGeometry(.8,1,14),ringM=new T.MeshBasicMaterial({color:0xaac6f0,transparent:true,opacity:.4,depthWrite:false});const RG=90,rings=new T.InstancedMesh(ringG,ringM,RG);rings.frustumCulled=false;X.add(rings);const rm4=new T.Matrix4(),rq=new T.Quaternion().setFromEuler(new T.Euler(-Math.PI/2,0,0));
const rainAt=t=>{for(let i=0;i<RN;i++){const x=(h(i)-.5)*44,z=(h(i+.3)-.5)*36,v=26+h(i+.6)*8,y=20-((t*v+h(i+.9)*20)%20);rP.set([x,y,z,x+.06,y+1.0,z],i*6)}rG.attributes.position.needsUpdate=true;
 for(let i=0;i<RG;i++){const p=t*2.2+h(i+.13),n=Math.floor(p),q=p-n;rm4.compose(V((h(i+n*3.1)-.5)*16,.04,(h(i+n*1.7+.5)-.5)*19),rq,V(1,1,1).multiplyScalar(.05+q*.32*(1-.0*q)));if(q>.75)rm4.makeScale(0,0,0);rings.setMatrixAt(i,rm4)}rings.instanceMatrix.needsUpdate=true};
// splashes from big feet
const SPN=60,spM=new T.InstancedMesh(new T.BoxGeometry(.13,.13,.13),new T.MeshBasicMaterial({color:0xcfe2ff}),SPN);spM.frustumCulled=false;X.add(spM);
const splash=(t,ev)=>{let k=0;const q=new T.Quaternion();for(const[t0,x,z]of ev){const u=t-t0;if(u<0||u>.6)continue;for(let i=0;i<20&&k<SPN;i++,k++){const a=i/20*6.28,v=2.2+h(i+t0)*2.4;rm4.compose(V(x+Math.cos(a)*v*u,Math.max(.02,(4+h(i)*4)*u-14*u*u),z+Math.sin(a)*v*u),q,V(1,1,1));spM.setMatrixAt(k,rm4)}}for(;k<SPN;k++){rm4.makeScale(0,0,0);spM.setMatrixAt(k,rm4)}spM.instanceMatrix.needsUpdate=true};
// lights
const hX=new T.HemisphereLight(0x7f95d8,0x2a2434,.95);X.add(hX);const kX=new T.SpotLight(0xffe9d0,60,70,.62,.6,1);kX.castShadow=true;kX.shadow.mapSize.set(1024,1024);kX.shadow.bias=-.002;kX.shadow.normalBias=.03;X.add(kX,kX.target);
const rX=new T.DirectionalLight(0x6f9dff,1.3);X.add(rX);const fL=new T.PointLight(0xfff0e0,0,16,1);X.add(fL);const sL=new T.PointLight(0x3dffa0,0,26,1);X.add(sL);const mL=new T.PointLight(0xff2a18,0,24,1);X.add(mL);
const fillAt=(x,y,z,k=6)=>{fL.position.set(x,y,z);fL.intensity=k};
const keyOn=(x,y,z,a,b,c,k=60)=>{kX.position.set(x,y,z);kX.target.position.set(a,b,c);kX.intensity=k};
const power=(k,fl=0)=>{lits.forEach(m=>{const u=m.userData;if(u.c)m.color.copy(u.c).multiplyScalar(k*u.k);else if(u.e)m.emissiveIntensity=k;else if(u.o)m.opacity=u.o*k});hX.intensity=mix(.62,.95,k)+fl*5;X.background.setHex(fl>.1?0x6f86c0:0x060a16);X.fog.color.setHex(fl>.1?0x5f76b0:k<.5?0x05070f:0x0a1122)};
// ---------- people
const mkJuno=()=>{const s=avatar({kind:'bare',skin:0xa9683f,top:0xf0762a,pant:0x2c3a5e,shoe:0xf2f2f2});const c=0x1d1420;put3(s,c,[[1.64,.46,1.56,0,1.34,-.03,0,.15],[1.64,1.0,.32,0,.95,-.68],[.2,.6,1,.79,1.1,-.2],[.2,.6,1,-.79,1.1,-.2],[1.5,.3,.26,0,1.26,.7,0,.09],[.62,.6,.6,0,1.72,-.62,0,.22],[.5,1.5,.44,0,1.0,-1.02,0,.18]]);put3(s,0x35d0c0,[[.66,.2,.5,0,1.5,-.86,0,.06],[.16,.5,.2,.5,1.2,.76,-.2,.05]]);
 const st=M(0xfff1d6);s.mats.push(st);s.G.add(bs(2.04,.22,1.04,st,0,2.75,0,.03),bs(.1,1.9,.05,M(0x8a3a10),0,3,.52,.02),bs(1.5,.5,.5,M(0xd9601a),0,3.95,-.55,.15));return s};
const mkRemy=()=>{const s=avatar({kind:'bare',skin:0xf0c49c,top:0x6a5ad0,pant:0x3c3f4c,shoe:0xd8404a});const c=0xb5502a;put3(s,c,[[1.62,.5,1.54,0,1.34,-.03,0,.16],[1.6,.8,.3,0,1.05,-.67],[.2,.5,1,.78,1.18,-.2],[.2,.5,1,-.78,1.18,-.2],[.5,.46,.5,-.5,1.62,.35,.2,.16],[.55,.5,.5,.05,1.68,.4,-.1,.16],[.5,.44,.5,.55,1.6,.3,-.3,.16],[.5,.46,.5,-.3,1.66,-.3,.3,.16],[.5,.46,.5,.4,1.64,-.3,0,.16]]);
 s.G.add(bs(2.03,.5,1.03,M(0xf0e6d0),0,3.1,0,.03),bs(.5,.5,.06,M(0xf0e6d0),.5,3.6,.52,.05));[s.aL,s.aR].forEach(a=>a.add(bs(.96,.3,.96,M(0xf0e6d0),0,-1.2,0,.03)));return s};
const juno=mkJuno(),remy=mkRemy();X.add(juno.G,remy.G);const ph=phoneGeo();X.add(ph);const phL=halo(0x9fd0ff,2.2);X.add(phL);
// the Red Man
const dT=ctex(128,128,g=>{g.fillStyle='#101014';g.fillRect(0,0,128,128);g.fillStyle='#4a4a54';for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.beginPath();g.arc(16+i*32,16+j*32,11,0,7);g.fill()}});const dE=ctex(128,128,g=>{g.fillStyle='#180200';g.fillRect(0,0,128,128);g.fillStyle='#ff2a14';for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.beginPath();g.arc(16+i*32,16+j*32,13,0,7);g.fill()}});
const RMm=[];const part=(w,hh,d,x,y,z)=>{const a=dT.clone(),b=dE.clone();for(const q of[a,b]){q.wrapS=q.wrapT=T.RepeatWrapping;q.repeat.set(Math.round(w/.84*2)/2||.5,Math.round(hh/.84));q.needsUpdate=true}const m=M(0xffffff,{map:a,emissive:0xffffff,emissiveMap:b,emissiveIntensity:0});RMm.push(m);return box(w,hh,d,m,x,y,z,.22)};
const rF={};const redFace=(k,on)=>rF[k+on]??=ctex(512,512,g=>{g.fillStyle=on?'#200300':'#0b0b0e';g.fillRect(0,0,512,512);const gr=(c,r)=>{g.fillStyle=c;for(let y=12;y<512;y+=24)for(let x=12;x<512;x+=24){g.beginPath();g.arc(x,y,r,0,7);g.fill()}};gr(on?'#ff2e18':'#33333b',9.5);
 g.fillStyle='#050304';for(const x of[166,346]){g.beginPath();g.ellipse(x,200,70,80,0,0,7);g.fill()}g.beginPath();const mo=k=='o'?190:k=='g'?130:30;g.moveTo(84,300);g.quadraticCurveTo(256,k=='c'?372:368,428,300);g.quadraticCurveTo(256,350+mo*1.55,84,300);g.closePath();g.lineJoin='round';g.lineWidth=34;g.strokeStyle='#050304';g.stroke();g.fill();
 const W_=on?'#fff3e6':'#f4f7ff';g.fillStyle=W_;for(const x of[166,346])for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){if(Math.abs(i)+Math.abs(j)>1)continue;g.beginPath();g.arc(x+i*25,206+j*25,12.5,0,7);g.fill()}
 if(k!='c'){g.save();g.beginPath();g.moveTo(84,300);g.quadraticCurveTo(256,368,428,300);g.quadraticCurveTo(256,350+mo*1.55,84,300);g.closePath();g.clip();for(let r=0;r<(k=='o'?2:2);r++)for(let i=0;i<15;i++){const x=88+i*24,u=(x-256)/172,yt=300+34*(1-u*u),yb=300+(25+mo*.775)*(1-u*u);g.fillStyle=W_;const y=r?yb-13:yt+13;if(yb-yt<22&&r)continue;g.beginPath();g.roundRect(x-10,y-12,20,26,6);g.fill()}g.restore()}else{for(let i=0;i<13;i++){const x=112+i*24,u=(x-256)/172;g.beginPath();g.arc(x,306+34*(1-u*u),8.5,0,7);g.fill()}}});
const RM=(()=>{const G=new T.Group();G.rotation.order='YXZ';const B_=new T.Group();B_.position.y=3.9;G.add(B_);const s={G,B:B_};B_.add(part(2.3,2.9,.6,0,1.45,0));const limb=(p,x,y,w,l)=>{const g=new T.Group();g.position.set(x,y,0);g.add(part(w,l,.56,0,-l/2+.2,0));p.add(g);return g};
 s.lL=limb(G,.6,3.85,1.0,3.95);s.lR=limb(G,-.6,3.85,1.0,3.95);s.aL=limb(B_,1.62,2.6,.76,3.6);s.aR=limb(B_,-1.62,2.6,.76,3.6);
 const hd=s.head=new T.Group();hd.position.y=4.25;B_.add(hd);const sd=M(0x15151a,{emissive:0xff2a14,emissiveIntensity:0});RMm.push(sd);const c=new T.Mesh(new T.CylinderGeometry(1.12,1.12,.56,32),sd);c.rotation.x=Math.PI/2;c.castShadow=true;hd.add(c);const fm=BM(0xffffff,{map:redFace('g',0)});const f=new T.Mesh(new T.CircleGeometry(1.1,36),fm);f.position.z=.29;hd.add(f);const q2=[dT.clone(),dE.clone()];q2.forEach(q=>{q.wrapS=q.wrapT=T.RepeatWrapping;q.repeat.set(3,3);q.needsUpdate=true});const bk=new T.Mesh(new T.CircleGeometry(1.1,36),M(0xffffff,{map:q2[0],emissive:0xffffff,emissiveMap:q2[1],emissiveIntensity:0}));RMm.push(bk.material);bk.rotation.y=Math.PI;bk.position.z=-.29;hd.add(bk);
 s.ha=halo(0xff2a14,13);s.ha.position.set(0,1.5,-.6);B_.add(s.ha);X.add(G);
 s.set=(x,z,yaw,o_={})=>{const{lit=0,f:fk='g',lean=0,y=0,sc:k=1,ph:p=null,am=.5}=o_;G.visible=true;G.position.set(x,y,z);G.rotation.set(0,yaw,0);G.scale.setScalar(k);B_.rotation.set(lean,0,0);hd.rotation.set(-lean*.8,0,0);RMm.forEach(m=>m.emissiveIntensity=lit*1.15+.015);fm.map=redFace(fk,lit>.35?1:0);fm.color.setScalar(o_.fc??1);s.ha.material.opacity=lit*.3;const a=p==null?0:Math.sin(p)*am;s.lL.rotation.set(a,0,0);s.lR.rotation.set(-a,0,0);s.aL.rotation.set(-a*.6-lean,0,.06);s.aR.rotation.set(a*.6-lean,0,-.06);mL.position.set(x+Math.sin(yaw)*2.5,y+6*k,z+Math.cos(yaw)*2.5);mL.intensity=lit*16*k};return s})();
// ---------- poses
const stand=(s,x,z,yaw,t,y=0)=>{s.G.visible=true;s.G.position.set(x,y,z);s.G.rotation.set(0,yaw,0);idle(s,t);s.G.rotation.y=yaw;resetArm(s.aL);resetArm(s.aR)};
const walk=(s,t,k,sp=7)=>{const a=Math.sin(t*sp)*.62*k;s.lL.rotation.x=a;s.lR.rotation.x=-a;s.aL.rotation.x=-a*.8;s.aR.rotation.x=a*.8;s.G.position.y+=Math.abs(Math.cos(t*sp))*.16*k};
const runP=(s,t,sp=15)=>{walk(s,t,1.45,sp);const a=Math.sin(t*sp);s.aL.rotation.x=-.5-a*1.0;s.aR.rotation.x=-.5+a*1.0};
const blinkF=(t,o_=0)=>{const n=Math.floor((t+o_)/2.7);const b=n*2.7+h(n+o_)*1.9-o_;return t>=b&&t<b+.13};
const fc=(s,t,k,o_=0)=>{const bl={happy:'hblink',worry:'wblink',grave:'gblink',sad:'sblink',smirk:'hblink'}[k];s.face(bl&&blinkF(t,o_)?bl:k)};
const talk=(s,t,id,a,b)=>s.face(t<E(id)&&t>A(id)&&Math.sin(t*23)+.6*Math.sin(t*37)>-.1?a:b);
const phoneAt=(x,y,z,rx,ry,glow=1)=>{ph.visible=true;ph.position.set(x,y,z);ph.rotation.set(rx,ry,0,'YXZ');phL.visible=glow>0;phL.position.set(x,y+.25,z);phL.material.opacity=.6*glow};
const CY=.36;
// ---------- signal timeline
const C=(id,i)=>chunkAt(id)[i];const G1=C('b2',1),Z1=C('c2',2)+.12,G2=C('e2',6),OFF=C('e4',3),DG=C('d4',1),DZ=C('d5',0)+.35,ONE=C('e5',4),HK=C('a1',2),RUNN=C('a1',4),EYE=C('d2',2)+.1,ON2=C('g1',1);
const lin=(t,...p)=>{for(let i=0;i<p.length-1;i++)if(t<p[i+1][0])return mix(p[i][1],p[i+1][1],cl((t-p[i][0])/(p[i+1][0]-p[i][0])));return p[p.length-1][1]};
function sig(t){const P_=t*9;if(t<A('b0')-.05)return{grn:'run',num:Math.ceil(lin(t,[0,6],[A('b0'),2.2])),ph:t*15};
 if(t<G1)return{red:'stand',ph:0};
 if(t<Z1){const n=lin(t,[G1,10],[A('b3'),8],[A('b4'),6],[Z1,0.01]);return{grn:t<A('b3')+.55?'walk':t<C('b4',1)?'look':'run',num:Math.ceil(n-.001),ph:t<C('b4',1)?t*6:t*15}}
 if(t<Z1+.36)return{hot:1,num:0,ph:0};
 if(t<DG)return{red:t>EYE?'pantE':'pant',ph:t*8.5,hot:1};
 if(t<DZ+.5)return{grn:'walk',num:Math.max(0,Math.ceil(lin(t,[DG,10],[DZ,0]))),ph:t*9};
 if(t<G2)return{red:'pant',ph:t*6,hot:1};
 if(t<OFF){const n=lin(t,[G2,10],[C('e4',1),3],[OFF,2.05]);return{grn:t<A('e3')-.1?'walk':'pound',num:Math.ceil(n-.001),ph:t<A('e3')-.1?t*6:t*17}}
 if(t<ON2)return{off:1};return{hot:1,ph:0}}
function tracker(t,st){o.save();o.translate(540,236);const bad=st.grn=='run'||st.grn=='pound';if(bad)o.translate((h(Math.floor(t*24))-.5)*7,0);o.translate(-540,-236);rr(288,232,504,180,30,'rgba(10,11,15,.94)');o.lineWidth=5;o.strokeStyle=st.off?'#33353e':st.grn?'#2f9a68':'#a3342a';o.stroke();[0,1,2].forEach(i=>{o.save();o.beginPath();o.roundRect(304+i*161,247,150,150,16);o.clip();o.drawImage(sigC,0,i*CS,CS,CS,304+i*161,247,150,150);o.restore()});o.restore()}
// ---------- timing
const FLASH=[Z1,OFF-.02,OFF+.14];const END={t:999,lines:[]};window.TOTAL=TL.total;R.toneMappingExposure=1.3;cam.near=.15;cam.far=140;
const steps=[];
window.frame=t=>{const sc=X;let blur=0,black=0;const post=[];const st=sig(t);paint(st);
 [juno,remy].forEach(s=>{s.G.visible=false;idle(s,t);resetArm(s.aL);resetArm(s.aR)});RM.G.visible=false;mL.intensity=0;RM.head.rotation.set(0,0,0);ph.visible=phL.visible=false;ph.scale.setScalar(1);extra.forEach(e=>e.visible=false);sF.visible=sN.visible=true;sF.position.x=1.2;
 const dead=t>=OFF&&t<A('g1')-.05;const fl=dead?[0,.14,.2].some(q=>t-OFF>=q&&t-OFF<q+.06)?1:0:0;power(dead?0:1,fl);
 rainAt(t);wet.material.uniforms.uT.value=t;let ev=[];fL.intensity=0;fL.color.set(0xfff0e0);rX.position.set(-6,10,-9);keyOn(0,16,-14,0,2,0);
 sL.color.set(st.grn?0x3dffa0:0xff3322);sL.position.copy(LENS).setZ(-9);sL.intensity=st.off||(!st.grn&&!st.red)?0:9;
 if(t<HK-.05||(t>=RUNN-.06&&t<A('a2')-.05)){ // hook: running at us, the tall dark thing leaning over them
  const late=t>=RUNN-.06,u=late?S2(t,RUNN-.06,A('a2')):S2(t,0,HK);const z=late?mix(-.5,-2.2,u):mix(1.6,-.2,u);stand(juno,1.35,z,P1,t);runP(juno,t+.1);juno.face('run');stand(remy,-1.35,z+1.1,P1,t);runP(remy,t);remy.face('fear');
  const rz=z+mix(5.0,4.6,late?1:u);RM.set(0,rz,P1,{f:late?'o':'g',lean:late?.55:.45,ph:t*9,am:.55,sc:1.06});RM.aL.rotation.set(-2.0-.15*Math.sin(t*11),0,.75);RM.aR.rotation.set(-2.0+.15*Math.sin(t*11),0,-.75);RM.head.rotation.z=.1*Math.sin(t*5);
  sL.position.set(0,9,z-7);sL.intensity=15;fillAt(0,5,z-6,7);keyOn(0,15,-12,0,2,z,40);look(mix(-.25,.25,u),3.1,z-9.2,0,5.5,z+1,59,.03*Math.sin(t*9));shake(t,.09);ev=[[Math.floor(t*3)/3,Math.floor(t*3)%2?1:-1,rz-1]];
 }else if(t<RUNN-.06){ // the little man, running
  const u=S2(t,HK-.05,RUNN);look(mix(.4,.9,u),mix(9.4,9.7,u),mix(-3.0,-4.6,u),1.2,mix(10.2,10.4,u),-11.6,mix(50,44,u),mix(.05,-.03,u));
 }else if(t<A('b0')-.05){ // he can see what's behind you
  const u=S2(t,A('a2')-.05,A('b0'));stand(juno,0,1,P1,t);walk(juno,t,.5,6);juno.face(u>.55?'sideL':'worry');juno.head.rotation.y=-.35*sm(.5,.8,u);RM.set(mix(2.2,1.7,u),mix(7.4,5.6,u),P1+.1,{f:'g',lean:.5,fc:1,ph:t*4,am:.3});
  sL.position.set(1,9,-5);sL.intensity=12;fillAt(-1,5.4,-4.5,7);keyOn(-3,14,-10,0,3,1,40);look(mix(-.5,-.2,u),mix(5.2,5.0,u),mix(-9.0,-8.2,u),mix(.6,.7,u),5.55,1,mix(52,50,u),0);
 }else if(t<A('b1')-.05){ // It's just a light, Juno
  const u=S2(t,A('b0')-.05,A('b1'));stand(juno,2.0,12.5,P1+.3,t,CY);fc(juno,t,'worry');sN.visible=false;juno.head.rotation.y=.35;stand(remy,-2.05,12.0,P1-.25,t,CY);talk(remy,t,'b0','talk','smirk');remy.head.rotation.y=-.3;remy.aL.rotation.set(-1.0*sm(0,.3,u),0,.75*sm(0,.3,u));remy.aR.rotation.set(-.9*sm(0,.3,u),0,-.3*sm(0,.3,u));
  sL.position.set(0,9,4);sL.intensity=7;fillAt(0,5.6,5.5,9);keyOn(0,15,-4,0,3,12,55);look(mix(-.4,-.1,u),5.2,mix(-1.2,-.5,u),0,4.95,12,mix(50,48,u),0);
 }else if(t<A('s1')-.05){ // the only two on Ninth Street: wide
  const u=S2(t,A('b1')-.05,A('s1'));sN.visible=false;stand(juno,1.9,10.9,P1,t,CY);stand(remy,-2.0,10.9,P1,t,CY);juno.head.rotation.y=.25*Math.sin(t);remy.aL.rotation.x=-.3*Math.abs(Math.sin(t*3));
  keyOn(4,18,22,0,2,8,60);fillAt(0,7,16,4);look(mix(-1.8,.4,u),mix(2.6,8.6,u),21.5,mix(.1,0,u),mix(7.4,6.2,u),-4,mix(60,58,u),mix(.05,0,u));
 }else if(t<A('b2')-.05){ // WAIT: the red man in the light
  const u=S2(t,A('s1')-.05,A('b2'));look(mix(1.9,1.4,u),mix(10.6,11.4,u),mix(-3.0,-4.6,u),1.2,mix(12.9,13.0,u),-11.6,mix(46,42,u),0);
 }else if(t<C('b2',2)-.05){ // turned green
  const u=S2(t,A('b2')-.05,C('b2',2));const g_=sm(G1-.03,G1+.15,t);look(mix(.6,1,u),mix(10.4,9.9,g_),mix(-3.6,-4.4,u),1.2,mix(12.6,10.3,g_),-11.6,mix(50,46,u),.02);if(t>G1&&t<G1+.16)shake(t,.1);
 }else if(t<A('b3')-.05){ // stepping off, low across the wet stripes
  const u=S2(t,C('b2',2)-.05,A('b3'));const z=mix(9.2,5.4,u);stand(juno,1.5,z,P1,t);walk(juno,t,.9,6.4);fc(juno,t,'worry');stand(remy,-1.4,z+.5,P1,t);walk(remy,t+.4,.9,6.4);fc(remy,t,'smirk',1);remy.head.rotation.y=-.3;
  sL.position.set(0,8,-2);sL.intensity=12;fillAt(0,5,z-6,7);keyOn(0,16,-8,0,2,6,50);look(mix(-1.4,-.6,u),mix(1.1,1.6,u),mix(-3.6,-3.9,u),0,mix(3.6,3.9,u),6,mix(58,56,u),0);
 }else if(t<C('b3',2)-.05){ // looked
  const u=S2(t,A('b3')-.05,C('b3',2));look(mix(.9,1.1,u),9.6,mix(-3.8,-5.0,u),1.2,mix(9.5,9.7,u),-11.6,mix(50,46,u),mix(-.03,.03,u));
 }else if(t<A('b4')-.05){ // over his shoulder: and behind Juno, far back, something is standing in the crossing
  const u=S2(t,C('b3',2)-.05,A('b4'));stand(juno,1.5,2.6,P1,t);walk(juno,t,.35,5);juno.face('upF');stand(remy,-1.5,3.4,P1,t);walk(remy,t+.4,.6,6);fc(remy,t,'happy',1);RM.set(.1,mix(11,9.4,u),P1,{f:'g',fc:.25+.75*sm(.2,.6,u),ph:t*3,am:.25});
  sL.position.set(0,8,-4);sL.intensity=11;fillAt(0,5,-3,8);keyOn(0,16,-10,0,3,2,45);look(mix(.5,0,u),mix(4.6,4.8,u),mix(-7.4,-6.4,u),.05,mix(5.2,5.5,u),3,mix(58,54,u),0);
 }else if(t<A('b5')-.05){ // at six he ran
  const u=S2(t,A('b4')-.05,A('b5'));look(mix(1.5,1,u),mix(9.3,9.9,u),mix(-5.0,-5.8,u),1.2,mix(9.7,9.9,u),-11.6,mix(50,44,u),.05*Math.sin(t*12));if(t>C('b4',1))shake(t,.05);
 }else if(t<C('b5',1)-.05){ // so did I
  const u=S2(t,A('b5')-.05,C('b5',1));const z=mix(2,-3.4,u);stand(juno,mix(1.2,1.5,u),z,P1,t);runP(juno,t);juno.face('run');stand(remy,-1.5,2.8,P1,t);remy.face('smirk');sL.position.set(0,8,-5);sL.intensity=12;fillAt(0,5,z-5,8);keyOn(0,16,-12,0,3,0,45);
  look(mix(-.7,-.4,u),3.6,-10,mix(.1,.3,u),4.3,0,54,.02);shake(t,.05);ev=[[Math.floor(t*4.7)/4.7,1.5,z]];
 }else if(t<A('c1')-.05){ // Remy just laughed
  const u=S2(t,C('b5',1)-.05,A('c1'));stand(remy,-.2,2.8,P1,t);remy.face(Math.sin(t*16)>0?'yay':'laughO');remy.head.rotation.x=-.16+.06*Math.sin(t*16);remy.aL.rotation.set(-.9,0,-.5);remy.aR.rotation.set(-.9,0,.5);remy.G.position.y=.06*Math.abs(Math.sin(t*8));
  sL.position.set(0,8,-4);sL.intensity=10;fillAt(0,5.2,-3,8);keyOn(-2,15,-9,0,3,3,45);RM.set(1.7,mix(14,11.5,u),P1,{f:'g',ph:t*5,am:.3,fc:.9,lean:.7});look(mix(-.7,-.3,u),4.9,mix(-7.2,-5.6,u),.25,4.7,3,46,0);
 }else if(t<C('c1',2)-.05){ // wet footsteps behind his shoes
  const u=S2(t,A('c1')-.05,C('c1',2));stand(remy,-2.0,1.4,P1,t);const p=S2(t,A('c1')-.05,C('c1',2))*3;const zr=mix(8.6,5,p/3);RM.set(.9,zr,P1,{f:'g',ph:p*Math.PI+.4,am:.5});ev=[0,1,2].map(i=>[A('c1')+.1+i*(C('c1',2)-A('c1'))/3,i%2?1.5:.3,zr-1]);
  sL.position.set(0,7,-3);sL.intensity=12;fillAt(0,2.5,-3,3);keyOn(-5,10,-9,0,1,4,16);look(mix(.1,.3,u),1.0,mix(-8.2,-7.4,u),mix(0,.1,u),1.05,4,41,0);if((p%1)<.12)shake(t,.14);
 }else if(t<A('c2')-.05){ // they weren't his
  const u=S2(t,C('c1',2)-.05,A('c2'));stand(remy,-.5,.6,P1,t);remy.face(u<.28?'yay':u<.55?'side':'fear');remy.head.rotation.y=.3*sm(.25,.5,u);RM.set(1.5,mix(4.6,3.5,u),P1+.15,{f:u>.5?'o':'g',lean:mix(.5,.75,u)});RM.aR.rotation.x=mix(-.8,-1.7,sm(.3,.9,u));
  sL.position.set(0,8,-5);sL.intensity=11;fillAt(-1,5.2,-5,7);keyOn(-3,15,-11,0,3,1,40);look(mix(-.5,-.1,u),5.0,mix(-9,-8.2,u),mix(.3,.45,u),mix(5.5,5.6,u),1,mix(52,54,u),.02);
 }else if(t<A('d1')-.05){ // made the curb at zero
  const u=S2(t,A('c2')-.05,A('d1')),j=S2(t,A('c2')-.05,Z1);sF.visible=false;stand(juno,2.5,-12.6,mix(0,.1,u),t,CY);juno.face(t<Z1?'fear':'worry');juno.aR.rotation.x=-1.4*(1-sm(.6,.8,u));stand(remy,mix(-.5,-1.5,j),mix(-4,-11.6,j),P1,t,j>.55?mix(0,CY,sm(.55,.8,j))+Math.sin(cl((j-.55)/.45)*Math.PI)*1.3:0);if(t<Z1){runP(remy,t,16);remy.face('fear')}else{remy.lL.rotation.x=-.25;remy.face('fear2')}
  const q_=S2(j,.2,.62);if(q_>0){phoneAt(mix(.5,.3,q_),mix(3.2,.16,q_*q_)+Math.sin(q_*Math.PI)*1.6,mix(-5.5,-2.2,q_),q_*9+Math.PI/2*(q_>=1?1:0)-(q_>=1?9:0),.4,.9);ph.scale.setScalar(1.5)}const k=sm(Z1,Z1+.38,t);if(k<1)RM.set(mix(-.9,-1.2,k),mix(mix(0,-8.0,j),10.5,k),P1,{lit:sm(Z1-.04,Z1+.08,t),f:'o',lean:.45*(1-k),ph:t*12,y:mix(0,11,k),sc:mix(1,.3,k)});if(k<1)RM.aL.rotation.x=RM.aR.rotation.x=-1.6;
  sL.position.set(0,8,-16);sL.intensity=8;sL.color.set(0xffffff);fillAt(0,5.4,-16.6,7);keyOn(1,13,-18,0,2,-10,40);look(mix(.6,.3,u),mix(4.8,5.4,u),mix(-21.5,-20.8,u),.2,mix(5.0,5.1,u),-9,mix(58,55,u),0);if(t>Z1&&t<Z1+.25)shake(t,.25);
 }else if(t<A('d2')-.05){ // the street was empty
  const u=S2(t,A('d1')-.05,A('d2'));sF.visible=false;stand(juno,2.0,-12.2,0,t,CY);stand(remy,-2.0,-12.4,0,t,CY);if(u<.45){juno.face('fear2');remy.face('fear2');juno.head.rotation.y=.15*Math.sin(t*3);remy.G.position.y+=.05*Math.sin(t*9);fillAt(0,5.5,-5,9);sL.position.set(0,8,-4);sL.intensity=7;keyOn(0,15,0,0,3,-12,55);look(mix(.3,0,u),5.2,-.6,0,4.95,-12.3,50,0)}
  else{fillAt(0,7,-16,3);keyOn(3,16,-20,0,2,-8,45);sL.position.set(0,10,7);sL.intensity=10;look(mix(.4,-.3,u),mix(7.2,6.8,u),-20.5,-.4,mix(6.2,6.8,u),4,mix(60,56,u),0);phoneAt(.3,.16,0,Math.PI/2,.4,.8);ph.scale.setScalar(1.5)}
 }else if(t<A('d3')-.05){ // out of breath
  const u=S2(t,A('d2')-.05,A('d3'));look(mix(-1.9,-1.2,u),mix(11.0,11.7,u),mix(2.8,5.0,u),-1.2,mix(12.8,12.9,u),11.6,mix(48,42,u),0);if(t>EYE&&t<EYE+.12)shake(t,.12);
 }else if(t<A('d4')-.05){ // he doesn't mean stop
  const u=S2(t,A('d3')-.05,A('d4'));sF.visible=false;stand(juno,0,-12.2,0,t,CY);juno.face('fear2');juno.head.rotation.x=-.12;sL.position.set(0,9,-5);sL.intensity=10;fillAt(-1,5.6,-6.5,8);keyOn(-3,14,-2,0,3,-12,50);look(mix(.5,.2,u),5.3,mix(-4.6,-5.6,u),0,4.85,-12.2,45,0);
 }else if(t<A('e1')-.05){ // the red man climbs out of the lens, and is pulled back at zero
  const out=sm(DG+.1,E('d4')+.15,t),bk=sm(DZ+.1,DZ+.55,t),k=out*(1-bk);const u=S2(t,A('d4')-.05,A('e1'));stand(juno,2.4,-12.2,0,t,CY);juno.head.rotation.x=-.2;stand(remy,-2.6,-12.0,0,t,CY);
  if(t>DG&&bk<1){const e1=sm(0,.35,k),g_=sm(.3,1,k),rc=sm(0,.12,k)*(1-sm(.6,.95,k));RM.set(-1.2+mix(0,.9,g_),mix(mix(11.25,9.9,e1),4.2,g_),P1,{lit:1,f:k>.8?'g':'c',sc:mix(mix(.2,.34,e1),1,g_),y:mix(mix(11.55,10.6,e1),0,sm(.35,1,k)),ph:t*9,am:.6*(1-sm(.85,1,k)),lean:1.1*rc});RM.aL.rotation.x=mix(RM.aL.rotation.x,-2.5+.5*Math.sin(t*14),rc);RM.aR.rotation.x=mix(RM.aR.rotation.x,-2.5-.5*Math.sin(t*14),rc)}
  keyOn(0,15,-8,0,2,4,26);fillAt(0,6,-4,3);const pb=sm(DZ+.35,A('e1'),t);look(mix(mix(1.8,.6,u),-.6,pb),mix(mix(4.6,5.0,u),9.5,pb),mix(mix(-7,-8,u),3.4,pb),mix(mix(-1,-.6,u),-1.2,pb),mix(mix(mix(9.9,6.9,out),9.6,bk),12.3,pb),mix(9,11.6,pb),mix(mix(50,54,out),48,pb),0);if(t>DZ+.45&&t<DZ+.65)shake(t,.12);
 }else if(t<A('e2')-.05){ // My phone!
  const u=S2(t,A('e1')-.05,A('e2'));sF.visible=false;stand(remy,0,-12.2,0,t,CY);talk(remy,t,'e1','worryO','fear2');remy.aL.rotation.set(-.5+.3*Math.sin(t*16),0,-.2);remy.aR.rotation.set(-.5-.3*Math.sin(t*16),0,.2);sL.position.set(0,9,-5);sL.intensity=6;fillAt(0,5.5,-6,8);keyOn(2,14,-2,0,3,-12,50);look(.2,5.3,mix(-4.4,-5.2,u),0,4.85,-12.2,45,0);
 }else if(t<C('e2',3)-.05){ // in the middle of the road, ringing
  const u=S2(t,A('e2')-.05,C('e2',3));const bz=Math.sin(t*70)*.03*(Math.sin(t*6)>-.2?1:0);phoneAt(.3+bz,.16,0,Math.PI/2,.4,.7+.3*Math.sin(t*12));ph.scale.setScalar(1.5);fillAt(.3,2,0,3);fL.color.set(0x9fd0ff);stand(remy,-1.7,-11.9,0,t,CY);remy.face('worry');stand(juno,2.3,-12.2,0,t,CY);juno.face('fear2');keyOn(0,15,5,0,2,-10,75);sL.position.set(0,7,4);sL.intensity=9;
  look(mix(1.4,.7,u),mix(1.5,1.9,u),mix(7.4,6.6,u),.25,mix(1.9,2.2,u),-3,mix(50,48,u),0);
 }else if(t<A('e3')-.05){ // waited for green and went back
  const u=S2(t,C('e2',3)-.05,A('e3'));const go=S2(t,G2+.05,A('e3')+.15);stand(remy,-.6,mix(-11.4,-5.2,go),0,t,mix(CY,0,sm(.05,.2,go)));if(go>0)walk(remy,t,1.2,11);remy.face('worry');const tg=sm(G2+.1,G2+.5,t);stand(juno,mix(3.0,2.2,tg),mix(-11.6,-12.0,tg),mix(-.95,-.1,tg),t,CY);const pw_=Math.sin(t*13)*.14*(1-tg);juno.aL.rotation.set(mix(-1.15,-.3,tg)+pw_,0,mix(-.35,0,tg));juno.aR.rotation.set(mix(-1.15,-1.5,tg)+pw_,0,mix(.35,0,tg));juno.face(Math.sin(t*17)>-.1?'fear':'fear2');remy.head.rotation.y=.35*(1-tg);
  phoneAt(.3,.16,0,Math.PI/2,.4,.7+.3*Math.sin(t*12));sL.position.set(0,8,0);sL.intensity=10;fillAt(0,5,0,7);keyOn(0,15,4,0,3,-9,50);look(mix(.2,.1,tg),mix(3.9,3.9,u),mix(mix(2.2,.9,S2(t,C('e2',3),G2)),3.4,tg),mix(1.0,.4,tg),mix(4.5,4.6,u),-9,mix(58,56,u),0);
 }else if(t<A('e4')-.05){ // pounding on the glass
  const u=S2(t,A('e3')-.05,A('e4'));look(mix(1.5,1.2,u),mix(9.2,9.7,u),mix(-3.2,-6.0,u),1.2,mix(9.9,10.15,u),-11.6,mix(50,46,u),.02*Math.sin(t*17));if(Math.sin(t*17)>.8)shake(t,.09);
 }else if(t<OFF){ // at three: storm over the street, Remy bends for the phone
  const u=S2(t,A('e4')-.05,OFF);sF.visible=false;stand(remy,-.3,-.9,0,t);remy.G.rotation.x=.35*sm(.1,.6,u);remy.aR.rotation.x=-1.2*sm(.1,.6,u);remy.face('happy');phoneAt(.1,.16+1.6*sm(.6,1,u),.6,Math.PI/2-1*sm(.6,1,u),.4);fillAt(0,6,-4,4);keyOn(3,18,-14,0,2,0,50);sL.position.set(0,9,-7);sL.intensity=9;
  look(mix(-1.4,-.4,u),mix(6.4,6.0,u),mix(-17.5,-16.4,u),0,mix(6.4,6.6,u),6,mix(62,60,u),0);if(u>.5)shake(t,.03);
 }else if(t<C('e5',3)-.05){ // every light went black
  const u=S2(t,OFF,C('e5',3));const first=t<A('e5')+1.0;keyOn(2,18,-12,0,2,0,first?16:9);kX.color.set(0xa9c0ff);
  if(first){sF.visible=false;const v=S2(t,OFF,A('e5')+1.0);stand(remy,-.3,-.6,0,t);remy.head.rotation.y=.6*Math.sin(t*3);phoneAt(0,2.6,.9,-.3,Math.PI);look(mix(-.4,.4,v),mix(6.0,5.4,v),mix(-16.4,-13.5,v),0,mix(6.6,5.2,v),4,mix(60,54,v),0)}
  else{const v=S2(t,A('e5')+1.0,C('e5',3));stand(remy,-.4,-.6,P1,t);hold(remy,ph,t);phL.visible=true;phL.position.copy(ph.position);phL.material.opacity=.45;remy.head.rotation.x=.1;remy.face('sideL');fillAt(-.4,4.6,-3.6,7);fL.color.set(0xbfdcff);look(mix(.4,.1,v),5.0,mix(-8.6,-8,v),0,4.75,-.6,46,0)}
 }else if(t<A('m1')-.08){ // except one
  const u=S2(t,C('e5',3)-.05,A('m1'));const on=t>ONE?(t<ONE+.35?(Math.sin(t*60)>-.2?1:.25):1):0;kX.color.set(0xa9c0ff);keyOn(2,18,-12,0,2,0,12);stand(remy,-.9,-.6,P1,t);hold(remy,ph,t);phL.visible=true;phL.position.copy(ph.position);phL.material.opacity=.4;remy.face(t>ONE+.25?'fear':'sideL');fillAt(-.9,4.6,-3.8,7);fL.color.set(0xd6e6ff);
  RM.set(1.2,3.4,P1,{lit:on,f:'c',fc:on||.12});RM.head.rotation.z=.12;look(mix(.2,0,u),mix(5.0,5.2,u),mix(-10.2,-10.8,u),.15,mix(5.8,6.1,u),0,mix(52,54,u),0);if(t>ONE&&t<ONE+.25)shake(t,.16);
 }else if(t<A('f1')-.05){ // WAIT
  const u=S2(t,A('m1')-.08,A('f1'));kX.color.set(0xa9c0ff);keyOn(2,18,-12,0,2,0,12);stand(remy,-1.15,-1,P1,t);remy.face('sideL');remy.head.rotation.y=-.3;const op=t>A('m1')&&t<E('m1');RM.set(.9,2.6,P1,{lit:1,f:op&&Math.sin(t*15)>-.5?'o':'g',lean:mix(.35,.55,u)});RM.aR.rotation.x=-1.3;RM.head.rotation.z=mix(.1,.3,u);
  fillAt(-1.2,4.8,-4.4,6);fL.color.set(0xffe9dc);look(mix(.1,.1,u),mix(5.4,5.7,u),mix(-8.0,-7.0,u),.05,mix(6.5,7.0,u),1,mix(54,52,u),.04);shake(t,op?.06:.01);post.push(()=>{dark(.06+.05*Math.sin(t*20),'120,0,0');const g=o.createLinearGradient(0,1230,0,1480);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.35,'rgba(0,0,0,.78)');g.addColorStop(.7,'rgba(0,0,0,.78)');g.addColorStop(1,'rgba(0,0,0,0)');o.fillStyle=g;o.fillRect(0,1230,W,250)});
 }else if(t<A('f2')-.05){ // I screamed, and Remy ran
  const u=S2(t,A('f1')-.05,A('f2'));kX.color.set(0xa9c0ff);if(u<.36){const v=u/.36;stand(juno,0,-12.3,0,t,CY);juno.face('fear');juno.head.rotation.x=-.12;juno.aL.rotation.set(-2.1,0,-.35);juno.aR.rotation.set(-2.1,0,.35);keyOn(0,14,-2,0,3,-12,26);fillAt(0,5.4,-6.4,8);sL.color.set(0xff2a18);sL.intensity=9;sL.position.set(0,6,-6);look(.2,5.2,mix(-4.0,-5.2,v),0,4.8,-12.3,47,0);shake(t,.05)}
  else{sF.visible=false;const v=(u-.36)/.64,z=mix(-2,-9.4,v);stand(remy,-.5,z,P1,t);runP(remy,t,16);remy.face('run');RM.set(1.7,3.4,P1,{lit:1,f:'g'});RM.aR.rotation.x=-1.2*(1-sm(.3,.8,v));keyOn(0,14,-18,0,2,-6,24);fillAt(-.5,5,z-5,8);look(mix(.2,.4,v),mix(3.9,4.2,v),-17.6,.1,mix(5,5.0,v),-4,56,.02);shake(t,.07);ev=[[Math.floor(t*5)/5,-.5,z]]}
 }else if(t<C('f2',2)-.05){ // he didn't chase us: both on the curb, him alone in the road
  const u=S2(t,A('f2')-.05,C('f2',2));kX.color.set(0xa9c0ff);sF.visible=false;stand(juno,2.0,-12.6,0,t,CY);stand(remy,-2.0,-12.5,0,t,CY);RM.set(0,3.2,P1,{lit:1,f:'c'});keyOn(0,16,-22,0,2,-8,20);fillAt(0,6,-16,3);look(mix(-.5,.2,u),mix(6.6,6.2,u),-18.3,0,mix(5.4,5.6,u),0,mix(60,56,u),0);
 }else if(t<A('f3')-.05){ // staring up at the dead light
  const u=S2(t,C('f2',2)-.05,A('f3'));kX.color.set(0xa9c0ff);const a=S2(t,C('f2',2)-.05,C('f2',4)-.05);if(t<C('f2',4)-.05){RM.set(0,mix(-3.6,-4.2,a),P1,{lit:1,f:'c'});RM.B.rotation.x=-.12*sm(0,.6,a);RM.head.rotation.x=-.24*sm(0,.6,a);keyOn(0,12,-16,0,4,-4,14);look(mix(-.9,-.3,a),mix(3.4,3.0,a),mix(-12.6,-12.0,a),0,mix(6.6,6.9,a),-4,54,0)}
  else{const b=S2(t,C('f2',4)-.05,A('f3'));RM.set(-.4,-4.6,P1,{lit:1,f:'c'});RM.head.rotation.x=-.4;keyOn(0,16,2,0,8,-12,26);look(mix(-1.2,-.6,b),mix(3.2,3.6,b),mix(4.2,3.2,b),.2,mix(8.0,8.4,b),-8,mix(56,54,b),0)}
 }else if(t<A('g1')-.05){ // nowhere to go back to: he reaches up and touches the dead lens
  const u=S2(t,A('f3')-.05,A('g1'));kX.color.set(0xa9c0ff);RM.set(-.6,-8.6,P1,{lit:t>A('g1')-.35?(Math.sin(t*50)>0?1:.1):1,f:'c',y:0});RM.head.rotation.x=-.35;RM.aR.rotation.set(-3.0*sm(0,.45,u),0,-.22);RM.aR.scale.y=1+.55*sm(.05,.6,u);keyOn(-6,14,4,0,8,-12,45);fillAt(-3,11,-5,5);fL.color.set(0xbfd0ff);look(mix(-5.2,-4.2,u),mix(5.6,6.4,u),mix(1.6,.4,u),.3,mix(8.6,9.4,u),-10.6,mix(57,54,u),0);
 }else if(t<A('g2')-.08){ // every light in town has a red man in it
  const cut=C('g1',2)-.05,c2_=C('g1',5)-.05;kX.color.set(0xffe9d0);sL.intensity=0;
  if(t<cut){const u=S2(t,A('g1')-.05,cut);const on=u<.18?0:u<.3?.5:1;power(on);sN.visible=false;keyOn(0,18,20,0,2,0,40);look(mix(-3.5,-1.5,u),mix(7.4,8.4,u),16.2,mix(-.5,.4,u),mix(7.4,8.2,u),-10,mix(60,56,u),0)}
  else if(t<c2_){const u=S2(t,cut,c2_);extra.forEach(e=>e.visible=true);sF.visible=false;keyOn(-4,16,6,-16,6,-12,80);look(mix(-2,-9,u),mix(8.2,8.8,u),mix(-3.4,-3.4,u),mix(-12,-20,u),10.4,-12,60,-.02)}
  else{const u=S2(t,c2_,A('g2'));extra.forEach(e=>e.visible=true);keyOn(-4,16,6,-8,8,-12,60);look(mix(-7.4,-7.8,u),mix(10.8,11.6,u),mix(-3.2,-4.6,u),-8,mix(12.9,13,u),-11.9,mix(48,44,u),.02)}
 }else{ // except ours: the empty lens, then down the pole. He is flat. Seen edge-on, he was the second pole.
  const u=S2(t,A('g2')-.08,TOTAL);kX.color.set(0xffe9d0);const dn=sm(.24,.46,u),tn=sm(.4,.55,u),on=u>.49?(u<.54?(Math.sin(t*55)>0?1:.2):1):0;RM.set(-2.3,-10.6,1.05*(1-tn),{lit:on,f:u>.72?'g':'c',y:CY,fc:on?1:.5});RM.head.rotation.z=.22*sm(.68,.84,u);keyOn(-2,16,4,0,4,-11,30);fillAt(0,7,-3,4);sL.intensity=0;
  const c_=sm(.56,1,u);look(mix(1.0,mix(-1.0,-2.0,c_),dn),mix(11.4,mix(6.4,7.4,c_),dn),mix(mix(-2.6,-4.4,S2(u,0,.24)),mix(3.6,-1.6,c_),dn),mix(1.2,mix(-1.3,-2.2,c_),dn),mix(12.9,mix(6.3,7.9,c_),dn),-11.3,mix(44,mix(50,46,c_),dn),0);if(u>.49&&u<.53)shake(t,.1);
  const F0=TOTAL-1.75;if(t>F0)post.push(()=>{scaled(540,1560,pop(t,F0),()=>{F(84);o.textAlign='center';o.lineJoin='round';o.lineWidth=22;o.strokeStyle='#000';o.strokeText('FOLLOW FOR MORE',540,1585);tx('FOLLOW FOR MORE',540,1585,'#ffd23a','center')})});
 }
  facs.forEach(g=>g.visible=g.position.z<0?cam.position.z>-15.5:cam.position.z<15.5);
 if(dead===false)kX.color.set(0xffe9d0);splash(t,ev);post.unshift(()=>tracker(t,st));
