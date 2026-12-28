# Never Take the Last Order (Evening TikTok, 2026-12-27): a highway burger place after closing, a car with no headlights
# at the drive-thru speaker, a face pressed to the locked window, and an order on the screen with the closer's own name.
# VERT=1 OUT=$WORK/vplates/ PCT=80 SAMP=14 python3 short_scenes.py hook ext note counter lane window screen
import os, sys, math, random
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,os.path.join(H,'..','..','pipeline','blender'))
from lib import *; import lib
from real import surface, sky_light
from human import human, blend, remove, POSES, _arms
OUT=os.environ.get('OUT',os.environ.get('WORK','/home/claude/work')+'/vplates/'); os.makedirs(OUT,exist_ok=True)
ANIM=os.environ.get('ANIM','1')=='1'; R_=math.radians
def out(n,near):
    for o in bpy.data.objects:                       # light sources never show as blobs on camera
        if o.type=='LIGHT':
            try: o.visible_camera=False; o.visible_glossy=False
            except Exception: pass
    render(OUT+n+'.png'); render_disp(OUT+n+'_d.png',near); print('RENDERED',n,flush=True)

WIN=(2.8,4.4,1.05,2.10)          # drive-thru window in the west wall (x=0): y0,y1,z0,z1
CAR=(-6.9,11.4)                  # the car at the speaker
CARYAW=R_(27)                    # heading: toward the window, along the curving lane
FIG=(-0.30,3.20)                 # it stands at the window
WOMAN=dict(body='woman',outfit='coat',eyes='normal',dead=True,hair='long',hood=True,haircol=(.012,.011,.010),top=(.03,.03,.035),legs=(.03,.03,.035),skincol=(.40,.35,.33),seed=3)

def carpt(x,y,z=None):
    """a point in the car's own frame (x = driver side, -y = forward) in world space"""
    c,s=math.cos(CARYAW),math.sin(CARYAW); p=(CAR[0]+c*x-s*y, CAR[1]+s*x+c*y)
    return p if z is None else (p[0],p[1],z)

def M():
    m={}
    m['asph']=surface('concrete',(.05,.05,.055),size=3,rough=.5,grime=.5,wet=.45)
    m['curb']=surface('concrete',(.22,.22,.21),size=1.5,rough=.8,grime=.6)
    m['brick']=surface('cobble',(.16,.075,.05),size=1.2,rough=.8,grime=.6)
    m['inwall']=surface('cracked',(.30,.28,.24),size=2,rough=.75,grime=.5,relief=.6)
    m['tile']=surface('tile',(.20,.17,.14),size=1.2,rough=.35,grime=.7,wet=.2)
    m['steel']=surface('scratched',(.32,.32,.33),rough=.35,metal=.9,grime=.4)
    m['dark']=surface('scratched',(.03,.03,.032),rough=.4,metal=.3,grime=.3)
    m['paper']=surface('crumpled',(.62,.58,.48),size=.5,rough=.9,grime=.25,relief=.5)
    m['ink']=mat('ink',(.01,.01,.012),.6)
    m['tape']=mat('tape',(.55,.50,.38),.4,alpha=.85)
    m['paint']=mat('paint',(.10,.012,.012),.28,metal=.55)
    m['tyre']=mat('tyre',(.012,.012,.012),.8)
    m['rim']=mat('rim',(.25,.25,.26),.3,metal=.9)
    m['seat']=surface('leather',(.04,.035,.03),rough=.7,grime=.4)
    m['pine']=mat('pine',(0.010,0.018,0.012),0.85)
    m['menu']=mat('menu',(1,.95,.85),.5,emit=(1,.88,.70),estr=2.2)
    m['red']=mat('redsign',(1,.1,.05),.5,emit=(1,.08,.03),estr=9)
    m['amber']=mat('ambersign',(1,.6,.2),.5,emit=(1,.55,.15),estr=6)
    return m

def glass(refl=.12,tr=1.0,name='glass'):
    g=bpy.data.materials.new(name); g.use_nodes=True; nt=g.node_tree; nt.nodes.clear()
    t=nt.nodes.new('ShaderNodeBsdfTransparent'); t.inputs[0].default_value=(tr,tr,tr*1.02,1); gl=nt.nodes.new('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value=.03
    mx=nt.nodes.new('ShaderNodeMixShader'); mx.inputs[0].default_value=refl; o=nt.nodes.new('ShaderNodeOutputMaterial')
    nt.links.new(t.outputs[0],mx.inputs[1]); nt.links.new(gl.outputs[0],mx.inputs[2]); nt.links.new(mx.outputs[0],o.inputs['Surface']); return g
def cyl(r,p0,p1,m,verts=16):
    p0=Vector(p0); p1=Vector(p1); d=p1-p0
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts,radius=r,depth=d.length,location=(p0+p1)/2); o=bpy.context.object
    o.rotation_euler=d.to_track_quat('Z','Y').to_euler(); o.data.materials.append(m); return o
