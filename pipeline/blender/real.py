"""Realistic surfaces, light and trees (all CC0 sources, see ../assets/SOURCES.txt).

from real import surface, sky_light, haze
m = surface('planks', (.20,.12,.07))              # real relief + stains, dust in the grooves, uneven shine
kinds: planks rough_planks grain scratched (wood) | peeling cracked concrete (walls) | tile cobble gravel rock dirt | tread (metal) | leather crumpled (cloth, paper, snow) bark
options: size = metres covered by one tile, rough, metal, grime 0..1, wet 0..1, relief 0..2, turn = degrees
sky_light('night', .25, tint=(.6,.75,1))          # light and reflections from a real place; the camera still sees your own skygrad/world
kinds: night forest dawn warehouse bridge ; call it AFTER world()/skygrad()
"""
import bpy, os, math, random
from mathutils import Vector
A=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','assets')
SIZE=dict(planks=1.6,rough_planks=1.6,grain=1.2,scratched=1.0,peeling=2.2,cracked=1.6,concrete=2.0,tile=1.6,cobble=1.4,gravel=1.0,rock=2.0,dirt=2.0,tread=.8,leather=.35,crumpled=.8,bark=.8,dunes=3,skin=.12)
def surface(kind, col, size=None, rough=.7, metal=0.0, grime=.55, wet=0.0, relief=1.0, turn=0, name=None):
    col=tuple(min(.9,c*1.45) for c in col); size=size or SIZE[kind]; m=bpy.data.materials.new(name or kind); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']; L=nt.links.new; new=nt.nodes.new
    tc=new('ShaderNodeTexCoord'); mp=new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(1/size,)*3; mp.inputs['Rotation'].default_value=(math.radians(turn),)*3 if turn else (0,0,0)
    L(tc.outputs['Object'],mp.inputs['Vector'])
    im=new('ShaderNodeTexImage'); im.image=bpy.data.images.load(os.path.join(A,'surf',kind+'.png'),check_existing=True); im.image.colorspace_settings.name='Non-Color'; im.projection='BOX'; im.projection_blend=.15
    L(mp.outputs['Vector'],im.inputs['Vector'])
    sp=new('ShaderNodeSeparateColor'); L(im.outputs['Color'],sp.inputs[0])
    # relief: tilt taken from the map, turned into height-like shading through bump of its slope plus the map's own flatness
    def math_(op,a,c=None,clamp=False):
        n=new('ShaderNodeMath'); n.operation=op; n.use_clamp=clamp
        for i,v in enumerate((a,c)):
            if v is None: continue
            if isinstance(v,(int,float)): n.inputs[i].default_value=v
            else: L(v,n.inputs[i])
        return n.outputs[0]
    flat=sp.outputs[2]                                             # 1 = flat, lower = edge or groove
    edge=math_('MULTIPLY',math_('SUBTRACT',1.0,flat),2.6,True)
    big=new('ShaderNodeTexNoise'); big.inputs['Scale'].default_value=.9; big.inputs['Detail'].default_value=9; big.inputs['Roughness'].default_value=.65; L(tc.outputs['Object'],big.inputs['Vector'])
    fine=new('ShaderNodeTexNoise'); fine.inputs['Scale'].default_value=22; fine.inputs['Detail'].default_value=8; L(tc.outputs['Object'],fine.inputs['Vector'])
    ramp=new('ShaderNodeValToRGB'); ramp.color_ramp.elements[0].position=.34; ramp.color_ramp.elements[1].position=.66; k=1-grime*.72
    ramp.color_ramp.elements[0].color=(col[0]*k,col[1]*k*.95,col[2]*k*.86,1); ramp.color_ramp.elements[1].color=(*[min(1,c*1.12) for c in col],1); L(big.outputs['Fac'],ramp.inputs['Fac'])
    mx=new('ShaderNodeMix'); mx.data_type='RGBA'; mx.blend_type='MULTIPLY'; L(math_('MULTIPLY',edge,.55+.45*grime),mx.inputs['Factor']); L(ramp.outputs['Color'],mx.inputs[6]); mx.inputs[7].default_value=(.16,.13,.10,1)
    mv=new('ShaderNodeMix'); mv.data_type='RGBA'; mv.blend_type='OVERLAY'; mv.inputs['Factor'].default_value=.45; L(mx.outputs[2],mv.inputs[6]); L(fine.outputs['Fac'],mv.inputs[7]); L(mv.outputs[2],b.inputs['Base Color'])
    r=math_('ADD',math_('MULTIPLY',fine.outputs['Fac'],.35),rough-.17)
    if wet: r=math_('SUBTRACT',r,math_('MULTIPLY',math_('GREATER_THAN',big.outputs['Fac'],.62-.25*wet),rough*.85),True)
    L(r,b.inputs['Roughness']); b.inputs['Metallic'].default_value=metal
    # bump from the map's x/y slope (works with box projection, no UVs needed) + fine grain
    hgt=math_('ADD',math_('MULTIPLY',sp.outputs[0],.5),math_('MULTIPLY',sp.outputs[1],.5)); hgt=math_('SUBTRACT',hgt,math_('MULTIPLY',edge,.6))
    b1=new('ShaderNodeBump'); b1.inputs['Strength'].default_value=min(1,.6*relief); b1.inputs['Distance'].default_value=.010*size*relief; L(hgt,b1.inputs['Height'])
    b2=new('ShaderNodeBump'); b2.inputs['Strength'].default_value=.18; b2.inputs['Distance'].default_value=.004; L(fine.outputs['Fac'],b2.inputs['Height']); L(b1.outputs['Normal'],b2.inputs['Normal']); L(b2.outputs['Normal'],b.inputs['Normal'])
    return m
