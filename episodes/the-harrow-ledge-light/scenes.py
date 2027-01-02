# The Harrow Ledge Light - new plates: a lighthouse on a rock in the fog, the keeper's dock, the horn house,
# the lamp room, the rocks seen from the gallery, the keeper's kitchen (with the thing at the window), wet prints at dawn.
# Usage: PCT=33 SAMP=8 python3 episodes/the-harrow-ledge-light/scenes.py ext dock horn lamp rocks kitchen prints
import os, sys, math, random
HERE=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE,'..','..','pipeline','blender'))
from lib import *
import lib
from real import surface, sky_light
from human import human, blend, remove, POSES
WORK=os.environ.get('WORK','/home/claude/work')
OUT=os.environ.get('OUT',WORK+'/plates/'); os.makedirs(OUT,exist_ok=True)
SLUG=os.environ.get('SLUG','harrow_')
ANIM=os.environ.get('ANIM','1')=='1'
R_=math.radians
def out(name, near):
    render(OUT+SLUG+name+'.png'); render_disp(OUT+SLUG+name+'_d.png', near); print('RENDERED',name,flush=True)

def M():
    m={}
    m['rock']=surface('rock',(.09,.085,.08),size=3.0,rough=.75,grime=.6,wet=0.0,relief=1.4)
    m['rockd']=surface('rock',(.07,.07,.065),size=2.0,rough=.4,grime=.7,wet=.9,relief=1.2)
    m['weed']=surface('crumpled',(.05,.06,.02),size=.6,rough=.35,grime=.6,wet=1)
    m['sea']=mat('sea',(0.014,0.018,0.018),0.4)
    m['tower']=surface('peeling',(.42,.42,.40),size=2.5,rough=.7,grime=.55,relief=1.2)
    m['band']=surface('peeling',(.28,.035,.03),size=2.5,rough=.7,grime=.6)
    m['iron']=surface('scratched',(.04,.045,.045),rough=.5,metal=.6,grime=.7)
    m['glass']=mat('glass',(0.85,0.9,0.92),0.03,trans=1.0)
    m['siding']=surface('planks',(.36,.36,.34),size=1.4,rough=.7,grime=.6,turn=90)
    m['roof']=surface('rough_planks',(.06,.06,.065),size=1.2,rough=.8,grime=.7)
    m['wood']=surface('grain',(.20,.13,.07),rough=.5,grime=.5)
    m['brass']=surface('scratched',(.45,.30,.10),rough=.3,metal=.9,grime=.4)
    m['flame']=mat('flame',(1,.7,.3),.5,emit=(1,.62,.25),estr=12)
    m['lampon']=mat('lampon',(1,.9,.7),.3,emit=(1,.86,.6),estr=80)
    m['beam']=mat('beam',(1,.9,.7),.5,emit=(1,.86,.62),estr=2.0,alpha=0.05)
    return m

def cyl(r,p0,p1,m,verts=16):
    p0=Vector(p0); p1=Vector(p1); d=p1-p0
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts,radius=r,depth=d.length,location=(p0+p1)/2); o=bpy.context.object
    o.rotation_euler=d.to_track_quat('Z','Y').to_euler(); o.data.materials.append(m); return o
def blob(loc,scale,m,seed=0,rot=None):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3,radius=1,location=loc); o=bpy.context.object
    r=random.Random(seed)
    for v in o.data.vertices: v.co*=r.uniform(.78,1.18)
    from mathutils import Matrix
    o.data.transform(Matrix.Diagonal((*scale,1.0))); o.rotation_euler=rot or (r.uniform(0,.5),r.uniform(0,.5),r.uniform(0,6.3))
    o.data.materials.append(m)
    for p in o.data.polygons: p.use_smooth=True
    sm=o.modifiers.new('s','SUBSURF'); sm.levels=sm.render_levels=1
    return o