def bevel(o,w=.08,seg=3):
    b=o.modifiers.new('bv','BEVEL'); b.width=w; b.segments=seg; b.limit_method='ANGLE'; return o
def text(body,loc,rot,size,m,align='CENTER',name='txt',spacing=1.0,font=None):
    bpy.ops.object.text_add(location=loc,rotation=rot); o=bpy.context.object; o.name=name
    o.data.body=body; o.data.size=size; o.data.align_x=align; o.data.align_y='CENTER'; o.data.space_line=spacing
    if font: o.data.font=bpy.data.fonts.load(font,check_existing=True)
    o.data.materials.append(m); return o
FONT='/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf'
FONT=FONT if os.path.exists(FONT) else None

def night(fill=.10):
    skygrad([(0,(.014,.017,.028)),(.5,(.010,.013,.024)),(.56,(.004,.005,.010)),(1,(.0012,.0016,.004))],1)
    sky_light('night',fill,(.6,.75,1))
    aim(light('SUN',(0,60,20),.5,(.62,.72,1),R_(1.5)),(0.45,-.35,-0.55))

# ---------------------------------------------------------------- the set
def lot(m):
    box('asphalt',(0,0,-.05),(200,200,.1),m['asph'])
    for y in (-3,-.2):                                                     # lane curb along the building
        pass
    box('curb',(-.55,3.5,.08),(.3,13,.16),m['curb'])
    forest((-60,40,22,60),260,9,17,m['pine'],seed=4); forest((-70,-24,-30,30),200,9,17,m['pine'],seed=5)
    # parking-lot pole light, far, sodium
    for x,y in ((-14,-6),(10,-12)):
        cyl(.08,(x,y,0),(x,y,7.5),m['steel']); box('lh',(x,y,7.5),(.5,.3,.15),m['dark'])
        aim(light('SPOT',(x,y,7.3),900,(1,.58,.28),.15,spot=R_(80)),(x+.5,y+.5,0))

