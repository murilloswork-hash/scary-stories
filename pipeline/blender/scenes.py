import os
import sys, json, time; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import *
OUT=os.environ.get('OUT',os.environ.get('WORK','/home/claude/work')+'/plates/')
os.makedirs(OUT,exist_ok=True)
FONT=os.environ.get('WORK','/home/claude/work')+'/fonts/HomemadeApple.ttf'
T0=time.time()
def R(name, samples=40):
    render(OUT+name+'.png', samples); print('RENDERED',name,round(time.time()-T0),flush=True)

def mats():
    M={}
    M['pine']=mat('pine',(0.010,0.018,0.012),0.85)
    M['ground']=mat('ground',(0.03,0.032,0.022),0.95,bump=0.4,bscale=2,noise_col=(0.012,0.012,0.009))
    M['gravel']=mat('gravel',(0.16,0.15,0.14),0.9,bump=0.8,bscale=40,noise_col=(0.05,0.05,0.05))
    M['water']=mat('water',(0.004,0.006,0.008),0.03,bump=0.03,bscale=0.6)
    M['logs']=mat('logs',(0.16,0.10,0.06),0.75,bump=0.35,wood=True,bscale=2.5)
    M['roof']=mat('roof',(0.04,0.04,0.045),0.7,bump=0.3,bscale=10)
    M['win']=mat('win',(1,0.6,0.3),0.5,emit=(1,0.55,0.22),estr=4)
    M['floor']=mat('floor',(0.22,0.13,0.07),0.45,bump=0.15,wood=True,bscale=6)
    M['wall']=mat('wall',(0.42,0.38,0.32),0.85,bump=0.08,bscale=6,noise_col=(0.33,0.30,0.26))
    M['door']=mat('door',(0.24,0.14,0.08),0.5,bump=0.12,bscale=6,noise_col=(0.17,0.10,0.055))
    M['trim']=mat('trim',(0.30,0.27,0.22),0.6,bump=0.05,bscale=10)
    M['brass']=mat('brass',(0.75,0.55,0.3),0.3,metal=1.0)
    M['glass']=mat('glass',(0.9,0.95,1.0),0.02,trans=1.0)
    M['dark']=mat('dark',(0.02,0.02,0.02),0.8)
    M['cloth']=mat('cloth',(0.06,0.06,0.07),0.95)
    M['paint_out']=mat('paint_out',(0.20,0.24,0.22),0.55,bump=0.2,bscale=14,noise_col=(0.14,0.17,0.155))
    try:
        from real import surface
        M['ground']=surface('dirt',(.050,.046,.034),rough=.95); M['gravel']=surface('gravel',(.16,.15,.14),rough=.9)
        M['logs']=surface('bark',(.17,.105,.062),rough=.85); M['floor']=surface('planks',(.20,.12,.066),rough=.5)
        M['wall']=surface('peeling',(.40,.36,.30),rough=.85); M['door']=surface('scratched',(.23,.135,.075),rough=.55,turn=90)
        M['trim']=surface('grain',(.29,.26,.21),rough=.6); M['paint_out']=surface('scratched',(.20,.24,.22),rough=.6,turn=90)
    except Exception as e: print('plain materials:',e)
    return M

# ---------------- exterior: cabin by the lake ----------------
def cabin_set(M, day=False):
    plane('lake',(0,0,0),(500,500),M['water'])
    bpy.ops.mesh.primitive_plane_add(location=(0,42,0.25)); g=bpy.context.object; g.scale=(220,26,1); g.data.materials.append(M['ground'])
    box('cab',(6,24,2.1),(10,7,4.2),M['logs'])
    bpy.ops.mesh.primitive_cone_add(vertices=4,radius1=7.4,depth=3.0,location=(6,24,5.7),rotation=(0,0,math.pi/4)); r=bpy.context.object; r.scale=(1.0,0.74,1); r.data.materials.append(M['roof'])
    box('chim',(8.6,25,6.2),(0.9,0.9,4),M['roof'])
    box('porch',(6,19.6,0.35),(10,1.8,0.12),M['logs'])
    for x in range(1,12,2): box('post',(x+0.5,18.8,1.3),(0.15,0.15,2.0),M['logs'])
    box('porchroof',(6,19.4,2.35),(10.4,2.4,0.12),M['roof'])
    box('door',(6,20.46,1.25),(1.0,0.08,2.0),M['door'])
    box('dock',(4,13.5,0.32),(1.6,12,0.12),M['logs'])
    for yy in (8,11,14,17):
        for xx in (3.3,4.7): box('pile',(xx,yy,0),(0.18,0.18,0.9),M['logs'])
    forest((-80,80,30,90),300,9,24,M['pine'],seed=2,avoid=lambda x,y: abs(x-6)<9 and y<34)
    forest((13,45,16,32),35,9,20,M['pine'],seed=3)
    forest((-45,-4,16,32),35,9,20,M['pine'],seed=4)
    if not day:
        for x in (3,9):
            box('w',(x,20.42,2.0),(1.2,0.06,1.3),M['win'])
            light('POINT',(x,21.6,2.0),90,(1,0.55,0.25),0.5)
        light('POINT',(6,19.2,2.1),25,(1,0.6,0.3),0.15)

