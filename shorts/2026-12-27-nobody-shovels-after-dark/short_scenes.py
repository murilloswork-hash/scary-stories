# Nobody Shovels After Dark (Daily Short, 2026-12-27): a snowed-in street at midnight, the only shoveled path on the block,
# and the thing that walks up it, picks up the shovel, and starts digging toward the bedroom window.
# VERT=1 OUT=$WORK/vplates/ PCT=80 SAMP=14 python3 short_scenes.py hook street dig path window porch side
import os, sys, math, random
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,os.path.join(H,'..','..','pipeline','blender'))
from lib import *; import lib
from real import surface, sky_light
from human import human, blend, remove, POSES, _arms, pose_verts
OUT=os.environ.get('OUT',os.environ.get('WORK','/home/claude/work')+'/vplates/'); os.makedirs(OUT,exist_ok=True)
ANIM=os.environ.get('ANIM','1')=='1'; R_=math.radians
def out(n,near): render(OUT+n+'.png'); render_disp(OUT+n+'_d.png',near); print('RENDERED',n,flush=True)

SNOW=0.55                     # snow depth on the ground
PX=0.55                       # half width of the shoveled path
STREET=(-21.6,-13.6)          # plowed street (y range)
FIG=(0.0,-12.9)               # where it stands at the end of the path, under the streetlight
LAMP=(1.5,-14.2,5.9)          # streetlight head
WIN=(-2.9,-1.0,0.75,2.4)      # living-room window in the front wall: x0,x1,z0,z1
BED=(2.0,3.4,0.95,2.25)       # bedroom window in the right side wall (x=5): y0,y1,z0,z1
MANKW=dict(body='man_thin',outfit='long',eyes='pale',dead=True,hair='short',haircol=(.02,.02,.018),top=(.035,.035,.04),legs=(.03,.03,.035),seed=5)

def M():
    m={}
    m['snow']=surface('crumpled',(.46,.50,.58),size=1.6,rough=.55,grime=.06,relief=.9)
    m['snowroof']=surface('crumpled',(.40,.44,.50),size=2.5,rough=.65,grime=.15,relief=.5)
    m['asph']=surface('concrete',(.045,.045,.05),size=3,rough=.55,grime=.5,wet=.35)
    m['walk']=surface('concrete',(.16,.165,.18),size=2,rough=.7,grime=.6,wet=.2)
    m['pine']=mat('pine',(0.010,0.018,0.012),0.85)
    m['trim']=surface('grain',(.30,.30,.28),rough=.6,grime=.5)
    m['door']=surface('planks',(.14,.035,.03),rough=.5,grime=.5)
    m['inwall']=surface('peeling',(.20,.18,.15),rough=.85,grime=.6)
    m['floor']=surface('planks',(.10,.065,.04),rough=.6,grime=.6)
    m['metal']=surface('scratched',(.08,.08,.085),rough=.45,metal=.8,grime=.6)
    m['darkglass']=mat('dglass',(.008,.010,.014),rough=.06)
    m['litwin']=mat('litwin',(1,.72,.42),.5,emit=(1,.66,.36),estr=3.0)
    m['curtain']=surface('crumpled',(.16,.13,.10),size=.6,rough=.95,grime=.3,relief=.8)
    m['shovel']=mat('shovel',(.30,.04,.03),.45)
    m['handle']=surface('grain',(.30,.20,.11),rough=.55,grime=.4)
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
def cutbox(o,x0,x1,y0,y1,z0=-1,z1=3):
    c=box('cutter',((x0+x1)/2,(y0+y1)/2,(z0+z1)/2),(x1-x0,y1-y0,z1-z0)); cut(o,c); bpy.data.objects.remove(c,do_unlink=True)
def lump(loc,s,m,rz=0):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=20,ring_count=10,radius=1,location=loc); o=bpy.context.object; o.scale=s; o.rotation_euler=(0,0,rz); o.data.materials.append(m); return o
def prism(name,x0,x1,y0,y1,z,rh,m):
    ym=(y0+y1)/2; V=[(x0,y0,z),(x1,y0,z),(x1,y1,z),(x0,y1,z),(x0,ym,z+rh),(x1,ym,z+rh)]
    F=[(0,1,2,3),(0,4,5,1),(3,2,5,4),(0,3,4),(1,5,2)]
    me=bpy.data.meshes.new(name); me.from_pydata(V,[],F); me.update(); o=bpy.data.objects.new(name,me); bpy.context.collection.objects.link(o); me.materials.append(m); return o
