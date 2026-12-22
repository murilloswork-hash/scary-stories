# The Scarecrow Stays - new plates (farmhouse, harvested field, scarecrow, kitchen at night)
# Usage: PCT=33 SAMP=8 python3 episodes/the-scarecrow-stays/scenes.py farm day porch morning cellar window behind
import os, sys, math, random
HERE=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE,'..','..','pipeline','blender'))
from lib import *
from scenes import mats
WORK=os.environ.get('WORK','/home/claude/work')
OUT=os.environ.get('OUT',WORK+'/plates/'); os.makedirs(OUT,exist_ok=True)
SLUG='the-scarecrow-stays_'
def R(name, samples=40):
    render(OUT+SLUG+name+'.png', samples); print('RENDERED',name,flush=True)
def Z(name, far):
    render_depth(OUT+SLUG+name+'_z.png', far)

def text(body, loc, size, m, rot=(math.pi/2,0,0), extrude=0.01, align='CENTER'):
    bpy.ops.object.text_add(location=loc, rotation=rot); t=bpy.context.object; t.data.body=body; t.data.size=size
    t.data.align_x=align; t.data.align_y='CENTER'; t.data.extrude=extrude; t.data.materials.append(m); return t

def M2(frost=False):
    M=mats()
    M['burlap']=mat('burlap',(0.42,0.33,0.21),0.95,bump=0.5,bscale=60,noise_col=(0.30,0.23,0.14))
    M['coat']=mat('coat',(0.16,0.12,0.08),0.9,bump=0.25,bscale=25,noise_col=(0.10,0.08,0.05))
    M['hat']=mat('hat',(0.09,0.08,0.07),0.85,bump=0.15,bscale=20)
    M['straw']=mat('straw',(0.62,0.50,0.24),0.8,noise_col=(0.42,0.33,0.14),bscale=30)
    M['stitch']=mat('stitch',(0.01,0.01,0.01),0.9)
    M['button']=mat('button',(0.55,0.52,0.45),0.4)
    M['cedar']=mat('cedar',(0.22,0.14,0.09),0.85,wood=True,bscale=4)
    fc=(0.40,0.40,0.43) if frost else (0.24,0.18,0.11)
    M['field']=mat('field',fc,0.95,bump=0.6,bscale=3,noise_col=(0.13,0.10,0.06) if not frost else (0.22,0.20,0.19))
    M['stub']=mat('stub',(0.50,0.42,0.26) if not frost else (0.58,0.56,0.55),0.9)
    M['yard']=mat('yardgrass',(0.12,0.13,0.07) if not frost else (0.34,0.36,0.38),0.95,bump=0.4,bscale=4,noise_col=(0.07,0.08,0.04) if not frost else (0.22,0.24,0.26))
    M['siding']=mat('fsiding',(0.58,0.56,0.51),0.8,bump=0.1,bscale=8,noise_col=(0.47,0.45,0.40))
    M['white']=mat('trimw',(0.66,0.64,0.60),0.6)
    M['barn']=mat('barn',(0.30,0.06,0.04),0.85,bump=0.15,bscale=6,noise_col=(0.20,0.04,0.03))
    M['fence']=mat('fence',(0.26,0.22,0.17),0.9,wood=True,bscale=5)
    M['dirt']=mat('dirt',(0.15,0.12,0.08),0.95,bump=0.5,bscale=5,noise_col=(0.09,0.07,0.05))
    M['winlit']=mat('fwin',(1,0.7,0.4),0.5,emit=(1,0.6,0.3),estr=3.0)
    M['windark']=mat('fwind',(0.02,0.025,0.03),0.15)
    M['metal']=mat('metal',(0.45,0.45,0.47),0.4,metal=1.0)
    M['mbox']=mat('mbox',(0.40,0.41,0.43),0.5)
    M['shadow']=mat('shadowfig',(0.008,0.008,0.008),0.8)
    return M

