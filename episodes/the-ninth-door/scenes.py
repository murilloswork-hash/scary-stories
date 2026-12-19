# The Ninth Door - new plates (roadside motel in the snow)
# Usage: cd pipeline/blender && PCT=33 SAMP=8 python3 ../../episodes/the-ninth-door/scenes.py motel walk sign office keys deskkey
import os, sys, math, random
HERE=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE,'..','..','pipeline','blender'))
from lib import *
from scenes import mats
WORK=os.environ.get('WORK','/home/claude/work')
OUT=os.environ.get('OUT',WORK+'/plates/'); os.makedirs(OUT,exist_ok=True)
SLUG='the-ninth-door_'
def R(name, samples=40):
    render(OUT+SLUG+name+'.png', samples); print('RENDERED',name,flush=True)
def Z(name, far):
    render_depth(OUT+SLUG+name+'_z.png', far)

def text(body, loc, size, m, rot=(math.pi/2,0,0), extrude=0.01, align='CENTER'):
    bpy.ops.object.text_add(location=loc, rotation=rot); t=bpy.context.object; t.data.body=body; t.data.size=size
    t.data.align_x=align; t.data.align_y='CENTER'; t.data.extrude=extrude; t.data.materials.append(m); return t

def M2():
    M=mats()
    M['snow']=mat('snow',(0.62,0.66,0.74),0.8,bump=0.15,bscale=3,noise_col=(0.50,0.54,0.62))
    M['siding']=mat('siding',(0.52,0.46,0.36),0.8,bump=0.1,bscale=8,noise_col=(0.44,0.39,0.30))
    M['green']=mat('green',(0.07,0.20,0.13),0.45,bump=0.08,bscale=10,noise_col=(0.05,0.15,0.10))
    M['white']=mat('trimw',(0.62,0.60,0.55),0.6)
    M['concrete']=mat('conc',(0.30,0.30,0.30),0.9,bump=0.2,bscale=6,noise_col=(0.22,0.22,0.22))
    M['curtain']=mat('curt',(1,0.7,0.4),0.8,emit=(1,0.58,0.28),estr=0.7)
    M['curtain_dim']=mat('curtd',(0.12,0.10,0.08),0.9)
    M['glassdark']=mat('gd',(0.02,0.025,0.035),0.1)
    M['bulb']=mat('bulb',(1,0.8,0.5),0.4,emit=(1,0.72,0.40),estr=12)
    M['bulb_off']=mat('bulboff',(0.5,0.5,0.45),0.4)
    M['red']=mat('truckred',(0.35,0.03,0.03),0.35)
    M['tire']=mat('tire',(0.015,0.015,0.015),0.9)
    M['metal']=mat('metal',(0.5,0.5,0.52),0.35,metal=1.0)
    M['shadow']=mat('shadowfig',(0.002,0.002,0.002),1.0)
    return M

ROOM_W=4.0
def room_order(nine): return [1,2,3,9,4,5,6,7,8] if nine else [1,2,3,4,5,6,7,8]

