# Vertical scenes for the Quarry Road Crossing Short.  VERT=1 OUT=$WORK/vplates/ PCT=80 SAMP=14 python3 short_scenes.py hook crossing windshield window
import os,sys,math,importlib.util
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,os.path.join(H,'..','..','pipeline','blender'))
os.environ.setdefault('SLUG','')
from lib import *; import lib
sp=importlib.util.spec_from_file_location('qr',os.path.join(H,'scenes.py')); qr=importlib.util.module_from_spec(sp); sp.loader.exec_module(qr)
OUT=os.environ.get('OUT',os.environ.get('WORK','/home/claude/work')+'/vplates/'); os.makedirs(OUT,exist_ok=True)
R_=math.radians; ANIM=os.environ.get('ANIM','1')=='1'
def out(n,near): render(OUT+n+'.png'); render_disp(OUT+n+'_d.png',near); print('RENDERED',n,flush=True)

def hook():            # the conductor bent at the driver's window, face lit red, pale eyes
    step=qr.window_setup(); step(23)
    l=light('SPOT',(-0.45,-0.35,1.25),14,(.65,.78,1),0.05,spot=R_(18)); aim(l,(-1.3,0.1,1.25))
    try: l.visible_glossy=False; l.visible_transmission=False; l.visible_camera=False; l.visible_diffuse=True
    except Exception as e: print(e)
    for o in bpy.data.objects:          # the side glass mirrored a fill lamp as a white blob at the left edge: leave the window open in this close shot
        if o.name.startswith('sideglass'): o.hide_render=True
    cam((-0.3,-0.12,1.18),(-1.3,0.10,1.30),44); out('hook',0.75)
def crossing():
    reset(); m=qr.M(); qr.night(.12); qr.ground(m); qr.trees(m)
    qr.crossbuck(m,4.0,qr.YT-2.0,True,face=-1,gate_down=True); qr.crossbuck(m,-4.0,qr.YT+2.0,True,face=1,gate_down=True)
    qr.moon_fill(); qr.headlights(-1.0,3200)
    cam((1.2,1.0,1.4),(3.6,qr.YT,2.3),30); out('crossing',8)
def windshield():
    reset(); m=qr.M(); qr.night(.12); qr.ground(m); qr.trees(m)
    qr.crossbuck(m,4.0,qr.YT-2.0,True,face=-1,gate_down=True); qr.crossbuck(m,-4.0,qr.YT+2.0,True,face=1,gate_down=True)
    qr.moon_fill(); qr.headlights(1.2,2600); qr.car_interior(m); qr.car_glow(); qr.coach(m,x0=-3.0)
    cam((-0.37,0.25,1.18),(-0.7,qr.YT,1.35),30); out('windshield',1.0)   # tilted down and forward so the roof doesn't fill the top of the vertical frame
def window():
    step=qr.window_setup()
    cam((-0.25,-0.2,1.15),(-1.35,0.12,1.3),30)
    step(0); out('window',0.6)
    if ANIM: lib.render_anim(OUT+'lean',lambda k: step(k,20),20,(0.0,0.0,1.0,0.78),0.6,fps=10)
def crossing_off():     # same view, lights dark and the gate still up: the gate swings down on the bell
    reset(); m=qr.M(); qr.night(.12); qr.ground(m); qr.trees(m)
    qr.crossbuck(m,4.0,qr.YT-2.0,False,face=-1,gate_down=False); qr.crossbuck(m,-4.0,qr.YT+2.0,False,face=1,gate_down=False)
    qr.moon_fill(); qr.headlights(-1.0,3200)
    cam((1.2,1.0,1.4),(3.6,qr.YT,2.3),30); out('crossing_off',8)
def face():            # tight on the conductor's face through the glass
    step=qr.window_setup(); step(23)
    cam((-0.42,-0.02,1.22),(-1.3,0.10,1.36),95); out('face',0.8)
if __name__=='__main__':
    for a in sys.argv[1:]: globals()[a]()