def shot_cabin():
    sc=reset(); M=mats(); cabin_set(M)
    world(); skygrad([(0.0,(0.004,0.005,0.008)),(0.5,(0.010,0.014,0.024)),(0.56,(0.022,0.03,0.048)),(1.0,(0.006,0.008,0.016))],1.0)
    moon=light('SUN',(0,0,10),1.3,(0.65,0.75,1.0),0.01); moon.rotation_euler=(math.radians(62),0,math.radians(200))
    bpy.ops.mesh.primitive_uv_sphere_add(radius=3,location=(-40,220,48)); bpy.context.object.data.materials.append(mat('moon',(1,1,1),1,emit=(0.85,0.9,1),estr=6))
    cam((-5,-12,1.5),(4,24,3.2),30)
    R('cabin',40); render_depth(OUT+'cabin_z.png',150)

def shot_sold():
    sc=reset(); M=mats(); cabin_set(M, day=True)
    world(); skygrad([(0.0,(0.08,0.08,0.08)),(0.5,(0.35,0.36,0.37)),(1.0,(0.5,0.52,0.55))],1.0)
    s=light('SUN',(0,0,10),1.2,(0.95,0.93,0.9),0.5); s.rotation_euler=(math.radians(50),0,math.radians(150))
    # sold sign by the dock
    box('signpost',(-0.5,17.2,0.9),(0.08,0.08,1.6),M['logs'])
    box('sign',(-0.5,17.15,1.5),(1.0,0.04,0.6),mat('sign',(0.75,0.72,0.66),0.7))
    bpy.ops.object.text_add(location=(-0.5,17.12,1.5),rotation=(math.radians(90),0,0)); t=bpy.context.object
    t.data.body='SOLD'; t.data.align_x='CENTER'; t.data.align_y='CENTER'; t.data.size=0.32; t.data.extrude=0.005
    t.data.materials.append(mat('red',(0.5,0.04,0.03),0.5))
    cam((-5,-12,1.5),(4,24,3.2),30)
    R('sold',32); render_depth(OUT+'sold_z.png',150)

def shot_road():
    sc=reset(); M=mats()
    plane('g',(0,100,0),(300,300),M['ground']); plane('rd',(0,100,0.02),(5.2,300),M['gravel'])
    forest((-60,-6,2,200),700,10,26,M['pine'],seed=11)
    forest((6,60,2,200),700,10,26,M['pine'],seed=12)
    world(); skygrad([(0.0,(0.003,0.004,0.006)),(0.5,(0.012,0.016,0.026)),(0.6,(0.02,0.026,0.042)),(1.0,(0.005,0.007,0.014))],1.0)
    moon=light('SUN',(0,0,10),0.35,(0.65,0.75,1.0),0.01); moon.rotation_euler=(math.radians(60),0,math.radians(170))
    for x in (-0.75,0.75):
        l=light('SPOT',(x,-2,0.8),2500,(1,0.93,0.8),0.05,spot=math.radians(55)); aim(l,(x*1.5,40,0))
    cam((0.35,-3,1.3),(0.2,60,1.6),28)
    R('road',40); render_depth(OUT+'road_z.png',120)

