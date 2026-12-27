# Don't Wave Back (TikTok-only story, 2026-12-26): a frozen lake at night, an ice-fishing shack, a drowned man waving.
# VERT=1 OUT=$WORK/vplates/ PCT=80 SAMP=14 python3 short_scenes.py hook lake inside window far hole reflect
import os, sys, math, random
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,os.path.join(H,'..','..','pipeline','blender'))
from lib import *; import lib
from real import surface, sky_light
from human import human, blend, remove, POSES, _arms
OUT=os.environ.get('OUT',os.environ.get('WORK','/home/claude/work')+'/vplates/'); os.makedirs(OUT,exist_ok=True)
ANIM=os.environ.get('ANIM','1')=='1'; R_=math.radians
def out(n,near): render(OUT+n+'.png'); render_disp(OUT+n+'_d.png',near); print('RENDERED',n,flush=True)

# window in the front wall (y=+1.2) of the shack
WX0,WX1,WZ0,WZ1=0.05,0.50,0.85,1.82; FY=1.2
HX,HY,HW,HL=-0.25,0.05,0.60,0.90        # spearing hole in the floor: centre, width (x), length (y)
MAN=(-1.5,12.0)                          # where the man stands out on the ice
# poses: both arms up, swaying to one side or the other
def wave(side):
    s=side
    return {**_arms((.55+.25*s,-.12,.85),(.30+.35*s,-.10,1.0),(-.55+.25*s,-.12,.85),(-.30+.35*s,-.10,1.0)),'neck01':(0,-.25,1)}
WAVE_A,WAVE_B=wave(1),wave(-1)
WALK={**POSES['walk'],'neck01':(0,-.45,1)}
MANKW=dict(body='man_thin',outfit='coat',eyes='pale',dead=True,hair='short',haircol=(.02,.02,.018),top=(.07,.075,.08),legs=(.035,.035,.04),seed=3)
def matte(e,tint=(.30,.33,.34)):
    # take the plastic shine off the skin: rough, blotchy, cold
    for o in [e]+list(e.children):
        for sl in getattr(o,'material_slots',[]):
            m_=sl.material
            if m_ and m_.name.startswith('skin') and not m_.get('done'):
                b=m_.node_tree.nodes['Principled BSDF']; b.inputs['Roughness'].default_value=.82; b.inputs['Subsurface Weight'].default_value=.04
                for n in m_.node_tree.nodes:
                    if n.type=='VALTORGB': n.color_ramp.elements[0].color=(tint[0]*.45,tint[1]*.45,tint[2]*.5,1); n.color_ramp.elements[1].color=(*tint,1); n.color_ramp.elements[0].position=.25
                    if n.type=='TEX_NOISE' and n.inputs['Scale'].default_value<50: n.inputs['Scale'].default_value=30
                    if n.type=='BUMP': n.inputs['Strength'].default_value=.6; n.inputs['Distance'].default_value=.003
                m_['done']=1
    return e

def M():
    m={}
    m['snow']=surface('crumpled',(.40,.45,.52),size=3.0,rough=.6,grime=.12,relief=.5)
    m['ice']=mat('blackice',(.010,.016,.024),rough=.07)
    m['plank']=surface('rough_planks',(.17,.10,.055),size=1.4,rough=.8,grime=.7,turn=90)
    m['plankv']=surface('rough_planks',(.15,.09,.05),size=1.4,rough=.8,grime=.75)
    m['floor']=surface('planks',(.12,.075,.045),rough=.7,grime=.8)
    m['tin']=surface('scratched',(.14,.14,.15),rough=.45,metal=.6,grime=.7)
    m['pine']=mat('pine',(0.010,0.018,0.012),0.85)
    m['holeice']=mat('holeice',(.35,.45,.55),rough=.25,trans=.3)
    m['water']=mat('water',(.004,.010,.010),rough=.04,alpha=.38)
    m['murk']=mat('murk',(.01,.03,.03),rough=.6,alpha=.22)
    m['metal']=surface('scratched',(.25,.25,.25),rough=.4,metal=.8,grime=.6)
    m['red']=mat('red',(.35,.04,.03),.5)
    return m