def building(m,inside_lights=1.0,win_open=False):
    T=.2; h=3.4
    def ww(x0,x1,y0,y1,z0,z1):        # west wall pieces (x=0)
        box('ww',(-T/2,(y0+y1)/2,(z0+z1)/2),(T,y1-y0,z1-z0),m['brick']); box('wwi',(.01,(y0+y1)/2,(z0+z1)/2),(.02,y1-y0,z1-z0),m['inwall'])
    ww(0,0,-2,WIN[0],0,h); ww(0,0,WIN[1],12,0,h); ww(0,0,WIN[0],WIN[1],0,WIN[2]); ww(0,0,WIN[0],WIN[1],WIN[3],h)
    box('ew',(10+T/2,5,h/2),(T,14,h),m['brick']); box('nw',(5,12+T/2,h/2),(10.4,T,h),m['brick'])
    box('sw',(5,-2-T/2,h/2),(10.4,T,h),m['brick'])
    box('floor',(5,5,.01),(10,14,.02),m['tile']); box('ceil',(5,5,h),(10.4,14.4,.1),m['inwall'])
    box('roofband',(5,5,h+.35),(10.8,14.8,.7),m['brick'])
    box('redband',(-.42,5,h+.35),(.04,14.6,.18),m['red'])                  # red strip along the top of the drive-thru wall
    # sliding window: fixed pane (front) + sliding pane (back); frame
    gl=glass(.14)
    yc=(WIN[0]+WIN[1])/2; zc=(WIN[2]+WIN[3])/2; hw=(WIN[1]-WIN[0])/2
    plane('fixed',(-.06,WIN[0]+hw/2,zc),(hw,WIN[3]-WIN[2]),gl,rot=(R_(90),0,R_(90)))
    sy=WIN[0]+hw/2+.05 if win_open else WIN[1]-hw/2
    plane('slide',(-.12,sy,zc),(hw,WIN[3]-WIN[2]),gl,rot=(R_(90),0,R_(90)))
    box('slideframe',(-.12,sy-hw/2,zc),(.05,.05,WIN[3]-WIN[2]),m['steel']); box('slideframe2',(-.12,sy+hw/2,zc),(.05,.05,WIN[3]-WIN[2]),m['steel'])
    for dz in (WIN[2],WIN[3]): box('wfr',(-.09,yc,dz),(.14,WIN[1]-WIN[0]+.1,.06),m['steel'])
    for dy in (WIN[0],WIN[1]): box('wfs',(-.09,dy,zc),(.14,.06,WIN[3]-WIN[2]+.06),m['steel'])
    box('latch',(-.05,WIN[1]-.07,zc),(.05,.04,.12),m['dark'])
    box('sillout',(-.3,yc,WIN[2]-.03),(.5,WIN[1]-WIN[0]+.3,.05),m['steel'])
    # counter under the window, register, bag stand
    box('counter',(.45,4.0,.5),(.9,6.0,1.0),surface('scratched',(.20,.20,.21),rough=.5,metal=.6,grime=.5,name='ctr'))
    box('ctop',(.45,4.0,1.01),(.95,6.1,.03),m['steel'])
    reg=box('register',(.5,1.85,1.18),(.45,.4,.3),m['dark']); bevel(reg,.03)
    box('regscreen',(.42,1.85,1.45),(.03,.36,.24),mat('rs',(.1,.2,.3),.3,emit=(.2,.45,.6),estr=.6),rot=(0,R_(-15),0))
    for i in range(3): box('bag',(.5,5.5+i*.22,1.17),(.18,.14,.3),surface('crumpled',(.35,.26,.16),size=.4,name='bagp'))
    # ceiling panels: half the lights already off (closing)
    for i,(x,y) in enumerate(((2.2,2.5),(2.2,6.5),(6,2.5),(6,6.5),(6,10.5))):
        on=i in (0,1) and inside_lights>0
        plane('panel',(x,y,h-.06),(.6,1.2),mat('pan%d'%i,(1,1,1),.5,emit=(.85,.95,1),estr=4*inside_lights) if on else m['steel'],rot=(R_(180),0,0))
        if on: light('AREA',(x,y,h-.1),55*inside_lights,(.85,.95,1),1.0,rot=(0,0,0))

def note(m):
    """the rule, taped to the wall above the headset hook, beside the window"""
    p=plane('paper',(.03,5.05,1.72),(.30,.40),m['paper'],rot=(R_(90),0,R_(90)))
    text("AFTER MIDNIGHT\nTHE SPEAKER\nSTAYS OFF.\n\nNO MATTER\nWHAT YOU HEAR.",(.045,5.05,1.74),(R_(90),0,R_(90)),.034,m['ink'],spacing=1.15,font=FONT)
    for dy,dz in ((-.12,.19),(.12,.19)): plane('tape',(.04,5.05+dy,1.72+dz),(.08,.03),m['tape'],rot=(R_(90),R_(30 if dy<0 else -30),R_(90)))
    # headset on a hook below the note
    cyl(.012,(.02,5.05,1.36),(.12,5.05,1.38),m['steel'])
    bpy.ops.mesh.primitive_torus_add(major_radius=.085,minor_radius=.011,location=(.13,5.05,1.30),rotation=(0,R_(90),0)); o=bpy.context.object; o.data.materials.append(m['dark'])
    for dy in (-.085,.085): cyl(.035,(.13,5.05+dy-.015*(1 if dy>0 else -1),1.25),(.13,5.05+dy+.015*(1 if dy>0 else -1),1.25),m['dark'],20)
    cyl(.005,(.13,5.135,1.24),(.22,5.10,1.16),m['dark']); bpy.ops.mesh.primitive_uv_sphere_add(radius=.014,location=(.22,5.10,1.16)); bpy.context.object.data.materials.append(m['dark'])
    sp=box('cord',(.10,5.13,1.0),(.01,.01,.4),m['dark'])

