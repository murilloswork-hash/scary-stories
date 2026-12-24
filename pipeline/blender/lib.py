import bpy, math, random, mathutils
from mathutils import Vector
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    if '_protos' in globals(): _protos.clear()
    sc=bpy.context.scene; sc.render.engine='CYCLES'; sc.cycles.device='CPU'
    import os; VT=bool(os.environ.get('VERT')); sc.render.resolution_x,sc.render.resolution_y=(1080,1920) if VT else (1920,1080); sc.render.resolution_percentage=int(os.environ.get('PCT','100'))
    sc.cycles.samples=48; sc.cycles.use_denoising=True
    try: sc.cycles.denoiser='OPENIMAGEDENOISE'
    except: pass
    sc.cycles.max_bounces=4; sc.cycles.volume_bounces=1; sc.cycles.volume_step_rate=4
    sc.render.threads_mode='FIXED'; sc.render.threads=2
    try: sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'
    except Exception as e: print(e)
    sc.render.image_settings.file_format='PNG'; sc.render.image_settings.color_depth='8'
    w=bpy.data.worlds.new('W'); sc.world=w; w.use_nodes=True
    return sc
def mat(name, col=(0.5,0.5,0.5), rough=0.6, metal=0.0, bump=0.0, bscale=20.0, noise_col=None, emit=None, estr=0.0, wood=False, trans=0.0, alpha=None):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*col,1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    tc=nt.nodes.new('ShaderNodeTexCoord')
    if wood:
        wv=nt.nodes.new('ShaderNodeTexWave'); wv.wave_type='BANDS'; wv.inputs['Scale'].default_value=bscale; wv.inputs['Distortion'].default_value=8; wv.inputs['Detail'].default_value=6
        nt.links.new(tc.outputs['Object'],wv.inputs['Vector'])
        cr=nt.nodes.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].color=(*[c*0.55 for c in col],1); cr.color_ramp.elements[1].color=(*col,1)
        nt.links.new(wv.outputs['Fac'],cr.inputs['Fac']); nt.links.new(cr.outputs['Color'],b.inputs['Base Color'])
    elif noise_col:
        nz=nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=bscale; nz.inputs['Detail'].default_value=8
        nt.links.new(tc.outputs['Object'],nz.inputs['Vector'])
        cr=nt.nodes.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].color=(*noise_col,1); cr.color_ramp.elements[1].color=(*col,1)
        nt.links.new(nz.outputs['Fac'],cr.inputs['Fac']); nt.links.new(cr.outputs['Color'],b.inputs['Base Color'])
    if bump>0:
        nz2=nt.nodes.new('ShaderNodeTexNoise'); nz2.inputs['Scale'].default_value=bscale*3; nz2.inputs['Detail'].default_value=10
        nt.links.new(tc.outputs['Object'],nz2.inputs['Vector'])
        bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=bump
        nt.links.new(nz2.outputs['Fac'],bp.inputs['Height']); nt.links.new(bp.outputs['Normal'],b.inputs['Normal'])
    if emit:
        b.inputs['Emission Color'].default_value=(*emit,1); b.inputs['Emission Strength'].default_value=estr
    if trans: b.inputs['Transmission Weight'].default_value=trans
    if alpha is not None: b.inputs['Alpha'].default_value=alpha
    return m
def box(name, loc, size, m=None, rot=(0,0,0)):
    bpy.ops.mesh.primitive_cube_add(location=loc, rotation=rot); o=bpy.context.object; o.name=name
    o.scale=(size[0]/2,size[1]/2,size[2]/2); bpy.ops.object.transform_apply(scale=True)
    if m: o.data.materials.append(m)
    return o
def plane(name, loc, size, m=None, rot=(0,0,0)):
    bpy.ops.mesh.primitive_plane_add(location=loc, rotation=rot); o=bpy.context.object; o.name=name
    o.scale=(size[0]/2,size[1]/2,1); bpy.ops.object.transform_apply(scale=True)
    if m: o.data.materials.append(m)
    return o
_pine_cache={}
def pine(loc, h, m, seed=0):
    r=random.Random(seed); objs=[]
    layers=7
    for i in range(layers):
        f=i/layers; rad=h*0.28*(1-f)+0.1; z=loc[2]+h*0.15+h*0.78*f
        bpy.ops.mesh.primitive_cone_add(vertices=24, radius1=rad*r.uniform(0.85,1.15), radius2=0, depth=h*0.32, location=(loc[0]+r.uniform(-.1,.1),loc[1]+r.uniform(-.1,.1),z+h*0.12), rotation=(r.uniform(-.06,.06),r.uniform(-.06,.06),r.uniform(0,6)))
        objs.append(bpy.context.object)
    bpy.ops.mesh.primitive_cylinder_add(vertices=8, radius=h*0.025, depth=h*0.4, location=(loc[0],loc[1],loc[2]+h*0.2)); objs.append(bpy.context.object)
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active=objs[0]; bpy.ops.object.join(); o=bpy.context.object
    mod=o.modifiers.new('sub','SUBSURF'); mod.levels=2; mod.render_levels=2
    tex=bpy.data.textures.new('pn%d'%seed,'CLOUDS'); tex.noise_scale=0.25*h/8
    d=o.modifiers.new('disp','DISPLACE'); d.texture=tex; d.strength=h*0.06; d.mid_level=0.5
    o.data.materials.append(m); return o
