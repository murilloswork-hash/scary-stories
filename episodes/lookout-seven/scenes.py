# Lookout Seven - new plates (fire lookout tower on a ridge)
# Usage: cd pipeline/blender && PCT=33 SAMP=8 python3 ../../episodes/lookout-seven/scenes.py tower valley ...
import os, sys, math, random
HERE=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE,'..','..','pipeline','blender'))
from lib import *
from scenes import mats
WORK=os.environ.get('WORK','/home/claude/work')
OUT=os.environ.get('OUT',WORK+'/plates/'); os.makedirs(OUT,exist_ok=True)
SLUG='lookout-seven_'
FONT_A=WORK+'/fonts/HomemadeApple.ttf'
FONT_B=WORK+'/fonts/ReenieBeanie.ttf'
FONT_C=WORK+'/fonts/Caveat%5Bwght%5D.ttf'
if not os.path.exists(FONT_C): FONT_C=FONT_A
if not os.path.exists(FONT_B): FONT_B=FONT_A
def R(name, samples=40):
    render(OUT+SLUG+name+'.png', samples); print('RENDERED',name,flush=True)
def Z(name, far):
    render_depth(OUT+SLUG+name+'_z.png', far)

def wood():
    return mat('tw',(0.20,0.15,0.10),0.8,bump=0.25,wood=True,bscale=4)

# ---------------- the lookout tower ----------------
def tower(M, W, lit=True, base=(0,0,0)):
    bx,by,bz=base; H=18.0
    # four tapered legs (base 6x6 -> top 4x4)
    for sx in (-1,1):
        for sy in (-1,1):
            p0=Vector((bx+sx*3.0,by+sy*3.0,bz)); p1=Vector((bx+sx*2.0,by+sy*2.0,bz+H))
            d=p1-p0; mid=(p0+p1)/2
            bpy.ops.mesh.primitive_cube_add(location=mid); o=bpy.context.object
            o.scale=(0.13,0.13,d.length/2); o.rotation_euler=d.to_track_quat('Z','Y').to_euler(); o.data.materials.append(W)
    # horizontal girts + X bracing on each face
    lv=[0.4,6,12,H-0.2]
    def corner(sx,sy,z):
        f=z/H; s=3.0-1.0*f; return Vector((bx+sx*s,by+sy*s,bz+z))
    def beam(a,b,t=0.08):
        d=b-a; mid=(a+b)/2
        bpy.ops.mesh.primitive_cube_add(location=mid); o=bpy.context.object
        o.scale=(t,t,d.length/2); o.rotation_euler=d.to_track_quat('Z','Y').to_euler(); o.data.materials.append(W)
    faces=[((-1,-1),(1,-1)),((1,-1),(1,1)),((1,1),(-1,1)),((-1,1),(-1,-1))]
    for (a,b) in faces:
        for z in lv: beam(corner(*a,z),corner(*b,z),0.07)
        for i in range(len(lv)-1):
            beam(corner(*a,lv[i]),corner(*b,lv[i+1]),0.05); beam(corner(*b,lv[i]),corner(*a,lv[i+1]),0.05)
    # switchback stairs inside the frame (along x, alternating)
    n=6; fh=H/n
    for i in range(n):
        z0=bz+i*fh; y=by+(-0.9 if i%2==0 else 0.9); x0,x1=(bx-1.2,bx+1.2) if i%2==0 else (bx+1.2,bx-1.2)
        a=Vector((x0,y,z0)); b=Vector((x1,y,z0+fh)); d=b-a; mid=(a+b)/2
        bpy.ops.mesh.primitive_cube_add(location=mid); o=bpy.context.object
        o.scale=(d.length/2,0.45,0.05); o.rotation_euler=(0,-math.atan2(d.z,d.x),0); o.data.materials.append(W)
        # rail
        bpy.ops.mesh.primitive_cube_add(location=mid+Vector((0,0.45 if i%2==0 else -0.45,0.9))); o=bpy.context.object
        o.scale=(d.length/2,0.03,0.03); o.rotation_euler=(0,-math.atan2(d.z,d.x),0); o.data.materials.append(W)
        box('landing',(x1,y*0.0+by,z0+fh-0.05),(1.0,2.8,0.1),W)
    # catwalk + railing
    T=bz+H
    box('catwalk',(bx,by,T),(6.6,6.6,0.18),W)
    for s in (-1,1):
        box('rail',(bx+s*3.25,by,T+1.05),(0.08,6.6,0.08),W); box('rail',(bx,by+s*3.25,T+1.05),(6.6,0.08,0.08),W)
        box('rail2',(bx+s*3.25,by,T+0.55),(0.05,6.6,0.05),W); box('rail2',(bx,by+s*3.25,T+0.55),(6.6,0.05,0.05),W)
        for k in range(-3,4):
            box('bal',(bx+s*3.25,by+k*1.07,T+0.55),(0.07,0.07,1.05),W); box('bal',(bx+k*1.07,by+s*3.25,T+0.55),(0.07,0.07,1.05),W)
    # cab: lower wall, window band, roof
    box('cablow',(bx,by,T+0.6),(4.4,4.4,1.05),W)
    box('cabtop',(bx,by,T+2.55),(4.4,4.4,0.25),W)
    glow=mat('glow',(1,0.6,0.3),0.5,emit=(1,0.58,0.25),estr=(3.0 if lit else 0.0)) if lit else mat('glassd',(0.03,0.035,0.045),0.1)
    for s in (-1,1):
        box('win',(bx+s*2.17,by,T+1.75),(0.04,4.2,1.3),glow); box('win',(bx,by+s*2.17,T+1.75),(4.2,0.04,1.3),glow)
        for k in (-1.4,-0.47,0.47,1.4):
            box('mul',(bx+s*2.21,by+k,T+1.75),(0.06,0.07,1.3),W); box('mul',(bx+k,by+s*2.21,T+1.75),(0.07,0.06,1.3),W)
    bpy.ops.mesh.primitive_cone_add(vertices=4,radius1=3.9,depth=1.5,location=(bx,by,T+3.4),rotation=(0,0,math.pi/4)); bpy.context.object.data.materials.append(M['roof'])
    # lightning rod
    bpy.ops.mesh.primitive_cylinder_add(radius=0.02,depth=1.2,location=(bx,by,T+4.6)); bpy.context.object.data.materials.append(M['dark'])
    if lit: light('POINT',(bx,by,T+1.6),120,(1,0.58,0.28),0.3)