# ---------------- the scarecrow ----------------
def scarecrow(M, loc, yaw=0.0, point=False, post=True, scale=1.0):
    """Faces local -y when yaw=0. yaw=pi faces +y."""
    objs=[]
    def add(o): objs.append(o); return o
    def cyl(r,p0,p1,m,verts=16):
        p0=Vector(p0); p1=Vector(p1); d=p1-p0
        bpy.ops.mesh.primitive_cylinder_add(vertices=verts,radius=r,depth=d.length,location=(p0+p1)/2); o=bpy.context.object
        o.rotation_euler=d.to_track_quat('Z','Y').to_euler(); o.data.materials.append(m); return add(o)
    def tuft(p,dirv,n=7,seed=0,length=0.16):
        r=random.Random(seed); p=Vector(p); dirv=Vector(dirv).normalized()
        for i in range(n):
            j=Vector((r.uniform(-.5,.5),r.uniform(-.5,.5),r.uniform(-.5,.5)))
            d=(dirv+j*0.9).normalized(); cyl(0.007,p,p+d*length*r.uniform(0.6,1.2),M['straw'],verts=5)
    if post:
        cyl(0.065,(0,0,-0.2),(0,0.04,2.25),M['cedar'],verts=10)
    box_=lambda n,l,s,m,rot=(0,0,0): add(box(n,l,s,m,rot))
    if not point:
        box_('bar',(0,0.04,1.75),(1.75,0.07,0.07),M['cedar'])
    # coat body
    bpy.ops.mesh.primitive_cone_add(vertices=24,radius1=0.33,radius2=0.22,depth=0.95,location=(0,0,1.38)); o=bpy.context.object; o.scale=(1,0.6,1); o.data.materials.append(M['coat']); add(o)
    # lapels + buttons on the front (-y)
    for i in range(4):
        bpy.ops.mesh.primitive_cylinder_add(radius=0.022,depth=0.02,location=(0,-0.17+i*0.0,1.08+i*0.17),rotation=(math.pi/2,0,0)); o=bpy.context.object; o.data.materials.append(M['button']); add(o)
    box_('lapL',(-0.08,-0.135,1.72),(0.07,0.02,0.22),M['hat'],rot=(0.25,0,0.5)); box_('lapR',(0.08,-0.135,1.72),(0.07,0.02,0.22),M['hat'],rot=(0.25,0,-0.5))
    # sleeves
    cyl(0.085,(0.18,0,1.76),(0.82,0,1.73),M['coat'])
    if point:
        sh=Vector((-0.18,0,1.76)); el=Vector((-0.40,-0.12,1.92)); hd=Vector((-0.55,-0.30,2.0))
        cyl(0.085,sh,el,M['coat']); cyl(0.075,el,hd,M['coat'])
        # stick fingers of straw at the hand, pointing on
        d=(hd-el).normalized()
        for k,(a,b) in enumerate(((0,0),(0.06,0.03),(-0.05,0.04))):
            q=d+Vector((a,b,-a*0.5)); cyl(0.012,hd,hd+q.normalized()*(0.30 if k==0 else 0.2),M['straw'],verts=6)
        tuft(hd,d,9,5,0.12)
    else:
        cyl(0.085,(-0.18,0,1.76),(-0.82,0,1.73),M['coat'])
        tuft((-0.84,0,1.73),(-1,0,-0.3),8,1)
    tuft((0.84,0,1.73),(1,0,-0.3),8,2)
    tuft((0,0,0.92),(0,0,-1),12,3,0.22)
    # neck with twine
    cyl(0.07,(0,0,1.84),(0,0,1.98),M['burlap'])
    bpy.ops.mesh.primitive_torus_add(major_radius=0.075,minor_radius=0.01,location=(0,0,1.92)); o=bpy.context.object; o.data.materials.append(M['stitch']); add(o)
    tuft((0,0,1.9),(0.3,-1,-0.4),5,4,0.1); tuft((0,0,1.9),(-0.3,-1,-0.4),5,6,0.1)
    # head
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.17,location=(0,0,2.12),segments=32,ring_count=16); o=bpy.context.object; o.scale=(1,0.92,1.12); o.data.materials.append(M['burlap']); add(o)
    # face (on -y): big stitched eyes (dark patches crossed with thread) and stitched mouth
    for sx in (-1,1):
        bpy.ops.mesh.primitive_cylinder_add(radius=0.042,depth=0.03,location=(sx*0.062,-0.142,2.17),rotation=(math.pi/2-0.2,0,sx*0.35)); o=bpy.context.object; o.data.materials.append(M['stitch']); add(o)
        for a in (0.785,-0.785):
            box_('x',(sx*0.062,-0.158,2.17),(0.11,0.012,0.012),M['stitch'],rot=(0,a,sx*0.35))
    for i in range(7):
        x=-0.075+i*0.025
        box_('m',(x,-0.150+abs(x)*0.35,2.035+abs(x)*0.12),(0.006,0.012,0.045),M['stitch'],rot=(0,0,x*2))
    box_('mline',(0,-0.150,2.04),(0.17,0.008,0.006),M['stitch'])
    # hat
    bpy.ops.mesh.primitive_cylinder_add(radius=0.27,depth=0.02,location=(0,0,2.27),rotation=(0.08,0.05,0)); o=bpy.context.object; o.data.materials.append(M['hat']); add(o)
    bpy.ops.mesh.primitive_cone_add(vertices=24,radius1=0.155,radius2=0.12,depth=0.17,location=(0,0.0,2.36),rotation=(0.08,0.05,0)); o=bpy.context.object; o.data.materials.append(M['hat']); add(o)
    # parent + transform
    bpy.ops.object.empty_add(location=(0,0,0)); e=bpy.context.object
    for o in objs: o.parent=e
    e.location=loc; e.rotation_euler=(0,0,yaw); e.scale=(scale,scale,scale)
    return e