def glass(refl,tr=1.0):
    g=bpy.data.materials.new('glass'); g.use_nodes=True; nt=g.node_tree; nt.nodes.clear()
    t=nt.nodes.new('ShaderNodeBsdfTransparent'); t.inputs[0].default_value=(tr,tr,tr*1.03,1); gl=nt.nodes.new('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value=.02
    mx=nt.nodes.new('ShaderNodeMixShader'); mx.inputs[0].default_value=refl; o=nt.nodes.new('ShaderNodeOutputMaterial')
    nt.links.new(t.outputs[0],mx.inputs[1]); nt.links.new(gl.outputs[0],mx.inputs[2]); nt.links.new(mx.outputs[0],o.inputs['Surface']); return g

def cyl(r,p0,p1,m,verts=12):
    p0=Vector(p0); p1=Vector(p1); d=p1-p0
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts,radius=r,depth=d.length,location=(p0+p1)/2); o=bpy.context.object
    o.rotation_euler=d.to_track_quat('Z','Y').to_euler(); o.data.materials.append(m); return o
def cut(o,cutter):
    b=o.modifiers.new('b','BOOLEAN'); b.operation='DIFFERENCE'; b.object=cutter; b.solver='EXACT'
    bpy.context.view_layer.objects.active=o; bpy.ops.object.modifier_apply(modifier='b')

def night(fill=.10):
    skygrad([(0,(.012,.016,.028)),(.5,(.010,.013,.024)),(.56,(.004,.006,.012)),(1,(.001,.0015,.004))],1)
    sky_light('night',fill,(.6,.75,1))
    aim(light('SUN',(0,60,20),.55,(.62,.72,1),R_(1.5)),(0.4,-1,-0.42))     # moon low over the far shore, behind the man

def lake(m,ice_patches=True):
    s=box('iceslab',(0,0,-0.18),(400,400,0.36),m['snow'])
    hc=box('holecut',(HX,HY,0),(HW,HL,1.0)); cut(s,hc); bpy.data.objects.remove(hc,do_unlink=True)
    r=random.Random(5)
    if ice_patches:
        for i in range(26):          # wind-swept black ice showing through the snow
            x=r.uniform(-30,30); y=r.uniform(3,40)
            if math.hypot(x,y)<9: continue
            bpy.ops.mesh.primitive_cylinder_add(vertices=24,radius=1,depth=.004,location=(x,y,.002)); o=bpy.context.object
            o.scale=(r.uniform(.6,3.5),r.uniform(.4,2.0),1); o.rotation_euler=(0,0,r.uniform(0,3)); o.data.materials.append(m['ice'])
        for i in range(60):          # drifts
            x=r.uniform(-40,40); y=r.uniform(2,44)
            if math.hypot(x,y)<9: continue
            bpy.ops.mesh.primitive_uv_sphere_add(radius=1,location=(x,y,0)); o=bpy.context.object
            o.scale=(r.uniform(.8,3),r.uniform(.4,1.2),r.uniform(.05,.16)); o.rotation_euler=(0,0,r.uniform(0,3)); o.data.materials.append(m['snow'])
    forest((-90,90,46,80),380,9,17,m['pine'],seed=7)          # far shore, seen from the window
    forest((-90,90,-80,-48),300,9,17,m['pine'],seed=8)        # shore behind the shack