def ridge(M):
    # ridge top plane around tower, valley floor far below
    plane('ridge',(0,0,0),(140,140),M['ground'])
    plane('valley',(0,0,-40),(2000,2000),M['ground'])
    forest((-70,70,-70,70),260,9,20,M['pine'],seed=71,avoid=lambda x,y: (abs(x)<9 and abs(y)<9) or (x<-2 and y<-6 and x>-34 and y>-48 and abs((y+6)*0.62-(x+2)*1.0)<14))

def shot_tower(kind='dusk'):
    sc=reset(); M=mats(); W=wood()
    ridge(M); tower(M,W,lit=(kind=='dusk'))
    # distant ridgelines
    hill=mat('hill',(0.012,0.016,0.02),0.9)
    for i,(x,y,r,h) in enumerate(((-300,600,260,70),(150,700,300,90),(500,520,240,60),(-650,420,260,55))):
        bpy.ops.mesh.primitive_uv_sphere_add(radius=r,location=(x,y,-40)); o=bpy.context.object; o.scale=(1,0.6,h/r); o.data.materials.append(hill)
    world()
    if kind=='dusk':
        skygrad([(0.0,(0.02,0.015,0.02)),(0.5,(0.85,0.32,0.10)),(0.53,(0.55,0.22,0.16)),(0.62,(0.16,0.10,0.20)),(0.8,(0.04,0.045,0.10)),(1.0,(0.01,0.012,0.03))],1.0)
        s=light('SUN',(0,0,10),0.9,(1,0.5,0.25),0.02); s.rotation_euler=(math.radians(86),0,math.radians(205))
        f=light('AREA',(-20,-30,10),300,(0.5,0.55,0.9),10); aim(f,(0,0,10))
    else:
        skygrad([(0.0,(0.15,0.14,0.15)),(0.5,(0.85,0.70,0.62)),(0.56,(0.62,0.60,0.66)),(0.75,(0.38,0.44,0.56)),(1.0,(0.20,0.25,0.36))],1.0)
        s=light('SUN',(0,0,10),2.2,(1,0.78,0.6),0.05); s.rotation_euler=(math.radians(80),0,math.radians(150))
    cam((-15,-30,1.7),(0.5,0,11.5),22)
    R('tower_'+kind,40); Z('tower_'+kind,200)