def menu_board(m,loc,face_yaw):
    """drive-thru menu board + speaker post, facing the car"""
    e=bpy.data.objects.new('mb',None); bpy.context.collection.objects.link(e); e.location=(loc[0],loc[1],0); e.rotation_euler=(0,0,face_yaw)
    parts=[box('mbpost',(0,0,1.1),(1.9,.25,2.2),m['dark']),box('mbface',(0,-.13,1.35),(1.7,.02,1.4),m['menu'])]
    for i in range(7): parts.append(box('mbline',(-.35,-.15,1.9-i*.17),(.8,.01,.05),m['dark']))
    for i in range(7): parts.append(box('mbline',(.55,-.15,1.9-i*.17),(.25,.01,.05),m['dark']))
    parts.append(box('spk',(1.35,-.2,1.05),(.45,.25,.6),m['dark'])); parts.append(box('spkgrill',(1.35,-.33,1.12),(.32,.01,.32),m['steel']))
    parts.append(box('spkpost',(1.35,-.2,.4),(.12,.12,.8),m['dark']))
    parts.append(box('canopy',(0,-.1,2.2),(2.1,.5,.08),m['dark']))
    for p in parts: p.parent=e
    l=light('AREA',(0,-.7,1.6),22,(1,.45,.15),1.0); l.parent=e; l.rotation_euler=(R_(-90),0,0)
    return e

def car(m,loc,yaw,door_open=False):
    """a dark sedan, headlights off; local frame faces -y, driver side is +x"""
    e=bpy.data.objects.new('car',None); bpy.context.collection.objects.link(e); e.location=(loc[0],loc[1],0); e.rotation_euler=(0,0,yaw)
    P=[]
    body=bevel(box('body',(0,0,.62),(1.82,4.7,.62),m['paint']),.14); P.append(body)
    P.append(bevel(box('hood',(0,-1.65,.95),(1.72,1.3,.08),m['paint']),.04))
    P.append(bevel(box('trunk',(0,1.85,.95),(1.72,.9,.08),m['paint']),.04))
    gl=glass(.30,.85,'carglass')
    cab=bevel(box('cabin',(0,.2,1.22),(1.55,2.3,.52),gl),.16); P.append(cab)
    P.append(bevel(box('roof',(0,.25,1.49),(1.5,1.8,.05),m['paint']),.03))
    for x in (-.76,.76):
        for y in (-.85,.2,1.2): P.append(box('pillar',(x,y,1.22),(.05,.08,.5),m['paint']))
    for x in (-.85,.85):
        for y in (-1.45,1.45):
            t=cyl(.34,(x-.11,y,.34),(x+.11,y,.34),m['tyre'],24); P.append(t); P.append(cyl(.2,(x+(.12 if x>0 else -.12),y,.34),(x+(.125 if x>0 else -.125),y,.34),m['rim'],20))
    for x in (-.6,.6): P.append(box('hl',(x,-2.36,.72),(.42,.03,.14),mat('hloff',(.08,.08,.085),.1,metal=.5)))
    for x in (-.6,.6): P.append(box('tl',(x,2.36,.75),(.4,.03,.12),mat('tloff',(.08,.01,.01),.2)))
    for x in (-.4,.4): P.append(box('seat',(x,-.05,.95),(.55,.55,.25),m['seat'])); P.append(box('seatb',(x,.25,1.25),(.55,.12,.6),m['seat']))
    P.append(box('wheel',(.4,-.55,1.15),(.35,.04,.35),m['tyre'],rot=(R_(60),0,0)))
    # driver's door (+x side): closed = flush panel, open = swung out on its front hinge
    d=bevel(box('door',(0,.55,0),(.07,1.1,.95),m['paint']),.03); d.location=(0,0,0)
    dw=box('doorwin',(0,.55,.68),(.03,.95,.42),gl); dw.parent=d
    hinge=bpy.data.objects.new('hinge',None); bpy.context.collection.objects.link(hinge); hinge.location=(.93,-.75,.62); d.parent=hinge
    d.location=(0,0,0)
    hinge.rotation_euler=(0,0,R_(-55) if door_open else 0); P.append(hinge)
    if door_open:
        l=light('POINT',(.1,.0,1.38),45,(1,.82,.6),.15); P.append(l)                # dome light: the seat is empty
    for p in P: p.parent=e
    return e

def counter_room(m,lights=1.0,win_open=False):
    reset(); m=M(); night(.08); lot(m); building(m,lights,win_open); note(m)
    menu_board(m,carpt(2.25,.45),CARYAW-R_(90))
    aim(light('SPOT',(-10.5,6.5,6.5),900,(1,.5,.22),.2,spot=R_(40)),(CAR[0]-1.5,CAR[1]+1.5,1.2))      # a lot light over the lane
    return m

# ---------------------------------------------------------------- plates
def woman(pose,loc,yaw,head=(0,0,0),mouth=0):
    return human(pose=pose,loc=loc,yaw=yaw,head=head,mouth=mouth,**WOMAN)