def roof(x0,x1,y0,y1,h,rh,m,ov=.45,th=.28):
    ym=(y0+y1)/2; hd=(y1-y0)/2; a=math.atan2(rh,hd); L=(hd+ov)/math.cos(a)
    for s in (1,-1):
        ye=y0-ov if s==1 else y1+ov; ze=h-ov*math.tan(a)
        cy=(ye+ym)/2; cz=(ze+h+rh)/2
        nx=-math.sin(a)*s; nz=math.cos(a)                                 # outward normal of the slab
        b=box('roof',(  (x0+x1)/2, cy+nx*th/2, cz+nz*th/2),(x1-x0+.7,L,th),m); b.rotation_euler=(a*s,0,0)

def night(fill=.13,moon=.8):
    skygrad([(0,(.016,.020,.034)),(.5,(.012,.016,.030)),(.56,(.005,.007,.014)),(1,(.0015,.002,.005))],1)
    sky_light('night',fill,(.6,.75,1))
    aim(light('SUN',(0,60,20),moon,(.62,.72,1),R_(1.5)),(0.45,.35,-0.55))

def house(m,cx,yf,face,w,d,h,col,lit=(),rh=2.2,seed=0):
    """a plain house; face=-1: front wall at yf facing -y (body toward +y); face=+1: front at yf facing +y."""
    y0,y1=(yf,yf+d) if face<0 else (yf-d,yf)
    sid=surface('planks',col,size=1.4,rough=.7,grime=.6,turn=90,name='siding%d'%seed)
    box('walls',(cx,(y0+y1)/2,h/2),(w,d,h),sid); prism('gable',cx-w/2,cx+w/2,y0,y1,h,rh,sid); roof(cx-w/2,cx+w/2,y0,y1,h,rh,m['snowroof'])
    box('chim',(cx+w*.28,(y0+y1)/2+.8,h+rh*.8),(.6,.6,2.0),surface('cobble',(.12,.07,.05),name='brick%d'%seed))
    yw=yf+(-.03 if face<0 else .03)
    wins=[(cx-w*.3,1.6),(cx+w*.3,1.6)]+([(cx-w*.3,h-1.4),(cx+w*.3,h-1.4)] if h>4 else [])
    for i,(x,z) in enumerate(wins):
        plane('win',(x,yw,z),(1.3,1.4),m['litwin'] if i in lit else m['darkglass'],rot=(R_(90),0,0))
        for dx,dz,sx,sz in ((0,.74,1.5,.1),(0,-.74,1.6,.12),(-.7,0,.1,1.5),(.7,0,.1,1.5),(0,0,.06,1.4)):
            box('wtrim',(x+dx,yw+(-.04 if face<0 else .04),z+dz),(sx,.08,sz),m['trim'])
        if i in lit: light('POINT',(x,yf-face*-1.2,z),30,(1,.66,.36),.5)
    plane('fdoor',(cx,yw,1.1),(1.0,2.1),m['door'],rot=(R_(90),0,0))

def ground(m,trench=False):
    box('base',(0,-10,-.05),(200,200,.1),m['asph'])
    s=box('snow',(0,-10,SNOW/2-.02),(200,160,SNOW+.04),m['snow'])
    cutbox(s,-100,100,STREET[0],STREET[1])                       # plowed street
    cutbox(s,-PX,PX,STREET[1]-.1,0.2)                            # my shoveled path
    cutbox(s,-1.3,1.3,-1.75,0.2)                                 # porch
    cutbox(s,-5,5,0,9)                                           # my house
    if trench:                                                   # the new trench: from the porch, around the side, to the bedroom window
        cutbox(s,1.2,8.1,-1.45,-.55)
    plane('pathsurf',(0,(STREET[1]+0.2)/2,.006),(2*PX,-STREET[1]+.2),m['walk'])
    r=random.Random(3)
    bv=s.modifiers.new('bv','BEVEL'); bv.width=.14; bv.segments=4; bv.limit_method='ANGLE'                # soft, rounded cut edges
    tx=bpy.data.textures.new('snowlump','CLOUDS'); tx.noise_scale=.35
    s.modifiers.new('sub','SUBSURF').levels=0
    for i in range(70):                                          # plow berms along the street
        x=r.uniform(-60,60); sy=r.choice((0,1)); y=STREET[sy]+(-.4 if sy==0 else .4)*r.uniform(.6,1.4)
        if sy==1 and abs(x)<PX+.5: continue
        lump((x,y,.25),(r.uniform(1.2,2.6),r.uniform(.6,1.0),r.uniform(.45,.8)),m['snow'],r.uniform(-.2,.2))

