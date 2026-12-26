# The Quarry Road Crossing - new plates: a dead railroad crossing in the pines, a car interior, a hospital break room, a bedroom window.
# Usage: PCT=33 SAMP=8 python3 episodes/the-quarry-road-crossing/scenes.py tracks crossing windshield daylight breakroom window prints ending bedroom
import os, sys, math, random
HERE=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE,'..','..','pipeline','blender'))
from lib import *
import lib
from real import surface, sky_light
from human import human, blend, remove, POSES
WORK=os.environ.get('WORK','/home/claude/work')
OUT=os.environ.get('OUT',WORK+'/plates/'); os.makedirs(OUT,exist_ok=True)
SLUG=os.environ.get('SLUG','the-quarry-road-crossing_')
ANIM=os.environ.get('ANIM','1')=='1'
R_=math.radians
YT=12.0            # tracks cross the road (road runs along +y) at y=YT; rails run along x
def out(name, near):
    render(OUT+SLUG+name+'.png'); render_disp(OUT+SLUG+name+'_d.png', near); print('RENDERED',name,flush=True)

def M():
    m={}
    m['snow']=surface('crumpled',(.50,.53,.58),size=2.5,rough=.8,grime=.15,relief=.6)
    m['road']=surface('cracked',(.07,.07,.075),rough=.8,grime=.5,wet=.08)
    m['gravel']=surface('gravel',(.12,.11,.10),rough=.9)
    m['tie']=surface('rough_planks',(.10,.07,.05),size=1.2,rough=.85,grime=.8)
    m['rail']=surface('scratched',(.16,.075,.04),rough=.55,metal=.6,grime=.7)
    m['pole']=surface('scratched',(.30,.30,.30),rough=.5,metal=.5,grime=.6)
    m['rust']=surface('peeling',(.20,.09,.045),rough=.7,metal=.3,grime=.8,relief=1.3)
    m['white']=surface('scratched',(.55,.55,.52),rough=.5,grime=.5,turn=90)
    m['black']=mat('blk',(.02,.02,.02),.5)
    m['pine']=mat('pine',(0.010,0.018,0.012),0.85)
    m['lampoff']=mat('lampoff',(.12,.02,.02),.25)
    m['lampon']=mat('lampon',(1,.08,.04),.3,emit=(1,.06,.03),estr=30)
    m['gate']=surface('scratched',(.6,.6,.58),rough=.5,grime=.4)
    m['stripe']=mat('stripe',(.45,.03,.02),.5)
    return m

def cyl(r,p0,p1,m,verts=12):
    p0=Vector(p0); p1=Vector(p1); d=p1-p0
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts,radius=r,depth=d.length,location=(p0+p1)/2); o=bpy.context.object
    o.rotation_euler=d.to_track_quat('Z','Y').to_euler(); o.data.materials.append(m); return o

def ground(m, day=False, snowy=False):
    plane('snowfield',(0,20,0),(400,400),m['snow'])
    plane('road',(0,20,0.01),(6.4,400),m['snow'] if snowy else m['road'])
    if snowy:
        tm=mat('tire',(.16,.17,.2),.9)
        for x in (-2.35,-0.85,0.85,2.35): plane('tiretrack',(x,20,0.014),(0.22,400),tm)
    for s in (-1,1): plane('shoulder',(s*3.6,20,0.012),(1.0,400),m['snow'])         # snow banked on the edges
    plane('ballast',(0,YT,0.02),(400,3.2),m['gravel'])
    for i in range(-220,220):
        x=i*0.62
        if abs(x)<3.8: continue
        box('tie',(x,YT,0.07),(0.22,2.5,0.12),m['tie'])
    for dy in (-0.72,0.72):
        box('rail',(0,YT+dy,0.19),(400,0.07,0.14),m['rail'])
    # crossing panels on the road
    plane('xing',(0,YT,0.04),(7.6,2.6),m['tie'])
    for dy in (-0.72,0.72): box('rail2',(0,YT+dy,0.07),(7.6,0.07,0.06),m['rail'])

def trees(m, seed=3, n=520):
    forest((-120,120,-40,160),n,9,22,m['pine'],seed=seed,
           avoid=lambda x,y: abs(x)<7.5 or abs(y-YT)<6.5)