def facelight():
    aim(light('SPOT',(.70,2.30,1.0),45,(.62,.76,1),.06,spot=R_(20)),(FIG[0],FIG[1],1.55))    # cold, from low and to the side, through the glass
    aim(light('SPOT',(2.2,3.0,2.6),90,(1,.92,.8),.3,spot=R_(30)),(FIG[0],FIG[1],1.2))         # spill from the room on the body
    aim(light('SPOT',(-1.8,5.2,2.6),160,(.55,.7,1),.15,spot=R_(25)),(FIG[0],FIG[1],1.5))      # rim from behind
LEAN={**POSES['stand'],'spine03':(0,-.10,1),'spine01':(.0,-.18,1)}
def hook():            # close on the face pressed to the drive-thru window; its head slowly tilts
    m=counter_room(None,0.35); cur=[None]
    def step(k,n=20):
        if cur[0]: remove(cur[0])
        u=k/(n-1); t=u*u*(3-2*u)
        cur[0]=woman(LEAN,(FIG[0],FIG[1],0),R_(90),head=(-3+4*t,4-6*t,-2-26*t),mouth=.35*t)
    facelight()
    cam((1.05,3.20,1.56),(-.5,3.20,1.36),92); step(0); out('hook',1.3)
    if ANIM: lib.render_anim(OUT+'tilt',lambda k: step(k,20),20,(0.1,0.12,0.9,0.62),1.3,fps=8)
def ext():             # the burger place from the empty lot: half-dark, the drive-thru lane curving around the side
    reset(); m=M(); night(.12); lot(m); building(m,.6)
    menu_board(m,carpt(2.25,.45),CARYAW-R_(90))
    gl=mat('frontglow',(1,.85,.6),.4,emit=(1,.8,.55),estr=1.2)
    for x in (2.5,6.5): plane('frontwin',(x,-2.22,1.5),(2.8,1.6),gl,rot=(R_(90),0,0))
    box('signpole',(-6,-8,3.5),(.3,.3,7),m['steel'])
    box('signbox',(-6,-8,7.6),(3.4,.5,1.4),m['dark'])
    plane('signface',(-6,-8.26,7.6),(3.2,1.2),m['amber'],rot=(R_(90),0,0))
    text("BURGERS",(-6,-8.29,7.62),(R_(90),0,0),.8,m['ink'],font=FONT)
    box('dt',( -2.2,-3.4,.9),(.1,.8,.5),m['dark']); text("DRIVE\nTHRU",(-2.2,-3.46,.92),(R_(90),0,0),.16,m['amber'],font=FONT)
    box('dtpost',(-2.2,-3.4,.35),(.08,.08,.7),m['steel'])
    cam((-11.5,-19,1.7),(1.5,3,2.4),30); out('ext',12)
def note_p():          # the rule taped above the headset
    counter_room(None,1.0)
    aim(light('SPOT',(1.4,4.6,2.4),25,(1,.95,.85),.3,spot=R_(30)),(.03,5.05,1.6))
    cam((1.05,5.05,1.55),(0,5.05,1.53),40); out('note',.9)
def counter():         # behind the counter: the dark window, the headset on its hook, the rule
    counter_room(None,1.0)
    cam((3.2,1.2,1.75),(0,4.6,1.35),34); out('counter',2.5)
def lane():            # through the window, down the lane to the speaker: A empty, B a car with no lights, C its door open
    for n,c,door in (('lane_a',False,False),('lane_b',True,False),('lane_c',True,True)):
        m=counter_room(None,.35)
        if c: car(m,CAR,CARYAW,door)
        aim(light('SPOT',carpt(-4,-7,10),12000,(.5,.65,1),.3,spot=R_(16)),carpt(0,0,.9))     # cold moonlit rim on the car from behind
        cam((-1.6,3.0,1.3),(-6.6,11.4,.95),75); out(n,9)
def lane_off():       # the car at the speaker, the menu board light cut out (flickers in the edit)
    m=counter_room(None,.35); car(m,CAR,CARYAW,False)
    aim(light('SPOT',carpt(-4,-7,10),12000,(.5,.65,1),.3,spot=R_(16)),carpt(0,0,.9))
    for o in bpy.data.objects:
        if o.name.startswith('mbface'): o.data.materials[0]=m['dark']
        if o.type=='LIGHT' and o.parent and o.parent.name.startswith('mb'): o.data.energy=0
    cam((-1.6,3.0,1.3),(-6.6,11.4,.95),75); out('lane_off',9)
