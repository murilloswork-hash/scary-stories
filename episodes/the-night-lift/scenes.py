# The Night Lift - new plates (ski hill at night, double chairlift, bottom terminal, operator hut)
# Usage: PCT=33 SAMP=8 python3 episodes/the-night-lift/scenes.py resort line ramp hut stopped tracks
import os, sys, math, random
HERE=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE,'..','..','pipeline','blender'))
from lib import *
from scenes import mats
WORK=os.environ.get('WORK','/home/claude/work')
OUT=os.environ.get('OUT',WORK+'/plates/'); os.makedirs(OUT,exist_ok=True)
SLUG='the-night-lift_'
def R(name, samples=40):
    render(OUT+SLUG+name+'.png', samples); print('RENDERED',name,flush=True)
def Z(name, far):
    render_depth(OUT+SLUG+name+'_z.png', far)

def text(body, loc, size, m, rot=(math.pi/2,0,0), extrude=0.003):
    bpy.ops.object.text_add(location=loc, rotation=rot); t=bpy.context.object; t.data.body=body; t.data.size=size
    t.data.align_x='CENTER'; t.data.align_y='CENTER'; t.data.extrude=extrude; t.data.materials.append(m); return t

def M3():
    M=mats()
    M['snow']=mat('snow',(0.72,0.75,0.80),0.75,bump=0.25,bscale=2.5,noise_col=(0.60,0.63,0.69))
    M['pine']=mat('spine',(0.012,0.022,0.016),0.85)
    M['steel']=mat('steel',(0.20,0.21,0.22),0.45,metal=0.7)
    M['paint']=mat('liftpaint',(0.30,0.32,0.30),0.55)
    M['cable']=mat('cable',(0.05,0.05,0.05),0.5,metal=0.6)
    M['seat']=mat('seat',(0.10,0.16,0.28),0.55)
    M['hutwood']=mat('hutwood',(0.30,0.17,0.09),0.8,wood=True,bscale=3)
    M['hutin']=mat('hutin',(0.42,0.33,0.22),0.85,wood=True,bscale=4)
    M['lamp']=mat('lamp',(1,0.8,0.5),0.4,emit=(1,0.72,0.42),estr=14)
    M['winlit']=mat('hwin',(1,0.7,0.4),0.5,emit=(1,0.62,0.32),estr=3.5)
    M['canvas']=mat('canvas',(0.33,0.27,0.17),0.95,bump=0.2,bscale=30,noise_col=(0.24,0.19,0.12))
    M['trous']=mat('trous',(0.06,0.06,0.07),0.9)
    M['boot']=mat('boot',(0.05,0.035,0.025),0.7)
    M['skin']=mat('skin',(0.46,0.47,0.47),0.7,bump=0.1,bscale=40,noise_col=(0.28,0.29,0.29))
    M['eye']=mat('eye',(0.004,0.004,0.004),0.3)
    M['cap']=mat('cap',(0.07,0.065,0.06),0.95)
    M['redcoat']=mat('redcoat',(0.55,0.03,0.02),0.7)
    M['hair']=mat('hair',(0.10,0.07,0.05),0.9)
    M['print']=mat('print',(0.42,0.46,0.54),0.95)
    return M

# ---------------- terrain ----------------
def f(y):
    if y<8: return 0.0
    if y<48: return 0.38*(y-8)**2/80
    return 0.38*(y-28)
def terrain(M):
    bpy.ops.mesh.primitive_grid_add(x_subdivisions=90,y_subdivisions=260,size=1,location=(0,0,0)); g=bpy.context.object
    for v in g.data.vertices:
        x=v.co.x*400; y=v.co.y*700+200
        v.co.x=x; v.co.y=y; v.co.z=f(y)+(0.6*math.sin(x*0.07)*math.sin(y*0.05) if abs(x)>10 else 0)
    g.data.materials.append(M['snow'])
    bpy.ops.object.shade_smooth()