def shack(m,refl=.08,lit=True,win_glow=True,tr=1.0):
    W=lambda n,l,s,mm=None: box(n,l,s,mm or m['plankv'])
    W('wb',(0,-1.2,1.0),(2.1,.05,2.0)); W('wl',(-1.05,0,1.0),(.05,2.45,2.0)); W('wr',(1.05,0,1.0),(.05,2.45,2.0))
    W('wf1',((-1.05+WX0)/2,FY,1.0),(WX0+1.05,.05,2.0)); W('wf2',((WX1+1.05)/2,FY,1.0),(1.05-WX1,.05,2.0))
    W('wf3',((WX0+WX1)/2,FY,WZ0/2),(WX1-WX0,.05,WZ0)); W('wf4',((WX0+WX1)/2,FY,(WZ1+2.0)/2),(WX1-WX0,.05,2.0-WZ1))
    for n,l,s in (('t1',((WX0+WX1)/2,FY-.035,WZ0-.02),(WX1-WX0+.1,.04,.05)),('t2',((WX0+WX1)/2,FY-.035,WZ1+.02),(WX1-WX0+.1,.04,.05)),
                  ('t3',(WX0-.025,FY-.035,(WZ0+WZ1)/2),(.05,.04,WZ1-WZ0+.1)),('t4',(WX1+.025,FY-.035,(WZ0+WZ1)/2),(.05,.04,WZ1-WZ0+.1))):
        box(n,l,s,m['plank'])
    plane('glass',((WX0+WX1)/2,FY,(WZ0+WZ1)/2),(WX1-WX0,WZ1-WZ0),glass(refl,tr),rot=(R_(90),0,0))
    f=box('floor',(0,0,.04),(2.1,2.45,.08),m['floor']); hc=box('holecut',(HX,HY,0),(HW,HL,1.0)); cut(f,hc); bpy.data.objects.remove(hc,do_unlink=True)
    for sx in (-1,1): box('frame',(HX+sx*(HW/2+.03),HY,.09),(.06,HL+.12,.04),m['plank'])
    for sy in (-1,1): box('frame',(HX,HY+sy*(HL/2+.03),.09),(HW+.12,.06,.04),m['plank'])
    for sx in (-1,1): box('holewall',(HX+sx*(HW/2-.005),HY,-.18),(.01,HL,.36),m['holeice'])
    for sy in (-1,1): box('holewall',(HX,HY+sy*(HL/2-.005),-.18),(HW,.01,.36),m['holeice'])
    plane('water',(HX,HY,-.12),(HW,HL),m['water']); plane('murk',(HX,HY,-.42),(HW,HL),m['murk']); plane('deep',(HX,HY,-.9),(HW,HL),mat('deep',(.0,.0,.0),.9))
    # roof: tin, sloped to the back
    r=box('roof',(0,0,2.08),(2.35,2.75,.05),m['tin']); r.rotation_euler=(R_(-6),0,0)
    box('bench',(.70,-.25,.42),(.55,1.6,.06),m['floor']); box('bleg',(.70,-.95,.2),(.5,.05,.4),m['plank']); box('bleg',(.70,.45,.2),(.5,.05,.4),m['plank'])
    box('shelf',(-.85,.55,1.05),(.25,.7,.03),m['plank'])
    cyl(.07,(-.85,.75,1.07),(-.85,.75,1.30),m['red'])                         # fuel can
    cyl(.012,(.55,-.05,.47),(HX+.22,HY+.25,.85),m['metal'],6)                 # jig rod over the hole
    cyl(.0012,(HX+.22,HY+.25,.85),(HX+.22,HY+.25,-.5),mat('line',(.7,.7,.65),.3),4)   # line into the water
    # lantern on a hook by the window
    lx,ly,lz=-.55,.95,1.42
    cyl(.004,(lx,ly,lz+.13),(lx,ly,1.98),m['metal'],6); cyl(.055,(lx,ly,lz+.10),(lx,ly,lz+.13),m['metal'])
    cyl(.05,(lx,ly,lz-.12),(lx,ly,lz-.09),m['metal'])
    gm=mat('lglass',(1,.62,.3),.2,emit=(1,.55,.22),estr=14 if lit else 0,alpha=.9 if lit else .5)
    cyl(.045,(lx,ly,lz-.09),(lx,ly,lz+.10),gm,16)
    if lit:
        light('POINT',(lx,ly,lz),40,(1,.62,.32),.05)
        b=light('POINT',(.4,-.6,1.6),4,(1,.6,.3),.4); b.visible_glossy=False   # bounce
    else:
        a=light('AREA',((WX0+WX1)/2,FY+.4,(WZ0+WZ1)/2),22,(.55,.68,1),.5); aim(a,(HX,HY,0))   # moonlight through the window
    # outside: chimney pipe, door
    cyl(.05,(.75,-.9,1.9),(.75,-.9,2.6),m['metal'])
    box('door',(1.08,-.4,.9),(.02,.7,1.75),m['plank'])
    return (lx,ly,lz)

def man(pose,loc,yaw,light_on=True,**kw):
    e=matte(human(pose=pose,loc=(loc[0],loc[1],0.01),yaw=yaw,**{**MANKW,**kw}))
    if light_on:
        aim(light('SPOT',(loc[0]+1.8,loc[1]-3.5,0.4),55,(.6,.74,1),.15,spot=R_(22)),(loc[0],loc[1],1.55))   # cold, from low
        aim(light('SPOT',(loc[0]-1.0,loc[1]+3.0,2.4),70,(.5,.62,1),.2,spot=R_(25)),(loc[0],loc[1],1.4))     # rim from behind
    return e