# ---------------- the motel block ----------------
def motel(M, nine=False, lit=(3,), figure=False, porch=True, office_lit=True, snowdeep=False):
    order=room_order(nine); n=len(order); L=n*ROOM_W
    # building body (office at x -6..0, rooms 0..L); facade 0..0.6 with real openings
    box('body',(L/2-3,4.3,1.5),(L+6,7.4,3.0),M['siding'])
    box('offfacade',(-3.0,0.3,1.5),(6.0,0.6,3.0),M['siding'])
    box('roof',(L/2-3,3.0,3.15),(L+6.6,10.6,0.3),M['roof'])
    box('roofsnow',(L/2-3,3.0,3.38+(0.12 if snowdeep else 0)),(L+6.6,10.6,0.16+(0.24 if snowdeep else 0)),M['snow'])
    box('fascia',(L/2-3,-2.3,2.95),(L+6.6,0.12,0.4),M['white'])
    box('walk',(L/2-3,-1.1,0.075),(L+6,2.2,0.15),M['concrete'])
    for i in range(n+2):
        x=-6+i*(L+6)/(n+1); box('post',(x,-2.1,1.5),(0.14,0.14,2.9),M['white'])
    num_m=mat('numbrass',(0.85,0.62,0.26),0.35)
    def fb(a,b,z0,z1,y0=0.0,y1=0.6,m=None): box('fac',((a+b)/2,(y0+y1)/2,(z0+z1)/2),(b-a,y1-y0,z1-z0),m or M['siding'])
    for j,num in enumerate(order):
        x0=j*ROOM_W
        fb(x0,x0+4,2.25,3.0); fb(x0,x0+0.52,0,2.25); fb(x0+1.48,x0+2.0,0,2.25); fb(x0+3.6,x0+4,0,2.25)
        fb(x0+2.0,x0+3.6,0,1.0); fb(x0+2.0,x0+3.6,2.1,2.25)
        # door in its opening
        box('door',(x0+1.0,0.06,1.2),(0.96,0.08,2.1),M['green'])
        for (a,b,c,d_) in ((x0+0.46,x0+0.54,0.15,2.3),(x0+1.46,x0+1.54,0.15,2.3),(x0+0.46,x0+1.54,2.22,2.3)):
            box('dfr',((a+b)/2,-0.01,(c+d_)/2),(b-a,0.04,d_-c),M['white'])
        bpy.ops.mesh.primitive_cylinder_add(radius=0.035,depth=0.06,location=(x0+1.36,0.0,1.15),rotation=(math.pi/2,0,0)); bpy.context.object.data.materials.append(M['brass'])
        text(str(num),(x0+1.0,0.005,1.70),0.56,num_m,extrude=0.008)
        # window: recessed curtain, thin white frame
        on=num in lit
        box('curtain',(x0+2.8,0.56,1.55),(1.6,0.02,1.1),M['curtain'] if on else M['curtain_dim'])
        if on: light('POINT',(x0+2.8,0.48,1.6),10,(1,0.65,0.35),0.3)
        for (a,b,c,d_) in ((x0+1.96,x0+2.04,0.96,2.14),(x0+3.56,x0+3.64,0.96,2.14),(x0+1.96,x0+3.64,0.96,1.04),(x0+1.96,x0+3.64,2.06,2.14),(x0+2.78,x0+2.82,1.0,2.1)):
            box('wfr',((a+b)/2,0.0,(c+d_)/2),(b-a,0.05,d_-c),M['white'])
        if not on: box('glass',(x0+2.8,0.02,1.55),(1.6,0.005,1.1),mat('glassd2',(0.03,0.035,0.045),0.08,alpha=0.85))
        if figure and num==9:
            fx=x0+2.62; S=M['shadow']; Y=0.3
            def limb(p0,p1,r):
                p0=Vector(p0); p1=Vector(p1); d=p1-p0
                bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=d.length,location=(p0+p1)/2); o=bpy.context.object
                o.rotation_euler=d.to_track_quat('Z','Y').to_euler(); o.data.materials.append(S)
                bpy.ops.mesh.primitive_uv_sphere_add(radius=r,location=p1); bpy.context.object.data.materials.append(S)
            bpy.ops.mesh.primitive_cone_add(vertices=32,radius1=0.17,radius2=0.23,depth=1.45,location=(fx,Y,0.85)); o=bpy.context.object; o.scale=(1,0.5,1); o.data.materials.append(S)
            bpy.ops.mesh.primitive_uv_sphere_add(radius=0.23,location=(fx,Y,1.55)); o=bpy.context.object; o.scale=(1,0.5,0.45); o.data.materials.append(S)
            limb((fx,Y,1.55),(fx,Y,1.68),0.06)
            bpy.ops.mesh.primitive_uv_sphere_add(radius=0.11,location=(fx,Y,1.79)); o=bpy.context.object; o.scale=(0.95,0.8,1.2); o.data.materials.append(S)
            limb((fx+0.17,Y,1.58),(fx+0.33,Y,1.74),0.05)
            limb((fx+0.33,Y,1.74),(fx+0.37,Y,1.95),0.045)
            bpy.ops.mesh.primitive_uv_sphere_add(radius=0.055,location=(fx+0.375,Y,1.99)); o=bpy.context.object; o.scale=(0.8,0.6,1.2); o.data.materials.append(S)
            limb((fx-0.18,Y,1.55),(fx-0.22,Y,1.1),0.05)
        # porch light over door
        box('lamp',(x0+1.0,-0.07,2.5),(0.18,0.14,0.18),M['bulb'] if porch else M['bulb_off'])
        if porch: light('POINT',(x0+1.0,-0.45,2.35),45,(1,0.7,0.4),0.15)
    # office (left end)
    box('offwinfr',(-3.0,-0.01,1.5),(3.2,0.04,1.7),M['white'])
    box('offwin',(-3.0,-0.04,1.5),(3.0,0.02,1.5),mat('offc',(1,0.7,0.4),0.8,emit=(1,0.58,0.28),estr=0.35) if office_lit else M['curtain_dim'])
    if office_lit: light('POINT',(-3.0,-0.6,1.6),15,(1,0.7,0.4),0.5)
    box('offdoor',(-5.0,-0.03,1.2),(0.96,0.06,2.1),M['green'])
    text('OFFICE',(-3.0,-0.03,2.6),0.28,M['white'])
    if porch: box('offlamp',(-5.0,-0.08,2.5),(0.18,0.14,0.18),M['bulb']); light('POINT',(-5.0,-0.45,2.35),45,(1,0.7,0.4),0.15)
    return L