TX,TY=0.0,0.0          # tower
CX,CY=6.5,-3.5         # cottage centre
def island(m, seed=1, avoid=None):
    plane('sea',(0,0,0),(900,900),m['sea'])
    blob((0,0,-1.2),(17,12,3.4),m['rock'],seed=seed,rot=(0,0,.2))
    blob((9,-6,-.6),(8,6,2.4),m['rock'],seed=seed+1)
    r=random.Random(seed+5)
    for i in range(70):                         # boulders along the waterline
        a=r.uniform(0,6.283); rr=r.uniform(.95,1.18)
        x=math.cos(a)*15.5*rr; y=math.sin(a)*11*rr
        s=r.uniform(.6,2.2)
        if avoid and avoid(x,y): continue
        blob((x,y,r.uniform(-.4,.2)),(s*1.3,s,s*.7),m['rockd' if r.random()<.6 else 'rock'],seed=i+seed*100)
    for i in range(40):                         # seaweed at the tide line
        a=r.uniform(0,6.283); x=math.cos(a)*14.6; y=math.sin(a)*10.3
        blob((x,y,.05),(r.uniform(.6,1.4),r.uniform(.3,.6),.08),m['weed'],seed=500+i)

def tower(m, lit, beam_dir=(-.99,.12)):
    bpy.ops.mesh.primitive_cone_add(vertices=48,radius1=2.1,radius2=1.35,depth=15,location=(TX,TY,2+7.5)); t=bpy.context.object; t.data.materials.append(m['tower'])
    for p in t.data.polygons: p.use_smooth=True
    bpy.ops.mesh.primitive_cone_add(vertices=48,radius1=1.72,radius2=1.58,depth=2.4,location=(TX,TY,11.5)); b=bpy.context.object; b.scale=(1.02,1.02,1); b.data.materials.append(m['band'])
    for p in b.data.polygons: p.use_smooth=True
    # door and two little windows
    box('door',(TX-0.6,TY-1.95,3.0),(0.9,0.2,2.0),m['iron'],rot=(0,0,R_(-17)))
    for z in (7.5,13.0): box('twin',(TX+0.05,TY-1.55-(0.03 if z>10 else .25),z),(0.45,0.2,0.8),mat('twin',(.01,.01,.012),.2))
    # gallery, railing, lantern
    cyl(2.15,(TX,TY,17.0),(TX,TY,17.25),m['iron'],48)
    for k in range(32):
        a=2*math.pi*k/32; cyl(.025,(TX+2.05*math.cos(a),TY+2.05*math.sin(a),17.25),(TX+2.05*math.cos(a),TY+2.05*math.sin(a),18.25),m['iron'],6)
    bpy.ops.mesh.primitive_torus_add(major_radius=2.05,minor_radius=.04,location=(TX,TY,18.25)); bpy.context.object.data.materials.append(m['iron'])
    cyl(1.25,(TX,TY,17.25),(TX,TY,17.75),m['iron'],32)
    cyl(1.2,(TX,TY,17.75),(TX,TY,19.9),m['glass'],32)
    for k in range(10):
        a=2*math.pi*k/10; cyl(.035,(TX+1.21*math.cos(a),TY+1.21*math.sin(a),17.75),(TX+1.21*math.cos(a),TY+1.21*math.sin(a),19.9),m['iron'],6)
    bpy.ops.mesh.primitive_cone_add(vertices=32,radius1=1.45,radius2=0.2,depth=1.0,location=(TX,TY,20.4)); bpy.context.object.data.materials.append(m['iron'])
    bpy.ops.mesh.primitive_uv_sphere_add(radius=.18,location=(TX,TY,21.0)); bpy.context.object.data.materials.append(m['iron'])
    cyl(.5,(TX,TY,17.75),(TX,TY,18.2),m['brass'],24)
    if lit:
        bpy.ops.mesh.primitive_uv_sphere_add(radius=.42,location=(TX,TY,18.75)); bpy.context.object.data.materials.append(m['lampon'])
        light('POINT',(TX,TY,18.75),2500,(1,.86,.62),0.4)
        # the beam: a long, faint glowing cone out into the fog
        dx,dy=beam_dir; L=60.0
        bpy.ops.mesh.primitive_cone_add(vertices=24,radius1=7.0,radius2=0.35,depth=L,location=(TX+dx*L/2,TY+dy*L/2,18.75)); c=bpy.context.object
        c.rotation_euler=Vector((-dx,-dy,0)).to_track_quat('Z','Y').to_euler(); c.data.materials.append(m['beam'])
        aim(light('SPOT',(TX+dx*1.5,TY+dy*1.5,18.75),40000,(1,.86,.62),.3,spot=R_(14)),(TX+dx*60,TY+dy*60,6))
    else:
        bpy.ops.mesh.primitive_uv_sphere_add(radius=.42,location=(TX,TY,18.75)); bpy.context.object.data.materials.append(mat('lampoff',(.2,.2,.18),.1))