def trees(M, n=700, seed=7, area=(-160,160,-60,420)):
    r=random.Random(seed); ps=protos(M['pine'])
    for i in range(n):
        x=r.uniform(area[0],area[1]); y=r.uniform(area[2],area[3])
        if abs(x)<16 and y>-6: continue                 # lift corridor
        if y<14 and -45<x<35: continue                   # base area and parking
        o=bpy.data.objects.new('tree',ps[r.randrange(len(ps))]); bpy.context.collection.objects.link(o)
        s=r.uniform(9,20)/10; o.scale=(s*r.uniform(.85,1.15),s*r.uniform(.85,1.15),s)
        o.location=(x,y,f(y)+(0.6*math.sin(x*0.07)*math.sin(y*0.05))); o.rotation_euler=(0,0,r.uniform(0,6.3))

# ---------------- the lift ----------------
WH=(0.0,0.0,3.6); WR=1.9           # bull wheel centre, radius
TOWERS=[22,50,85,125,170,220,275,335,400]
def cyl(r,p0,p1,m,verts=12):
    p0=Vector(p0); p1=Vector(p1); d=p1-p0
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts,radius=r,depth=d.length,location=(p0+p1)/2); o=bpy.context.object
    o.rotation_euler=d.to_track_quat('Z','Y').to_euler(); o.data.materials.append(m); return o
def line_pts(x):
    return [Vector((x,0.0,WH[2]))]+[Vector((x,y,f(y)+8.0)) for y in TOWERS]
def along(pts, s):
    """point at arc length s along polyline"""
    for a,b in zip(pts,pts[1:]):
        L=(b-a).length
        if s<=L: return a+(b-a)*(s/L)
        s-=L
    return pts[-1]
def tower_lamps(M, lit_n=4):
    for i,y in enumerate(TOWERS):
        z=f(y)
        cyl(0.28,(0,y,z-0.5),(0,y,z+8.4),M['paint'],verts=10)
        box('xarm',(0,y,z+8.4),(5.4,0.35,0.3),M['paint'])
        for x in (-WR,WR):
            box('sheave',(x,y,z+8.1),(0.25,2.6,0.35),M['steel'])
            for k in (-0.9,0,0.9):
                bpy.ops.mesh.primitive_cylinder_add(radius=0.22,depth=0.12,location=(x,y+k,z+8.05),rotation=(0,math.pi/2,0)); bpy.context.object.data.materials.append(M['steel'])
        if i<lit_n:
            box('tlamp',(0.6,y-0.3,z+7.6),(0.25,0.2,0.18),M['lamp'])
            light('POINT',(0.6,y-0.6,z+7.3),220 if i==0 else 160,(1,0.7,0.42),0.2)
def terminal(M, lamps=True):
    c=WH
    # bull wheel (horizontal) + frame
    bpy.ops.mesh.primitive_torus_add(major_radius=WR,minor_radius=0.09,location=c); bpy.context.object.data.materials.append(M['steel'])
    for a in range(0,360,45):
        p=Vector((math.cos(math.radians(a))*WR,math.sin(math.radians(a))*WR,0))
        cyl(0.04,c,Vector(c)+p,M['steel'],verts=6)
    box('hub',(0,0,c[2]+0.2),(0.8,0.8,0.6),M['paint'])
    box('beam',(0,3.2,c[2]+0.75),(0.7,7.0,0.7),M['paint'])
    box('motor',(0,6.0,c[2]+1.0),(2.6,2.4,1.8),M['paint'])
    for (x,y) in ((-1.0,5.6),(1.0,5.6),(0,1.0)):
        cyl(0.2,(x,y,0),(x,y,c[2]+0.6),M['paint'],verts=10)
    box('roofshade',(0,4.6,c[2]+2.3),(4.2,6.0,0.15),M['steel'])
    # ramp: packed snow + wooden edging boards
    box('ramp',(0,-0.2,0.03),(6.5,6.0,0.06),M['snow'])
    for x in (-3.25,3.25): box('rampedge',(x,-0.2,0.04),(0.1,6.0,0.08),M['steel'])
    # maze fences + a sign
    for x in (-5.0,5.0):
        for y in range(-10,-2,2): cyl(0.03,(x*0.8,y,0),(x*0.8,y,1.0),M['steel'],verts=6)
    box('signb',(3.6,-3.6,2.0),(1.6,0.06,0.6),mat('signw',(0.75,0.74,0.7),0.6))
    text('KEEP TIPS UP',(3.6,-3.64,2.0),0.2,mat('signt',(0.05,0.08,0.25),0.6))
    cyl(0.04,(3.6,-3.6,0),(3.6,-3.6,1.7),M['steel'],verts=6)
    if lamps:
        box('termlamp',(0,-1.0,c[2]+2.15),(0.3,0.3,0.15),M['lamp'])
        light('POINT',(0,-1.0,c[2]+1.9),350,(1,0.72,0.45),0.25)
