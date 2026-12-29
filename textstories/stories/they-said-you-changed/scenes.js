function group(y){F.slice(0,3).forEach((f,i)=>face(470+i*70,y,46,...f))}
function thread(t,s,e){shell(t,e,'','9:'+({p1:'12',p2:'12',p3:'13',p4:'14'}[s]),()=>{const k=e*4.5;let y=0;
 if(s=='p1'){if(e>2.1)bub("i'm really gonna do/it this time",650,1,(e-2.1)*4.5);const f="i'm really gonna do it",n=Math.floor(cl((e-.3)/1.6)*f.length),sent=e>2.1;rr(240,1255,600,84,42,'#20264a');txt(sent?'Message':f.slice(0,n)+(t%.6<.3?'|':''),272,1298,38,sent?'#6f78a8':'#fff','left',500);el(796,1297,30,30,'#e07a4f');txt('↑',796,1297,38,'#fff')}
 else{bub("i'm really gonna do/it this time",650,1,9);bub('lol ok',830,0,s=='p2'?(e-.5)*4.5:9);if(s!='p2')bub('be realistic',960,0,s=='p3'?(e-.8)*4.5:9);
  if(s=='p4')for(let i=0;i<4;i++){const q=(e-.25-i*.32)*4;if(q>0){x.globalAlpha=cl(q);face(285,1115+i*66,24,...F[(i+1)%4]);txt('Read 9:14',330,1115+i*66,34,'#8f98c4','left',500);x.globalAlpha=1}}}
 head('the group','2 years ago');group(436)})}
const MS=['proud of u!!','always believed in you','knew you had it','we should link!','bro remember me','told everyone about you','never doubted it','lunch soon??','can i ask a favor','so proud fr'];
function row(i,y,al=1){const f=F[i%4];rr(226,y,628,128,30,'#1d2244');face(292,y+64,40,...f);txt(['Jay','Nia','Cole','Dre'][i%4]+(i>3?' '+'ABC'[i%3]+'.':''),352,y+42,32,'#fff','left',800);txt(MS[i%10],352,y+86,35,'#c4cbf0','left',500);el(822,y+64,10,10,'#ff6b57')}
window.PH=function(t,s,t0){const e=t-t0;
 if(s[0]=='p'&&s!='prof')return thread(t,s,e);
 if(s=='prof')return shell(t,e,'','1:27',()=>{face(540,480,110,'#bd7b52','#33223a','#28335f',0);txt('you',540,640,50,'#fff','center',800);[['0','posts'],['212','followers'],['180','following']].forEach(([a,b],i)=>{txt(a,340+i*200,730,46,i?'#fff':'#ffcf5c','center',800);txt(b,340+i*200,778,28,'#8f98c4')});rr(240,830,600,3,1,'#2b3156');for(let i=0;i<9;i++){x.setLineDash([14,14]);rr(248+i%3*200,866+(i/3|0)*170,184,154,16,null,'#343b66',4);x.setLineDash([])}x.fillStyle='rgba(15,18,38,.7)';x.fillRect(330,1010,420,170);txt('No posts yet',540,1095,46,'#dfe4ff','center',800)});
 if(s=='flood')return shell(t,e,'','8:03',()=>{const st=.2,n=Math.min(10,Math.floor((e-.1)/st)+1),sh=ez(((e-.1)/st-n+1)*2);for(let i=0;i<n;i++)row(i,620+(n-1-i+(n?sh-1:0))*144);head(String(Math.floor(3+Math.pow(cl(e/2.4),2)*96))+' new messages','today')});
 if(s=='scroll'||s=='mom'){const off=s=='scroll'?ez(e/2.3)*1728:1728;return shell(t,e,'','8:05',()=>{if(s=='scroll'||e<.5){x.globalAlpha=s=='mom'?1-e*2:1;for(let i=0;i<12;i++)row(9-(i%10),620+i*144-off);const y=2060+288+0-off+0;rr(226,620+1728-off,628,140,30,'#5b3f4f','#ffcf5c',6);face(296,690+1728-off,44,'#c98a60','#5c4a55','#73a08a',2);txt('Mom',364,664+1728-off,34,'#fff','left',800);txt('did you eat today?',364,712+1728-off,38,'#ffe3b0','left',600);x.globalAlpha=1}
   if(s=='scroll'){head('99 new messages','today');const p=(e*1.7)%1;el(760,1290-p*330,44,44,`rgba(255,255,255,${.35*(1-p)})`,`rgba(255,255,255,${.6*(1-p)})`,5)}
   else if(e<=.5){x.globalAlpha=1-e*2;head('99 new messages','today');x.globalAlpha=1}else if(e>.5){x.globalAlpha=cl((e-.5)*3);head('Mom','');face(540,430,64,'#c98a60','#5c4a55','#73a08a',2);txt('2 YEARS AGO',540,650,26,'#8f98c4');bub("i'm really gonna do/it this time",690,1,9);bub('i know you will',860,0,9);bub('did you eat today?',980,0,(e-1.7)*4.5);x.globalAlpha=1;if(e>2.7)heart(765,1060,30*pop((e-2.7)*4),1)}})}
}