def shot_dusk():
    sc=reset(); M=mats()
    plane('lake',(0,0,0),(600,600),M['water'])
    bpy.ops.mesh.primitive_plane_add(location=(0,230,0.3)); g=bpy.context.object; g.scale=(400,30,1); g.data.materials.append(M['ground'])
    forest((-300,300,205,260),500,14,30,M['pine'],seed=21)
    # porch railing foreground
    box('rail',(0,-0.2,0.95),(6,0.1,0.1),M['logs']); box('rail2',(0,-0.2,0.45),(6,0.1,0.08),M['logs'])
    for x in (-1.6,1.4): box('post',(x,-0.2,0.6),(0.14,0.14,1.4),M['logs'])
    box('deck',(0,-1.5,0.0),(6,3,0.1),M['logs'])
    cam((0.3,-2.4,1.35),(0,60,1.6),30)
    world(); skygrad([(0.0,(0.02,0.015,0.02)),(0.5,(0.9,0.38,0.12)),(0.54,(0.55,0.25,0.18)),(0.65,(0.18,0.12,0.2)),(1.0,(0.03,0.04,0.09))],1.0)
    s=light('SUN',(0,0,10),1.5,(1,0.55,0.25),0.02); s.rotation_euler=(math.radians(88),0,math.radians(180))
    R('dusk_a',32)
    w=sc.world.node_tree
    bpy.data.objects.remove(s)
    sc.world=bpy.data.worlds.new('W2'); sc.world.use_nodes=True
    skygrad([(0.0,(0.002,0.002,0.003)),(0.5,(0.02,0.025,0.04)),(0.6,(0.01,0.013,0.025)),(1.0,(0.002,0.003,0.006))],1.0)
    m=light('SUN',(0,0,10),0.15,(0.6,0.7,1),0.02); m.rotation_euler=(math.radians(70),0,math.radians(190))
    R('dusk_b',32)