def cables(M):
    for x in (-WR,WR):
        P=line_pts(x)
        for a,b in zip(P,P[1:]): cyl(0.025,a,b,M['cable'],verts=6)
    # half loop around the wheel
    pts=[Vector((WR*math.cos(math.radians(a)),WR*math.sin(math.radians(a)),WH[2])) for a in range(180,361,15)]
    for a,b in zip(pts,pts[1:]): cyl(0.025,a,b,M['cable'],verts=6)

def chair(M, grip, rider=None, yaw=0.0, swing=0.0, bar_down=False):
    """grip on cable; chair hangs below, seat faces -y (down the hill) when yaw=0."""
    objs=[]
    def add(o): objs.append(o); return o
    g=Vector(grip)
    add(box('grip',(0,0,0),(0.18,0.35,0.2),M['steel']))
    add(cyl(0.035,(0,0,0),(0,0.12,-2.35),M['steel'],verts=8))
    add(cyl(0.035,(-0.62,0.12,-2.35),(0.62,0.12,-2.35),M['steel'],verts=8))
    for x in (-0.62,0.62):
        add(cyl(0.03,(x,0.12,-2.35),(x,0.12,-2.95),M['steel'],verts=8))
        add(cyl(0.03,(x,0.12,-2.95),(x,-0.42,-3.0),M['steel'],verts=8))
    add(box('seat',(0,-0.15,-3.0),(1.3,0.55,0.07),M['seat']))
    add(box('back',(0,0.14,-2.65),(1.3,0.06,0.6),M['seat'],rot=(-0.12,0,0)))
    if bar_down:
        add(cyl(0.025,(-0.62,0.12,-2.35),(-0.62,-0.45,-2.5),M['steel'],verts=6)); add(cyl(0.025,(-0.62,-0.45,-2.5),(0.62,-0.45,-2.5),M['steel'],verts=6))
        add(cyl(0.025,(0.62,0.12,-2.35),(0.62,-0.45,-2.5),M['steel'],verts=6))
    else:
        add(cyl(0.025,(-0.62,0.12,-2.35),(-0.62,0.25,-1.75),M['steel'],verts=6)); add(cyl(0.025,(-0.62,0.25,-1.75),(0.62,0.25,-1.75),M['steel'],verts=6))
    if rider:
        for o in person(M, **rider): add(o)
    bpy.ops.object.empty_add(location=(0,0,0)); e=bpy.context.object
    for o in objs:
        if o.parent is None: o.parent=e
    e.location=g; e.rotation_euler=(swing,0,yaw)
    return e