def hook():          # close on the drowned man waving on the ice, face lit cold, pale eyes
    reset(); m=M(); night(.10); lake(m)
    yaw=R_(-5); cur=[None]
    cam((MAN[0]+0.35,MAN[1]-3.6,1.35),(MAN[0],MAN[1],1.42),70)
    def step(k,n=20):
        if cur[0]: remove(cur[0])
        u=k/(n-1); t=.5-.5*math.cos(u*3*math.pi)          # A -> B -> A -> B
        cur[0]=matte(human(pose=blend(WAVE_A,WAVE_B,t),loc=(MAN[0],MAN[1],.01),yaw=yaw,head=(0,-8,6),**MANKW))
    aim(light('SPOT',(MAN[0]+1.0,MAN[1]-2.6,0.7),110,(.6,.74,1),.12,spot=R_(20)),(MAN[0],MAN[1],1.6))
    aim(light('SPOT',(MAN[0]+.8,MAN[1]-3.4,1.6),25,(.6,.74,1),.5,spot=R_(45)),(MAN[0],MAN[1],1.0))
    aim(light('SPOT',(MAN[0]-1.2,MAN[1]+2.5,2.6),200,(.5,.62,1),.2,spot=R_(28)),(MAN[0],MAN[1],1.5))
    step(0); out('hook',3.5)
    if ANIM: lib.render_anim(OUT+'wave',lambda k: step(k,14),14,(0.05,0.0,0.95,0.62),3.5,fps=5)
def lake_wide():     # the shack alone on the ice, lantern in the window
    reset(); m=M(); night(.12); lake(m); shack(m,lit=True)
    a=light('AREA',((WX0+WX1)/2,FY+.15,(WZ0+WZ1)/2),25,(1,.6,.3),.4); aim(a,((WX0+WX1)/2,FY+3,0))   # lantern glow spilling out of the window
    plane('glow',(0,-1.17,1.0),(2.0,1.9),mat('glowm',(1,.55,.25),.5,emit=(1,.5,.2),estr=.3),rot=(R_(90),0,0))
    cam((2.0,5.2,0.9),(0.05,0.0,1.25),50); out('lake',5)
def inside():        # the shack at night: lantern lit / lantern out
    for lit,n in ((True,'inside_a'),(False,'inside_b')):
        reset(); m=M(); night(.10); lake(m,ice_patches=False); shack(m,lit=lit)
        cam((.80,-1.05,1.65),(-.20,.62,.62),24); out(n,1.2)
def window():        # out through the little window: empty ice / the man waving / the man walking closer
    for n,what in (('window_a',None),('window_b','wave'),('window_c','walk')):
        reset(); m=M(); night(.10); lake(m); shack(m,refl=.06,lit=True)
        yaw=math.atan2(MAN[0]-.28,-(MAN[1]-1.2))
        if what=='wave': man(WAVE_A,MAN,R_(-5))
        if what=='walk': man(WALK,(-.45,4.0),R_(-3),head=(0,-10,0))
        cam((.29,.70,1.22),(0.1,12,1.05),24); out(n,.55)
def far():           # long lens through the glass on the man waving
    reset(); m=M(); night(.10); lake(m); shack(m,refl=.03,lit=True)
    man(WAVE_B,MAN,R_(-5))
    cam((.27,1.0,1.25),(MAN[0],MAN[1],1.3),150); out('far',10)
def hole():          # down into the spearing hole: black water / a white face under it, hand pressed up
    for n,face in (('hole_a',0),('hole_b',1),('hole_c',2)):
        reset(); m=M(); night(.08); lake(m,ice_patches=False); shack(m,lit=True)
        if face:
            P={**_arms((.16,.03,-1),(.10,-.12,-1)),'neck01':(0,-.1,1)}
            e=human(pose=P,loc=(HX+.02,HY-1.58,-.30 if face==1 else -.21),yaw=0,head=(0,0,0),**{**MANKW,'hair':'long'}); matte(e,(.26,.30,.30)); e.rotation_euler=(R_(-90),0,R_(4))
        rr=random.Random(12); SL=mat('slush',(.10,.12,.14),.85)
        for i in range(22):          # slush floating on the water
            x=HX+rr.uniform(-.28,.28); y=HY+rr.uniform(-.43,.43)
            if face and abs(x-HX)<.09 and abs(y-HY)<.12: continue
            bpy.ops.mesh.primitive_uv_sphere_add(radius=1,location=(x,y,-.118)); o=bpy.context.object; o.scale=(rr.uniform(.008,.025),rr.uniform(.008,.025),.004); o.data.materials.append(SL)
            aim(light('SPOT',(HX+.1,HY-.1,.9),20,(.75,.85,1),.1,spot=R_(22)),(HX,HY+.05,-.2))
        cam((HX+.03,HY-.35,1.25),(HX,HY+.05,-.2),55); out(n,1.2)