def cottage(m, lit):
    x,y=CX,CY
    box('found',(x,y,0.9),(5.4,4.4,1.8),m['rock'])
    box('walls',(x,y,3.2),(5.0,4.0,2.8),m['siding'])
    for s in (-1,1):
        box('roof',(x,y+s*1.12,5.15),(5.5,2.5,0.14),m['roof'],rot=(R_(-30*s),0,0))
    for gx in (x-2.48,x+2.48):
        me=bpy.data.meshes.new('gable'); me.from_pydata([(0,-2.02,0),(0,2.02,0),(0,0,1.16)],[],[(0,1,2)]); me.update()
        o=bpy.data.objects.new('gable',me); bpy.context.collection.objects.link(o); o.location=(gx,y,4.6); me.materials.append(m['siding'])
        so=o.modifiers.new('t','SOLIDIFY'); so.thickness=0.06
    box('chimney',(x+1.5,y+0.7,5.6),(0.5,0.5,1.4),surface('cobble',(.20,.12,.09),size=.8))
    # kitchen window on the seaward (-y) side, and the door
    wm=mat('kwin',(1,.7,.35),.2,emit=(1,.62,.28),estr=3.0) if lit else mat('kwin',(.01,.012,.015),.05)
    box('win',(x-1.1,y-2.02,3.4),(1.0,0.05,1.1),wm)
    box('winframe',(x-1.1,y-2.04,3.4),(1.15,0.04,0.08),m['wood']); box('winframe',(x-1.1,y-2.04,3.4),(0.08,0.04,1.2),m['wood'])
    box('kdoor',(x+1.2,y-2.02,2.9),(0.9,0.06,1.9),m['wood'])
    if lit: light('POINT',(x-1.1,y-2.6,3.4),60,(1,.65,.3),0.3)

def fognight(strength=1.0):
    skygrad([(0,(.020,.026,.030)),(.5,(.030,.038,.045)),(1,(.012,.016,.020))],strength); sky_light('night',.12,(.55,.72,.8))

# ----------------------------------------------------------------- the lighthouse from the sea (a: lit, b: dark)
def ext():
    for k in 'abc':                      # c: the lamp lit, the cottage dark (the last night)
        if os.environ.get('K') and k not in os.environ['K']: continue
        lit=k in 'ac'
        reset(); m=M(); fognight(); island(m); tower(m,lit); cottage(m,k=='a')
        aim(light('SPOT',(40,60,40),250000,(.5,.66,.78),3,spot=R_(30)),(0,0,8))        # cold back light through the fog
        aim(light('AREA',(-30,-40,10),1800,(.5,.62,.75),12),(0,0,6))                    # faint fill from the sea side
        cam((-24,-36,3.2),(0.5,-1,8.6),34); out('ext_'+k,30)

# ----------------------------------------------------------------- the dock on an overcast day: Abel and his boat
ABEL=dict(body='man_old',outfit='coat',cap=True,top=(.06,.09,.12),legs=(.05,.05,.06),eyes='normal',dead=False,hair='short',haircol=(.6,.6,.58),skincol=(.60,.43,.34),seed=7)
def dock():
    reset(); m=M()
    skygrad([(0,(.30,.33,.36)),(.5,(.42,.45,.48)),(1,(.24,.27,.31))],1.1); sky_light('dawn',.3,(.8,.85,.85))
    aim(light('SUN',(0,0,10),1.4,(.88,.92,1),R_(14)),(0.4,0.6,-1))
    island(m,seed=3,avoid=lambda x,y: x<-6 and -13<y<-3); tower(m,False); cottage(m,False)
    # wooden dock running out from the rocks toward -x
    pl=surface('rough_planks',(.16,.12,.08),size=1.3,rough=.75,grime=.7,wet=.3)
    for i in range(24): box('plank',(-13.5-i*0.32,-8.0,1.05),(0.28,2.0,0.08),pl)
    box('dock2',(-10.0,-8.0,1.05),(7,2.0,0.08),pl)
    for i in range(6):
        for s in (-1,1): cyl(.13,(-10.0-i*1.6,-8.0+s*1.0,-1),(-10.0-i*1.6,-8.0+s*1.0,1.5),surface('bark',(.10,.08,.06),size=.5),10)
    # Abel's boat beside the dock
    hull=surface('scratched',(.16,.20,.20),rough=.5,grime=.5,turn=90)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=1,location=(-18.5,-5.6,0.35)); h=bpy.context.object; h.scale=(3.6,1.1,0.75); h.data.materials.append(hull)
    box('gunwale',(-18.5,-5.6,0.98),(6.2,1.9,0.1),surface('grain',(.10,.05,.03)))
    box('cabin',(-17.6,-5.6,1.45),(1.3,1.0,0.9),hull); box('cabwin',(-18.52,-5.6,1.8),(0.05,1.1,0.4),mat('cw',(.02,.03,.035),.05))
    box('rope',(-16.2,-7.0,1.12),(1.0,0.05,0.05),mat('rope',(.35,.30,.22),.9))
    human(pose='stand',loc=(-15.2,-8.1,1.09),yaw=R_(40),head=(-10,-2,0),**ABEL)
    aim(light('SPOT',(-10,-13,4),500,(1,.95,.88),.5,spot=R_(30)),(-15.2,-8.1,2.3))
    cam((-11.2,-11.0,2.5),(-16.0,-8.4,2.0),38); out('dock',4)
    cam((-13.6,-9.6,2.45),(-15.2,-8.1,2.55),45); out('dock_c',1.8)