def person(M, pose='sit', coat='canvas', head_up=0.0, head_turn=0.0, hunch=0.35, loc=(0,0,0), face=True):
    """Seated on a chair (seat top at z=-2.97 local) or standing at loc. Faces -y."""
    objs=[]
    def add(o): objs.append(o); return o
    C=M['canvas'] if coat=='canvas' else M['redcoat']
    SK=M['skin'] if coat=='canvas' else mat('wskin',(0.62,0.45,0.37),0.6)   # she is still alive: warm skin, small eyes
    ER=0.033 if coat=='canvas' else 0.016
    if pose=='sit':
        hip=Vector((0.0,-0.05,-2.78))
        for s in (-1,1):
            k=Vector((s*0.16,-0.52,-2.82)); a=Vector((s*0.17,-0.58,-3.42))
            add(cyl(0.085,hip+Vector((s*0.15,0,0)),k,M['trous'])); add(cyl(0.07,k,a,M['trous']))
            add(box('boot',a+Vector((0,-0.08,-0.06)),(0.13,0.30,0.12),M['boot']))
    else:
        hip=Vector(loc)+Vector((0,0,0.95))
        for s in (-1,1):
            add(cyl(0.085,hip+Vector((s*0.13,0,0)),Vector(loc)+Vector((s*0.14,0,0.12)),M['trous']))
            add(box('boot',Vector(loc)+Vector((s*0.14,-0.06,0.06)),(0.13,0.30,0.12),M['boot']))
    # torso leaning forward (hunch)
    top=hip+Vector((0,-math.sin(hunch)*0.62,math.cos(hunch)*0.62))
    bpy.ops.mesh.primitive_cone_add(vertices=20,radius1=0.24,radius2=0.21,depth=0.66,location=(hip+top)/2); o=bpy.context.object
    o.rotation_euler=(top-hip).to_track_quat('Z','Y').to_euler(); o.scale=(1,0.72,1); o.data.materials.append(C); add(o)
    if coat=='canvas':
        for i in range(4):
            p=hip+(top-hip)*(0.2+i*0.2)+Vector((0,-0.17,0)); bpy.ops.mesh.primitive_uv_sphere_add(radius=0.018,location=p); bpy.context.object.data.materials.append(M['boot']); add(bpy.context.object)
    else:
        p=top+Vector((-0.11,-0.16,-0.18)); bpy.ops.mesh.primitive_plane_add(size=0.12,location=p,rotation=(math.pi/2-hunch,0,0)); bpy.context.object.data.materials.append(mat('patch',(0.85,0.82,0.75),0.7)); add(bpy.context.object)
    # arms
    for s in (-1,1):
        sh=top+Vector((s*0.24,0,-0.06))
        if pose=='sit': el=sh+Vector((s*0.06,-0.22,-0.3)); hd=el+Vector((-s*0.06,-0.3,-0.05))
        else: el=sh+Vector((s*0.05,-0.05,-0.34)); hd=el+Vector((0,-0.05,-0.32))
        add(cyl(0.07,sh,el,C)); add(cyl(0.06,el,hd,C))
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.055,location=hd); bpy.context.object.data.materials.append(SK); add(bpy.context.object)
    # head
    neck=top+Vector((0,-0.03,0.07))
    hc=neck+Vector((0,-0.05-0.08*(1-head_up),0.13-0.06*(1-head_up)))
    add(cyl(0.065,top+Vector((0,0,-0.05)),hc+Vector((0,0.01,-0.06)),SK))
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.1,location=top+Vector((0,0.0,-0.02))); o=bpy.context.object; o.scale=(2.6,1.5,0.9); o.data.materials.append(C); add(o)   # rounded shoulders/collar
    hd=[]
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.115,location=hc,segments=24,ring_count=12); o=bpy.context.object; o.scale=(0.92,1.0,1.15); o.data.materials.append(SK); hd.append(o)
    if face:
        for s in (-1,1):
            bpy.ops.mesh.primitive_uv_sphere_add(radius=ER,location=hc+Vector((s*0.043,-0.098,0.02))); e=bpy.context.object; e.scale=(1,0.5,0.8); e.data.materials.append(M['eye']); hd.append(e)
        box('mouth',hc+Vector((0,-0.104,-0.055)),(0.05,0.01,0.008),M['eye']); hd.append(bpy.context.object)
    if coat=='canvas':
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.122,location=hc+Vector((0,0.01,0.04))); o=bpy.context.object; o.scale=(0.95,1.02,0.9)
        # keep only the top half as a knit cap
        import bmesh; bm=bmesh.new(); bm.from_mesh(o.data)
        bmesh.ops.delete(bm,geom=[v for v in bm.verts if v.co.z<-0.01],context='VERTS'); bm.to_mesh(o.data); bm.free()
        o.data.materials.append(M['cap']); hd.append(o)
    else:
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.125,location=hc+Vector((0,0.03,0.02))); o=bpy.context.object; o.scale=(1.0,1.0,1.05)
        import bmesh; bm=bmesh.new(); bm.from_mesh(o.data)
        bmesh.ops.delete(bm,geom=[v for v in bm.verts if v.co.y<-0.03 and v.co.z<0.06],context='VERTS'); bm.to_mesh(o.data); bm.free()
        o.data.materials.append(M['hair']); hd.append(o)
    bpy.ops.object.empty_add(location=neck); he=bpy.context.object
    for o in hd: o.parent=he; o.matrix_parent_inverse=he.matrix_world.inverted()
    he.rotation_euler=(0,0,head_turn); add(he)
    return objs