def lot(M):
    plane('snowground',(0,0,0),(600,600),M['snow'])
    forest((-80,120,14,90),420,9,19,M['pine'],seed=21)
    forest((-90,-30,-60,10),70,8,16,M['pine'],seed=22,avoid=lambda x,y: x>-40)
    forest((60,130,-60,10),90,8,16,M['pine'],seed=23)

def sign(M, on=True, vacancy=True):
    sx,sy=-10.0,-9.0
    bpy.ops.mesh.primitive_cylinder_add(radius=0.12,depth=7.0,location=(sx,sy,3.5)); bpy.context.object.data.materials.append(M['metal'])
    box('signbox',(sx,sy,6.6),(4.6,0.4,1.8),mat('signface',(0.05,0.10,0.07),0.6))
    box('signsnow',(sx,sy,7.56),(4.6,0.45,0.12),M['snow'])
    box('signedge',(sx,sy,6.6),(4.75,0.3,1.95),M['white'])
    fw=mat('signtext',(0.95,0.92,0.8),0.5,emit=(1,0.92,0.75),estr=(5 if on else 0))
    text('EVERGREEN',(sx,sy-0.22,6.95),0.62,fw,extrude=0.02)
    text('MOTEL  -  8 ROOMS',(sx,sy-0.22,6.25),0.34,fw,extrude=0.02)
    box('vacbox',(sx,sy,5.3),(3.4,0.3,0.7),mat('vacface',(0.02,0.02,0.02),0.6))
    neon=mat('neon',(1,0.1,0.06),0.4,emit=(1,0.06,0.03),estr=(30 if vacancy else 0)) if vacancy else mat('neonoff',(0.05,0.02,0.02),0.6)
    text('VACANCY',(sx,sy-0.17,5.3),0.48,neon,extrude=0.02)
    if on: la=light('AREA',(sx,sy-2.5,5.0),120,(1,0.92,0.8),2.0); aim(la,(sx,sy,6.6))
    if vacancy: light('POINT',(sx,sy-0.6,5.3),60,(1,0.08,0.04),0.6)

