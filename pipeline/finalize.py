"""finalize.py MASTER.mp4 HOOK_START HOOK_DUR OUT.mp4
Cold open: plays HOOK_DUR seconds from HOOK_START first (the scariest moment, not the ending),
a short black beat, then the full episode. Encodes once at upload quality (<100 MB)."""
import sys, subprocess
src, hs, hd, out = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), sys.argv[4]
enc=['-c:v','libx264','-crf','24','-preset','medium','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart']
if hd<=0:
    fc="[0:v]hqdn3d=0:0:3:3[v]"; maps=['-map','[v]','-map','0:a']; hook_in=[]
else:
    fc=(f"[1:v]setpts=PTS-STARTPTS,fade=t=in:st=0:d=0.25,fade=t=out:st={hd-0.5}:d=0.5[hv];"
        f"[1:a]asetpts=PTS-STARTPTS,afade=t=in:d=0.15,afade=t=out:st={hd-0.6}:d=0.6[ha];"
        f"color=c=black:s=1920x1080:r=30:d=0.8,format=yuv420p[bv];aevalsrc=0:c=stereo:s=48000:d=0.8[ba];"
        f"[0:v]setpts=PTS-STARTPTS[mv];[0:a]asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=stereo[ma];"
        f"[ha]aformat=sample_rates=48000:channel_layouts=stereo[ha2];"
        f"[hv][ha2][bv][ba][mv][ma]concat=n=3:v=1:a=1[cv][a];[cv]hqdn3d=0:0:3:3[v]")
    maps=['-map','[v]','-map','[a]']
    hook_in=['-ss',str(hs),'-t',str(hd),'-i',src]   # separate decoder: avoids buffering the whole video in memory
subprocess.run(['ffmpeg','-v','error','-y','-i',src,*hook_in,'-filter_complex',fc,*maps,*enc,out],check=True)
print('finalized',out)