def reflect():       # the window as a black mirror: my own reflection waving; the man far out on the ice
    reset(); m=M(); night(.10); lake(m); L=shack(m,refl=.45,lit=True,tr=.35)
    man(WAVE_A,MAN,R_(-5),light_on=False)
    STAND={**POSES['stand'],'neck01':(0,-.2,1)}
    HER={**_arms((.16,.03,-1),(.10,-.12,-1),(-.55,-.15,.55),(-.15,-.2,1)),'neck01':(0,-.2,1)}
    cur=[None]
    def step(k,n=20):
        if cur[0]: remove(cur[0])
        u=k/(n-1); t=min(1,u*1.6); t=t*t*(3-2*t); sw=math.sin(max(0,u-.55)*3.2*math.pi)*.35
        P=blend(STAND,HER,t); P['lowerarm01.R']=tuple(Vector(P['lowerarm01.R'])+Vector((sw,0,0)))
        e=matte(human(body='woman',pose=P,loc=(.30,.50,.08),yaw=R_(180),head=(0,-4,0),outfit='coat',hair='long',eyes='black',dead=False,
                top=(.28,.06,.04),legs=(.04,.04,.05),haircol=(.05,.035,.025),seed=11),(.55,.42,.36))
        for o in [e]+list(e.children):
            try: o.visible_camera=False
            except Exception as ex: print(ex)
        cur[0]=e
    aim(light('SPOT',(-.3,1.0,1.3),40,(1,.62,.32),.1,spot=R_(40)),(.30,.50,1.5))        # lantern on her face
    cam((.31,.56,1.55),(.275,FY,1.47),30)
    step(0); out('reflect',1.3)
    if ANIM: lib.render_anim(OUT+'rwave',lambda k: step(k,14),14,(0.1,0.12,0.9,0.78),1.3,fps=6)
def lore():          # open black water where the ice gave way, broken slabs at its edge
    reset(); m=M(); night(.12); lake(m)
    c=(0.6,7.0)
    bpy.ops.mesh.primitive_cylinder_add(vertices=14,radius=1,depth=1.2,location=(c[0],c[1],0)); cu=bpy.context.object; cu.scale=(1.5,1.0,1)
    r=random.Random(4)
    for v in cu.data.vertices:
        if abs(v.co.z)>.1: f=r.uniform(.8,1.2); v.co.x*=f; v.co.y*=f
    s=bpy.data.objects['iceslab']; cut(s,cu); bpy.data.objects.remove(cu,do_unlink=True)
    plane('openwater',(c[0],c[1],-.12),(4,3),mat('ow',(.01,.016,.022),rough=.12))
    rr=random.Random(8)
    for i in range(40):           # broken ice floating in the black water
        bpy.ops.mesh.primitive_cylinder_add(vertices=6,radius=1,depth=.05,location=(c[0]+rr.uniform(-1.3,1.3),c[1]+rr.uniform(-.8,.8),-.105)); o=bpy.context.object
        o.scale=(rr.uniform(.06,.22),rr.uniform(.05,.16),1); o.rotation_euler=(rr.uniform(-.15,.15),rr.uniform(-.15,.15),rr.uniform(0,3)); o.data.materials.append(m['snow'])
    cyl(.09,(c[0]+.35,c[1]-.1,-.13),(c[0]+.35,c[1]-.1,-.07),mat('hat',(.30,.03,.03),.9),16)   # a red knit hat, floating
    for i,(dx,dy,rz,tx,ty) in enumerate(((-.9,.3,.4,.25,-.12),(.7,-.4,1.3,-.2,.18),(.2,.5,2.2,.1,.3),(1.1,.35,.8,.3,.1))):
        b=box('slab',(c[0]+dx*.8,c[1]+dy*.8,-.02),(r.uniform(.5,.8),r.uniform(.35,.6),.16),m['snow']); b.rotation_euler=(tx,ty,rz)
    aim(light('SPOT',(c[0]+2.5,c[1]-4,3.0),120,(.6,.72,1),.3,spot=R_(30)),(c[0],c[1],0))
    cam((c[0]-.4,c[1]-2.3,1.05),(c[0]+.1,c[1]+.5,-.25),30); out('lore',1.6)
if __name__=='__main__':
    for a in sys.argv[1:]: {'lake':lake_wide}.get(a,globals().get(a))()