# ---------------- cab interior ----------------
def cab_room(M, W, lantern=True):
    T=0.0
    plane('floor',(0,0,0),(4.4,4.4),M['floor'])
    plane('ceil',(0,0,2.5),(4.4,4.4),W,rot=(math.pi,0,0))
    for s in (-1,1):
        box('low',(s*2.2,0,0.5),(0.1,4.4,1.0),W); box('low',(0,s*2.2,0.5),(4.4,0.1,1.0),W)
        box('top',(s*2.2,0,2.35),(0.1,4.4,0.3),W); box('top',(0,s*2.2,2.35),(4.4,0.1,0.3),W)
        box('sill',(s*2.12,0,1.02),(0.2,4.4,0.05),W); box('sill',(0,s*2.12,1.02),(4.4,0.2,0.05),W)
        for k in (-1.4,-0.47,0.47,1.4):
            box('mul',(s*2.2,k,1.6),(0.08,0.08,1.2),W); box('mul',(k,s*2.2,1.6),(0.08,0.08,1.2),W)
        for c in (-1,1): box('corner',(s*2.2,c*2.2,1.6),(0.14,0.14,1.2),W)
        box('midbar',(s*2.2,0,1.62),(0.06,4.4,0.05),W); box('midbar',(0,s*2.2,1.62),(4.4,0.06,0.05),W)
    # map table + fire finder
    for x in (-0.45,0.45):
        for y in (-0.45,0.45): box('leg',(x,y,0.45),(0.06,0.06,0.9),W)
    box('top',(0,0,0.92),(1.1,1.1,0.05),W)
    bpy.ops.mesh.primitive_cylinder_add(radius=0.38,depth=0.06,location=(0,0,0.97)); bpy.context.object.data.materials.append(M['brass'])
    bpy.ops.mesh.primitive_cylinder_add(radius=0.34,depth=0.07,location=(0,0,0.975)); bpy.context.object.data.materials.append(mat('map',(0.55,0.5,0.38),0.8))
    box('sight',(0,0,1.06),(0.7,0.03,0.04),M['brass'])
    # bed
    box('bed',(-1.55,0.9,0.25),(0.9,2.0,0.5),W); box('mattress',(-1.55,0.9,0.56),(0.86,1.95,0.14),mat('blanket',(0.25,0.06,0.05),0.95,bump=0.3,bscale=20,noise_col=(0.14,0.035,0.03)))
    box('pillow',(-1.55,1.65,0.68),(0.6,0.35,0.12),mat('pil',(0.6,0.58,0.52),0.9))
    # stove + pipe
    box('stove',(1.6,1.6,0.35),(0.5,0.5,0.7),M['dark']); bpy.ops.mesh.primitive_cylinder_add(radius=0.07,depth=1.8,location=(1.6,1.6,1.6)); bpy.context.object.data.materials.append(M['dark'])
    # radio desk on right wall
    box('desk',(1.75,-0.8,0.75),(0.7,1.2,0.05),W); box('dleg',(1.75,-1.3,0.37),(0.05,0.05,0.75),W)
    box('radio',(1.85,-0.8,0.89),(0.4,0.45,0.24),mat('olive',(0.10,0.12,0.08),0.5,bump=0.1,bscale=20))
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.015,location=(1.64,-0.65,0.95)); bpy.context.object.data.materials.append(mat('led',(0.05,0.3,0.05),0.3))
    # chair
    box('chair',(0.9,-0.9,0.45),(0.42,0.42,0.05),W); box('cback',(0.9,-1.1,0.7),(0.42,0.04,0.5),W)
    for x in (0.72,1.08):
        for y in (-0.72,-1.08): box('cl',(x,y,0.22),(0.04,0.04,0.45),W)
    # lantern on map table
    box('lbase',(0.32,-0.32,1.0),(0.1,0.1,0.04),M['dark'])
    bpy.ops.mesh.primitive_cylinder_add(radius=0.045,depth=0.14,location=(0.32,-0.32,1.09)); bpy.context.object.data.materials.append(mat('lglass',(1,0.7,0.4),0.3,emit=(1,0.6,0.28),estr=(6.0 if lantern else 0)))
    box('ltop',(0.32,-0.32,1.18),(0.09,0.09,0.03),M['dark'])
    if lantern: light('POINT',(0.32,-0.32,1.1),35,(1,0.58,0.28),0.05)
    # outside: valley far below and ridgelines
    plane('valley',(0,0,-40),(3000,3000),M['ground'])
    hill=mat('hill',(0.012,0.016,0.02),0.9)
    for (x,y,r,h) in ((-300,600,260,70),(150,700,300,90),(500,520,240,60),(-650,420,260,55),(700,-200,300,70),(-600,-300,280,60),(0,-700,300,80)):
        bpy.ops.mesh.primitive_uv_sphere_add(radius=r,location=(x,y,-40)); o=bpy.context.object; o.scale=(1,0.6,h/r); o.data.materials.append(hill)
    forest((-300,300,-300,300),700,12,24,M['pine'],seed=81,avoid=lambda x,y: abs(x)<40 and abs(y)<40)
    for t in bpy.data.objects:
        if t.name.startswith('tree'): t.location.z=-40