def sky_light(kind='night', strength=.25, tint=(1,1,1), turn=0):
    w=bpy.context.scene.world; nt=w.node_tree; L=nt.links.new; new=nt.nodes.new; bg=nt.nodes['Background']; out=nt.nodes['World Output']
    tc=new('ShaderNodeTexCoord'); mp=new('ShaderNodeMapping'); mp.inputs['Rotation'].default_value=(0,0,math.radians(turn)); L(tc.outputs['Generated'],mp.inputs['Vector'])
    e=new('ShaderNodeTexEnvironment'); e.image=bpy.data.images.load(os.path.join(A,'sky',kind+'.exr'),check_existing=True); L(mp.outputs['Vector'],e.inputs['Vector'])
    t=new('ShaderNodeMix'); t.data_type='RGBA'; t.blend_type='MULTIPLY'; t.inputs['Factor'].default_value=1; L(e.outputs['Color'],t.inputs[6]); t.inputs[7].default_value=(*tint,1)
    b2=new('ShaderNodeBackground'); b2.name='SkyLight'; L(t.outputs[2],b2.inputs['Color']); b2.inputs['Strength'].default_value=strength
    lp=new('ShaderNodeLightPath'); mx=new('ShaderNodeMixShader'); L(lp.outputs['Is Camera Ray'],mx.inputs[0]); L(b2.outputs[0],mx.inputs[1]); L(bg.outputs[0],mx.inputs[2]); L(mx.outputs[0],out.inputs['Surface'])
def fir_mesh(h, m, seed=0, snow=0.0):
    """a proper fir: trunk, drooping boughs in whorls, each with needle twigs"""
    r=random.Random(seed); V=[];F=[]; up=Vector((0,0,1))
    n=8                                                            # trunk
    for i,(z,rad) in enumerate(((0,h*.022),(h*.5,h*.013),(h,h*.002))):
        for j in range(n): a=6.283*j/n; V.append((math.cos(a)*rad,math.sin(a)*rad,z))
    for i in range(2):
        for j in range(n): F.append((i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j))
    z=h*r.uniform(.07,.13); lean=r.uniform(.85,1.15)
    while z<h*.985:
        f=z/h; reach=h*.21*lean*(1-f)**.85+h*.012; k=r.randint(6,9); a0=r.uniform(0,6.28)
        for i in range(k):
            a=a0+6.283*i/k+r.uniform(-.25,.25); L_=reach*r.uniform(.65,1.15); d=Vector((math.cos(a),math.sin(a),0)); s=Vector((-math.sin(a),math.cos(a),0)); p0=Vector((0,0,z+r.uniform(-.01,.01)*h)); droop=r.uniform(.25,.5)*(1.15-f)
            seg=max(5,int(9*(1-f)+4)); prev=p0
            for q in range(1,seg+1):
                u=q/seg; p=p0+d*L_*u+up*(L_*(.12*u-droop*u*u+.16*u**4))
                tw=L_*.36*(1-u*.72)*r.uniform(.75,1.2)+h*.004
                for sd in(-1,1,-.6,.6):                                   # a pair of twigs, each a narrow hanging leaf shape
                    t=(d*.75+s*sd*r.uniform(.75,1.1)-up*r.uniform(.15,.5)).normalized(); e=p+t*tw; w=(d*.5-s*sd*.4).normalized()*tw*.10; b=len(V)
                    V.extend([tuple(prev),tuple(prev+t*tw*.5+w),tuple(e),tuple(prev+t*tw*.5-w-up*tw*.10)]); F.append((b,b+1,b+2,b+3))
                    c=p+t*tw*.45-up*tw*.04; b=len(V); t2=(t*.5-up*.8+d*.2).normalized()*tw*.42; V.extend([tuple(c-d*tw*.16),tuple(c+t2),tuple(c+d*tw*.16)]); F.append((b,b+1,b+2))
                prev=p
        z+=h*(.030*(1-f)+.012)*r.uniform(.8,1.2)
    me=bpy.data.meshes.new('fir'); me.from_pydata(V,[],F); me.materials.append(m); me.update(); return me