def truck(M, deep=False):
    tx,ty=11.0,-7.5
    box('cab',(tx,ty+1.2,1.5),(2.2,1.8,1.4),M['red']); box('hood',(tx,ty+2.6,1.15),(2.2,1.2,0.75),M['red'])
    box('bed',(tx,ty-1.2,1.1),(2.2,2.8,0.8),M['red']); box('bedin',(tx,ty-1.2,1.3),(1.9,2.5,0.5),M['dark'])
    box('wind',(tx,ty+2.08,1.75),(2.0,0.05,0.7),M['glassdark'])
    for x in (tx-1.0,tx+1.0):
        for y in (ty+2.4,ty-1.6):
            bpy.ops.mesh.primitive_cylinder_add(radius=0.42,depth=0.35,location=(x,y,0.42),rotation=(0,math.pi/2,0)); bpy.context.object.data.materials.append(M['tire'])
    sd=0.7 if deep else 0.12
    box('cabsnow',(tx,ty+1.2,2.2+sd/2),(2.25,1.85,sd),M['snow']); box('hoodsnow',(tx,ty+2.6,1.52+sd/2),(2.25,1.25,sd),M['snow'])
    box('bedsnow',(tx,ty-1.2,1.5+sd/2),(2.25,2.85,sd),M['snow'])
    if deep:
        for (x,y) in ((tx-1.2,ty+0.5),(tx+1.2,ty+0.5),(tx,ty+3.3),(tx,ty-2.8)):
            bpy.ops.mesh.primitive_uv_sphere_add(radius=1.25,location=(x,y,-0.2)); o=bpy.context.object; o.scale=(1.4,2.4,1.15); o.data.materials.append(M['snow'])

def lotlamp(M, on=True):
    bpy.ops.mesh.primitive_cylinder_add(radius=0.1,depth=6,location=(24,-14,3)); bpy.context.object.data.materials.append(M['metal'])
    box('lamphead',(24,-13.4,6.0),(0.5,1.2,0.25),M['metal'])
    if on:
        box('lampglow',(24,-13.4,5.86),(0.4,1.0,0.04),mat('sodium',(1,0.6,0.2),0.4,emit=(1,0.55,0.18),estr=40))
        l=light('SPOT',(24,-13.4,5.8),6000,(1,0.6,0.25),0.3,spot=math.radians(110)); aim(l,(22,-10,0))

def night_world():
    world(); skygrad([(0.0,(0.004,0.005,0.008)),(0.5,(0.035,0.045,0.075)),(0.6,(0.015,0.02,0.035)),(1.0,(0.003,0.004,0.008))],1.0)
    mo=light('SUN',(0,0,10),0.25,(0.55,0.65,1.0),0.02); mo.rotation_euler=(math.radians(60),0,math.radians(200))

def dawn_world():
    world(); skygrad([(0.0,(0.16,0.18,0.21)),(0.5,(0.46,0.47,0.52)),(0.6,(0.34,0.38,0.46)),(1.0,(0.20,0.25,0.34))],1.0)
    s=light('SUN',(0,0,10),0.9,(0.85,0.88,1.0),0.3); s.rotation_euler=(math.radians(70),0,math.radians(150))

def shot_motel(kind='night'):
    sc=reset(); M=M2(); lot(M)
    if kind=='night':
        motel(M,False,lit=()); sign(M,True,True); lotlamp(M,True); night_world()
    else:
        motel(M,False,lit=(),porch=False,office_lit=False,snowdeep=True); sign(M,False,False); lotlamp(M,False); truck(M,deep=True); dawn_world()
    cam((-17,-20,1.8),(5,0,3.6),24)
    R('motel_'+kind,40); Z('motel_'+kind,90)

def shot_walk(k):
    sc=reset(); M=M2(); lot(M); night_world(); lotlamp(M,True)
    if k=='8': motel(M,False,lit=(3,))
    elif k=='9': motel(M,True,lit=(3,9))
    elif k=='9e': motel(M,True,lit=(9,))
    elif k=='9w': motel(M,True,lit=(9,),figure=True)
    if k in ('9e','9w'): cam((8.0,-5.6,1.65),(15.2,0.3,1.6),30)
    else: cam((3.0,-7.8,1.65),(13.5,0.0,1.5),26)
    R('walk_'+k,40)
    if k=='8': Z('walk_8',70)

def shot_sign():
    for k,vac in (('on',True),('off',False)):
        sc=reset(); M=M2(); lot(M); night_world(); sign(M,vac,vac); motel(M,False,lit=(),porch=vac)
        cam((-12.2,-15.5,1.6),(-9.3,-9,5.6),32)
        R('sign_'+k,40)