def shot_cab():
    for k in ('a','b'):
        sc=reset(); M=mats(); W=wood(); cab_room(M,W,True)
        world()
        if k=='a':
            skygrad([(0.0,(0.02,0.02,0.03)),(0.5,(0.75,0.30,0.12)),(0.53,(0.45,0.20,0.18)),(0.62,(0.14,0.10,0.2)),(1.0,(0.02,0.03,0.07))],1.0)
            fl=light('AREA',(2.8,2.8,1.8),40,(1,0.55,0.3),2.0); aim(fl,(0,0,0.8))
        else:
            skygrad([(0.0,(0.002,0.002,0.004)),(0.5,(0.02,0.026,0.045)),(0.6,(0.012,0.016,0.03)),(1.0,(0.003,0.004,0.01))],1.0)
            fl=light('AREA',(2.8,2.8,1.8),30,(0.5,0.6,1.0),2.0); aim(fl,(0,0,0.8))
        light('AREA',(0,0,2.4),2,(1,0.75,0.5),2.0,rot=(0,0,0))
        cam((-1.85,-1.85,1.55),(0.8,0.7,1.0),17)
        R('cab_'+k,40)

# ---------------- logbook ----------------
LOG_LEFT=["June 30  Wind SW 10. Clear.","July 2  Lightning, Cold Creek.","No smoke.","July 9  Bear on the road again.","July 14  Hot. Haze to the east."]
LOG_RULE=["Aug 19  Light in the valley again.","No road down there.","Aug 20  Closer. Lantern off.","Aug 21  Six called. It's at the stairs."]
def shot_log():
    for k in ('a','b'):
        sc=reset(); M=mats(); W=wood()
        plane('table',(0,0,0),(2,1.4),mat('tabletop',(0.22,0.13,0.07),0.4,bump=0.1,wood=True,bscale=3))
        paper=mat('paper',(0.80,0.75,0.62),0.85,bump=0.04,bscale=30,noise_col=(0.70,0.64,0.50))
        cover=mat('cover',(0.08,0.12,0.09),0.7,bump=0.2,bscale=25)
        box('cover',(0,0,0.002),(0.46,0.31,0.004),cover)
        box('pL',(-0.112,0,0.008),(0.215,0.29,0.008),paper)
        box('pR',(0.112,0,0.008),(0.215,0.29,0.008),paper)
        box('gutter',(0,0,0.0121),(0.004,0.29,0.0002),mat('gut',(0.35,0.3,0.22),0.9))
        PZ=0.0122; line=mat('rule',(0.45,0.52,0.62),0.8)
        for side in (-1,1):
            for i in range(13):
                y=0.12-i*0.02; box('ln',(side*0.112,y,PZ),(0.19,0.0008,0.0002),line)
        ink=mat('pencil',(0.09,0.09,0.10),0.5); ink2=mat('pencil2',(0.05,0.05,0.07),0.45)
        fa=bpy.data.fonts.load(FONT_A); fb=bpy.data.fonts.load(FONT_B); fc=bpy.data.fonts.load(FONT_C)
        def write(txt,x,y,size,f,m,maxw=0.19,rot=0.0):
            bpy.ops.object.text_add(location=(x,y,PZ+0.0002)); t=bpy.context.object; t.data.body=txt; t.data.font=f; t.data.size=size
            t.data.align_x='LEFT'; t.data.materials.append(m); t.rotation_euler=(0,0,rot)
            bpy.context.view_layer.update()
            if t.dimensions.x>maxw: sf=maxw/t.dimensions.x; t.scale=(sf,sf,1)
            return t
        for i,s_ in enumerate(LOG_LEFT): write(s_,-0.205,0.12-0.02*(i+1)+0.003,0.0085,fa,ink)
        for i,s_ in enumerate(LOG_RULE):
            write(s_,0.014,0.12-0.02*(i+1)+0.003,0.0175,fc,ink2 if i==3 else ink)
        # (row 4 = Ruth's last line)
        # heavy underline under "don't answer"
        box('underline',(0.1,0.12-0.08+0.0012,PZ+0.0002),(0.17,0.0014,0.0002),ink2)
        if k=='b':
            write('July 8   Six called.',0.016,0.12-0.02*6+0.004,0.022,fb,ink2,rot=math.radians(-1.0))
            write('It\'s at the stairs.',0.016,0.12-0.02*7+0.004,0.022,fb,ink2,rot=math.radians(-1.0))
        bpy.ops.mesh.primitive_cylinder_add(vertices=6,radius=0.004,depth=0.17,location=(0.25,-0.17,0.006),rotation=(0,math.pi/2,math.radians(28))); bpy.context.object.data.materials.append(mat('pcl',(0.7,0.5,0.05),0.5))
        world((0.002,0.002,0.003))
        l=light('SPOT',(-0.5,0.35,0.6),34,(1,0.65,0.38),0.12,spot=math.radians(55)); aim(l,(0.1,0,0))
        light('AREA',(0.5,-0.4,0.5),1.5,(0.5,0.6,0.9),0.5)
        cam((0.11,-0.13,0.27),(0.11,0.035,0.0),40,dof=0.315,fstop=5.6)
        R('log_'+k,48)