# ---------------- interior: front door ----------------
def door_set(M, porch=False, feet=False, lamp=True, flash=False, outside_day=False):
    # floor + walls (wall at y=0, interior y<0)
    plane('floor',(0.3,-4,0),(7,9),M['floor'])
    plane('ceil',(0.3,-4,2.6),(7,9),M['wall'],rot=(math.pi,0,0))
    T=0.16
    box('wl',(-2.2,0,1.3),(2.6,T,2.6),M['wall'])          # left of door  x -3.5..-0.9?
    box('wm',(0.68,0,1.3),(0.36,T,2.6),M['wall'])         # between door and window x .5-.86
    box('wr',(2.85,0,1.3),(2.3,T,2.6),M['wall'])          # right of window x1.7..4
    box('wtop',(0.0,0,2.38),(1.0,T,0.44),M['wall'])        # above door
    box('wwtop',(1.28,0,2.33),(0.84,T,0.54),M['wall'])     # above window
    box('wwbot',(1.28,0,0.45),(0.84,T,0.9),M['wall'])      # below window
    box('sideL',(-1.5,-4,1.3),(0.1,9,2.6),M['wall']); box('sideR',(3.2,-4,1.3),(0.1,9,2.6),M['wall'])
    # door (gap 2.5cm under)
    D=box('door',(0,0,1.115),(0.98,0.05,2.13),M['door'])
    for (x,z,h) in ((-0.22,1.62,0.75),(0.22,1.62,0.75),(-0.22,0.6,0.95),(0.22,0.6,0.95)):
        box('panel',(x,-0.03,z),(0.34,0.02,h),M['door'])
        box('pf',(x,-0.04,z+h/2),(0.36,0.015,0.03),M['trim']); box('pf',(x,-0.04,z-h/2),(0.36,0.015,0.03),M['trim'])
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.03,location=(0.38,-0.07,1.0)); bpy.context.object.data.materials.append(M['brass'])
    box('rose',(0.38,-0.035,1.0),(0.06,0.02,0.06),M['brass'])
    bpy.ops.mesh.primitive_cylinder_add(radius=0.028,depth=0.03,location=(0.38,-0.045,1.32),rotation=(math.pi/2,0,0)); bpy.context.object.data.materials.append(M['brass'])
    box('thumb',(0.38,-0.065,1.32),(0.012,0.02,0.05),M['brass'])
    # trim
    box('trL',(-0.53,-0.09,1.1),(0.08,0.03,2.2),M['trim']); box('trR',(0.53,-0.09,1.1),(0.08,0.03,2.2),M['trim']); box('trT',(0,-0.09,2.2),(1.14,0.03,0.08),M['trim'])
    # window: glass + mullions + sill
    box('glass',(1.28,0,1.45),(0.82,0.01,1.18),M['glass'])
    box('mv',(1.28,-0.02,1.45),(0.03,0.03,1.18),M['trim']); box('mh',(1.28,-0.02,1.45),(0.82,0.03,0.03),M['trim'])
    box('sill',(1.28,-0.12,0.88),(1.0,0.12,0.04),M['trim'])
    # salt line
    salt=mat('salt',(0.85,0.85,0.82),0.6)
    box('salt',(1.28,-0.12,0.905),(0.8,0.03,0.008),salt)
    # interior props: small table + lamp, rug, coat hooks
    box('tbl',(-1.0,-0.45,0.4),(0.5,0.4,0.8),M['door'])
    if lamp:
        bpy.ops.mesh.primitive_cone_add(radius1=0.2,radius2=0.12,depth=0.25,location=(-1.0,-0.45,1.15),vertices=32); bpy.context.object.data.materials.append(mat('shade',(0.9,0.75,0.5),0.9,emit=(1,0.7,0.4),estr=0.35,trans=0))
        light('POINT',(-1.0,-0.45,1.08),40,(1,0.62,0.32),0.08)
    box('lampbase',(-1.0,-0.45,0.92),(0.06,0.06,0.25),M['brass'])
    plane('rug',(0.1,-1.0,0.005),(1.4,0.9),mat('rug',(0.18,0.05,0.04),0.95,bump=0.3,bscale=30,noise_col=(0.1,0.03,0.025)))
    for x in (-0.9,-0.7): bpy.ops.mesh.primitive_cylinder_add(radius=0.012,depth=0.08,location=(x-0.4,-0.12,1.75),rotation=(math.pi/2,0,0)); bpy.context.object.data.materials.append(M['brass'])
    box('coat',(-1.3,-0.18,1.35),(0.3,0.12,0.75),M['cloth'])
    # picture frames in hall
    for (y,z) in ((-2.0,1.6),(-3.6,1.5)):
        box('frame',(-1.44,y,z),(0.03,0.5,0.6),M['door']); box('pic',(-1.425,y,z),(0.01,0.42,0.52),mat('pic',(0.12,0.1,0.08),0.4))
    # outside: porch floor, posts, trees, moon
    plane('porch',(0.5,1.2,-0.02),(7,2.4),M['logs'])
    plane('yard',(0,20,-0.3),(120,36),M['ground'])
    forest((-30,30,6,40),90,8,18,M['pine'],seed=31)
    world(); skygrad([(0.0,(0.003,0.004,0.006)),(0.5,(0.015,0.02,0.032)),(1.0,(0.004,0.006,0.012))],1.0)
    if outside_day:
        pass
    else:
        mo=light('SUN',(0,0,10),0.25,(0.6,0.72,1.0),0.01); mo.rotation_euler=(math.radians(65),0,math.radians(160))
    fl=light('AREA',(1.28,0.7,1.5),25,(0.55,0.68,1.0),0.9); aim(fl,(0.9,-2,0.5))
    light('AREA',(0.6,-3.0,2.55),5 if lamp else 2,(0.9,0.85,0.8),3.0)
    if porch:
        light('POINT',(0.0,0.7,1.2),220,(1,0.65,0.35),0.1)
    if feet:
        for x in (-0.13,0.13):
            box('shoe',(x,0.32,0.05),(0.11,0.28,0.1),M['dark'])
            bpy.ops.mesh.primitive_cylinder_add(radius=0.06,depth=0.9,location=(x,0.38,0.5)); bpy.context.object.data.materials.append(M['dark'])
        bpy.ops.mesh.primitive_cylinder_add(radius=0.2,depth=0.8,location=(0,0.38,1.3)); bpy.context.object.scale=(1.2,0.7,1); bpy.context.object.data.materials.append(M['dark'])
    if flash:
        l=light('SPOT',(2.6,5.0,1.4),400,(0.95,0.95,1.0),0.03,spot=math.radians(18)); aim(l,(0.9,-2.5,0.9))

def shot_door2():
    sc=reset(); M=mats(); door_set(M)
    cam((0.45,-3.4,1.4),(0.55,0,1.15),30); R('door2_a',40)
    sc=reset(); M=mats(); door_set(M,flash=True)
    cam((0.45,-3.4,1.4),(0.55,0,1.15),30); R('door2_flash',40)
def shot_door3():
    sc=reset(); M=mats(); door_set(M,porch=True)
    cam((0.35,-2.7,1.15),(0.35,0,1.0),28); R('door3_a',40)
    sc=reset(); M=mats(); door_set(M,porch=True,feet=True)
    cam((0.35,-2.7,1.15),(0.35,0,1.0),28); R('door3_b',40)
def shot_hall():
    sc=reset(); M=mats(); door_set(M,porch=True,feet=True)
    cam((-0.55,-7.5,1.55),(0.15,0,0.85),30); R('hall_a',40)
    sc=reset(); M=mats(); door_set(M,porch=True,feet=True,lamp=False)
    cam((-0.55,-7.5,1.55),(0.15,0,0.85),30); R('hall_b',32)