# ----------------------------------------------------------------- the horn house (a: Maren at the lever, b: empty, dark, lever pulled down)
MAREN=dict(body='woman',outfit='coat',top=(.14,.05,.04),legs=(.05,.05,.06),eyes='normal',dead=False,hair='long',haircol=(.10,.06,.035),skincol=(.62,.45,.36),seed=21)
def horn_set(m, lever_down, lit):
    wall=surface('concrete',(.26,.27,.26),size=2.0,rough=.85,grime=.75,relief=1.3); floor=surface('planks',(.15,.10,.06),rough=.6,grime=.6)
    plane('floor',(0,0,0),(6,6),floor); plane('ceil',(0,0,2.6),(6,6),surface('cracked',(.25,.25,.24)),rot=(math.pi,0,0))
    box('wb',(0,1.6,1.3),(6,.15,2.6),wall); box('wl',(-1.8,0,1.3),(.15,6,2.6),wall); box('wr',(2.2,0,1.3),(.15,6,2.6),wall)
    # window on the back wall, fog outside
    box('wframe',(-0.7,1.52,1.55),(1.0,0.06,0.9),m['wood'])
    box('wglass',(-0.7,1.50,1.55),(0.86,0.02,0.76),mat('fogglass',(.2,.24,.27),.1,emit=(.16,.20,.23),estr=0.6))
    box('wmull',(-0.7,1.49,1.55),(0.03,0.02,0.76),m['wood']); box('wmull',(-0.7,1.49,1.55),(0.86,0.02,0.03),m['wood'])
    # the horn pipe coming through the wall, compressor tank, the lever on its panel
    cyl(.16,(1.0,1.2,2.2),(2.3,1.2,2.2),m['brass'],24); cyl(.22,(0.95,1.2,2.2),(1.05,1.2,2.2),m['brass'],24)
    cyl(.35,(1.6,1.1,0),(1.6,1.1,1.1),surface('peeling',(.10,.16,.12),rough=.5,metal=.4),24)
    cyl(.05,(1.6,1.1,1.1),(1.6,1.2,2.2),m['brass'],10)
    box('panel',(0.9,1.5,1.35),(0.6,0.06,0.8),surface('scratched',(.12,.14,.13),rough=.5,metal=.5))
    box('pivot',(0.9,1.44,1.35),(0.12,0.08,0.12),m['brass'])
    a=R_(-55) if lever_down else R_(35)
    cyl(.025,(0.9,1.40,1.35),(0.9,1.40-0.45*math.sin(-a+R_(90))*0+0.0,1.35+0.45*math.sin(a)),m['brass'],10)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=.05,location=(0.9,1.40,1.35+0.45*math.sin(a))); bpy.context.object.data.materials.append(mat('knob',(.05,.02,.02),.4))
    # desk with the open logbook, a mug
    box('desk',(-1.3,0.6,0.75),(0.7,1.2,0.05),m['wood'])
    for dx in (-.3,.3):
        for dy in (-.5,.5): box('dl',(-1.3+dx,0.6+dy,0.37),(.04,.04,.74),m['wood'])
    box('book',(-1.3,0.6,0.79),(0.42,0.3,0.03),mat('pages',(.55,.50,.40),.8)); box('spine',(-1.3,0.6,0.80),(0.02,0.3,0.03),mat('bk',(.2,.05,.03),.5))
    bpy.ops.mesh.primitive_cylinder_add(radius=.04,depth=.1,location=(-1.2,0.95,0.83)); bpy.context.object.data.materials.append(mat('mug',(.1,.2,.3),.4))
    # light: a caged bulb (a) or nothing but the fog window (b)
    if lit:
        bpy.ops.mesh.primitive_uv_sphere_add(radius=.06,location=(0.2,0.6,2.35)); bpy.context.object.data.materials.append(mat('bulb',(1,.8,.5),.3,emit=(1,.75,.45),estr=6))
        light('POINT',(0.2,0.6,2.3),45,(1,.78,.5),0.1)
    aim(light('AREA',(-0.7,2.4,1.6),30 if lit else 45,(.55,.68,.78),0.8),(-0.2,0.4,1.0))