window.SC={car:(t,u,t0)=>{cam(1+.09*ez(u),540,840,()=>car(t,'bed'));},
close:(t,u,t0)=>{cam(1.5+.1*u,540,900,()=>car(t,'bed'));},
win:(t,u,t0)=>{cam(1.18+.22*ez(u),540,860,()=>{car(t,u>.35?'smile':'bed');const q=ez((u-.25)*4);const g=x.createRadialGradient(540,1200,30,540,1160,620);g.addColorStop(0,`rgba(255,225,150,${.42*q})`);g.addColorStop(1,'rgba(255,205,120,0)');x.fillStyle=g;x.fillRect(-300,200,1700,1700)});},
work:(t,u,t0)=>{cam(1.02+.05*u,540,840,()=>office(t,u*2));},
down:(t,u,t0)=>{{x.fillStyle='#6b4a3c';x.fillRect(0,0,1080,1920);for(let i=0;i<8;i++){x.fillStyle='rgba(30,12,10,.35)';x.fillRect(0,i*250+40,1080,8)}const p=ez((t-t0-.35)/.6),a=Math.cos(p*Math.PI),w=Math.max(.03,Math.abs(a));x.save();x.translate(540,840);x.rotate(-.12);x.scale(w*(1+.12*Math.sin(p*Math.PI)),1+.12*Math.sin(p*Math.PI));x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=60;x.shadowOffsetY=30;rr(-245,-440,490,880,64,a>0?'#0f1226':'#39405f',a>0?'#6a719c':INK,12);x.shadowColor='transparent';if(a>0){txt('the group',0,-350,38,'#fff','center',800);rr(-20,-280,225,90,30,'#e07a4f');rr(-205,-160,150,80,30,'#4a4270');rr(-205,-60,210,80,30,'#4a4270');for(let i=0;i<4;i++)txt('Read 9:14',-190,70+i*56,28,'#8f98c4','left',500)}else{rr(-205,-400,170,180,44,'#2a304b',INK,8);el(-158,-350,30,30,'#0b0d1a','#6a719c',6);el(-84,-270,30,30,'#0b0d1a','#6a719c',6)}x.restore();if(p>=1){const d=cl((t-t0-.95)*1.5)*.35;x.fillStyle=`rgba(5,6,20,${d})`;x.fillRect(0,0,1080,1920)}}},
call:(t,u,t0)=>{cam(1.3+.12*ez(u),540,900,()=>{car(t,'smile');rr(375,470,330,96,48,'rgba(15,18,38,.93)','#ffcf5c',6);txt('Calling Mom'+'.'.repeat(1+Math.floor((t*2.5)%3)),400,520,40,'#fff','left',800)});},
p1:(t,u,t0)=>PH(t,'p1',t0),
p2:(t,u,t0)=>PH(t,'p2',t0),
p3:(t,u,t0)=>PH(t,'p3',t0),
p4:(t,u,t0)=>PH(t,'p4',t0),
prof:(t,u,t0)=>PH(t,'prof',t0),
flood:(t,u,t0)=>PH(t,'flood',t0),
scroll:(t,u,t0)=>PH(t,'scroll',t0),
mom:(t,u,t0)=>PH(t,'mom',t0)};