def myhouse(m,lit_room=False,porch=True):
    sid=surface('planks',(.22,.24,.26),size=1.4,rough=.7,grime=.6,turn=90,name='mysiding')
    T=.16; h=3.0
    def fw(x0,x1,z0,z1): box('fw',((x0+x1)/2,-T/2,(z0+z1)/2),(x1-x0,T,z1-z0),sid); box('fwi',((x0+x1)/2,.01,(z0+z1)/2),(x1-x0,.02,z1-z0),m['inwall'])
    fw(-5,WIN[0],0,h); fw(WIN[0],WIN[1],0,WIN[2]); fw(WIN[0],WIN[1],WIN[3],h); fw(WIN[1],5,0,h)
    def sw(y0,y1,z0,z1): box('sw',(5+T/2,(y0+y1)/2,(z0+z1)/2),(T,y1-y0,z1-z0),sid); box('swi',(4.99,(y0+y1)/2,(z0+z1)/2),(.02,y1-y0,z1-z0),m['inwall'])
    sw(0,BED[0],0,h); sw(BED[0],BED[1],0,BED[2]); sw(BED[0],BED[1],BED[3],h); sw(BED[1],9,0,h)
    box('lw',(-5-T/2,4.5,h/2),(T,9,h),sid); box('bw',(0,9+T/2,h/2),(10,T,h),sid)
    box('floor',(0,4.5,.1),(10,9,.2),m['floor']); box('ceil',(0,4.5,h-.05),(10,9,.1),m['inwall'])
    prism('gable',-5.08,5.08,-T,9+T,h,2.4,sid); roof(-5.08,5.08,-T,9+T,h,2.4,m['snowroof'])
    box('partition',(1.6,4.5,h/2),(.12,9,h),m['inwall'])
    # window glass + trim (front and side)
    gl=glass(.10)
    plane('wglass',((WIN[0]+WIN[1])/2,-.08,(WIN[2]+WIN[3])/2),(WIN[1]-WIN[0],WIN[3]-WIN[2]),gl,rot=(R_(90),0,0))
    for dx,dz,sx,sz in ((0,(WIN[3]-WIN[2])/2+.05,WIN[1]-WIN[0]+.24,.1),(0,-(WIN[3]-WIN[2])/2-.05,WIN[1]-WIN[0]+.3,.12),(-(WIN[1]-WIN[0])/2-.06,0,.12,WIN[3]-WIN[2]+.2),((WIN[1]-WIN[0])/2+.06,0,.12,WIN[3]-WIN[2]+.2),(0,0,.05,WIN[3]-WIN[2])):
        box('trim',((WIN[0]+WIN[1])/2+dx,-T-.03,(WIN[2]+WIN[3])/2+dz),(sx,.06,sz),m['trim'])
    box('sill_in',((WIN[0]+WIN[1])/2,.08,WIN[2]-.02),(WIN[1]-WIN[0]+.2,.18,.04),m['trim'])
    plane('bglass',(5+T/2,(BED[0]+BED[1])/2,(BED[2]+BED[3])/2),(BED[1]-BED[0],BED[3]-BED[2]),gl,rot=(R_(90),0,R_(90)))
    for dy,dz,sy,sz in ((0,(BED[3]-BED[2])/2+.05,BED[1]-BED[0]+.24,.1),(0,-(BED[3]-BED[2])/2-.05,BED[1]-BED[0]+.3,.12),(-(BED[1]-BED[0])/2-.06,0,.12,BED[3]-BED[2]+.2),((BED[1]-BED[0])/2+.06,0,.12,BED[3]-BED[2]+.2)):
        box('btrim',(5+T+.03,(BED[0]+BED[1])/2+dy,(BED[2]+BED[3])/2+dz),(.06,sy,sz),m['trim'])
    box('bsill',(4.92,(BED[0]+BED[1])/2,BED[2]-.02),(.18,BED[1]-BED[0]+.2,.04),m['trim'])
    # curtains inside both windows
    r=random.Random(9)
    for i in range(5):
        box('curt',(WIN[0]-.05+i*.07,.12+r.uniform(0,.06),1.55),(.09,.05,2.3),m['curtain'])
        box('bcurt',(4.86-r.uniform(0,.06),BED[1]+.05-i*.07,1.6),(.05,.09,2.3),m['curtain'])
    # door, porch, porch light, shovel
    box('door',(0,-T-.02,1.25),(.9,.06,2.1),m['door']); cyl(.03,(.32,-T-.07,1.2),(.32,-T-.11,1.2),m['metal'])
    for dx in (-.5,.5): box('dtrim',(dx,-T-.04,1.25),(.1,.06,2.25),m['trim'])
    box('porch',(0,-.9,.1),(2.6,1.7,.2),surface('planks',(.14,.10,.07),rough=.6,grime=.7,name='porchboards'))
    box('step',(0,-1.95,.06),(1.2,.4,.12),m['walk'])
    if porch:
        cyl(.07,(.85,-T-.1,2.25),(.85,-T-.1,2.45),m['metal']); s=lump((.85,-T-.12,2.2),(.07,.07,.1),mat('bulb',(1,.7,.4),.3,emit=(1,.62,.3),estr=25))
        light('POINT',(.85,-.45,2.15),70,(1,.62,.32),.08)
    if lit_room:
        light('POINT',(-2.0,3.0,2.2),40,(1,.66,.36),.3)
        plane('lw',((WIN[0]+WIN[1])/2,-.07,(WIN[2]+WIN[3])/2),(WIN[1]-WIN[0],WIN[3]-WIN[2]),mat('glow',(1,.7,.4),.5,emit=(1,.62,.32),estr=.8),rot=(R_(90),0,0))