def chairs_on_line(M, x, spacing=14.0, start=3.0, n=40, riders={}, skip=()):
    P=line_pts(x); out=[]
    for i in range(n):
        if i in skip: continue
        s=start+i*spacing; g=along(P,s); out.append(chair(M,g,rider=riders.get(i),yaw=0.0 if x<0 else math.pi))
    return out

# ---------------- the operator hut (x -8..-5, y -4..0) ----------------
HX0,HX1,HY0,HY1,HH=-8.2,-5.2,-4.2,-0.6,2.6
def hut(M, lit=True, door_open=False):
    T=0.12; W=M['hutin']; O=M['hutwood']
    plane('hfloor',((HX0+HX1)/2,(HY0+HY1)/2,0.15),(HX1-HX0,HY1-HY0),mat('hfl',(0.20,0.14,0.09),0.6,wood=True,bscale=5))
    box('hroof',((HX0+HX1)/2,(HY0+HY1)/2,HH+0.1),(HX1-HX0+0.8,HY1-HY0+0.8,0.2),M['roof'])
    box('hroofsnow',((HX0+HX1)/2,(HY0+HY1)/2,HH+0.26),(HX1-HX0+0.85,HY1-HY0+0.85,0.14),M['snow'])
    # east wall (faces the lift) with a wide window z 1.0..2.1, y -3.6..-1.2
    wy0,wy1,wz0,wz1=-3.7,-1.1,1.0,2.15
    box('ew_s',(HX1,(HY0+wy0)/2,HH/2),(T,wy0-HY0,HH),O); box('ew_n',(HX1,(wy1+HY1)/2,HH/2),(T,HY1-wy1,HH),O)
    box('ew_b',(HX1,(wy0+wy1)/2,wz0/2),(T,wy1-wy0,wz0),O); box('ew_t',(HX1,(wy0+wy1)/2,(wz1+HH)/2),(T,wy1-wy0,HH-wz1),O)
    for (y,z,sy,sz) in ((wy0,(wz0+wz1)/2,0.07,wz1-wz0),(wy1,(wz0+wz1)/2,0.07,wz1-wz0),((wy0+wy1)/2,(wz0+wz1)/2,0.05,wz1-wz0),((wy0+wy1)/2,wz0,wy1-wy0,0.07),((wy0+wy1)/2,wz1,wy1-wy0,0.07)):
        box('wfr',(HX1-0.03,y,z),(0.08,sy,sz),M['trim'])
    # south + west walls (solid)
    box('sw',((HX0+HX1)/2,HY0,HH/2),(HX1-HX0,T,HH),O); box('ww',(HX0,(HY0+HY1)/2,HH/2),(T,HY1-HY0,HH),O)
    # north wall with door (x -7.4..-6.5)
    dx0,dx1=-7.4,-6.5
    box('nw_w',((HX0+dx0)/2,HY1,HH/2),(dx0-HX0,T,HH),O); box('nw_e',((dx1+HX1)/2,HY1,HH/2),(HX1-dx1,T,HH),O); box('nw_t',((dx0+dx1)/2,HY1,(2.15+HH)/2),(dx1-dx0,T,HH-2.15),O)
    bpy.ops.object.empty_add(location=(dx0,HY1,0)); hg=bpy.context.object
    d=box('hdoor',((dx0+dx1)/2,HY1,1.12),(dx1-dx0,0.06,2.0),M['door']); d.parent=hg; d.matrix_parent_inverse=hg.matrix_world.inverted()
    hg.rotation_euler=(0,0,math.radians(-75 if door_open else 0))
    # interior: counter under the window, control panel, radio, card, lamp, heater
    box('counter',(HX1-0.35,(wy0+wy1)/2,0.95),(0.6,2.8,0.06),W)
    box('cab',(HX1-0.35,(wy0+wy1)/2,0.5),(0.55,2.7,0.85),M['door'])
    box('panel',(HX1-0.33,-2.75,1.06),(0.45,0.9,0.16),M['steel'],rot=(0,math.radians(-14),0))
    bpy.ops.mesh.primitive_cylinder_add(radius=0.075,depth=0.06,location=(HX1-0.33,-2.5,1.16)); bpy.context.object.data.materials.append(mat('redbtn',(0.6,0.02,0.02),0.35,emit=(1,0.05,0.03) if lit else None,estr=1.2 if lit else 0))
    text('STOP',(HX1-0.18,-2.5,1.06),0.05,mat('stxt',(0.85,0.85,0.8),0.6),rot=(math.pi/2,0,math.pi/2))
    for k,y in enumerate((-2.85,-2.95,-3.05)):
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.018,location=(HX1-0.33,y,1.16))
        bpy.context.object.data.materials.append(mat('pl%d'%k,(0.1,0.6,0.1) if k<2 else (0.7,0.5,0.1),0.3,emit=((0.2,1,0.2) if k<2 else (1,0.7,0.1)) if lit else None,estr=4 if lit else 0))
    box('radio',(HX1-0.4,-1.65,1.08),(0.25,0.35,0.2),M['dark']); cyl(0.008,(HX1-0.4,-1.55,1.18),(HX1-0.4,-1.55,1.45),M['dark'],verts=5)
    bpy.ops.mesh.primitive_cylinder_add(radius=0.045,depth=0.26,location=(HX1-0.45,-1.95,1.11)); bpy.context.object.data.materials.append(mat('thermos',(0.1,0.25,0.15),0.4))
    box('card',(HX1-0.07,-2.4,2.27),(0.01,0.42,0.28),mat('cardp',(0.85,0.82,0.72),0.8))
    for i in range(4): box('cl',(HX1-0.075,-2.4+0.03*((i*7)%3-1),2.34-i*0.05),(0.004,0.3-0.04*(i%2),0.008),M['dark'])
    box('tape',(HX1-0.08,-2.4,2.42),(0.005,0.1,0.04),mat('tapec',(0.8,0.78,0.6),0.6))
    box('stool',(HX1-1.1,-2.4,0.6),(0.4,0.4,0.06),M['door']); cyl(0.03,(HX1-1.1,-2.4,0.15),(HX1-1.1,-2.4,0.6),M['steel'],verts=6)
    box('heater',(HX0+0.25,-3.6,0.45),(0.3,0.6,0.5),M['steel'])
    box('hcoil',(HX0+0.41,-3.6,0.5),(0.01,0.45,0.3),mat('coil',(1,0.3,0.1),0.4,emit=(1,0.25,0.05),estr=5 if lit else 0))
    box('hook',(HX0+0.08,-1.4,1.8),(0.04,0.04,0.12),M['steel'])
    bpy.ops.mesh.primitive_cone_add(radius1=0.14,radius2=0.06,depth=0.16,location=(HX1-0.4,-3.45,1.45)); bpy.context.object.data.materials.append(M['steel'])
    cyl(0.012,(HX1-0.4,-3.45,0.98),(HX1-0.4,-3.45,1.4),M['steel'],verts=6)
    if lit:
        light('SPOT',(HX1-0.4,-3.45,1.38),40,(1,0.75,0.45),0.05,spot=math.radians(110)).rotation_euler=(0,0,0)
        light('POINT',((HX0+HX1)/2,-2.4,2.3),18,(1,0.72,0.45),0.4)
        light('POINT',(HX0+0.6,-3.6,0.6),6,(1,0.35,0.1),0.2)
        # window glow outside
        l=light('AREA',(HX1+0.3,(wy0+wy1)/2,1.6),40,(1,0.7,0.4),2.0); l.rotation_euler=(0,math.radians(90),0)
    else:
        light('POINT',(HX0+0.6,-3.6,0.6),1.2,(1,0.35,0.1),0.2)