def horn():
    for k in 'ab':
        if os.environ.get('K') and k not in os.environ['K']: continue
        reset(); world((.004,.005,.006),1); m=M(); horn_set(m, lever_down=(k=='b'), lit=(k=='a'))
        if k=='a':
            P={**POSES['reach'],'upperarm01.R':(-.12,-.9,-.02),'lowerarm01.R':(-.02,-.8,.55),'wrist.R':(-.02,-.8,.55),'upperarm01.L':(.16,.03,-1),'lowerarm01.L':(.10,-.12,-1),'wrist.L':(.10,-.12,-1)}
            human(pose=P,loc=(0.55,0.55,0),yaw=R_(150),head=(-15,4,0),**MAREN)
            aim(light('SPOT',(-1.0,-1.2,1.8),60,(1,.86,.72),0.3,spot=R_(30)),(0.5,0.6,1.5))
            light('POINT',(0.9,1.0,1.9),3,(.6,.72,.85),0.1)
            cam((2.0,-1.0,1.6),(0.3,1.1,1.35),27); out('horn_a',2.0)
        else:
            light('POINT',(0.9,0.4,1.9),6,(.55,.68,.8),0.2); cam((2.0,-1.0,1.6),(0.3,1.1,1.35),27); out('horn_b',2.0)

# ----------------------------------------------------------------- the lamp room (a: lit, Maren at the lens; b: dark, Maren at the glass looking down)
def lamp_set(m, lit):
    plane('floor',(0,0,0),(6,6),surface('tread',(.10,.10,.10),rough=.5,metal=.6))
    cyl(2.2,(0,0,-0.1),(0,0,0),m['iron'],48)
    cyl(2.2,(0,0,2.4),(0,0,2.5),m['iron'],48)
    cyl(2.18,(0,0,0),(0,0,0.55),m['iron'],48)          # low iron wall
    for k in range(10):
        a=2*math.pi*k/10; cyl(.05,(2.1*math.cos(a),2.1*math.sin(a),0.55),(2.1*math.cos(a),2.1*math.sin(a),2.4),m['iron'],6)
    box('hbar',(0,0,0),(0.01,0.01,0.01),m['iron'])
    # fog outside the glass: a cylinder of faintly glowing grey
    bpy.ops.mesh.primitive_cylinder_add(vertices=48,radius=9,depth=12,location=(0,0,1)); f=bpy.context.object
    f.data.materials.append(mat('fogwall',(.2,.24,.27),.9,emit=(.035,.045,.055) if not lit else (.07,.065,.055),estr=1.0))
    # the lens: stacked glass rings round a core, on a brass pedestal
    cyl(.35,(0,0,0),(0,0,0.9),m['brass'],24)
    cyl(.55,(0,0,0.9),(0,0,1.0),m['brass'],32)
    lg=mat('lens',(0.9,0.95,0.92),0.0,trans=1.0)
    cyl(.5,(0,0,1.0),(0,0,2.1),lg,32)
    for i in range(9):
        z=1.02+i*0.12; bpy.ops.mesh.primitive_torus_add(major_radius=.52+0.06*abs(i-4)*-0.1,minor_radius=.035,location=(0,0,z)); bpy.context.object.data.materials.append(lg)
    cyl(.55,(0,0,2.1),(0,0,2.18),m['brass'],32)
    if lit:
        bpy.ops.mesh.primitive_uv_sphere_add(radius=.16,location=(0,0,1.55)); bpy.context.object.data.materials.append(mat('core',(1,.85,.6),.3,emit=(1,.8,.5),estr=20))
        light('POINT',(0,0,1.55),140,(1,.8,.52),0.2)
    else:
        bpy.ops.mesh.primitive_uv_sphere_add(radius=.16,location=(0,0,1.55)); bpy.context.object.data.materials.append(mat('coreoff',(.15,.14,.12),.2))