def crossbuck(m, x, y, lit, face=-1, gate_down=False, chained=True):
    """mast at (x,y); lamps face -y (face=-1) toward the car."""
    cyl(0.07,(x,y,0),(x,y,4.4),m['pole'])
    for a in (35,-35):
        box('xb',(x,y+0.08*face,3.9),(1.25,0.03,0.22),m['white'],rot=(0,R_(a),0))
    box('xbs',(x,y+0.09*face,3.9),(0.3,0.02,0.05),m['black'],rot=(0,R_(35),0))
    box('bar',(x,y+0.05*face,2.75),(1.5,0.08,0.1),m['pole'])
    for dx in (-0.6,0.6):
        cyl(0.23,(x+dx,y+0.08*face,2.75),(x+dx,y+0.16*face,2.75),m['black'],verts=24)          # backplate
        cyl(0.15,(x+dx,y+0.17*face,2.75),(x+dx,y+0.19*face,2.75),m['lampon' if lit else 'lampoff'],verts=24)
        box('hood',(x+dx,y+0.25*face,2.92),(0.34,0.2,0.04),m['black'])
        if lit:
            l=light('SPOT',(x+dx,y+0.4*face,2.75),900,(1,.07,.03),0.12,spot=R_(70)); aim(l,(x+dx-1.5,y+12*face,0.5))
            light('POINT',(x+dx,y+0.35*face,2.75),14,(1,.06,.03),0.1)
    # bell on top
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.16,location=(x,y,4.55)); b=bpy.context.object; b.scale=(1,1,.7); b.data.materials.append(m['pole'])
    # gate mechanism and arm (arm reaches across the road toward -x * sign)
    box('gbox',(x+0.35*(1 if x>0 else -1),y+0.45*face,1.0),(0.45,0.4,0.9),m['pole'])
    sx=-1 if x>0 else 1
    piv=Vector((x+0.35*(1 if x>0 else -1),y+0.7*face,1.25))
    L=6.6
    if gate_down: p1=piv+Vector((sx*L,0,0))
    else: p1=piv+Vector((sx*0.9,0,L*0.98))
    arm=cyl(0.05,piv,p1,m['gate'],verts=10)
    # red stripes on the arm
    d=(p1-piv)
    for k in range(1,9,2):
        cyl(0.053,piv+d*(k/9),piv+d*((k+0.5)/9),m['stripe'],verts=10)
    if not gate_down and chained:
        cyl(0.012,piv+Vector((sx*0.4,0,2.2)),(x,y+0.1*face,1.9),m['rail'],verts=6)

def night(sky=.10):
    skygrad([(0,(.006,.008,.014)),(.5,(.010,.014,.024)),(1,(.003,.004,.008))],1); sky_light('night',sky,(.55,.7,1))

def moon_fill(target=(0,YT,0)):
    aim(light('SPOT',(-30,YT+60,26),90000,(.55,.68,1),2,spot=R_(40)),target)                 # cold back light on the trees and snow
    aim(light('AREA',(8,-8,9),900,(.5,.62,1),6),(0,YT,1))

def headlights(y0=0.0, e=2600):
    for x in (-0.75,0.75):
        l=light('SPOT',(x,y0,0.75),e,(1,.92,.78),0.08,spot=R_(44)); aim(l,(x*1.2,y0+20,0.0))

# ----------------------------------------------------------------- exterior: the crossing at night
def crossing():
    for k,(lit,down) in (('a',(False,False)),('b',(True,True))):
        reset(); m=M(); night(.12); ground(m); trees(m)
        crossbuck(m,4.0,YT-2.0,lit,face=-1,gate_down=down)
        crossbuck(m,-4.0,YT+2.0,lit,face=1,gate_down=down)
        moon_fill(); headlights(-1.0,3200)
        cam((-1.1,0.2,1.35),(1.2,YT,1.9),30); out('crossing_'+k,10)