def shot_door4():
    sc=reset(); M=mats(); door_set(M,porch=True,feet=True)
    cam((0.15,-1.35,1.25),(0.15,0,1.15),35,dof=1.35,fstop=4); R('door4',40)
def shot_salt():
    sc=reset(); M=mats(); door_set(M,porch=True,feet=False)
    bpy.data.objects.remove(bpy.data.objects['salt'])
    c=cam((1.05,-0.55,1.02),(1.3,0.0,0.97),32,dof=0.55,fstop=4)
    R('salt',40)
    # export screen coords of salt line (front edge, back edge) and glass rect
    xs=[0.9+i*0.76/20 for i in range(21)]
    back=project([(x,-0.075,0.905) for x in xs]); front=project([(x,-0.175,0.905) for x in xs])
    glass=project([(0.87,-0.01,0.86),(1.69,-0.01,0.86),(1.69,-0.01,2.04),(0.87,-0.01,2.04)])
    json.dump({'back':back,'front':front,'glass':glass},open(OUT+'salt.json','w'))

# ---------------- card on table ----------------
def shot_card():
    sc=reset(); M=mats()
    plane('table',(0,0,0),(3,2),mat('tabletop',(0.25,0.14,0.07),0.35,bump=0.1,wood=True,bscale=3))
    paper=mat('paper',(0.78,0.72,0.58),0.8,bump=0.05,bscale=30,noise_col=(0.66,0.6,0.47))
    c=box('card',(0,0,0.002),(0.20,0.13,0.0015),paper,rot=(0,0,math.radians(-6)))
    lines=os.environ.get("CARD_LINES","Lock the doors at dusk.|If someone knocks after dark,|count the knocks.|Never open for three.").split("|")[:4]
    ink=mat('ink',(0.03,0.03,0.06),0.4)
    fnt=bpy.data.fonts.load(FONT)
    for i,txt in enumerate(lines):
        bpy.ops.object.text_add(location=(0,0,0.0032)); t=bpy.context.object
        t.data.body=txt; t.data.font=fnt; t.data.size=0.0115 if i<len(lines)-1 else 0.0135; t.data.align_x='CENTER'
        t.data.materials.append(ink)
        a=math.radians(-6); y=0.038-i*0.026-(0.006 if i==len(lines)-1 else 0)
        t.location=(-y*math.sin(a)*-1+0.0, y*math.cos(a), 0.0032); t.rotation_euler=(0,0,a)
        t.location=(0- y*math.sin(a), y*math.cos(a), 0.0032)
    # envelope underneath
    box('env',(0.05,0.03,0.0008),(0.24,0.16,0.001),mat('envp',(0.62,0.56,0.44),0.85),rot=(0,0,math.radians(12)))
    # reading glasses
    for x in (-0.03,0.03):
        bpy.ops.mesh.primitive_torus_add(major_radius=0.022,minor_radius=0.0018,location=(0.17+x,-0.07,0.004)); bpy.context.object.data.materials.append(M['dark'])
    box('bridge',(0.17,-0.07,0.004),(0.016,0.003,0.003),M['dark'])
    # keys
    bpy.ops.mesh.primitive_torus_add(major_radius=0.012,minor_radius=0.0015,location=(-0.16,0.06,0.002)); bpy.context.object.data.materials.append(M['brass'])
    box('key',(-0.13,0.075,0.002),(0.05,0.008,0.002),M['brass'],rot=(0,0,0.5))
    world((0.002,0.002,0.003))
    l=light('SPOT',(-0.6,0.5,0.7),40,(1,0.68,0.4),0.15,spot=math.radians(50)); aim(l,(0,0,0))
    light('AREA',(0.6,-0.4,0.5),1.5,(0.5,0.6,0.9),0.5)
    cam((0.0,-0.28,0.24),(0,0.0,0.0),50,dof=0.37,fstop=2.8)
    R('card',48)

