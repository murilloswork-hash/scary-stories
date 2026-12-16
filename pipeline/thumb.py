"""thumb.py SOURCE TIME_OR_-  "TEXT with *RED* word" OUT.jpg  -> 1280x720 JPEG thumbnail (<2 MB)
SOURCE should be a clean plate image (.png/.jpg, no captions); a video frame is used only if SOURCE is a video."""
import sys, subprocess, os, io
from PIL import Image, ImageDraw, ImageFont, ImageEnhance, ImageFilter
vid, t, text, out = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
WORK=os.environ.get('WORK','/home/claude/work')
if vid.lower().endswith(('.png','.jpg','.jpeg')): im=Image.open(vid).convert('RGB')
else:
    raw=subprocess.run(['ffmpeg','-v','error','-ss',t,'-i',vid,'-frames:v','1','-f','image2pipe','-vcodec','png','-'],capture_output=True,check=True).stdout
    im=Image.open(io.BytesIO(raw)).convert('RGB')
im=im.resize((1280,720),Image.LANCZOS)
from PIL import ImageOps
im=Image.eval(im,lambda v:int(255*((v/255)**0.62)))
im=ImageEnhance.Brightness(im).enhance(1.35); im=ImageEnhance.Contrast(im).enhance(1.35); im=ImageEnhance.Color(im).enhance(1.15)
# darken the side the text goes on
grad=Image.new('L',(1280,720)); g=ImageDraw.Draw(grad)
for x in range(1280): g.line([(x,0),(x,720)],fill=int(max(0,200-x*0.28)))
im=Image.composite(Image.new('RGB',(1280,720),(0,0,0)),im,grad)
d=ImageDraw.Draw(im); words=text.upper().split()
size=150
font=ImageFont.truetype(WORK+'/fonts/Anton-Regular.ttf',size)
# wrap to max 2-3 lines within 760px
lines=[];cur=[]
for w in words:
    test=' '.join(x.strip('*') for x in cur+[w])
    if d.textlength(test,font=font)>740 and cur: lines.append(cur); cur=[w]
    else: cur.append(w)
lines.append(cur)
while len(lines)>3 or any(d.textlength(' '.join(x.strip('*') for x in l),font=font)>760 for l in lines):
    size-=10; font=ImageFont.truetype(WORK+'/fonts/Anton-Regular.ttf',size)
    lines=[];cur=[]
    for w in words:
        test=' '.join(x.strip('*') for x in cur+[w])
        if d.textlength(test,font=font)>740 and cur: lines.append(cur); cur=[w]
        else: cur.append(w)
    lines.append(cur)
lh=int(size*1.08); y=(720-lh*len(lines))//2
for l in lines:
    x=60
    for w in l:
        red=w.startswith('*') and w.endswith('*'); w=w.strip('*')
        d.text((x,y),w,font=font,fill=(230,28,28) if red else (245,245,240),stroke_width=7,stroke_fill=(0,0,0))
        x+=d.textlength(w+' ',font=font)
    y+=lh
im.save(out,'JPEG',quality=90); print('thumb',out,os.path.getsize(out))