def lamp():
    for k in 'ab':
        if os.environ.get('K') and k not in os.environ['K']: continue
        lit=k=='a'
        reset(); world((.02,.025,.03),1); m=M(); lamp_set(m,lit)
        aim(light('AREA',(-3,-3,2.5),25 if lit else 40,(.55,.68,.78),3),(0,0,1.2))
        if lit:
            human(pose='stand',loc=(1.05,-0.5,0),yaw=R_(-115),head=(0,8,0),**MAREN)
            cam((-1.55,-1.55,1.55),(0.35,0.1,1.45),24); out('lamp_a',1.5)
        else:
            e=human(pose='stand',loc=(1.05,-0.5,0),yaw=R_(-115),head=(0,8,0),**MAREN)
            aim(light('SPOT',(-1.2,-1.4,2.0),10,(.55,.7,.85),0.2,spot=R_(25)),(1.05,-0.5,1.5))
            cam((-1.55,-1.55,1.55),(0.35,0.1,1.45),24); out('lamp_c',1.5)
            remove(e)
            human(pose='peer',loc=(1.55,-0.95,0),yaw=R_(58),head=(0,22,0),**MAREN)
            aim(light('SPOT',(-0.5,-2.0,2.2),18,(.55,.7,.85),0.2,spot=R_(25)),(1.55,-0.95,1.5))
            cam((0.1,-1.85,1.65),(2.4,-0.4,1.1),26); out('lamp_b',1.2)

# ----------------------------------------------------------------- the rocks below, seen from the gallery (a: empty, b: it stands there, c: head turned to the cottage)
THING=dict(body='man_thin',outfit='long',top=(.03,.035,.035),legs=(.02,.02,.02),eyes='pale',dead=True,hair='none',haircol=(.02,.025,.02),skincol=(.40,.44,.42),scale=1.18,seed=31)
def rocks():
    for k in 'abc':
        if os.environ.get('K') and k not in os.environ['K']: continue
        reset(); m=M(); fognight(); island(m,seed=1)
        # the gallery railing in the foreground
        aim(light('SPOT',(14,-30,24),22000,(.5,.66,.78),2,spot=R_(45)),(2.5,-11,0))
        aim(light('AREA',(-10,-6,20),900,(.5,.62,.75),8),(2,-10,0))
        gz=0.274          # ground height under the figure (ray cast once)
        if k!='a':
            human(pose='still_wrong',loc=(2.2,-10.0,gz),yaw=R_(190 if k=='b' else 140),head=((0 if k=='b' else 20),-35,6),**THING)
            aim(light('SPOT',(5,-15,6),2600,(.6,.74,.88),.3,spot=R_(10)),(2.2,-10.0,gz+1.8))
            aim(light('SPOT',(1.0,-3,12),4500,(.6,.74,.88),.3,spot=R_(6)),(2.2,-10.0,gz+2.1))
        cam((0.3,-2.2,17.9),(2.2,-10.0,gz+1.0),95); out('rocks_'+k,17)