# ---------------- office interior ----------------
def office(M, figure=False, ninth=False, deskkey=False):
    W=mat('panel',(0.28,0.17,0.09),0.6,bump=0.1,wood=True,bscale=5)
    plane('floor',(0,0,0),(8,8),mat('lino',(0.20,0.18,0.14),0.6,bump=0.05,bscale=10,noise_col=(0.15,0.13,0.10)))
    plane('ceil',(0,0,2.6),(8,8),mat('ceil',(0.5,0.48,0.44),0.9),rot=(math.pi,0,0))
    box('backwall',(0,2.4,1.3),(8,0.1,2.6),W); box('lwall',(-3.2,0,1.3),(0.1,8,2.6),W); box('rwall',(3.2,0,1.3),(0.1,8,2.6),W)
    # front wall with big window (opening x -1.6..1.6, z 0.9..2.2)
    box('fw_low',(0,-3.0,0.45),(8,0.12,0.9),W); box('fw_top',(0,-3.0,2.4),(8,0.12,0.4),W)
    box('fw_l',(-2.4,-3.0,1.55),(1.6,0.12,1.3),W); box('fw_r',(2.4,-3.0,1.55),(1.6,0.12,1.3),W)
    for x in (-1.6,0.0,1.6): box('mul',(x,-3.0,1.55),(0.07,0.14,1.3),M['white'])
    box('sill',(0,-2.92,0.9),(3.4,0.3,0.05),M['white'])
    # counter
    box('counter',(0,0.0,0.5),(3.6,0.7,1.0),W); box('ctop',(0,0.0,1.02),(3.8,0.8,0.04),mat('formica',(0.36,0.33,0.27),0.35))
    # register book
    paper=mat('paper',(0.80,0.76,0.64),0.85,bump=0.03,bscale=30,noise_col=(0.70,0.65,0.52))
    box('regcover',(-0.35,0.05,1.045),(0.62,0.42,0.01),mat('regc',(0.25,0.05,0.04),0.6))
    box('regpages',(-0.35,0.05,1.055),(0.6,0.40,0.012),paper)
    ink=mat('ink',(0.08,0.08,0.12),0.5)
    for i in range(9): box('ln',(-0.35,-0.11+i*0.036,1.0615),(0.56,0.002,0.001),mat('rl',(0.45,0.5,0.6),0.8))
    # desk bell
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.06,location=(0.55,-0.2,1.06)); o=bpy.context.object; o.scale=(1,1,0.6); o.data.materials.append(M['brass'])
    bpy.ops.mesh.primitive_cylinder_add(radius=0.07,depth=0.02,location=(0.55,-0.2,1.045)); bpy.context.object.data.materials.append(M['dark'])
    # lamp (green banker's lamp)
    lx,ly=1.2,0.15
    bpy.ops.mesh.primitive_cylinder_add(radius=0.09,depth=0.03,location=(lx,ly,1.055)); bpy.context.object.data.materials.append(M['brass'])
    bpy.ops.mesh.primitive_cylinder_add(radius=0.012,depth=0.3,location=(lx,ly,1.2)); bpy.context.object.data.materials.append(M['brass'])
    bpy.ops.mesh.primitive_cylinder_add(radius=0.11,depth=0.36,location=(lx,ly,1.37),rotation=(0,math.pi/2,0)); o=bpy.context.object; o.scale=(1,1,1)
    o.data.materials.append(mat('lshade',(0.03,0.25,0.12),0.25))
    box('lampin',(lx,ly,1.30),(0.33,0.16,0.01),mat('lglow',(1,0.8,0.5),0.4,emit=(1,0.75,0.45),estr=8))
    light('POINT',(lx,ly,1.24),18,(1,0.7,0.4),0.05)
    # phone
    box('phone',(0.85,0.35,1.08),(0.22,0.2,0.08),M['dark']); box('handset',(0.85,0.35,1.14),(0.24,0.06,0.05),M['dark'])
    # coffee machine + mug
    box('coffee',(-1.5,0.1,1.22),(0.3,0.28,0.4),M['dark'])
    bpy.ops.mesh.primitive_cylinder_add(radius=0.04,depth=0.09,location=(-1.15,-0.05,1.085)); bpy.context.object.data.materials.append(mat('mug',(0.7,0.68,0.6),0.3))
    # key board on back wall
    keyboard(M, ninth)
    if deskkey:
        key_obj(M,(0.25,-0.05,1.05),9,flat=True)
    # outside: snowy lot, row of rooms far across, lot lamp behind the figure
    plane('snowground',(0,-30,-0.02),(200,60),M['snow'])
    rowW=mat('rowwall',(0.30,0.27,0.22),0.85)
    box('row',(-2,-22,1.5),(40,6,3),rowW); box('rowroof',(-2,-21,3.15),(41,8,0.3),M['snow'])
    for i in range(8):
        x=-16+i*4.0
        box('rdoor',(x,-18.95,1.1),(1.0,0.1,2.1),M['green'])
        box('rlamp',(x,-18.9,2.45),(0.2,0.15,0.2),M['bulb']); light('POINT',(x,-18.4,2.3),30,(1,0.7,0.4),0.15)
    box('rwin3',(-16+2*4.0+1.8,-18.95,1.5),(1.6,0.1,1.0),M['curtain_dim'])
    forest((-60,60,-70,-30),160,9,18,M['pine'],seed=31)
    bpy.ops.mesh.primitive_cylinder_add(radius=0.1,depth=6,location=(0.6,-10,3)); bpy.context.object.data.materials.append(M['metal'])
    box('lamphead',(0.6,-9.6,6.0),(0.5,1.0,0.25),M['metal'])
    box('lampglow',(0.6,-9.6,5.86),(0.4,0.8,0.04),mat('sodium',(1,0.6,0.2),0.4,emit=(1,0.55,0.18),estr=60))
    l=light('SPOT',(0.6,-9.6,5.8),3500,(1,0.6,0.25),0.3,spot=math.radians(120)); aim(l,(0.3,-6,0))
    if figure:
        fx,fy=-0.85,-3.5; S=M['shadow']
        bpy.ops.mesh.primitive_cone_add(vertices=32,radius1=0.32,radius2=0.25,depth=1.65,location=(fx,fy,0.825)); o=bpy.context.object; o.scale=(1,0.6,1); o.data.materials.append(S)
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.27,location=(fx,fy,1.64)); o=bpy.context.object; o.scale=(1,0.55,0.42); o.data.materials.append(S)
        bpy.ops.mesh.primitive_cylinder_add(radius=0.065,depth=0.2,location=(fx,fy,1.8)); bpy.context.object.data.materials.append(S)
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.12,location=(fx,fy,1.98)); o=bpy.context.object; o.scale=(0.95,0.9,1.2); o.data.materials.append(S)
        for sx in (-1,1):
            bpy.ops.mesh.primitive_cylinder_add(radius=0.065,depth=0.85,location=(fx+sx*0.28,fy,1.25),rotation=(0,sx*math.radians(5),0)); bpy.context.object.data.materials.append(S)
        box('shsnow',(fx,fy,1.77),(0.5,0.22,0.03),M['snow'])
    night_world()
    light('AREA',(0,1.0,2.5),12,(1,0.8,0.6),2.0)