# view down the tracks from the crossing; b: a lamp far down the line
def tracks():
    for k in 'ab':
        reset(); m=M(); night(.10); ground(m); trees(m,seed=5,n=700)
        crossbuck(m,4.0,YT-2.0,False,face=-1)
        moon_fill((-40,YT,0))
        aim(light('AREA',(-6,YT-6,6),700,(.55,.66,1),4),(-30,YT,0))
        if k=='b':
            bpy.ops.mesh.primitive_uv_sphere_add(radius=0.35,location=(-150,YT,2.6)); s=bpy.context.object; s.data.materials.append(mat('hl',(1,.9,.7),.3,emit=(1,.85,.6),estr=60))
            aim(light('SPOT',(-148,YT,2.6),400000,(1,.86,.62),0.4,spot=R_(14)),(-6,YT,0.5))
        world_fog=None
        cam((-7.0,YT+0.25,1.45),(-80,YT-0.3,2.0),30); out('tracks_'+k,3)

# ----------------------------------------------------------------- car interior
def car_interior(m, frost=0.0, side_glass=True, glow=True):
    seat=surface('leather',(.035,.035,.038),rough=.6,grime=.3)
    plastic=surface('leather',(.03,.03,.032),size=.6,rough=.5,grime=.2)
    glass=mat('glass',(0.85,0.9,0.95),0.02+frost,trans=1.0)
    paint=surface('scratched',(.10,.12,.14),rough=.35,metal=.6,grime=.2)
    # dashboard
    box('dash',(0,0.95,0.82),(1.7,0.55,0.22),plastic)
    box('dashtop',(0,1.05,0.95),(1.7,0.5,0.05),plastic,rot=(R_(-8),0,0))
    box('cluster',(-0.37,0.72,0.9),(0.42,0.12,0.16),plastic)
    box('visor',(-0.37,0.70,1.0),(0.46,0.18,0.03),plastic)
    for dx in (-0.45,-0.29):
        bpy.ops.mesh.primitive_cylinder_add(radius=0.045,depth=0.01,location=(dx,0.775,0.9),rotation=(R_(90),0,0)); g=bpy.context.object
        g.data.materials.append(mat('gauge',(.05,.12,.15),.4,emit=(.15,.55,.7),estr=0.25 if glow else 0.0))
    # wheel
    bpy.ops.mesh.primitive_torus_add(major_radius=0.19,minor_radius=0.018,location=(-0.37,0.52,0.80),rotation=(R_(62),0,0)); bpy.context.object.data.materials.append(plastic)
    cyl(0.03,(-0.37,0.52,0.80),(-0.37,0.74,0.72),plastic)
    # hood out front
    box('hood',(0,1.9,0.78),(1.7,1.6,0.08),paint,rot=(R_(-3),0,0))
    # A-pillars, roof, door tops
    for s in (-1,1):
        cyl(0.045,(s*0.80,1.2,0.95),(s*0.72,0.55,1.45),plastic)
        box('door',(s*0.86,0.0,0.62),(0.08,1.6,0.66),plastic)
        box('sill',(s*0.84,0.0,0.97),(0.12,1.5,0.04),plastic)
        box('roofrail',(s*0.82,0.0,1.50),(0.14,1.7,0.12),plastic)
        cyl(0.05,(s*0.80,-0.55,0.95),(s*0.74,-0.55,1.45),plastic)                    # B-pillar
    box('roof',(0,0.0,1.48),(1.6,1.2,0.04),surface('leather',(.09,.088,.085),rough=.9))
    box('header',(0,0.58,1.44),(1.5,0.06,0.06),plastic)
    # glass
    for s in (-1,1):
        if side_glass or s>0: box('sideglass',(s*0.84,0.0,1.2),(0.006,1.1,0.46),glass)
    # seats
    for s in (-1,1):
        box('seatb',(s*0.37,-0.35,0.42),(0.5,0.5,0.14),seat); box('seatback',(s*0.37,-0.62,0.75),(0.5,0.1,0.65),seat,rot=(R_(-12),0,0))
    box('console',(0,-0.1,0.45),(0.22,0.9,0.22),plastic)

def car_glow():
    light('POINT',(-0.37,0.62,0.92),0.6,(.3,.7,.9),0.05)                               # instrument glow

# driver's view through the windshield. a: dark, gate up. b: lights flashing, gate down. c: an old coach stopped on the crossing
def windshield():
    for k in 'abc':
        lit=k!='a'
        reset(); m=M(); night(.12); ground(m); trees(m)
        crossbuck(m,4.0,YT-2.0,lit,face=-1,gate_down=lit)
        crossbuck(m,-4.0,YT+2.0,lit,face=1,gate_down=lit)
        moon_fill(); headlights(1.2,2600)
        car_interior(m); car_glow()
        if k=='c': coach(m)
        cam((-0.37,-0.32,1.22),(0.1,YT,1.75),27); out('windshield_'+k,1.0)