# ---------------- the farm ----------------
def farmhouse(M, lit=True, porchlight=True):
    # house: x -5..5, y 0..8, two storeys, front faces -y
    box('house',(0,4,3.0),(10,8,6.0),M['siding'])
    for s in (-1,1):
        r=box('roof',(s*2.5,4,8.17),(7.0,8.8,0.18),M['roof'],rot=(0,s*math.radians(40),0))
    # gable ends (triangles)
    for y in (-0.01,8.01):
        me=bpy.data.meshes.new('gable'); me.from_pydata([(-5.0,y,6.0),(5.0,y,6.0),(0,y,10.2)],[],[(0,1,2)]); me.update()
        g=bpy.data.objects.new('gable',me); bpy.context.collection.objects.link(g); g.data.materials.append(M['siding'])
    box('chim',(3.2,5,7.6),(0.8,0.8,3.0),mat('brick',(0.25,0.10,0.07),0.9,bump=0.3,bscale=12,noise_col=(0.15,0.06,0.04)))
    # porch
    box('porchfl',(0,-1.3,0.35),(10.4,2.6,0.12),M['fence'])
    box('porchroof',(0,-1.4,3.0),(10.8,3.0,0.12),M['roof'],rot=(math.radians(-6),0,0))
    for x in (-5,-2.5,2.5,5): box('ppost',(x,-2.5,1.7),(0.14,0.14,2.6),M['white'])
    box('rail',(-3.75,-2.5,1.2),(2.5,0.06,0.06),M['white']); box('rail',(3.75,-2.5,1.2),(2.5,0.06,0.06),M['white'])
    for s in range(3): box('step',(0,-2.8-s*0.3,0.28-s*0.11),(1.8,0.3,0.12),M['fence'])
    box('door',(0,-0.02,1.45),(1.0,0.06,2.1),M['door'])
    win=M['winlit'] if lit else M['windark']
    for (x,z,on) in ((-3.0,1.9,True),(3.0,1.9,lit),(-3.0,4.6,False),(3.0,4.6,False),(0,4.6,False)):
        box('wfr',(x,-0.04,z),(1.2,0.06,1.5),M['white'])
        box('wpane',(x,-0.07,z),(1.0,0.02,1.3),win if (on and lit) else M['windark'])
        box('wmul',(x,-0.085,z),(0.04,0.02,1.3),M['white'])
        if on and lit: light('POINT',(x,-0.9,z),25,(1,0.6,0.3),0.4)
    if porchlight:
        box('plamp',(1.0,-0.08,2.4),(0.16,0.12,0.2),mat('pbulb',(1,0.8,0.5),0.4,emit=(1,0.72,0.4),estr=10))
        light('POINT',(1.0,-0.6,2.3),60,(1,0.7,0.4),0.15)
    # barn to the west
    box('barn',(-20,10,3.5),(9,12,7),M['barn'])
    for s in (-1,1): box('broof',(-20+s*2.25,10,8.85),(6.3,12.8,0.2),M['roof'],rot=(0,s*math.radians(38),0))
    for y in (3.99,16.01):
        me=bpy.data.meshes.new('bg'); me.from_pydata([(-24.5,y,7.0),(-15.5,y,7.0),(-20,y,10.5)],[],[(0,1,2)]); me.update()
        g=bpy.data.objects.new('bgable',me); bpy.context.collection.objects.link(g); g.data.materials.append(M['barn'])
    box('bdoor',(-20,3.95,2.2),(3.6,0.1,4.2),mat('bdoor',(0.22,0.05,0.03),0.85))
    for a in (0.785,-0.785): box('bx',(-20,3.88,2.2),(4.8,0.12,0.18),M['white'],rot=(0,a,0))