# ---------------- valley through the window ----------------
def valley_scene(M,W,lightOn):
    plane('ridge',(0,-20,0),(200,40),M['ground'])
    plane('valley',(0,0,-40),(3000,3000),M['ground'])
    forest((-260,260,45,520),2400,12,24,M['pine'],seed=91,avoid=lambda x,y: (x-14)**2+(y-120)**2<90)
    for t in bpy.data.objects:
        if t.name.startswith('tree'): t.location.z=-40
    hill=mat('hill',(0.010,0.013,0.018),0.9)
    for (x,y,r,h) in ((-300,700,420,110),(150,820,460,140),(520,640,380,95),(-650,540,400,85),(60,560,300,60)):
        bpy.ops.mesh.primitive_cone_add(vertices=64,radius1=r,depth=h,location=(x,y,-40+h/2)); o=bpy.context.object; o.data.materials.append(hill)
        sd=o.modifiers.new('sub','SUBSURF'); sd.levels=2; sd.render_levels=2; bpy.ops.object.shade_smooth()
    box('rail',(0,3.25,1.05),(6.6,0.08,0.08),W)
    for k in range(-3,4): box('bal',(k*1.07,3.25,0.55),(0.07,0.07,1.05),W)
    # stars
    star=mat('star',(1,1,1),1,emit=(0.8,0.85,1),estr=30); r=random.Random(3)
    for i in range(220):
        a=r.uniform(-1.0,1.0); e=r.uniform(0.06,0.5); d=900
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1,radius=r.uniform(0.6,1.6),location=(d*math.sin(a),d*math.cos(a),d*math.tan(e)+20)); bpy.context.object.data.materials.append(star)
    if lightOn:
        bpy.ops.mesh.primitive_uv_sphere_add(radius=1.3,location=(14,120,-38.2)); bpy.context.object.data.materials.append(mat('lamp',(1,0.7,0.4),0.5,emit=(1,0.62,0.3),estr=400))
        light('POINT',(14,120,-37.0),20000,(1,0.6,0.3),0.3)