def shovel(m,top,bottom,blade_face=(0,-1,0)):
    """a snow shovel: wooden handle from top (grip) to bottom, a red plastic blade at the bottom"""
    t=Vector(top); b=Vector(bottom); d=(b-t).normalized()
    cyl(.018,t,b,m['handle'],10); cyl(.022,t-d*.02,t+d*.12,m['metal'],10)
    up=Vector((0,0,1)); side=d.cross(up).normalized() if abs(d.z)<.98 else Vector((1,0,0))
    nrm=side.cross(d).normalized()
    c=b-d*.2
    bl=box('blade',tuple(c),(.46,.03,.40),m['shovel']); bl.rotation_mode='QUATERNION'
    import mathutils
    bl.rotation_quaternion=mathutils.Matrix((side,nrm,d)).transposed().to_quaternion()
    return bl

def world_pt(pose,loc,yaw,head=(0,0,0),body='man_thin'):
    """joint positions of a posed figure in world space (to put things in its hands)"""
    V,J,*_=pose_verts(body,pose,head); low=V[:,2].min(); c,s=math.cos(yaw),math.sin(yaw)
    f=lambda p:(c*p[0]-s*p[1]+loc[0], s*p[0]+c*p[1]+loc[1], p[2]-low+.012+loc[2])
    return {k:f(v) for k,v in J.items()}

def neighborhood(m,lit_neighbor=True):
    house(m,-16,0,-1,9,8,3.0,(.18,.15,.12),lit=(),seed=1)
    house(m,16,0,-1,9,8,3.0,(.12,.15,.17),lit=(),seed=2)
    house(m,-31,0,-1,9,8,3.0,(.20,.20,.18),lit=(1,),seed=3)
    house(m,31,0,-1,9,8,3.0,(.16,.12,.10),lit=(),seed=4)
    house(m,0,-24,1,10,8,5.6,(.17,.16,.13),lit=(2,) if lit_neighbor else (),rh=2.4,seed=5)   # Mr. Aldous, across the street
    house(m,-17,-24,1,9,8,3.0,(.13,.14,.16),lit=(),seed=6)
    house(m,17,-24,1,9,8,3.0,(.19,.16,.15),lit=(),seed=7)
    forest((-70,70,16,50),300,9,17,m['pine'],seed=7)
    forest((-70,70,-70,-36),300,9,17,m['pine'],seed=8)
    # streetlight
    px,py=LAMP[0]+.3,STREET[1]+.6
    cyl(.09,(px,py,0),(px,py,LAMP[2]+.2),m['metal']); cyl(.05,(px,py,LAMP[2]+.15),(LAMP[0],LAMP[1],LAMP[2]+.15),m['metal'])
    box('lamphead',(LAMP[0],LAMP[1],LAMP[2]+.08),(.35,.6,.14),m['metal'])
    plane('lampglow',(LAMP[0],LAMP[1],LAMP[2]),(.28,.5),mat('sodium',(1,.6,.25),.3,emit=(1,.55,.2),estr=40),rot=(R_(180),0,0))
    l=light('SPOT',(LAMP[0],LAMP[1],LAMP[2]-.05),700,(1,.58,.28),.12,spot=R_(72)); aim(l,(LAMP[0]-.4,LAMP[1]+.8,0))
    l=light('POINT',(LAMP[0]+.4,LAMP[1]+1.5,LAMP[2]+12),4,(1,.56,.24),.5)