def fence(M, y=-7.0):
    for i in range(-16,17):
        x=i*1.8
        if abs(x)<1.5: continue
        box('fp',(x,y,0.55),(0.1,0.1,1.1),M['fence'])
    for z in (0.5,0.95):
        box('frl',(-8.4,y,z),(14.0,0.05,0.09),M['fence']); box('frr',(8.4,y,z),(14.0,0.05,0.09),M['fence'])

def stubble(M, area, n, seed=3):
    r=random.Random(seed)
    bpy.ops.mesh.primitive_cone_add(vertices=5,radius1=0.035,radius2=0.01,depth=0.22,location=(0,0,-50)); p=bpy.context.object; p.data.materials.append(M['stub']); me=p.data
    for i in range(n):
        x=r.uniform(area[0],area[1]); row=r.randrange(int((area[3]-area[2])/0.75)); y=area[2]+row*0.75+r.uniform(-0.08,0.08)
        o=bpy.data.objects.new('st',me); bpy.context.collection.objects.link(o)
        s=r.uniform(0.6,1.3); o.location=(x,y,0.07*s); o.scale=(s,s,s); o.rotation_euler=(r.uniform(-.3,.3),r.uniform(-.3,.3),0)

def land(M, nstub=5000):
    plane('field',(0,-31,0),(120,48),M['field'])
    plane('yardg',(0,1,0.01),(120,16),M['yard'])
    plane('road',(0,-58.5,0.02),(300,6),M['gravel'])
    plane('beyond',(0,-110,0),(300,98),M['field'])
    plane('behind',(0,60,0),(300,100),M['yard'])
    box('path',(0,-4.6,0.015),(1.4,4.6,0.02),M['dirt'])
    stubble(M,(-30,30,-54,-8),nstub)
    forest((-90,90,24,80),260,10,22,M['pine'],seed=41,avoid=lambda x,y: abs(x)<12 and y<34)
    forest((-90,-34,-10,40),80,9,18,M['pine'],seed=42)
    forest((34,90,-10,40),80,9,18,M['pine'],seed=43)
    forest((-160,160,-230,-110),300,10,22,M['pine'],seed=44)