# ---------------- kitchen floor ----------------
def shot_kitchen():
    for k in ('a','b'):
        sc=reset(); M=mats()
        plane('floor',(0,-2,0),(6,6),mat('tile',(0.3,0.29,0.26),0.5,bump=0.2,bscale=4,noise_col=(0.2,0.19,0.17)))
        box('backwall',(0,0.3,1.3),(6,0.1,2.6),M['wall'])
        box('lower',(0,0,0.45),(3.2,0.6,0.9),M['door'])
        for x in (-1.2,-0.4,0.4,1.2):
            box('cdoor',(x,-0.31,0.48),(0.72,0.02,0.72),M['door']); bpy.ops.mesh.primitive_cylinder_add(radius=0.008,depth=0.12,location=(x+0.28,-0.34,0.6)); bpy.context.object.data.materials.append(M['brass'])
        box('counter',(0,-0.02,0.92),(3.3,0.66,0.04),mat('ctop',(0.5,0.48,0.45),0.4,bump=0.1,bscale=8))
        box('upper',(-1.0,0.12,2.0),(1.4,0.35,0.8),M['door'])
        # window over sink
        box('wframe',(0.9,0.26,1.65),(1.0,0.06,0.9),M['trim']); box('wglass',(0.9,0.25,1.65),(0.88,0.02,0.78),mat('wg',(0.3,0.35,0.45) if k=='a' else (0.55,0.62,0.72),0.1,emit=((0.12,0.16,0.3) if k=='a' else (0.5,0.58,0.72)),estr=(2.0 if k=='a' else 2.5)))
        box('mull',(0.9,0.23,1.65),(0.03,0.03,0.78),M['trim'])
        box('chair',(-2.2,-1.2,0.45),(0.45,0.45,0.05),M['door'])
        world((0.001,0.001,0.002) if k=='a' else (0.02,0.025,0.035))
        if k=='a': l=light('AREA',(0.9,0.1,1.65),14,(0.5,0.6,1.0),0.8); aim(l,(-1,-3,0)); light('AREA',(-1,-3,2.5),1.5,(0.6,0.65,0.8),3)
        else:
            l=light('AREA',(0.9,0.9,1.7),60,(0.75,0.82,1.0),0.9,rot=(math.radians(-80),0,0)); l2=light('AREA',(0,-3,2.4),8,(0.7,0.75,0.85),3)
        cam((-1.9,-3.2,0.35),(0.4,0,0.8),24)
        R('kitchen_'+k,40)

# ---------------- knuckle marks, outside, dawn ----------------
def shot_marks():
    for k in ('a','b'):
        sc=reset(); M=mats()
        box('door',(0,0,1.09),(0.98,0.05,2.13),M['paint_out'])
        for (x,z,h) in ((-0.22,1.62,0.75),(0.22,1.62,0.75),(-0.22,0.6,0.95),(0.22,0.6,0.95)):
            box('panel',(x,0.03,z),(0.34,0.02,h),M['paint_out'])
        box('wall',(0,0.06,1.3),(5,0.05,2.6),M['logs'])
        box('trL',(-0.53,-0.02,1.1),(0.08,0.06,2.2),M['trim']); box('trR',(0.53,-0.02,1.1),(0.08,0.06,2.2),M['trim'])
        plane('porch',(0,-1.5,0),(5,3),M['logs'])
        # flip: camera outside at y<0 here (outside face is -y)
        if k=='b':
            dent=mat('dent',(0.07,0.075,0.07),0.95,bump=0.6,bscale=200)
            for i,(x,z) in enumerate(((-0.2,1.63),(-0.13,1.61),(-0.06,1.635))):
                bpy.ops.mesh.primitive_uv_sphere_add(radius=0.011,location=(x,-0.026,z)); o=bpy.context.object; o.scale=(1.0,0.2,0.85); o.data.materials.append(dent)
        world((0.02,0.025,0.035))
        l=light('AREA',(-1.5,-3,2.5),80,(0.7,0.78,0.95),2.0); aim(l,(0,0,1.4))
        s=light('SUN',(0,0,5),0.6,(0.8,0.85,1),0.3); s.rotation_euler=(math.radians(75),0,math.radians(-30))
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.03,location=(0.38,-0.07,1.0)); bpy.context.object.data.materials.append(M['brass'])
        cam((0.05,-1.55,1.45),(-0.08,0,1.4),35,dof=1.55,fstop=5)
        R('marks_'+k,40)

if __name__=='__main__':
    shot=sys.argv[sys.argv.index('--')+1] if '--' in sys.argv else sys.argv[-1]
    {'cabin':shot_cabin,'sold':shot_sold,'road':shot_road,'dusk':shot_dusk,'door2':shot_door2,'door3':shot_door3,'hall':shot_hall,
 'door4':shot_door4,'salt':shot_salt,'card':shot_card,'kitchen':shot_kitchen,'marks':shot_marks}[shot]()