# ----------------------------------------------------------------- the keeper's kitchen (a: the lantern burning; b: lantern out, the thing at the window, Maren under the table)
def kitchen_set(m, lit):
    wall=surface('planks',(.30,.28,.24),size=1.4,rough=.75,grime=.65,turn=90); fl=surface('planks',(.18,.11,.06),rough=.55,grime=.6)
    plane('floor',(0,0,0),(6,6),fl); plane('ceil',(0,0,2.5),(6,6),surface('rough_planks',(.2,.18,.15)),rot=(math.pi,0,0))
    # back wall with a window hole x -0.55..0.55, z 0.95..2.05
    for (x,w) in ((-1.8,2.5),(1.8,2.5)): box('w',(x,1.5,1.25),(w,0.12,2.5),wall)
    box('wtop',(0,1.5,2.28),(1.1,0.12,0.45),wall); box('wbot',(0,1.5,0.47),(1.1,0.12,0.95),wall)
    box('wl',(-2.6,0,1.25),(.12,6,2.5),wall); box('wr',(2.6,0,1.25),(.12,6,2.5),wall)
    trim=surface('grain',(.24,.2,.15))
    box('sill',(0,1.38,0.95),(1.3,0.18,0.04),trim); box('mull',(0,1.5,1.5),(0.04,0.06,1.1),trim); box('mullh',(0,1.5,1.5),(1.1,0.06,0.04),trim)
    box('glass',(0,1.53,1.5),(1.1,0.01,1.1),mat('kg',(.8,.85,.9),.02,trans=1.0))
    # outside: dark rocks and fog
    blob((0,6,-1),(8,4,1.6),m['rock'],seed=9); plane('seaout',(0,20,0),(80,30),m['sea'])
    box('fogout',(0,26,3),(60,.2,20),mat('fogout',(.1,.12,.14),.9,emit=(.05,.065,.075),estr=1.0))
    # stove, shelf, table with the lantern and logbook, chairs
    box('stove',(-1.9,1.0,0.45),(0.8,0.7,0.9),surface('scratched',(.05,.05,.05),rough=.5,metal=.7)); cyl(.08,(-1.9,1.2,0.9),(-1.9,1.2,2.5),m['iron'])
    box('shelf',(1.7,1.38,1.6),(1.1,0.25,0.04),trim)
    for i in range(4): cyl(.05,(1.35+i*0.22,1.38,1.62),(1.35+i*0.22,1.38,1.78),mat('jar%d'%i,(.2+.1*i,.15,.08),.3))
    box('table',(0.1,0.0,0.76),(1.4,0.9,0.05),trim)
    for dx in (-.62,.62):
        for dy in (-.38,.38): box('tl',(0.1+dx,dy,0.38),(.05,.05,.76),trim)
    box('book',(0.35,-0.1,0.80),(0.34,0.26,0.03),mat('pages',(.55,.50,.40),.8))
    bpy.ops.mesh.primitive_cylinder_add(radius=.04,depth=.1,location=(0.55,0.15,0.83)); bpy.context.object.data.materials.append(mat('mug',(.1,.2,.3),.4))
    # the oil lantern
    lx,ly=-0.15,0.1
    cyl(.09,(lx,ly,0.785),(lx,ly,0.86),m['brass'],20)
    cyl(.065,(lx,ly,0.86),(lx,ly,1.06),mat('chim',(0.95,0.93,0.9),0.02,trans=1.0),20)
    cyl(.07,(lx,ly,1.06),(lx,ly,1.09),m['brass'],20)
    bpy.ops.mesh.primitive_torus_add(major_radius=.06,minor_radius=.008,location=(lx,ly,1.15),rotation=(R_(90),0,0)); bpy.context.object.data.materials.append(m['brass'])
    if lit:
        bpy.ops.mesh.primitive_uv_sphere_add(radius=.018,location=(lx,ly,0.92)); f=bpy.context.object; f.scale=(1,1,2.2); f.data.materials.append(m['flame'])
        light('POINT',(lx,ly,0.95),45,(1,.62,.28),0.04); aim(light('AREA',(0,-1.5,2.3),12,(1,.7,.45),2),(0,0.8,1.0))
    for (cx,cy) in ((0.9,-0.6),(-0.7,-0.6)):
        box('seat',(cx,cy,0.45),(0.42,0.42,0.04),trim); box('back',(cx,cy-0.2,0.72),(0.42,0.04,0.5),trim)
        for dx in (-.18,.18):
            for dy in (-.18,.18): box('cl',(cx+dx,cy+dy,0.22),(.03,.03,.44),trim)
def kitchen_a():
    reset(); world((.003,.004,.005),1); m=M(); kitchen_set(m,True)
    aim(light('AREA',(0,4,2),20,(.5,.62,.75),2),(0,0,1))
    cam((-0.9,-2.2,1.35),(0.0,0.6,1.05),28); out('kitchen_a',1.6)