def mailbox(M):
    mx,my=2.3,-60.4
    bpy.ops.mesh.primitive_cylinder_add(radius=0.05,depth=1.1,location=(mx,my,0.55)); bpy.context.object.data.materials.append(M['fence'])
    box('mbbase',(mx,my,1.12),(0.3,0.55,0.04),M['fence'])
    box('mb',(mx,my,1.25),(0.26,0.52,0.22),M['mbox'])
    bpy.ops.mesh.primitive_cylinder_add(radius=0.13,depth=0.52,location=(mx,my,1.36),rotation=(math.pi/2,0,0)); bpy.context.object.data.materials.append(M['mbox'])
    box('flag',(mx+0.15,my+0.08,1.45),(0.02,0.04,0.25),mat('mflag',(0.5,0.04,0.03),0.5))
    text('AMES',(mx-0.135,my,1.27),0.11,mat('mtxt',(0.06,0.06,0.06),0.6),rot=(math.pi/2,0,-math.pi/2),extrude=0.002)

def night_sky(moon=0.35):
    world(); skygrad([(0.0,(0.003,0.004,0.006)),(0.5,(0.03,0.04,0.065)),(0.58,(0.014,0.019,0.032)),(1.0,(0.003,0.004,0.008))],1.0)
    mo=light('SUN',(0,0,10),moon,(0.6,0.7,1.0),0.02); mo.rotation_euler=(math.radians(58),0,math.radians(20))   # moon from the north (behind the house)
    return mo
def dusk_sky():
    world(); skygrad([(0.0,(0.02,0.015,0.012)),(0.5,(0.50,0.20,0.07)),(0.515,(0.30,0.13,0.10)),(0.545,(0.08,0.065,0.12)),(0.6,(0.025,0.03,0.06)),(1.0,(0.008,0.01,0.025))],1.0)
    s=light('SUN',(0,0,10),0.5,(1.0,0.55,0.3),0.05); s.rotation_euler=(math.radians(82),0,math.radians(-120))
    f=light('SUN',(0,0,10),0.15,(0.5,0.6,1.0),0.3); f.rotation_euler=(math.radians(50),0,math.radians(160))
def grey_sky(b=1.0):
    world(); skygrad([(0.0,(0.10,0.10,0.11)),(0.5,(0.36*b,0.37*b,0.40*b)),(0.6,(0.30*b,0.31*b,0.35*b)),(1.0,(0.20*b,0.21*b,0.25*b))],1.0)
    s=light('SUN',(0,0,10),0.9*b,(0.85,0.88,0.95),0.5); s.rotation_euler=(math.radians(55),0,math.radians(170))

SC=(-3.2,-30.0,0)   # the scarecrow's post, middle of the field

def shot_farm():
    sc=reset(); M=M2(); land(M,3000); farmhouse(M,True,True); fence(M); mailbox(M); dusk_sky()
    scarecrow(M,SC,0.0)
    cam((-8.0,-41.5,1.55),(0.5,-4.0,3.4),30)
    R('farm',40); Z('farm',110)

def shot_day():
    sc=reset(); M=M2(); land(M,3000); farmhouse(M,False,False); fence(M); mailbox(M); grey_sky(0.9)
    scarecrow(M,SC,0.0)
    # Walt's truck by the mailbox
    tx,ty=10.5,-57.6; red=mat('truck',(0.12,0.16,0.20),0.4)
    box('cab',(tx,ty,1.5),(1.9,2.0,1.2),red); box('hood',(tx+1.8,ty,1.15),(1.7,2.0,0.75),red); box('bed',(tx-2.2,ty,1.15),(2.6,2.0,0.7),red)
    box('wind',(tx+0.92,ty,1.7),(0.05,1.7,0.6),mat('gl',(0.02,0.025,0.03),0.1))
    for x in (tx+1.8,tx-2.0):
        for y in (ty-1.0,ty+1.0):
            bpy.ops.mesh.primitive_cylinder_add(radius=0.4,depth=0.3,location=(x,y,0.4),rotation=(math.pi/2,0,0)); bpy.context.object.data.materials.append(M['dark'])
    cam((1.2,-63.4,1.45),(1.0,-20,2.4),28)
    R('day',40); Z('day',110)