def figure(pose,loc,yaw,head=(0,0,0),face_light=None,rim=None,**kw):
    e=human(pose=pose,loc=loc,yaw=yaw,head=head,**{**MANKW,**kw})
    return e

def coldspot(src,target,energy,ang=22):
    aim(light('SPOT',src,energy,(.6,.74,1),.12,spot=R_(ang)),target)

# ---------------------------------------------------------------- plates
def hook():            # close: it stands at the end of my path under the streetlight; head lifts, pale eyes on me
    reset(); m=M(); night(.10); ground(m); myhouse(m,porch=True); neighborhood(m,lit_neighbor=False)
    yaw=R_(180); cur=[None]
    def step(k,n=20):
        if cur[0]: remove(cur[0])
        u=k/(n-1); t=u*u*(3-2*u)
        cur[0]=figure(POSES['stand'],(FIG[0],FIG[1],0),yaw,head=(-4*t,-16+18*t,13*t))
    coldspot((FIG[0]+.7,FIG[1]+2.4,.9),(FIG[0],FIG[1],1.62),70,18)                 # cold, from low, on the face
    coldspot((FIG[0]-.4,FIG[1]+3.2,2.2),(FIG[0],FIG[1],1.1),25,40)
    cam((FIG[0]+.5,FIG[1]+3.5,1.45),(FIG[0],FIG[1],1.42),110)
    step(0); out('hook',3.4)
    if ANIM: lib.render_anim(OUT+'lift',lambda k: step(k,20),20,(0.2,0.0,0.8,0.42),3.4,fps=8)
def street():          # the block, buried; one shoveled path, mine
    reset(); m=M(); night(.12); ground(m); myhouse(m,lit_room=True); neighborhood(m)
    shovel(m,(.95,-.55,1.25),(.75,-.25,.22))
    cam((-7.0,-18.0,4.6),(0,-6.5,0.4),32); out('street',8)
def dig():             # from the street end, up my clean path to the door; the shovel leaning on the porch
    reset(); m=M(); night(.10); ground(m); myhouse(m,lit_room=True); neighborhood(m)
    shovel(m,(.95,-.55,1.25),(.75,-.25,.22))
    cam((.15,-12.2,1.15),(0,0,1.25),42); out('dig',2.5)
def path():            # from my porch down the path to the street: A neighbor's window lit, B dark, C it stands there
    for n,litn,fig in (('path_a',True,False),('path_b',False,False),('path_c',False,True)):
        reset(); m=M(); night(.10); ground(m); myhouse(m); neighborhood(m,lit_neighbor=litn)
        shovel(m,(.95,-.55,1.25),(.75,-.25,.22))
        if fig:
            figure(POSES['stand'],(FIG[0],FIG[1],0),R_(180),head=(0,-4,10)); coldspot((FIG[0]+.6,FIG[1]+3,1.0),(FIG[0],FIG[1],1.6),90,16)
        cam((-.25,-1.25,1.72),(0,-22,1.9),40); out(n,1.5)
def window():          # from the dark living room through the window: it is halfway up the path / almost at the porch
    for n,y in (('window_a',-7.2),('window_b',-3.6)):
        reset(); m=M(); night(.10); ground(m); myhouse(m); neighborhood(m,lit_neighbor=False)
        shovel(m,(.95,-.55,1.25),(.75,-.25,.22))
        figure(POSES['walk'],(0,y,0),R_(180),head=(8,-8,6)); coldspot((.8,y+3.2,1.0),(0,y,1.6),60 if y<-5 else 35,16)
        coldspot((-.5,y-3,2.5),(0,y,1.4),60,25)
        cam((-1.75,1.05,1.58),(-.35,-8,.85),40); out(n,1.2)
