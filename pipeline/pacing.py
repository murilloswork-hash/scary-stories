"""pacing.py short|tiktok|episode VIDEO [--sheet OUT.jpg]
Finds 'dead spots' where a viewer is likely to swipe: stretches with no cut and almost no visual change
(captions are masked out, so a caption changing over a still picture doesn't count).
Prints a change score for every second and FAILs if any dead spot is longer than the limit
(short/tiktok: 2.5 s, episode: 6 s, first 3 s of a short/tiktok: any second below the threshold).
--sheet writes a strip with one frame per second, the lowest-scoring seconds outlined in red, for a human-eye check."""
import sys, subprocess, json, numpy as np
kind, vid = sys.argv[1], sys.argv[2]; sheet=sys.argv[sys.argv.index('--sheet')+1] if '--sheet' in sys.argv else None
vert=kind!='episode'; w,h=(90,160) if vert else (160,90); FPS=4
raw=subprocess.run(['ffmpeg','-v','error','-i',vid,'-vf',f'fps={FPS},scale={w}:{h},format=gray','-f','rawvideo','-'],capture_output=True).stdout
F=np.frombuffer(raw,np.uint8).reshape(-1,h,w).astype(np.float32)
import cv2
F=np.stack([cv2.GaussianBlur(f,(0,0),2.2) for f in F])            # blur away snow, grain and caption edges
mask=np.ones((h,w),bool)
if vert: mask[int(h*.06):int(h*.16)]=False; mask[int(h*.55):int(h*.78)]=False      # headline + caption bands
else: mask[int(h*.80):]=False                                                       # subtitle band
d=np.array([np.abs(F[i][mask]-F[i-1][mask]).mean() for i in range(1,len(F))])       # change per 1/4 s
n=len(d)//FPS; per=np.array([d[i*FPS:(i+1)*FPS].sum() for i in range(n)])          # change per second
TH=float(sys.argv[sys.argv.index('--th')+1]) if '--th' in sys.argv else (2.0 if vert else 1.4)   # gray levels per second
cut=d>18                                                                             # hard cuts / flashes
dead=[];cur=None
for i in range(n):
    still=per[i]<TH and not cut[i*FPS:(i+1)*FPS].any()
    if still and cur is None: cur=i
    if (not still or i==n-1) and cur is not None:
        end=i if not still else i+1
        dead.append((cur,end)); cur=None
LIM=2.5 if vert else 6.0
bad=[(a,b) for a,b in dead if b-a>LIM]
SAME=7 if vert else 15                    # longest stretch without a cut or a big change (crossfade, figure appearing, jolt)
run=0; long_=[]
for i in range(n):
    big=cut[i*FPS:(i+1)*FPS].any() or per[i]>4*TH
    run=0 if big else run+1
    if run==SAME+1: long_.append(i-SAME)
for st in long_: print(f'FAIL same picture for more than {SAME}s from {st}s: cut to a new angle or close-up, or make something happen on screen')
bad+=[(st,st+SAME) for st in long_]
if vert: bad+=[(i,i+1) for i in range(min(3,n)) if per[i]<TH and (i,i+1) not in bad]
print('seconds:',n,' threshold:',TH)
print('change per second:',' '.join(f'{i}:{v:.1f}' for i,v in enumerate(per)))
print('still stretches:',[(a,b) for a,b in dead])
for a,b in bad: print(f'FAIL dead spot {a}-{b}s ({b-a}s with no cut and almost no movement): add a cut, a new angle, an animated figure, a light change or a jolt here')
if sheet:
    from PIL import Image, ImageDraw
    ims=[]
    for i in range(n):
        r=subprocess.run(['ffmpeg','-v','error','-ss',str(i+.5),'-i',vid,'-frames:v','1','-vf','scale=144:-2' if vert else 'scale=240:-2','-f','image2pipe','-vcodec','png','-'],capture_output=True).stdout
        import io; im=Image.open(io.BytesIO(r)).convert('RGB'); dr=ImageDraw.Draw(im); dr.text((4,4),f'{i}s {per[i]:.1f}',fill=(255,255,0))
        if per[i]<TH: dr.rectangle([0,0,im.width-1,im.height-1],outline=(255,0,0),width=4)
        ims.append(im)
    cols=12 if vert else 8; W_,H_=ims[0].size; S=Image.new('RGB',(W_*cols,H_*((n+cols-1)//cols)))
    for i,im in enumerate(ims): S.paste(im,((i%cols)*W_,(i//cols)*H_))
    S.save(sheet)
print('RESULT:','PASS' if not bad else f'FAIL ({len(bad)})'); sys.exit(1 if bad else 0)