def shot_porch():
    for k in ('a','b'):
        sc=reset(); M=M2(frost=True); land(M,3500); farmhouse(M,True,True); fence(M); night_sky(0.9)
        scarecrow(M,SC,0.0 if k=='a' else math.pi)
        # soft fill on the figure only (no ground pool)
        l=light('SPOT',(SC[0]+1.0,SC[1]+7,3.2),900,(0.62,0.72,1.0),0.6,spot=math.radians(14)); aim(l,(SC[0],SC[1],1.7))
        cam((0.6,-1.6,1.75),(SC[0],SC[1],2.2),85)
        R('porch_'+k,40)
        if k=='a': Z('porch_a',70)

def shot_morning():
    for k,(y,x) in (('mid',(-17.0,-2.4)),('near',(-7.9,-1.4))):
        sc=reset(); M=M2(frost=True); land(M,6000); farmhouse(M,False,False); fence(M); grey_sky(0.75)
        scarecrow(M,(x,y,0),math.pi)
        cam((0.4,-1.4,1.8),(-1.8,-20,1.2),30)
        R('morning_'+k,40)
        if k=='mid': Z('morning_mid',70)

# ---------------- kitchen interior (window wall at y=0, outside y>0) ----------------
def kitchen(M, door_open=0, outside=None, figure=False, moon=True):
    W=mat('kwall',(0.46,0.44,0.36),0.85,bump=0.08,bscale=6,noise_col=(0.38,0.36,0.29))
    plane('floor',(0,-2.5,0),(6,6),mat('kfloor',(0.20,0.13,0.08),0.5,bump=0.1,wood=True,bscale=5))
    plane('ceil',(0,-2.5,2.5),(6,6),mat('kceil',(0.5,0.48,0.44),0.9),rot=(math.pi,0,0))
    # window wall with opening x -0.6..0.6, z 1.05..2.05
    T=0.16
    box('wl',(-1.8,0,1.25),(2.4,T,2.5),W); box('wr',(1.8,0,1.25),(2.4,T,2.5),W)
    box('wb',(0,0,0.525),(1.2,T,1.05),W); box('wt',(0,0,2.275),(1.2,T,0.45),W)
    for (x,z,sx,sz) in ((-0.6,1.55,0.07,1.06),(0.6,1.55,0.07,1.06),(0,1.05,1.26,0.07),(0,2.05,1.26,0.07),(0,1.55,0.04,1.0),(0,1.55,1.2,0.04)):
        box('wf',(x,-0.06,z),(sx,0.05,sz),M['white'])
    box('sill',(0,-0.12,1.04),(1.4,0.12,0.04),M['white'])
    # curtains, half-open
    cur=mat('kcurt',(0.55,0.50,0.40),0.95)
    box('curL',(-0.82,-0.14,1.75),(0.32,0.04,1.0),cur); box('curR',(0.82,-0.14,1.75),(0.32,0.04,1.0),cur)
    # counter + sink under window
    box('lower',(0,-0.35,0.45),(3.6,0.6,0.9),M['door'])
    box('ctop',(0,-0.36,0.92),(3.7,0.66,0.04),mat('kct',(0.52,0.50,0.46),0.4))
    box('sink',(0,-0.36,0.935),(0.7,0.42,0.012),mat('basin',(0.30,0.30,0.31),0.3))
    bpy.ops.mesh.primitive_cylinder_add(radius=0.015,depth=0.3,location=(-0.47,-0.36,1.07)); bpy.context.object.data.materials.append(M['metal'])
    box('spout',(-0.37,-0.36,1.21),(0.22,0.03,0.03),M['metal'])
    for x in (-1.4,-0.7,0.7,1.4): box('cd',(x,-0.66,0.47),(0.62,0.02,0.7),M['trim'])
    bpy.ops.mesh.primitive_cylinder_add(radius=0.035,depth=0.12,location=(0.55,-0.25,0.995)); bpy.context.object.data.materials.append(M['glass'])
    box('upperL',(-1.5,-0.2,2.05),(1.1,0.35,0.8),M['door']); box('upperR',(1.5,-0.2,2.05),(1.1,0.35,0.8),M['door'])
    # side walls; left wall has the cellar door opening at y -3.4..-2.5, z 0..2.05
    box('rwall',(2.5,-2.5,1.25),(T,5.2,2.5),W)
    box('lw1',(-2.5,-1.25,1.25),(T,2.5,2.5),W); box('lw2',(-2.5,-4.3,1.25),(T,1.8,2.5),W); box('lw3',(-2.5,-2.95,2.275),(T,0.9,0.45),W)
    box('backwall',(0,-5.1,1.25),(5.2,T,2.5),W)
    # cellar door (hinge at y=-3.4)
    dm=mat('cdoor',(0.20,0.13,0.08),0.7,bump=0.2,wood=True,bscale=3)
    hinge=Vector((-2.44,-3.4,0))
    bpy.ops.object.empty_add(location=hinge); hg=bpy.context.object
    d=box('cellardoor',(-2.44,-2.95,1.02),(0.05,0.88,2.02),dm)
    for z in (0.5,1.5): box('cbatten',(-2.41,-2.95,z),(0.02,0.82,0.1),dm)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.03,location=(-2.38,-2.6,1.0)); kn=bpy.context.object; kn.data.materials.append(M['brass'])
    for o in (d,kn): o.parent=hg; o.matrix_parent_inverse=hg.matrix_world.inverted()
    for o in bpy.data.objects:
        if o.name.startswith('cbatten'): o.parent=hg; o.matrix_parent_inverse=hg.matrix_world.inverted()
    hg.rotation_euler=(0,0,math.radians(door_open))
    for (y,sy) in ((-2.5,0.06),(-3.4,0.06)): box('ctrim',(-2.42,y,1.03),(0.05,sy,2.06),M['trim'])
    box('ctrimt',(-2.42,-2.95,2.08),(0.05,0.96,0.06),M['trim'])
    # the dark stairwell beyond
    box('stairwell',(-3.6,-2.95,0.2),(2.0,1.2,4.0),mat('void',(0.003,0.003,0.003),1.0))
    # table + chair, fridge, stove w/ hood light
    box('table',(0.4,-3.0,0.76),(1.2,0.8,0.05),M['door'])
    for (x,y) in ((-0.1,-2.7),(0.9,-2.7),(-0.1,-3.3),(0.9,-3.3)): box('tleg',(x,y,0.37),(0.06,0.06,0.74),M['door'])
    box('fridge',(2.05,-1.4,0.9),(0.75,0.7,1.8),mat('fridge',(0.6,0.58,0.52),0.3))
    box('stove',(-1.95,-0.38,0.46),(0.75,0.62,0.92),mat('stovew',(0.62,0.60,0.55),0.35))
    box('hood',(-1.95,-0.35,1.75),(0.8,0.5,0.25),M['metal'])
    box('hoodglow',(-1.95,-0.35,1.62),(0.3,0.15,0.01),mat('hglow',(1,0.8,0.5),0.4,emit=(1,0.7,0.4),estr=6))
    light('POINT',(-1.95,-0.35,1.55),6,(1,0.65,0.35),0.05)
    box('clock',(1.2,-5.0,1.9),(0.3,0.04,0.3),M['white'])
    # outside: yard + trees + scarecrow, moonlight from outside
    plane('outground',(0,15,-0.6),(60,30),M['yard'])
    forest((-30,30,12,40),70,8,16,M['pine'],seed=51)
    world(); skygrad([(0.0,(0.004,0.005,0.008)),(0.5,(0.04,0.05,0.08)),(1.0,(0.006,0.008,0.016))],1.0)
    mo=light('SUN',(0,0,10),0.4 if moon else 0.1,(0.6,0.7,1.0),0.02); mo.rotation_euler=(math.radians(-60),0,math.radians(15))
    fl=light('AREA',(0,-0.4,1.6),10,(0.55,0.65,1.0),1.0); aim(fl,(0,-3.5,0.6))   # cold window light into the room
    light('AREA',(0,-2.8,2.42),5.0,(0.75,0.75,0.8),2.5)
    if outside=='face':
        scarecrow(M,(0.3,0.33,-0.33),0.0,post=False)
        l=light('AREA',(0.35,-0.5,1.1),6,(1,0.75,0.5),0.5); aim(l,(0.3,0.33,1.8))
    elif outside=='point':
        scarecrow(M,(0.3,0.33,-0.33),0.0,point=True,post=False)
        l=light('AREA',(0.35,-0.5,1.1),6,(1,0.75,0.5),0.5); aim(l,(0.3,0.33,1.8))
    elif outside=='away':
        scarecrow(M,(0.3,0.36,-0.33),math.pi,post=False)
        l=light('AREA',(0.35,-0.5,1.1),6,(1,0.75,0.5),0.5); aim(l,(0.3,0.33,1.8))
    if figure:
        S=M['shadow']; fx,fy=-2.3,-2.95
        def limb(p0,p1,r):
            p0=Vector(p0); p1=Vector(p1); dd=p1-p0
            bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=dd.length,location=(p0+p1)/2); o=bpy.context.object
            o.rotation_euler=dd.to_track_quat('Z','Y').to_euler(); o.data.materials.append(S)
            bpy.ops.mesh.primitive_uv_sphere_add(radius=r,location=p1); bpy.context.object.data.materials.append(S)
        # tall, thin, stooped under the low frame, head bent forward
        limb((fx,fy-0.1,0),(fx+0.02,fy-0.1,0.95),0.045); limb((fx,fy+0.1,0),(fx+0.03,fy+0.1,0.95),0.045)
        bpy.ops.mesh.primitive_cone_add(vertices=24,radius1=0.16,radius2=0.21,depth=0.85,location=(fx+0.06,fy,1.35),rotation=(0,math.radians(10),0)); o=bpy.context.object; o.scale=(0.6,1,1); o.data.materials.append(S)
        limb((fx+0.13,fy,1.75),(fx+0.24,fy,1.82),0.05)
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.12,location=(fx+0.31,fy,1.83)); o=bpy.context.object; o.scale=(1.1,0.85,1.15); o.data.materials.append(S)
        for s in (-1,1):
            limb((fx+0.1,fy+s*0.2,1.68),(fx+0.22,fy+s*0.24,1.1),0.035); limb((fx+0.22,fy+s*0.24,1.1),(fx+0.3,fy+s*0.22,0.55),0.03)
            for k in range(3): limb((fx+0.3,fy+s*0.22,0.55),(fx+0.33+k*0.01,fy+s*(0.19+k*0.03),0.38),0.009)
        l=light('SPOT',(0.4,-0.6,1.9),30,(0.6,0.7,1.0),0.4,spot=math.radians(35)); aim(l,(fx-0.3,fy,1.4))

