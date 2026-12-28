 if(black<1){R.render(sc,cam);if(blur)o.filter=`blur(${blur}px)`;o.drawImage(R.domElement,0,0);o.filter='none'}else{o.fillStyle='#000';o.fillRect(0,0,W,H)}
 o.fillStyle=vg;o.fillRect(0,0,W,H);if(black&&black<1)dark(black);post.forEach(f=>f());caps(t);
 if(END&&t>END.t){o.globalAlpha=sm(END.t,END.t+.2,t);END.lines.forEach((l,i)=>{F(l[2]||112);tx(l[0],540,900+i*130,l[1],'center')});o.globalAlpha=1}
 for(const q of FLASH)if(t>=q&&t<q+.07)dark(.35,'255,255,255');
 const f=Math.round(t*30);for(let x=-(h(f)*512|0);x<W;x+=512)for(let y=-(h(f+.5)*512|0);y<H;y+=512)o.drawImage(noise,x,y);
};window.jpg=(t,q=.92)=>{frame(t);return document.getElementById('o').toDataURL('image/jpeg',q).slice(23)};window.ready=1;
