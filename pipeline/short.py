"""short.py MASTER.mp4 START DUR "Headline text" OUT.mp4 -> 1080x1920 vertical Short (<=59 s)"""
import sys, subprocess, os
from PIL import Image, ImageDraw, ImageFont
src, st, du, head, out = sys.argv[1], float(sys.argv[2]), min(float(sys.argv[3]),59.0), sys.argv[4], sys.argv[5]
WORK=os.environ.get('WORK','/home/claude/work'); ov=out+'.overlay.png'
im=Image.new('RGBA',(1080,1920),(0,0,0,0)); d=ImageDraw.Draw(im)
f=ImageFont.truetype(WORK+'/fonts/Anton-Regular.ttf',96); words=head.upper().split(); lines=[];cur=[]
for w in words:
    if d.textlength(' '.join(cur+[w]),font=f)>960 and cur: lines.append(' '.join(cur)); cur=[w]
    else: cur.append(w)
lines.append(' '.join(cur)); y=250
for l in lines[:3]:
    d.text((540,y),l,font=f,fill=(245,245,240),anchor='mt',stroke_width=6,stroke_fill=(0,0,0)); y+=110
f2=ImageFont.truetype(WORK+'/fonts/Anton-Regular.ttf',58)
d.text((540,1560),'FULL STORY ON THE CHANNEL',font=f2,fill=(230,28,28),anchor='mt',stroke_width=5,stroke_fill=(0,0,0))
im.save(ov)
fc=(f"[0:v]trim=start={st}:duration={du},setpts=PTS-STARTPTS,split[a][b];"
    f"[a]scale=-2:1920,crop=1080:1920,gblur=sigma=28,eq=brightness=-0.12[bg];"
    f"[b]crop=1500:1080,scale=1080:778[fg];[bg][fg]overlay=0:571[v1];[v1][1:v]overlay=0:0,"
    f"fade=t=in:st=0:d=0.3,fade=t=out:st={du-0.6}:d=0.6,format=yuv420p[v];"
    f"[0:a]atrim=start={st}:duration={du},asetpts=PTS-STARTPTS,afade=t=in:d=0.2,afade=t=out:st={du-0.8}:d=0.8[a]")
subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-i',ov,'-filter_complex',fc,'-map','[v]','-map','[a]','-r','30',
    '-c:v','libx264','-crf','21','-preset','medium','-c:a','aac','-b:a','160k','-movflags','+faststart',out],check=True)
os.remove(ov); print('short',out)
