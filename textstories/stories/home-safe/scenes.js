window.VIG='rgba(30,5,35,.45)';
function phone(t,s,t0){let g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,'#5a4275');g.addColorStop(1,'#d07b6a');x.fillStyle=g;x.fillRect(0,0,1080,1920);
 for(let i=0;i<22;i++){const a=(i*397)%1080,b=(i*733)%1920+Math.sin(t+i)*14;el(a,b,26+i%5*14,26+i%5*14,['rgba(255,214,140,.16)','rgba(255,150,140,.16)','rgba(255,255,255,.08)'][i%3])}
 const e=t-t0,k=e*4.5,z=1+.035*e/2.5;x.save();x.translate(540,840);x.scale(z,z);x.translate(-540,-840);
 x.save();x.shadowColor='rgba(40,10,50,.6)';x.shadowBlur=70;x.shadowOffsetY=20;rr(190,270,700,1120,74,'#231c3b','#f3d9c4',10);x.restore();
 txt({q:'11:42',yep:'11:43',oops:'11:58'}[s]||(s=='joke'?'10:16':'10:15'),262,322,32,'#f0e2ff','left');rr(770,308,56,28,8,null,'#f0e2ff',4);rr(775,313,34,18,3,'#8ee0a0');
 x.save();x.beginPath();x.arc(540,430,64,0,7);x.fillStyle='#73a08a';x.fill();x.clip();x.translate(540,446);x.scale(.26,.26);el(0,-205,84,70,'#5c4a55',INK);rr(-172,-150,344,320,150,'#c98a60',INK,11);for(const[a,b]of[[-140,-110],[-70,-150],[0,-160],[70,-150],[140,-110]])el(a,b,60,60,'#5c4a55');for(const q of[-68,68]){el(q,10,20,24,INK);rr(q-52,-38,104,96,40,null,'#e5b94e',14)}x.beginPath();x.arc(0,60,42,.3,2.8);x.strokeStyle=INK;x.lineWidth=12;x.stroke();x.restore();
 txt('Mom',540,530,44,'#fff','center',800);rr(240,584,600,3,1,'#443a66');
 if(s=='q'||s=='yep'){['MON','TUE','WED'].forEach((d,i)=>{const kk=s=='q'?(e-i*.38)*4.5:9;if(kk<=0)return;txt(d,540,622+i*216,26,'#a79bd0');bub('home safe?',644+i*216,0,kk);if(s=='yep')bub(i==1?'yep':i?'ya':'yep',740+i*216,1,(e-.5-i*.35)*4.5)})}
 else if(s=='oops'){txt('THU',540,640,26,'#a79bd0');bub('home safe?',680,0,k);if(e>.6)txt('Read 11:43',258,806,28,'#a79bd0','left');bub('hello?',850,0,(e-.9)*4.5);bub('ok goodnight :)',970,0,(e-1.5)*4.5)}
 else if(s=='type'){const f="home safe, mom. love you",n=Math.floor(cl((e-.2)/1.8)*f.length),sent=e>2.25;txt('TONIGHT',540,640,26,'#a79bd0');if(sent)bub("home safe, mom./love you",690,1,(e-2.25)*4.5);rr(240,1255,600,84,42,'#3a3060');txt(sent?'Message':f.slice(0,n)+(t%.6<.3?'|':''),272,1298,38,sent?'#8d82b5':'#fff','left',500);el(796,1297,30*(e>2.1&&e<2.3?.8:1),30*(e>2.1&&e<2.3?.8:1),'#e07a4f');txt('↑',796,1297,38,'#fff')}
 else{txt('TONIGHT',540,640,26,'#a79bd0');bub("home safe, mom./love you",690,1,9);if(s=='dots'){if(e<.75||e>1.05){rr(250,880,170,84,40,'#4a4270');for(let i=0;i<3;i++)el(294+i*41,922-Math.max(0,Math.sin(t*8-i*.8))*13,12,12,'#f0e2ff')}}else{bub('who is this',880,0,k);bub('where is my/real child',1000,0,(e-1.3)*4.5)}}
 x.restore()}

window.SC={sofa:(t,u,t0)=>{cam(1.02+.1*ez(u),540,840,()=>{room(t);kid(t,'smile')});},
idea:(t,u,t0)=>{cam(1.4+.08*u,455,930,()=>{room(t);kid(t,'smile')});},
mom:(t,u,t0)=>{cam(1.02+.12*ez(u),540,840,()=>{kitchen(t,t0);kid(t,'mom',MOM,489)});},
mom2:(t,u,t0)=>{cam(1.45+.08*u,500,930,()=>{kitchen(t,t0);kid(t,'smile',MOM,489)});},
both:(t,u,t0)=>{{for(const q of[0,1]){x.save();x.beginPath();x.rect(q*540,0,540,1920);x.clip();x.translate(q*540+270-(q?430:489)*.92,130);x.scale(.92,.92);if(q){room(t);kid(t,'laugh')}else{kitchen(t,t0);kid(t+.3,'laugh',MOM,489)}x.restore()}
  x.fillStyle='#fff6e0';x.fillRect(533,0,14,1920);for(let i=0;i<7;i++){const p=((t-t0)*.38+i/7);if(p>0&&t-t0>i*.12)heart(540+Math.sin(i*2.4+t*1.5)*150,1250-(p%1)*950,26+i%3*12,Math.min(1,(1-p%1)*2.5))}}},
end:(t,u,t0)=>{{for(const q of[0,1]){x.save();x.beginPath();x.rect(q*540,0,540,1920);x.clip();x.translate(q*540+270-(q?430:489)*.92,130);x.scale(.92,.92);if(q){room(t);kid(t,'laugh')}else{kitchen(t,t0);kid(t+.3,'laugh',MOM,489)}x.restore()}
  x.fillStyle='#fff6e0';x.fillRect(533,0,14,1920);for(let i=0;i<7;i++){const p=((t-t0)*.38+i/7);if(p>0&&t-t0>i*.12)heart(540+Math.sin(i*2.4+t*1.5)*150,1250-(p%1)*950,26+i%3*12,Math.min(1,(1-p%1)*2.5))}}},
q:(t,u,t0)=>phone(t,'q',t0),
yep:(t,u,t0)=>phone(t,'yep',t0),
oops:(t,u,t0)=>phone(t,'oops',t0),
type:(t,u,t0)=>phone(t,'type',t0),
dots:(t,u,t0)=>phone(t,'dots',t0),
joke:(t,u,t0)=>phone(t,'joke',t0)};