def shot_valley():
    for k in ('a','b'):
        sc=reset(); M=mats(); W=wood(); valley_scene(M,W,k=='b')
        world(); skygrad([(0.0,(0.004,0.004,0.008)),(0.5,(0.06,0.08,0.13)),(0.56,(0.035,0.045,0.08)),(1.0,(0.006,0.008,0.02))],1.0)
        mo=light('SUN',(0,0,10),1.6,(0.6,0.72,1.0),0.01); mo.rotation_euler=(math.radians(55),0,math.radians(150))
        light('AREA',(0,1.5,3.0),20,(0.6,0.7,1.0),3.0)
        cam((-0.3,2.4,1.6),(4,60,-11),30)
        R('valley_'+k,40)
        if k=='a': Z('valley_a',400)

# ---------------- looking down the stairs ----------------
def shot_stairs():
    for k in ('a','b'):
        sc=reset(); M=mats(); W=wood()
        ridge(M); tower(M,W,lit=False)
        world(); skygrad([(0.0,(0.002,0.002,0.004)),(0.5,(0.03,0.04,0.065)),(1.0,(0.004,0.005,0.012))],1.0)
        mo=light('SUN',(0,0,10),3.5,(0.6,0.72,1.0),0.01); mo.rotation_euler=(math.radians(40),0,math.radians(200))
        if k=='b':
            bpy.ops.mesh.primitive_uv_sphere_add(radius=0.25,location=(-1.4,-2.6,0.9)); bpy.context.object.data.materials.append(mat('lamp',(1,0.7,0.4),0.5,emit=(1,0.62,0.3),estr=200))
            light('POINT',(-1.4,-2.6,0.9),1600,(1,0.6,0.3),0.2)
        cam((-3.75,-3.9,19.4),(-1.6,-2.4,0.0),24)
        R('stairs_'+k,40)