def coach(m, x0=-2.0, figures=True):
    body=surface('scratched',(.035,.05,.04),rough=.45,metal=.5,grime=.7,turn=90)
    inner=mat('innerglow',(1,.7,.4),.6,emit=(1,.55,.25),estr=0.9)
    y=YT; L=24
    box('under',(x0,y,0.75),(L,2.6,0.5),m['black'])
    box('low',(x0,y,1.45),(L,2.9,0.9),body)
    box('top',(x0,y,3.05),(L,2.9,0.55),body)
    bpy.ops.mesh.primitive_cylinder_add(radius=1.5,depth=L,location=(x0,y,3.32),rotation=(0,R_(90),0)); r=bpy.context.object; r.scale=(0.22,1,1); r.data.materials.append(body)
    box('backwall',(x0,y+1.2,2.3),(L,0.05,1.2),inner)
    box('floorin',(x0,y,1.92),(L,2.8,0.04),m['black'])
    for i in range(-12,13):
        box('pillar',(x0+i*1.0,y-1.42,2.35),(0.22,0.08,0.82),body)
    for dx in (-6,6):
        for s in (-1,1):
            cyl(0.42,(x0+dx+s*1.1,y-1.0,0.5),(x0+dx+s*1.1,y-1.1,0.5),m['rail'],verts=20)
    aim(light('AREA',(x0,y+0.6,2.75),40,(1,.65,.35),6),(x0,y-1.4,2.2))
    if figures:
        for i,(fx,turn,body_) in enumerate(((-1.4,-20,'man_old'),(1.6,8,'woman'),(3.6,30,'man_thin'))):
            human(body_,pose='sit',outfit='coat',loc=(x0+fx,y+0.3,1.95),yaw=0,head=(turn,0,0),eyes='pale',hair='short' if i!=1 else 'long',top=(.07,.06,.05),seed=40+i)

# ----------------------------------------------------------------- the driver's window: the conductor
CONDUCTOR=dict(body='man_thin',outfit='long',cap=True,top=(.025,.03,.045),legs=(.02,.02,.03),eyes='pale',hair='short',seed=11)
def window_setup():
    reset(); m=M(); night(.10); ground(m); trees(m,seed=9)
    crossbuck(m,4.0,YT-2.0,True,face=-1,gate_down=True); crossbuck(m,-4.0,YT+2.0,True,face=1,gate_down=True)
    moon_fill(); car_interior(m,frost=0.035,glow=False)
    coach(m,x0=-8.0,figures=False)
    # light on the conductor: red from the crossing lamps, cold rim from behind
    aim(light('SPOT',(-1.0,2.6,2.4),260,(1,.1,.05),0.2,spot=R_(30)),(-1.45,0.0,1.4))
    aim(light('SPOT',(-2.8,-1.8,1.9),180,(.6,.72,1),0.2,spot=R_(25)),(-1.45,0.05,1.5))
    aim(light('SPOT',(-0.5,-0.2,1.1),5,(.6,.75,1),0.05,spot=R_(30)),(-1.4,0.05,1.3))
    bent={**POSES['stand'],'spine05':(0,-.45,1),'spine03':(0,-1.0,1),'spine01':(0,-1.35,1),'neck01':(0,-1.0,.7)}
    upright={**POSES['stand'],'neck01':(0,-.15,1)}
    cur=[None]
    def step(k,n=24):
        if cur[0]: remove(cur[0])
        u=k/(n-1); u=u*u*(3-2*u)
        cur[0]=human(pose=blend(upright,bent,u),loc=(-1.12-0.42*u,0.10,0),yaw=R_(90),head=(0,-12*u,10*u),**CONDUCTOR)
    return step
def window():
    step=window_setup()
    cam((-0.25,-0.25,1.12),(-1.4,0.12,1.3),22)
    step(0); out('window_a',0.6)
    if ANIM:
        sc=bpy.context.scene; s0=sc.cycles.samples
        lib.render_anim(OUT+SLUG+'lean',lambda k: step(k,20),20,(0.0,0.0,0.84,1.0),0.6,fps=10)
    step(19,20); out('window_b',0.6)

