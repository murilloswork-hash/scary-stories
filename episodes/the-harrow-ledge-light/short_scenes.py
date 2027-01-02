# Vertical scenes for The Harrow Ledge Light Short and TikTok.
# VERT=1 OUT=$WORK/vplates/ PCT=80 SAMP=14 python3 short_scenes.py tower horn rocks kitchen window face
import os,sys,math,importlib.util
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,os.path.join(H,'..','..','pipeline','blender'))
os.environ.setdefault('SLUG','')
from lib import *; import lib
from human import human, blend, remove, POSES
sp=importlib.util.spec_from_file_location('hl',os.path.join(H,'scenes.py')); hl=importlib.util.module_from_spec(sp); sp.loader.exec_module(hl)
OUT=os.environ.get('OUT',os.environ.get('WORK','/home/claude/work')+'/vplates/'); os.makedirs(OUT,exist_ok=True)
R_=math.radians; ANIM=os.environ.get('ANIM','1')=='1'
def out(n,near): render(OUT+n+'.png'); render_disp(OUT+n+'_d.png',near); print('RENDERED',n,flush=True)
K=os.environ.get('K')

def tower():                 # a: lit, beam sweeping across the fog; b: dark
    for k in 'ab':
        if K and k not in K: continue
        lit=k=='a'
        reset(); m=hl.M(); hl.fognight(); hl.island(m); hl.tower(m,lit,beam_dir=(-.96,-.28)); hl.cottage(m,lit)
        aim(light('SPOT',(40,60,40),250000,(.5,.66,.78),3,spot=R_(30)),(0,0,8))
        aim(light('AREA',(-30,-40,10),1800,(.5,.62,.75),12),(0,0,6))
        cam((-14,-30,2.6),(1.0,-1,11.0),26); out('tower_'+k,25)
def horn():                  # Maren pulling the lever, seen from the side so her face shows
    reset(); world((.004,.005,.006),1); m=hl.M(); hl.horn_set(m,lever_down=False,lit=True)
    P={**POSES['reach'],'upperarm01.R':(-.12,-.9,-.02),'lowerarm01.R':(-.02,-.8,.55),'wrist.R':(-.02,-.8,.55),'upperarm01.L':(.16,.03,-1),'lowerarm01.L':(.10,-.12,-1),'wrist.L':(.10,-.12,-1)}
    human(pose=P,loc=(0.55,0.55,0),yaw=R_(150),head=(-15,4,0),**hl.MAREN)
    aim(light('SPOT',(2.0,-0.6,1.9),40,(1,.86,.72),0.3,spot=R_(25)),(0.55,0.55,1.55))
    light('POINT',(0.9,1.0,1.9),3,(.6,.72,.85),0.1)
    cam((2.3,-0.4,1.6),(0.6,0.9,1.45),30); out('horn',1.8)
def rocks():                 # a: empty; b: it stands on the rocks; c: head turned toward the cottage
    for k in 'abc':
        if K and k not in K: continue
        reset(); m=hl.M(); hl.fognight(); hl.island(m,seed=1)
        aim(light('SPOT',(14,-30,24),22000,(.5,.66,.78),2,spot=R_(45)),(2.5,-11,0))
        aim(light('AREA',(-10,-6,20),900,(.5,.62,.75),8),(2,-10,0))
        gz=0.274          # ground height under the figure (ray cast once)
        if k!='a':
            human(pose='still_wrong',loc=(2.2,-10.0,gz),yaw=R_(190 if k=='b' else 140),head=((0 if k=='b' else 20),-35,6),**hl.THING)
            aim(light('SPOT',(5,-15,6),2600,(.6,.74,.88),.3,spot=R_(10)),(2.2,-10.0,gz+1.8))
            aim(light('SPOT',(1.0,-3,12),4500,(.6,.74,.88),.3,spot=R_(6)),(2.2,-10.0,gz+2.1))
        cam((0.6,-3.2,12.0),(2.2,-10.0,gz+1.0),75); out('rocks_'+k,11)
def kitchen():               # the lantern burning on the table, the black window behind
    reset(); world((.003,.004,.005),1); m=hl.M(); hl.kitchen_set(m,True)
    aim(light('AREA',(0,4,2),20,(.5,.62,.75),2),(0,0,1))
    cam((-0.35,-1.6,1.25),(-0.05,0.8,1.25),30); out('kitchen',1.4)
def window():                # lantern out, the thing rises into the window (animated)
    step=hl.kitchen_b_setup()
    cam((-0.35,-1.6,1.25),(-0.05,0.8,1.25),30)
    out('window',1.4)
    if ANIM: lib.render_anim(OUT+'rise',lambda k: step(k,20),20,(0.05,0.0,0.95,0.55),1.4,fps=10)
    step(19,20); out('window_b',1.4)
def face():                  # tight on the face pressed to the glass (the hook)
    step=hl.kitchen_b_setup(); step(19,20)
    cam((0.02,0.55,1.6),(0.05,1.8,1.62),55); out('face',1.0)
if __name__=='__main__':
    for a in sys.argv[1:]: globals()[a]()