def shot_window():
    for k,o in (('a',None),('b','face'),('c','point'),('d','away')):
        sc=reset(); M=M2(frost=True); kitchen(M,outside=o)
        cam((0.35,-2.7,1.58),(0.0,0.0,1.5),32)
        R('window_'+k,40)

def shot_cellar():
    for k in ('a','b'):
        sc=reset(); M=M2(); kitchen(M,door_open=(22 if k=='b' else 0))
        l=light('SPOT',(0.6,-1.6,2.3),45,(1,0.8,0.6),0.3,spot=math.radians(30)); aim(l,(-2.45,-2.95,1.0))
        cam((1.1,-1.0,1.45),(-2.5,-3.0,1.0),30)
        R('cellar_'+k,40)

def shot_behind(ks=('a','b')):
    for k in ks:
        sc=reset(); M=M2(); kitchen(M,door_open=70,figure=(k=='b'))
        cam((0.2,-0.85,1.62),(-2.4,-3.0,1.15),30)
        R('behind_'+k,40)

if __name__=='__main__':
    args=[a for a in sys.argv[1:] if not a.startswith('-')]
    F={'farm':shot_farm,'day':shot_day,'porch':shot_porch,'morning':shot_morning,'window':shot_window,'cellar':shot_cellar,'behind':shot_behind,'behind_b':lambda: shot_behind(('b',))}
    for a in args: F[a]()