# morning: looking out the driver's window at footprints from the tracks
def prints():
    reset(); m=M(); skygrad([(0,(.30,.32,.36)),(.5,(.42,.44,.50)),(1,(.20,.23,.30))],1); sky_light('dawn',.35,(.8,.85,1))
    ground(m,snowy=True); trees(m,seed=4)
    crossbuck(m,-4.0,YT+2.0,False,face=1); crossbuck(m,4.0,YT-2.0,False,face=-1)
    pm=mat('print',(.05,.06,.09),.9)
    r=random.Random(3)
    p0=Vector((-4.4,YT-1.6,0)); p1=Vector((-1.1,0.4,0)); n=20
    for i in range(n):
        t=i/(n-1); p=p0.lerp(p1,t); d=(p1-p0).normalized(); side=Vector((-d.y,d.x,0))*(0.13 if i%2 else -0.13)
        q=p+side+Vector((r.uniform(-.03,.03),r.uniform(-.03,.03),0.015))
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.17,location=q+Vector((0,0,0.012))); o=bpy.context.object; o.scale=(0.6,1.0,0.1)
        o.rotation_euler=(0,0,math.atan2(d.y,d.x)-R_(90)); o.data.materials.append(pm)
    aim(light('SUN',(0,0,10),1.2,(.85,.88,1),R_(8)),(0.4,0.6,-1))
    car_interior(m,side_glass=False)
    cam((-0.62,-0.05,1.2),(-2.3,5.0,0.0),32); out('prints',0.7)

# dawn, looking back down the road: Walt's truck in the fog, door open
def ending():
    reset(); m=M(); skygrad([(0,(.20,.22,.26)),(.5,(.30,.32,.38)),(1,(.14,.16,.22))],1); sky_light('dawn',.25,(.8,.85,1))
    ground(m,snowy=True); forest((-120,120,-170,30),800,9,22,m['pine'],seed=6,avoid=lambda x,y: abs(x)<7.0 or abs(y-YT)<6.5)
    truck=surface('scratched',(.12,.03,.025),rough=.5,metal=.4,grime=.5)
    y=-60; x=1.4
    box('cab',(x,y,1.35),(1.9,2.1,1.1),truck); box('bed',(x,y-2.6,1.0),(1.9,2.6,0.7),truck); box('nose',(x,y+1.8,1.0),(1.9,1.5,0.8),truck)
    box('door',(x-1.4,y+0.9,1.25),(0.06,1.0,0.9),truck,rot=(0,0,R_(-55)))
    for dx in (-0.7,0.7):
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.12,location=(x+dx,y+2.56,1.0)); bpy.context.object.data.materials.append(mat('hl',(1,.9,.7),.3,emit=(1,.88,.65),estr=40))
        aim(light('SPOT',(x+dx,y+2.7,1.0),3000,(1,.88,.65),0.1,spot=R_(40)),(x+dx,y+20,0))
    for dx in (-0.8,0.8):
        for dy in (1.6,-2.6):
            cyl(0.38,(x+dx-0.05,y+dy,0.38),(x+dx+0.05,y+dy,0.38),m['black'],verts=18)
    light('POINT',(x-0.4,y+0.5,1.6),15,(1,.8,.5),0.1)
    aim(light('SUN',(0,0,10),1.0,(.8,.85,1),R_(10)),(0.3,-0.5,-1))
    cam((-1.2,-3,1.5),(1.0,y,1.3),80); out('ending',5)