def night(moon=0.55):
    world(); skygrad([(0.0,(0.004,0.005,0.008)),(0.5,(0.018,0.024,0.045)),(0.58,(0.010,0.014,0.030)),(1.0,(0.003,0.004,0.010))],1.0)
    mo=light('SUN',(0,0,10),moon,(0.62,0.72,1.0),0.03); mo.rotation_euler=(math.radians(55),0,math.radians(-140))
    return mo
def dusk():
    world(); skygrad([(0.0,(0.02,0.02,0.03)),(0.5,(0.30,0.22,0.30)),(0.53,(0.12,0.12,0.24)),(0.62,(0.04,0.05,0.12)),(1.0,(0.01,0.012,0.03))],1.0)
    s=light('SUN',(0,0,10),0.35,(0.55,0.6,1.0),0.2); s.rotation_euler=(math.radians(60),0,math.radians(-150))
def dawn():
    world(); skygrad([(0.0,(0.10,0.10,0.12)),(0.5,(0.55,0.50,0.52)),(0.56,(0.40,0.42,0.52)),(1.0,(0.18,0.22,0.34))],1.0)
    s=light('SUN',(0,0,10),1.0,(1.0,0.85,0.75),0.3); s.rotation_euler=(math.radians(78),0,math.radians(-60))