def key_obj(M, loc, num, flat=False):
    x,y,z=loc
    fob=mat('fob%d'%num,(0.55,0.08,0.05) if num==9 else (0.08,0.28,0.18),0.35)
    wt=mat('fobtxt',(0.95,0.93,0.85),0.5)
    if flat:
        bpy.ops.mesh.primitive_cylinder_add(vertices=4,radius=0.06,depth=0.008,location=(x,y,z+0.004),rotation=(0,0,math.radians(15))); o=bpy.context.object; o.scale=(1.6,1,1); o.data.materials.append(fob)
        text(str(num),(x,y,z+0.0085),0.05,wt,rot=(0,0,math.radians(140)),extrude=0.001)
        bpy.ops.mesh.primitive_torus_add(major_radius=0.016,minor_radius=0.003,location=(x+0.11,y+0.03,z+0.003)); bpy.context.object.data.materials.append(M['metal'])
        box('keyshaft',(x+0.16,y+0.045,z+0.003),(0.075,0.012,0.004),M['brass'],rot=(0,0,math.radians(15)))
        box('keyhead',(x+0.12,y+0.035,z+0.004),(0.03,0.03,0.005),M['brass'],rot=(0,0,math.radians(15)))
    else:
        # hanging: ring at hook, key, fob below (faces -y)
        bpy.ops.mesh.primitive_torus_add(major_radius=0.012,minor_radius=0.0025,location=(x,y,z-0.015),rotation=(math.pi/2,0,0)); bpy.context.object.data.materials.append(M['metal'])
        box('kh',(x,y,z-0.04),(0.022,0.006,0.025),M['brass']); box('ks',(x,y,z-0.07),(0.008,0.004,0.05),M['brass'])
        bpy.ops.mesh.primitive_cylinder_add(vertices=4,radius=0.045,depth=0.006,location=(x,y-0.004,z-0.15),rotation=(math.pi/2,0,0)); o=bpy.context.object; o.scale=(1,1.55,1); o.data.materials.append(fob)
        text(str(num),(x,y-0.0085,z-0.15),0.04,wt,extrude=0.001)

