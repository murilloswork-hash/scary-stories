# Vertical scenes for the Night Lift Short.  VERT=1 OUT=$WORK/vplates/ PCT=67 SAMP=20 python3 short_scenes.py line ramp dark window glass
import os,sys,math,importlib.util
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,os.path.join(H,'..','..','pipeline','blender'))
from lib import *; import lib
from human import human, blend, remove
sp=importlib.util.spec_from_file_location('nl',os.path.join(H,'scenes.py')); nl=importlib.util.module_from_spec(sp); sp.loader.exec_module(nl)
OUT=nl.OUT; R_=math.radians; ANIM=os.environ.get('ANIM','1')=='1'
def out(n,near): render(OUT+n+'.png',20); render_disp(OUT+n+'_d.png',near); print('RENDERED',n,flush=True)
COAT=dict(outfit='coat',cap=True,top=(.24,.19,.12),legs=(.05,.05,.06),seed=3)
def seat(chair_e,**k):
    e=human('man_old',loc=(0,-.12,-2.86),**{**COAT,**k}); e.parent=chair_e; return e
def base(lit,n): M=nl.M3(); nl.base(M,lit,n,termlamps=lit); return M
def rim(loc,tgt,e,col=(.55,.68,1),size=1.0,spot=None):
    l=light('AREA' if not spot else 'SPOT',loc,e,col,size,spot=spot); aim(l,tgt); return l
def line():
    for k in 'ab':
        reset(); M=base(True,5); nl.night(.45)
        C=nl.chairs_on_line(M,-nl.WR,n=20); nl.chairs_on_line(M,nl.WR,start=10,n=20); g=nl.along(nl.line_pts(-nl.WR),3+14)
        if k=='b': seat(C[1],pose='sit',head=(0,0,0)); 
        rim((g.x-3,g.y+5,g.z+1),(g.x,g.y,g.z-2.6),700); rim((g.x+2,g.y-7,g.z-1),(g.x,g.y,g.z-2.6),260,(.7,.78,1))
        cam((-3.6,3.0,3.2),(g.x-.1,g.y,g.z-1.7),92); out('line_'+k,6)
def ramp():
    reset(); M=base(True,4); nl.night(.22); a=R_(184); g=(nl.WR*math.cos(a),nl.WR*math.sin(a),nl.WH[2])
    c=nl.chair(M,g,yaw=R_(4)); seat(c,pose='sit',head=(-58,4,0)); nl.chairs_on_line(M,-nl.WR,start=16,n=18); nl.chairs_on_line(M,nl.WR,start=12,n=18)
    rim((-5.0,-3.2,2.6),(-1.9,-.3,1.3),150,(1,.76,.48),.25,spot=R_(24)); rim((-.2,2.6,2.6),(-1.9,-.1,1.4),380,size=.3,spot=R_(26))
    cam((-4.5,-2.5,1.35),(-1.95,-.3,1.22),72); out('ramp',2.6)
def dark():
    reset(); M=base(False,0); nl.hut(M,False); nl.night(.7)
    nl.chairs_on_line(M,-nl.WR,start=5,n=18); nl.chairs_on_line(M,nl.WR,start=12,n=18)
    rim((nl.HX1+1.5,-2.4,2.6),(nl.HX1-1.2,-2.4,.9),160); cam((-7.3,-2.9,1.75),(nl.HX1,-2.4,1.42),38); out('dark',1.4)
def window():          # he hangs outside the hut window and slowly lifts his head
    reset(); M=base(False,0); nl.hut(M,False); nl.night(.22); g=nl.along(nl.line_pts(-nl.WR),1.6)
    c=nl.chair(M,g,yaw=R_(-38),swing=.04); nl.chairs_on_line(M,-nl.WR,start=15.6,n=18); nl.chairs_on_line(M,nl.WR,start=8,n=18)
    bent={**__import__('human').POSES['sit'],'_seated':'sit','neck01':(0,-1.0,.75),'spine01':(0,-.45,1)}; up={**bent,'neck01':(0,-.35,1),'spine01':(0,-.12,1)}
    rim((-.6,4.2,2.6),(-1.9,1.3,1.4),420,size=.3,spot=R_(24)); rim((-4.6,-.9,1.1),(-1.95,1.3,1.5),380,(.66,.78,1),.25,spot=R_(17)); 
    cam((-5.75,-2.3,1.45),(-1.95,1.05,1.30),100)
    cur=[None]
    def step(k,n=24):
        if cur[0]: remove(cur[0])
        u=k/(n-1); u=u*u*(3-2*u); cur[0]=seat(c,pose=blend(bent,up,u),head=(-14*u,42*(1-u)-2*u,0),eyes='pale')
    step(0); out('window',2.4)
    from bpy_extras.object_utils import world_to_camera_view as wv
    s_=bpy.context.scene; bpy.context.view_layer.update(); p=[wv(s_,s_.camera,c.matrix_world@Vector((x,y,z))) for x in(-.45,.45) for y in(-.75,.3) for z in(-3.05,-1.9)]
    box=(max(0,min(a.x for a in p)),max(0,1-max(a.y for a in p)),min(1,max(a.x for a in p)),min(1,1-min(a.y for a in p))); print('BOX',box)
    if ANIM: lib.render_anim(OUT+'lift',step,24,box,2.4,fps=11)
def glass():           # standing right against the window
    reset(); M=base(False,0); nl.hut(M,False); nl.night(.25); x=nl.HX1
    human('man_old',pose='still_wrong',loc=(x+.30,-3.05,0.0),yaw=R_(-90),head=(0,-2,9),eyes='pale',**COAT)
    nl.chairs_on_line(M,-nl.WR,start=15.6,n=18); nl.chair(M,nl.along(nl.line_pts(-nl.WR),1.6),swing=-.2)
    rim((x-.55,-3.55,1.15),(x+.25,-3.05,1.6),3.2,(.72,.82,1),.2); rim((x+1.4,-2.0,2.3),(x+.3,-3.05,1.5),70)
    cam((x-.95,-3.0,1.56),(x+.3,-3.05,1.66),80); out('glass',1.1)
if __name__=='__main__':
    os.makedirs(OUT,exist_ok=True)
    for a in sys.argv[1:]: globals()[a]()