# ----------------------------------------------------------------- the hospital break room
def breakroom_set():
    wall=surface('peeling',(.30,.36,.32),rough=.85,grime=.6); floor=surface('tile',(.30,.30,.27),rough=.4,wet=.2)
    ceil=surface('cracked',(.40,.40,.38)); wood=surface('scratched',(.28,.22,.15),rough=.5)
    metal=surface('scratched',(.25,.26,.27),rough=.45,metal=.6)
    plane('floor',(0,0,0),(6,6),floor); plane('ceil',(0,0,2.7),(6,6),ceil,rot=(math.pi,0,0))
    box('wb',(0,2.6,1.35),(6,.1,2.7),wall); box('wl',(-2.6,0,1.35),(.1,6,2.7),wall); box('wr',(2.6,0,1.35),(.1,6,2.7),wall)
    # window on the back wall (night outside)
    box('winframe',(-0.9,2.54,1.6),(1.3,0.06,1.0),metal)
    box('winglass',(-0.9,2.5,1.6),(1.15,0.02,0.86),mat('nightglass',(.01,.015,.03),.05,emit=(.01,.015,.03),estr=1))
    # vending machine
    box('vend',(1.7,2.15,0.95),(0.95,0.75,1.9),metal)
    box('vendfront',(1.55,1.77,1.15),(0.6,0.02,1.2),mat('vendlit',(.12,.14,.17),.3,emit=(.5,.65,.85),estr=0.12))
    for i in range(5): box('row',(1.55,1.76,0.7+i*0.2),(0.56,0.02,0.02),metal)
    # counter, coffee maker
    box('counter',(-2.25,0.6,0.45),(0.6,2.2,0.9),wood); box('coffee',(-2.25,0.3,1.08),(0.3,0.3,0.36),metal)
    box('clock',(0.6,2.54,2.15),(0.34,0.03,0.34),mat('clockface',(.8,.8,.75),.5))
    # table and chairs
    box('table',(0,0,0.74),(1.4,0.9,0.04),wood);
    for dx in (-0.6,0.6):
        for dy in (-0.35,0.35): box('leg',(dx,dy,0.36),(0.04,0.04,0.72),metal)
    bpy.ops.mesh.primitive_cylinder_add(radius=0.04,depth=0.1,location=(0.1,-0.15,0.81)); bpy.context.object.data.materials.append(mat('mug',(.55,.08,.06),.4))
    # fluorescent fixture (dim, a little green)
    box('fixture',(0,0.2,2.66),(1.2,0.3,0.05),mat('fluor',(.9,1,.95),.3,emit=(.85,1,.9),estr=2))
    light('AREA',(0,0.2,2.6),35,(.85,1,.9),1.0,rot=(0,0,0))

WALT=dict(body='man_old',outfit='coat',top=(.05,.08,.13),skincol=(.62,.42,.32),legs=(.06,.07,.09),eyes='normal',dead=False,hair='short',haircol=(.55,.55,.53),seed=5)
def breakroom():
    reset(); world((.01,.012,.015),1); breakroom_set()
    box('chair',(0.15,0.7,0.45),(0.45,0.45,0.05),surface('scratched',(.12,.2,.3),rough=.5))
    box('chairb',(0.15,0.93,0.72),(0.45,0.05,0.5),surface('scratched',(.12,.2,.3),rough=.5))
    human(pose='sit',loc=(0.15,0.68,0.48),yaw=0,head=(8,-4,0),**WALT)
    aim(light('SPOT',(1.4,-1.2,1.9),70,(1,.86,.7),0.3,spot=R_(35)),(0.15,0.65,1.2))
    aim(light('SPOT',(-1.2,1.8,2.0),40,(.6,.75,1),0.2,spot=R_(30)),(0.15,0.68,1.3))
    cam((-1.6,-2.2,1.45),(0.2,0.8,1.0),30); out('breakroom',2.5)
    cam((-0.55,-0.8,1.22),(0.15,0.68,1.15),50); out('breakroom2',1.4)