def hook(M,x,by,z):
    bpy.ops.mesh.primitive_cylinder_add(radius=0.006,depth=0.05,location=(x,by-0.045,z),rotation=(math.pi/2,0,0)); bpy.context.object.data.materials.append(M['brass'])
    bpy.ops.mesh.primitive_cylinder_add(radius=0.006,depth=0.022,location=(x,by-0.07,z+0.008)); bpy.context.object.data.materials.append(M['brass'])
    bpy.ops.mesh.primitive_cylinder_add(radius=0.012,depth=0.006,location=(x,by-0.022,z),rotation=(math.pi/2,0,0)); bpy.context.object.data.materials.append(M['brass'])
def keyboard(M, ninth):
    bx,by,bz=0.4,2.33,1.55
    box('kboard',(bx,by,bz-0.08),(0.95,0.04,0.8),mat('kb',(0.30,0.20,0.11),0.55,bump=0.1,bscale=8,noise_col=(0.20,0.13,0.07)))
    lab=mat('lab',(0.85,0.82,0.7),0.5)
    xs=[bx-0.36+i*0.103 for i in range(8)]
    for i,x in enumerate(xs):
        text(str(i+1),(x,by-0.022,bz+0.2),0.045,lab,extrude=0.001)
        hook(M,x,by,bz+0.13)
        if i+1!=3: key_obj(M,(x,by-0.05,bz+0.13),i+1)
    if ninth:
        x=xs[-1]; z=bz-0.15
        text('9',(x-0.05,by-0.022,z),0.045,mat('lab9',(0.70,0.12,0.08),0.5),extrude=0.001)
        hook(M,x,by,z)
        key_obj(M,(x,by-0.05,z),9)

def shot_office():
    for k in ('a','b'):
        sc=reset(); M=M2(); office(M, figure=(k=='b'))
        cam((0.9,1.7,1.5),(-0.25,-3.0,1.35),22)
        R('office_'+k,40)

def shot_keys():
    for k in ('a','b'):
        sc=reset(); M=M2(); office(M, ninth=(k=='b'))
        cam((0.3,1.15,1.47),(0.42,2.33,1.47),32,dof=1.18,fstop=4)
        R('keys_'+k,40)

def shot_deskkey():
    sc=reset(); M=M2(); office(M, ninth=False, deskkey=True)
    cam((0.48,0.42,1.55),(0.15,-0.02,1.04),42,dof=0.72,fstop=3.2)
    R('deskkey',40)

if __name__=='__main__':
    args=[a for a in sys.argv[1:] if not a.startswith('-')]
    F={'motel':lambda: (shot_motel('night'),shot_motel('dawn')),'motel_night':lambda: shot_motel('night'),'motel_dawn':lambda: shot_motel('dawn'),
       'walk':lambda: [shot_walk(k) for k in ('8','9','9e','9w')],'walk_8':lambda: shot_walk('8'),'walk_9':lambda: shot_walk('9'),
       'walk_9e':lambda: shot_walk('9e'),'walk_9w':lambda: shot_walk('9w'),
       'sign':shot_sign,'office':shot_office,'keys':shot_keys,'deskkey':shot_deskkey}
    for a in args: F[a]()