_protos={}
def protos(m):
    if m.name in _protos: return _protos[m.name]
    ps=[]
    for i in range(6):
        o=pine((0,0,-500),10,m,900+i)
        bpy.context.view_layer.objects.active=o
        for md in list(o.modifiers): bpy.ops.object.modifier_apply(modifier=md.name)
        mz=min(v.co.z for v in o.data.vertices)
        for v in o.data.vertices: v.co.z-=mz+0.3
        o.location=(0,0,-500); o.hide_render=True; ps.append(o.data)
    _protos[m.name]=ps; return ps
def forest(area, n, hmin, hmax, m, seed=1, avoid=None):
    r=random.Random(seed); ps=protos(m)
    for i in range(n):
        x=r.uniform(area[0],area[1]); y=r.uniform(area[2],area[3])
        if avoid and avoid(x,y): continue
        o=bpy.data.objects.new('tree',ps[r.randrange(len(ps))]); bpy.context.collection.objects.link(o)
        s=r.uniform(hmin,hmax)/10; o.scale=(s*r.uniform(.85,1.15),s*r.uniform(.85,1.15),s); o.location=(x,y,0); o.rotation_euler=(0,0,r.uniform(0,6.3))
def cam(loc, look, lens=35, dof=None, fstop=2.8):
    bpy.ops.object.camera_add(location=loc); c=bpy.context.object; c.data.sensor_fit='HORIZONTAL'
    d=Vector(look)-Vector(loc); c.rotation_euler=d.to_track_quat('-Z','Y').to_euler(); c.data.lens=lens
    if dof: c.data.dof.use_dof=True; c.data.dof.focus_distance=dof; c.data.dof.aperture_fstop=fstop
    bpy.context.scene.camera=c; return c
def light(kind, loc, energy, col=(1,1,1), size=0.1, rot=(0,0,0), spot=None):
    bpy.ops.object.light_add(type=kind, location=loc, rotation=rot); l=bpy.context.object
    l.data.energy=energy; l.data.color=col
    if kind in('POINT','SPOT'): l.data.shadow_soft_size=size
    if kind=='AREA':
        l.data.size=size
        try: l.visible_camera=False; l.visible_glossy=False; l.visible_transmission=False
        except Exception as e: print(e)
    if kind=='SUN': l.data.angle=size
    if spot: l.data.spot_size=spot; l.data.spot_blend=0.6
    return l
def aim(o, target):
    d=Vector(target)-o.location; o.rotation_euler=d.to_track_quat('-Z','Y').to_euler()
def world(col=(0.005,0.007,0.012), strength=1.0, fog=0.0, fogcol=(0.6,0.65,0.75), sky=None):
    w=bpy.context.scene.world; nt=w.node_tree; bg=nt.nodes['Background']
    bg.inputs['Color'].default_value=(*col,1); bg.inputs['Strength'].default_value=strength
    if fog>0:
        v=nt.nodes.new('ShaderNodeVolumePrincipled'); v.inputs['Density'].default_value=fog; v.inputs['Color'].default_value=(*fogcol,1)
        v.inputs['Anisotropy'].default_value=0.4
        nt.links.new(v.outputs['Volume'], nt.nodes['World Output'].inputs['Volume'])
def render(path, samples=None):
    sc=bpy.context.scene
    import os
    if samples: sc.cycles.samples=samples
    if os.environ.get('SAMP'): sc.cycles.samples=int(os.environ['SAMP'])
    sc.render.filepath=path; bpy.ops.render.render(write_still=True)

def skygrad(stops, strength=1.0):
    w=bpy.context.scene.world; nt=w.node_tree; bg=nt.nodes['Background']
    tc=nt.nodes.new('ShaderNodeTexCoord'); sp=nt.nodes.new('ShaderNodeSeparateXYZ'); cr=nt.nodes.new('ShaderNodeValToRGB')
    nt.links.new(tc.outputs['Generated'],sp.inputs[0]); nt.links.new(sp.outputs['Z'],cr.inputs['Fac'])
    els=cr.color_ramp.elements
    els[0].position=stops[0][0]; els[0].color=(*stops[0][1],1); els[1].position=stops[-1][0]; els[1].color=(*stops[-1][1],1)
    for p,c in stops[1:-1]:
        e=els.new(p); e.color=(*c,1)
    nt.links.new(cr.outputs['Color'],bg.inputs['Color']); bg.inputs['Strength'].default_value=strength