# ----------------------------------------------------------------- bedroom window at night (b: the conductor outside)
def bedroom():
    for k in 'ab':
        reset(); m=M(); skygrad([(0,(.03,.04,.06)),(.5,(.06,.075,.11)),(1,(.015,.02,.03))],1); sky_light('night',.15,(.55,.7,1))
        plane('snowout',(0,10,0),(80,30),m['snow']); forest((-30,30,4,40),160,8,18,m['pine'],seed=12,avoid=lambda x,y: abs(x)<1.5 and y<7)
        aim(light('SPOT',(-14,30,14),90000,(.55,.68,1),1.5,spot=R_(40)),(0,8,0))
        aim(light('SUN',(0,0,10),0.25,(.55,.68,1),R_(3)),(0.3,1,-0.5))
        light('POINT',(14,36,2),2500,(1,.08,.03),1.0)                  # faint red glow far off in the woods
        wall=surface('peeling',(.25,.24,.26),rough=.85); fl=surface('planks',(.20,.12,.066),rough=.5)
        plane('floor',(0,-2,0),(5,5),fl)
        # back wall with a window hole (x -0.6..0.6, z 0.9..2.1)
        for (x,w) in ((-1.65,2.1),(1.65,2.1)): box('w',(x,0.5,1.25),(w,0.12,2.5),wall)
        box('wtop',(0,0.5,2.3),(1.2,0.12,0.4),wall); box('wbot',(0,0.5,0.45),(1.2,0.12,0.9),wall)
        trim=surface('grain',(.30,.28,.25))
        box('sillin',(0,0.38,0.92),(1.4,0.18,0.04),trim)
        box('mull',(0,0.5,1.5),(0.04,0.06,1.2),trim); box('mullh',(0,0.5,1.5),(1.2,0.06,0.04),trim)
        for x in (-0.8,0.8): box('curtain',(x,0.36,1.45),(0.35,0.06,2.0),surface('crumpled',(.16,.14,.16),size=.6,rough=.95))
        box('bedfoot',(0,-1.5,0.3),(1.6,0.06,0.6),trim); box('blanket',(0,-2.4,0.45),(1.6,1.8,0.2),surface('crumpled',(.20,.2,.24),size=.5,rough=.95))
        aim(light('AREA',(0,-1.0,2.3),5,(.55,.65,1),1.5),(0,0.5,1.2))
        if k=='b':
            human(pose='still_wrong',loc=(0.12,1.15,0),yaw=0,head=(0,6,10),**CONDUCTOR)
            aim(light('SPOT',(1.8,2.6,1.6),700,(.6,.72,1),0.2,spot=R_(25)),(0.12,1.15,1.6))
            aim(light('SPOT',(-1.2,3.5,1.0),500,(1,.1,.05),0.3,spot=R_(30)),(0.12,1.15,1.5))
            aim(light('SPOT',(0.1,-0.4,1.4),25,(.6,.72,1),0.1,spot=R_(15)),(0.12,1.15,1.65))
        cam((-0.45,-2.6,1.0),(0.05,0.6,1.2),30); out('bedroom_'+k,2.0)

# ----------------------------------------------------------------- daytime: the empty relay box
def daylight():
    reset(); m=M(); skygrad([(0,(.35,.37,.40)),(.5,(.50,.52,.56)),(1,(.30,.33,.40))],1.2); sky_light('dawn',.55,(.9,.92,1))
    aim(light('SUN',(0,0,10),2.2,(.92,.94,1),R_(12)),(0.3,0.5,-1))
    ground(m); trees(m,seed=8)
    crossbuck(m,4.0,YT-2.0,False,face=-1); crossbuck(m,-4.0,YT+2.0,False,face=1)
    # relay box beside the mast, door open, empty, with a nest
    bx=Vector((5.0,YT-2.4,0))
    box('cab_back',(bx.x,bx.y+0.22,0.75),(0.7,0.04,1.1),m['rust']); box('cab_l',(bx.x-0.35,bx.y,0.75),(0.04,0.45,1.1),m['rust']); box('cab_r',(bx.x+0.35,bx.y,0.75),(0.04,0.45,1.1),m['rust'])
    box('cab_t',(bx.x,bx.y,1.31),(0.74,0.49,0.04),m['rust']); box('cab_b',(bx.x,bx.y,0.2),(0.74,0.49,0.04),m['rust'])
    box('cab_door',(bx.x-0.35-0.12,bx.y-0.245-0.33,0.75),(0.7,0.03,1.1),m['rust'],rot=(0,0,R_(-110)))
    box('post',(bx.x,bx.y,0.1),(0.5,0.35,0.2),surface('concrete',(.3,.3,.29)))
    bpy.ops.mesh.primitive_torus_add(major_radius=0.12,minor_radius=0.05,location=(bx.x+0.05,bx.y,0.26)); nest=bpy.context.object; nest.scale=(1,1,.6); nest.data.materials.append(surface('bark',(.12,.08,.05),size=.2,rough=.95))
    # young pine growing between the rails
    o=bpy.data.objects.new('young',protos(m['pine'])[2]); bpy.context.collection.objects.link(o); o.scale=(.14,.14,.12); o.location=(9.5,YT+0.1,0)
    cam((2.6,YT-5.6,1.15),(5.3,YT-1.6,0.7),30); out('daylight',3.0)

if __name__=='__main__':
    for a in sys.argv[1:]: globals()[a]()