def door():           # closer, from the driver's side: the door hangs open, the dome light on, the seat empty
    m=counter_room(None,.35); car(m,CAR,CARYAW,True)
    aim(light('SPOT',carpt(3.5,-3.0,2.2),140,(.6,.74,1),.2,spot=R_(30)),carpt(1.2,-.2,1.0))
    cam(carpt(3.0,-3.9,1.7),carpt(1.0,-.4,.85),48); out('door',4.0)
def window():          # straight on to the drive-thru window: A shut and empty, B it is standing there, C slid open, empty
    for n,fig,op in (('window_a',False,False),('window_b',True,False),('window_c',False,True)):
        m=counter_room(None,.6,op)
        if fig: woman(LEAN,(FIG[0],FIG[1],0),R_(90),head=(-3,4,-2)); facelight()
        if op:                                   # slid open: it leans in through the gap, one arm reaching over the counter
            P={**_arms((.16,.03,-1),(.10,-.12,-1),(-.12,-1,-.25),(-.05,-1,-.05)),'spine03':(0,-.25,1),'spine01':(0,-.30,1)}
            woman(P,(-.50,4.02,0),R_(90),head=(0,10,-12),mouth=.3)
            aim(light('SPOT',(.8,3.7,1.0),90,(.62,.76,1),.06,spot=R_(22)),(-.2,4.02,1.45))
            aim(light('SPOT',(-1.8,5.6,2.6),160,(.55,.7,1),.15,spot=R_(25)),(-.5,4.02,1.5))
        cy=3.8 if op else 3.35; cam((1.45,cy,1.52),(0,cy,1.52),34); out(n,1.6)
def screen():          # the order screen on the wall: A no orders, B one item with my name
    for n,txt in (('screen_a',"NO ACTIVE ORDERS"),('screen_b',"#0041   12:52 AM\n\n1  DANA\n\n   TO GO")):
        reset(); m=M(); world((.002,.002,.003),1)
        box('wall',(0,.12,1.5),(3,.1,3),m['inwall'])
        mon=bevel(box('monitor',(0,0,1.5),(.62,.06,.40),m['dark']),.01)
        plane('scr',(0,-.032,1.5),(.56,.34),mat('scr',(.01,.015,.02),.2,emit=(.01,.025,.04),estr=.6),rot=(R_(90),0,0))
        g=mat('green',(.3,1,.4),.5,emit=(.35,1,.45),estr=3.5)
        if 'DANA' in txt:
            plane('bar',(0,-.034,1.62),(.56,.07),mat('bar',(.8,.1,.05),.5,emit=(.9,.12,.05),estr=2.5),rot=(R_(90),0,0))
            text("#0041      12:52 AM",(0,-.036,1.62),(R_(90),0,0),.035,mat('w',(1,1,1),.5,emit=(1,1,1),estr=3),font=FONT)
            text("1   DANA",(-.23,-.036,1.50),(R_(90),0,0),.075,g,align='LEFT',font=FONT)
            text("TO GO",(-.12,-.036,1.40),(R_(90),0,0),.045,g,align='LEFT',font=FONT)
        else:
            text(txt,(0,-.036,1.5),(R_(90),0,0),.04,g,font=FONT)
        box('bracket',(0,.08,1.5),(.1,.1,.1),m['steel'])
        rail=box('rail',(0,.04,1.98),(1.4,.05,.04),m['steel'])
        rr=random.Random(4)
        for i in range(6):
            x=-.62+i*.25+rr.uniform(-.03,.03); plane('oldticket',(x,.0,1.84),(.09,.26),m['paper'],rot=(R_(90),rr.uniform(-.06,.06),0))
            for j in range(5): plane('tline',(x,-.002,1.92-j*.035),(.06*rr.uniform(.5,1),.008),m['ink'],rot=(R_(90),0,0))
        pr=bevel(box('printer',(.12,-.05,1.06),(.26,.22,.16),m['dark']),.02)
        tk=plane('ticket',(.12,-.163,.92),(.10,.22),m['paper'],rot=(R_(90),0,0))
        if 'DANA' in txt:
            text("1 DANA\nTO GO",(.12,-.166,.95),(R_(90),0,0),.022,m['ink'],font=FONT,spacing=1.2)
        light('SPOT',(.6,-.8,1.4),8,(1,.95,.85),.2,spot=R_(30)); aim(bpy.context.object,(.12,-.15,1.0))
        light('POINT',(0,-.6,1.5),2,(.3,1,.5),.3)
        cam((0,-.98,1.45),(0,0,1.46),40); out(n,.9)
if __name__=='__main__':
    for a in sys.argv[1:]: {'note':note_p}.get(a,globals().get(a))()