def render_depth(path, far=80.0):
    sc=bpy.context.scene
    m=bpy.data.materials.new('depth'); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear()
    cd=nt.nodes.new('ShaderNodeCameraData'); mr=nt.nodes.new('ShaderNodeMapRange'); mr.inputs['From Max'].default_value=far
    em=nt.nodes.new('ShaderNodeEmission'); out=nt.nodes.new('ShaderNodeOutputMaterial')
    nt.links.new(cd.outputs['View Z Depth'],mr.inputs['Value']); nt.links.new(mr.outputs['Result'],em.inputs['Color'])
    nt.links.new(em.outputs['Emission'],out.inputs['Surface'])
    vl=bpy.context.view_layer; vl.material_override=m
    w=sc.world; wbg=w.node_tree.nodes['Background']; old=wbg.inputs['Strength'].default_value; links=[l for l in w.node_tree.links if l.to_node==wbg]
    oldc=tuple(wbg.inputs['Color'].default_value); 
    for l in links: w.node_tree.links.remove(l)
    wbg.inputs['Color'].default_value=(1,1,1,1); wbg.inputs['Strength'].default_value=1
    vt=sc.view_settings.view_transform; sc.view_settings.view_transform='Standard'
    s=sc.cycles.samples; dn=sc.cycles.use_denoising; sc.cycles.samples=4; sc.cycles.use_denoising=False
    sc.render.filepath=path; bpy.ops.render.render(write_still=True)
    sc.cycles.samples=s; sc.cycles.use_denoising=dn; vl.material_override=None; sc.view_settings.view_transform=vt
def project(pts):
    from bpy_extras.object_utils import world_to_camera_view
    sc=bpy.context.scene; out=[]
    for p in pts:
        v=world_to_camera_view(sc,sc.camera,Vector(p)); out.append((v.x*1920,(1-v.y)*1080))
    return out

def render_disp(path, near=1.5):
    """Parallax map for compose.py: brightness = near/distance (16-bit). near = distance in metres of the closest important object."""
    sc=bpy.context.scene; vl=bpy.context.view_layer
    m=bpy.data.materials.new('disp'); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear()
    cd=nt.nodes.new('ShaderNodeCameraData'); dv=nt.nodes.new('ShaderNodeMath'); dv.operation='DIVIDE'; dv.inputs[0].default_value=near; dv.use_clamp=True
    em=nt.nodes.new('ShaderNodeEmission'); out=nt.nodes.new('ShaderNodeOutputMaterial')
    nt.links.new(cd.outputs['View Z Depth'],dv.inputs[1]); nt.links.new(dv.outputs[0],em.inputs['Color']); nt.links.new(em.outputs[0],out.inputs['Surface'])
    vl.material_override=m; bg=sc.world.node_tree.nodes['Background']; L=sc.world.node_tree.links
    old=(bg.inputs['Strength'].default_value,sc.view_settings.view_transform,sc.view_settings.look,sc.cycles.samples,sc.cycles.use_denoising,sc.render.image_settings.color_depth,sc.render.image_settings.color_mode)
    bg.inputs['Strength'].default_value=0
    try: sc.view_settings.look='None'
    except Exception: pass
    sc.view_settings.view_transform='Raw'; sc.cycles.samples=4; sc.cycles.use_denoising=False; sc.render.image_settings.color_depth='16'; sc.render.image_settings.color_mode='BW'
    sc.render.filepath=path; bpy.ops.render.render(write_still=True)
    vl.material_override=None; bg.inputs['Strength'].default_value=old[0]; sc.view_settings.view_transform=old[1]
    try: sc.view_settings.look=old[2]
    except Exception: pass
    sc.cycles.samples,sc.cycles.use_denoising=old[3],old[4]; sc.render.image_settings.color_depth=old[5]; sc.render.image_settings.color_mode=old[6]
def render_anim(prefix, step, n, box, near, fps=12):
    """Animated figure: renders only the box (x0,y0,x1,y1 as 0..1 from the top left) for n frames.
    step(k) must rebuild the moving parts for frame k. Writes <prefix>_f000.png... and <prefix>_anim.json for compose.py ("anim")."""
    import json
    sc=bpy.context.scene; r=sc.render; r.use_border=True; r.use_crop_to_border=True
    r.border_min_x,r.border_max_x,r.border_min_y,r.border_max_y=box[0],box[2],1-box[3],1-box[1]
    for k in range(n):
        step(k); render(f'{prefix}_f{k:03d}.png'); render_disp(f'{prefix}_f{k:03d}_d.png',near); print('ANIM',k,flush=True)
    r.use_border=False; r.use_crop_to_border=False
    json.dump({'box':box,'n':n,'fps':fps},open(prefix+'_anim.json','w'))