def porch():           # through the window, right beside the door: it stares at me; then it holds my shovel
    for n,hold in (('porch_a',False),('porch_b',True)):
        reset(); m=M(); night(.10); ground(m); myhouse(m); neighborhood(m,lit_neighbor=False)
        loc=(.15,-.98,.2); camp=(-1.7,-.32,1.58)
        dx,dy=camp[0]-loc[0],camp[1]-loc[1]; yaw=math.atan2(dx,-dy)   # turned to stare at the window (faces -y at yaw 0)
        if hold:
            P={**_arms((.16,.03,-1),(.10,-.12,-1),(-.10,-.45,-.9),(-.05,-.95,-.15)),'spine01':(0,-.06,1)}
            figure(P,loc,yaw,head=(0,-6,8))
            J=world_pt(P,loc,yaw,head=(0,-6,8)); a=Vector(J['wrist.R'])
            fw=Vector((math.sin(yaw),-math.cos(yaw),0)); rt=Vector((math.cos(yaw),math.sin(yaw),0))
            bot=Vector((loc[0],loc[1],.22))+fw*.55-rt*.25; d=(a-bot).normalized()
            shovel(m,tuple(a+d*.12),tuple(bot))
        else:
            figure(POSES['stand'],loc,yaw,head=(0,-6,8)); shovel(m,(.95,-.55,1.25),(.75,-.25,.22))
        cam(camp,(.2,-1.15,1.3),40); out(n,1.6)
def side():            # my dark bedroom; outside, a deep drift against the house: an empty fresh trench / it, waist-deep in it, digging toward my window and looking in
    for n,fig in (('side_b',False),('side_a',True)):
        reset(); m=M(); night(.12,.9); ground(m,trench=True); myhouse(m); neighborhood(m,lit_neighbor=False)
        box('bed',(3.6,1.2,.45),(1.6,2.0,.5),m['curtain']); box('headb',(3.6,.25,.85),(1.7,.08,1.1),m['floor'])
        dr=box('drift',(8.3,2.6,.5),(6.0,8.0,1.0),m['snow'])               # wind-drifted snow piled along the side of the house
        cutbox(dr,7.0,8.1,-2.0,3.3); cutbox(dr,6.45,8.1,2.2,3.3)          # its trench: along the house, then turning toward my window
        bv=dr.modifiers.new('bv','BEVEL'); bv.width=.18; bv.segments=4; bv.limit_method='ANGLE'
        loc=(7.35,2.75,0)
        if fig:
            P={**_arms((.10,-.75,-.65),(.02,-.95,-.45),(-.08,-.85,-.5),(.0,-.9,-.45)),'spine03':(0,-.30,1),'spine01':(0,-.40,1),'neck01':(0,-.05,1)}
            yaw=R_(-90); hd=(0,-10,8)
            figure(P,loc,yaw,head=hd)
            J=world_pt(P,loc,yaw,head=hd); a=Vector(J['wrist.R'])
            bot=Vector((6.42,2.72,.62)); d=(a-bot).normalized()
            shovel(m,tuple(a+d*.15),tuple(bot))
            lump(tuple(bot+d*.18+Vector((0,0,.06))),(.16,.13,.07),m['snow'])   # snow on the blade
            coldspot((5.45,2.9,1.05),(7.2,2.75,1.45),110,14)                  # cold light on its face, from the window side
            coldspot((9.5,4.5,2.6),(7.35,2.75,1.2),60,30)                     # rim
        coldspot((5.6,5.0,2.8),(7.0,2.7,.6),70,45)
        cam((4.62,2.72,1.5),(7.35,2.72,1.3),36); out(n,2.2)
def storm():           # the same bedroom window earlier that night: untouched snow outside, the blizzard coming down
    reset(); m=M(); night(.12,.9); ground(m); myhouse(m); neighborhood(m,lit_neighbor=False)
    box('bed',(3.6,1.2,.45),(1.6,2.0,.5),m['curtain']); box('headb',(3.6,.25,.85),(1.7,.08,1.1),m['floor'])
    coldspot((5.6,5.0,2.8),(6.2,2.7,.6),70,45)
    cam((4.3,2.95,1.5),(7.0,2.6,1.15),27); out('storm',.8)
if __name__=='__main__':
    for a in sys.argv[1:]: globals()[a]()