def kitchen_b_setup():
    reset(); world((.003,.004,.005),1); m=M(); kitchen_set(m,False)
    aim(light('AREA',(0,4,2),40,(.5,.62,.75),2),(0,0,1))
    # Maren crouched under the table, facing the camera, lit faintly from the window
    human(pose='crouch',loc=(0.3,-0.1,-0.3),yaw=R_(170),head=(0,-20,0),**{**MAREN,'scale':0.92})
    aim(light('SPOT',(-1.2,-2.0,0.45),14,(.55,.68,.8),.2,spot=R_(20)),(0.3,-0.1,0.45))
    # the thing outside the window: cold moonlight on its face
    aim(light('SPOT',(1.6,2.6,2.4),220,(.55,.70,.82),.2,spot=R_(14)),(0.05,1.75,1.55))
    aim(light('SPOT',(-1.5,3.5,1.5),120,(.45,.6,.75),.3,spot=R_(20)),(0.05,1.75,1.5))
    aim(light('SPOT',(0.55,1.62,1.25),200,(.6,.74,.85),.05,spot=R_(25)),(0.05,1.85,1.65))      # cold light on its face
    aim(light('AREA',(0,1.0,2.4),25,(.5,.62,.75),1.5),(0.2,-0.5,0.3))                   # faint spill into the room
    down={**POSES['slump'],'neck01':(0,-.9,.6)}
    up={**POSES['still_wrong'],'spine03':(0,-.25,1),'spine01':(0,-.35,1),'neck01':(0,-.35,1)}
    cur=[None]
    def step(k,n=20):
        if cur[0]: remove(cur[0])
        u=k/(n-1); u=1-(1-u)**2.2
        cur[0]=human(pose=blend(down,up,u),loc=(0.05,1.92-0.12*u,-1.15+0.88*u),yaw=0,head=(0,-10+12*u,14*u),**THING)
    return step
def kitchen_b():
    step=kitchen_b_setup()
    cam((-0.9,-2.2,1.35),(0.0,0.6,1.05),28)
    out('kitchen_b0',1.6)
    if ANIM: lib.render_anim(OUT+SLUG+'lean',lambda k: step(k,20),20,(0.28,0.04,0.62,0.66),1.6,fps=10)
    step(19,20); out('kitchen_b',1.6)

# ----------------------------------------------------------------- dawn: wet footprints from the sea up to the kitchen window
def prints():
    reset(); m=M()
    skygrad([(0,(.34,.33,.34)),(.5,(.48,.45,.44)),(1,(.24,.26,.30))],1.1); sky_light('dawn',.45,(1,.92,.85))
    aim(light('SUN',(0,0,10),1.8,(1,.9,.8),R_(8)),(0.5,0.8,-.6))
    island(m,seed=1); tower(m,False); cottage(m,False)
    pm=mat('print',(.012,.014,.014),.05)
    r=random.Random(4); p0=Vector((CX-1.6,-14.0,0)); p1=Vector((CX-1.1,CY-2.4,0)); n=16
    ZS=[0.0, 0.41, 1.162, 1.193, 1.1, 0.79, 0.726, 0.292, 0.437, 0.629, 0.737, 0.874, 0.972, 1.056, 1.123, 1.204]
    for i in range(n):
        t=i/(n-1); p=p0.lerp(p1,t); d=(p1-p0).normalized(); side=Vector((-d.y,d.x,0))*(0.16 if i%2 else -0.16)
        q=p+side;
        z=ZS[i]                  # ground height under each print (ray cast once; a ray cast per render ran out of memory)
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.24,location=(q.x,q.y,z+0.01)); o=bpy.context.object; o.scale=(0.42,1.0,0.012)
        o.rotation_euler=(0,0,math.atan2(d.y,d.x)-R_(90)); o.data.materials.append(pm)
    # salt and weed smeared on the window
    for i in range(9): bpy.ops.mesh.primitive_uv_sphere_add(radius=.5,location=(CX-1.05+(i-4)*0.045,CY-2.06,3.25+r.uniform(-.05,.08))); o=bpy.context.object; o.scale=(.018,.004,.42); o.data.materials.append(mat('smear',(.16,.18,.14),.1,alpha=.45))
    cam((CX-3.2,-13.2,2.1),(CX-1.2,CY-2.0,2.0),32); out('prints',3)

if __name__=='__main__':
    for a in sys.argv[1:]:
        if a=='kitchen': kitchen_a(); kitchen_b()
        else: globals()[a]()