def base(M, lit=True, lamps_n=4, termlamps=True):
    terrain(M); trees(M); tower_lamps(M, lamps_n if lit else 0); terminal(M, termlamps); cables(M)

# ---------------- shots ----------------
def shot_resort():
    sc=reset(); M=M3(); base(M,True,5); hut(M,True); dusk()
    chairs_on_line(M,-WR,n=30); chairs_on_line(M,WR,start=10,n=30)
    # lodge
    box('lodge',(-30,-14,3),(16,9,6),M['hutwood']);
    for s in (-1,1): box('lroof',(-30,-14+s*2.4,6.9),(17,5.6,0.25),M['roof'],rot=(s*math.radians(-38),0,0))
    for x in (-35,-31,-27,-23):
        box('lw',(x,-18.56,2.2),(1.6,0.06,1.3),M['winlit']); light('POINT',(x,-19.5,2.2),40,(1,0.6,0.3),0.4)
    cam((-15,-38,2.0),(0.5,40,12),30)
    R('resort',40); Z('resort',220)

def shot_line(k='a'):
    sc=reset(); M=M3(); base(M,True,5); hut(M,True); night(0.5)
    riders={}
    if k=='b': riders={3:dict(pose='sit',coat='canvas',hunch=0.55,head_up=0.0)}
    if k=='c': riders={3:dict(pose='sit',coat='red',hunch=0.1,head_up=1.0)}
    chairs_on_line(M,-WR,n=32,riders=riders); chairs_on_line(M,WR,start=10,n=30)
    if k in('b','c'):
        i=list(riders)[0]; g=along(line_pts(-WR),3.0+i*14.0)
        l=light('SPOT',(g.x-3,g.y-10,g.z-1.5),900,(0.62,0.72,1.0),0.5,spot=math.radians(9)); aim(l,(g.x,g.y,g.z-2.6))
    if k=='a': cam((-4.0,-15.0,2.3),(-2.6,95,30),42)
    else:                                   # long lens up the line, on the rider
        g=along(line_pts(-WR),3.0+3*14.0); cam((-7.5,-15.0,3.2),(g.x+1.0,g.y,g.z-2.3),120)
    R('line_'+k,40)
    if k=='a': Z('line_a',160)

def shot_ramp(k='a'):
    sc=reset(); M=M3(); base(M,True,4); hut(M,True); night(0.5)
    rider=dict(pose='sit',coat='canvas',hunch=0.2,head_up=1.0,head_turn=math.radians(-62)) if k=='b' else None
    # chair coming around the wheel, at its west side
    a=math.radians(184); g=(WR*math.cos(a),WR*math.sin(a),WH[2])
    chair(M,g,rider=rider,yaw=math.radians(4))
    chairs_on_line(M,-WR,start=16,n=30); chairs_on_line(M,WR,start=12,n=30)
    cam((-7.6,-3.0,1.6),(-1.0,-0.6,1.25),34)
    R('ramp_'+k,40)

def shot_hut(k='a'):
    sc=reset(); M=M3(); base(M,k=='a',4,termlamps=(k=='a')); hut(M,k=='a'); night(0.55 if k=='a' else 0.75)
    chairs_on_line(M,-WR,start=5,n=30); chairs_on_line(M,WR,start=12,n=30)
    if k=='b':
        l=light('AREA',(HX1+1.5,-2.4,2.6),120,(0.55,0.65,1.0),2.0); aim(l,(HX1-1.2,-2.4,0.9))
    cam((-7.9,-3.9,1.75),(HX1,-2.0,1.25),24)
    R('hut_'+k,40)