# ---------------- radio close-up ----------------
def shot_radio():
    for k in ('a','b','c','d'):
        sc=reset(); M=mats(); W=wood()
        lit=k in ('b','d'); batteries=k in ('c','d'); lantern=k in ('c','d')
        box('desk',(0,0,-0.025),(1.6,0.9,0.05),W)
        olive=mat('olive',(0.10,0.12,0.08),0.45,bump=0.12,bscale=30)
        box('radio',(0,0.1,0.14),(0.5,0.3,0.28),olive)
        box('panel',(0,-0.052,0.14),(0.46,0.01,0.24),mat('panel',(0.05,0.055,0.05),0.5))
        # speaker grille
        grill=mat('grill',(0.02,0.02,0.02),0.7)
        for i in range(7):
            for j in range(5):
                bpy.ops.mesh.primitive_cylinder_add(radius=0.006,depth=0.004,location=(-0.17+i*0.022,-0.058,0.09+j*0.022),rotation=(math.pi/2,0,0)); bpy.context.object.data.materials.append(grill)
        # dial window + knobs
        box('dial',(0.09,-0.058,0.2),(0.16,0.004,0.05),mat('dialw',(0.5,0.45,0.3),0.3,emit=(1,0.7,0.35),estr=(0.12 if lit else 0.0)))
        box('needle',(0.07,-0.061,0.2),(0.002,0.002,0.045),M['dark'])
        for x in (0.04,0.14):
            bpy.ops.mesh.primitive_cylinder_add(radius=0.022,depth=0.03,location=(x,-0.07,0.1),rotation=(math.pi/2,0,0)); bpy.context.object.data.materials.append(M['dark'])
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.011,location=(0.2,-0.068,0.24)); bpy.context.object.data.materials.append(mat('led',(0.1,0.6,0.1) if lit else (0.03,0.08,0.03),0.3,emit=(0.2,1.0,0.25),estr=(15 if lit else 0)))
        box('ledring',(0.2,-0.059,0.24),(0.03,0.004,0.03),M['brass'])
        # antenna
        bpy.ops.mesh.primitive_cylinder_add(radius=0.004,depth=0.6,location=(0.2,0.18,0.55),rotation=(0,math.radians(-12),0)); bpy.context.object.data.materials.append(M['brass'])
        # handheld mic + cord
        box('mic',(-0.36,-0.12,0.02),(0.07,0.12,0.04),M['dark'],rot=(0,0,math.radians(25)))
        box('ptt',(-0.39,-0.1,0.042),(0.02,0.04,0.008),mat('ptt',(0.3,0.3,0.3),0.4),rot=(0,0,math.radians(25)))
        pts=[(-0.33+0.02*math.sin(i*1.7),-0.05+i*0.009,0.012+0.006*math.sin(i*2.3)) for i in range(18)]
        cu=bpy.data.curves.new('cord','CURVE'); cu.dimensions='3D'; cu.bevel_depth=0.004; sp=cu.splines.new('POLY'); sp.points.add(len(pts)-1)
        for i,p in enumerate(pts): sp.points[i].co=(*p,1)
        ob=bpy.data.objects.new('cord',cu); bpy.context.collection.objects.link(ob); cu.materials.append(M['dark'])
        # logbook corner + mug
        box('book',(0.5,-0.05,0.01),(0.22,0.3,0.02),mat('cover',(0.08,0.12,0.09),0.7),rot=(0,0,math.radians(-10)))
        bpy.ops.mesh.primitive_cylinder_add(radius=0.04,depth=0.1,location=(-0.55,0.2,0.05)); bpy.context.object.data.materials.append(mat('mug',(0.55,0.55,0.5),0.3))
        if batteries:
            bm=mat('bat',(0.6,0.45,0.05),0.35); top=mat('bt',(0.6,0.6,0.6),0.3,metal=1.0)
            for i,(x,y,a) in enumerate(((0.27,-0.16,0.1),(0.33,-0.14,-0.2),(0.25,-0.22,0.5),(0.38,-0.21,1.4))):
                bpy.ops.mesh.primitive_cylinder_add(radius=0.017,depth=0.06,location=(x,y,0.017),rotation=(math.pi/2,0,a)); bpy.context.object.data.materials.append(bm)
        # window behind
        W2=wood()
        box('wall',(0,0.4,-0.3),(2.0,0.05,0.6),W2)
        for x in (-0.6,0.35): box('mul',(x,0.42,0.6),(0.06,0.06,1.2),W2)
        if lantern:
            skygrad([(0.0,(0.004,0.004,0.006)),(0.5,(0.10,0.07,0.10)),(0.56,(0.03,0.035,0.06)),(1.0,(0.006,0.008,0.016))],1.0)
            l=light('POINT',(-0.55,-0.35,0.45),12,(1,0.58,0.28),0.05)
        else:
            world(); skygrad([(0.0,(0.002,0.002,0.004)),(0.5,(0.02,0.026,0.045)),(1.0,(0.003,0.004,0.01))],1.0)
        mo=light('AREA',(0.1,1.2,0.9),(18 if lantern else 40),(0.5,0.62,1.0),1.2); aim(mo,(0,0,0))
        light('AREA',(-0.6,-0.9,0.8),(1.5 if lantern else 4),(0.6,0.65,0.8),1.0)
        if lit: light('POINT',(0.2,-0.12,0.24),0.15,(0.2,1.0,0.3),0.02)
        cam((-0.12,-0.75,0.32),(0.04,0.0,0.12),38,dof=0.72,fstop=4)
        R('radio_'+k,40)

if __name__=='__main__':
    args=[a for a in sys.argv[1:] if not a.startswith('-')]
    F={'tower':lambda: (shot_tower('dusk'),shot_tower('dawn')),'tower_dusk':lambda: shot_tower('dusk'),'tower_dawn':lambda: shot_tower('dawn'),
       'cab':shot_cab,'log':shot_log,'valley':shot_valley,'stairs':shot_stairs,'radio':shot_radio}
    for a in args: F[a]()