def shot_stopped(k='a'):
    sc=reset(); M=M3(); base(M,False,0,termlamps=False); hut(M,False); night(0.8)
    g=along(line_pts(-WR),1.6)
    if k=='a':
        chair(M,g,rider=dict(pose='sit',coat='canvas',hunch=0.15,head_up=1.0,head_turn=math.radians(-45)),yaw=0,swing=0.05)
    else:
        chair(M,g,yaw=math.radians(8),swing=-0.12)
        loc=(-3.6,-1.9,0.02); objs=person(M,pose='stand',coat='canvas',hunch=0.1,head_up=1.0,loc=loc)
        bpy.ops.object.empty_add(location=loc); pe=bpy.context.object
        for o in objs:
            if o.parent is None: o.parent=pe; o.matrix_parent_inverse=pe.matrix_world.inverted()
        pe.rotation_euler=(0,0,math.radians(-63))   # faces the camera in the hut window
        fl=light('SPOT',(-5.0,-2.7,1.9),45,(0.6,0.7,1.0),0.3,spot=math.radians(12)); aim(fl,(-3.6,-1.9,1.72))   # faint fill on his face
    chairs_on_line(M,-WR,start=15.6,n=30); chairs_on_line(M,WR,start=8,n=30)
    l=light('AREA',(HX1+1.2,-0.4,3.2),70 if k=='a' else 32,(0.55,0.65,1.0),2.0); aim(l,(-2.2,0.8,1.2))
    cam((-6.4,-3.3,1.55),(-2.3,0.2,1.35),26)
    R('stopped_'+k,40)

def shot_door():
    sc=reset(); M=M3(); base(M,False,0,termlamps=False); hut(M,False,door_open=True); night(0.9)
    chairs_on_line(M,-WR,start=1.6,n=30); chairs_on_line(M,WR,start=8,n=30)
    cam((-6.3,-3.85,0.5),(-6.95,-0.6,1.0),24)
    R('door',40)

def shot_tracks():
    sc=reset(); M=M3(); base(M,False,0,termlamps=False); hut(M,False,door_open=True); dawn()
    g=along(line_pts(-WR),1.6); chair(M,g,yaw=0)
    chairs_on_line(M,-WR,start=15.6,n=30); chairs_on_line(M,WR,start=8,n=30)
    # two lines of footprints between the chair and the door (-6.95,-0.6)
    pm=mat('print',(0.22,0.27,0.40),0.95)
    def walk(p0,p1,size,seed,off):
        r=random.Random(seed); p0=Vector(p0); p1=Vector(p1); d=(p1-p0); L=d.length; u=d.normalized(); n=Vector((-u.y,u.x,0))
        steps=int(L/(0.62 if size>0.3 else 0.5))
        ang=math.atan2(u.y,u.x)
        for i in range(steps):
            c=p0+u*(i+0.5)*(L/steps)+n*(off+(0.13 if i%2 else -0.13))+Vector((r.uniform(-.03,.03),r.uniform(-.03,.03),0))
            zz=0.065 if (abs(c.x)<3.3 and -3.2<c.y<2.8) else 0.012
            bpy.ops.mesh.primitive_cylinder_add(vertices=16,radius=0.5,depth=0.02,location=(c.x,c.y,zz),rotation=(0,0,ang))
            o=bpy.context.object; o.scale=(size,size*0.4,1); o.data.materials.append(pm)
    walk((-1.9,1.2,0),(-6.95,0.1,0),0.34,1,0.25)
    walk((-6.95,0.1,0),(-1.9,1.2,0),0.26,2,0.25)
    cam((-13.5,6.5,3.6),(-4.6,-0.1,0.5),38)
    R('tracks',40); Z('tracks',120)

if __name__=='__main__':
    args=[a for a in sys.argv[1:] if not a.startswith('-')]
    F={'resort':shot_resort,'line':lambda:[shot_line(k) for k in 'abc'],'line_a':lambda:shot_line('a'),'line_b':lambda:shot_line('b'),'line_c':lambda:shot_line('c'),
       'ramp':lambda:[shot_ramp(k) for k in 'ab'],'hut':lambda:[shot_hut(k) for k in 'ab'],'stopped':lambda:[shot_stopped(k) for k in 'ab'],'tracks':shot_tracks,'door':shot_door,
       'ramp_a':lambda:shot_ramp('a'),'ramp_b':lambda:shot_ramp('b'),'hut_a':lambda:shot_hut('a'),'hut_b':lambda:shot_hut('b'),'stopped_a':lambda:shot_stopped('a'),'stopped_b':lambda:shot_stopped('b')}
    for a in args: F[a]()
