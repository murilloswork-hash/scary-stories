"""Anatomical human figures for horror scenes (MakeHuman CC0 meshes, posed and dressed in code).

from human import human
e = human('man_old', pose='stand', outfit='coat', loc=(0,2,0), yaw=0)      # faces -y at yaw 0
Bodies : man, man_old, man_thin, woman, woman_old   (adults only)
Poses  : stand, slump, sit, walk, reach, peer, wave, point, crouch, still_wrong  (or pass a dict {bone: direction})
Outfits: coat (jacket+trousers+boots), long (long coat/robe), gown (long nightgown)
Head   : hair='none|short|long|veil' (veil hangs over the face), cap=True, hood=True ; mouth 0..1 opens the jaw ; eyes 'black|pale|normal'
head=(turn,nod,tilt) in degrees. Returns an empty; move/rotate it to place the figure. Seated: loc is the seat point.
"""
import bpy, math, os, random, numpy as np
from mathutils import Vector
_D=None
def _data():
    global _D
    if _D is None: _D=np.load(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','assets','humans.npz'))
    return _D
def _v(x,y,z): return np.array([x,y,z],float)/np.linalg.norm([x,y,z])
# directions are for the figure's own frame: x = its left(+)/right(-), y = -forward, z = up   (faces -y)
def _arms(ul,ll,ur=None,lr=None):
    m=lambda d:(-d[0],d[1],d[2]); ur=ur or m(ul); lr=lr or m(ll)
    return {'upperarm01.L':ul,'lowerarm01.L':ll,'wrist.L':ll,'upperarm01.R':ur,'lowerarm01.R':lr,'wrist.R':lr}
POSES={
 'stand':{**_arms((.16,.03,-1),(.10,-.12,-1))},
 'slump':{**_arms((.12,-.10,-1),(.06,-.22,-1)),'spine03':(0,-.18,1),'spine01':(0,-.35,1),'neck01':(0,-.75,1)},
 'still_wrong':{**_arms((.07,.02,-1),(.03,0,-1)),'neck01':(.30,-.1,1)},
 'sit':{**_arms((.22,-.35,-1),(-.10,-1,-.30)),'upperleg01.L':(.10,-1,-.05),'upperleg01.R':(-.10,-1,-.05),'lowerleg01.L':(.02,-.06,-1),'lowerleg01.R':(-.02,-.06,-1),'foot.L':(.1,-1,-.35),'foot.R':(-.1,-1,-.35),'spine01':(0,-.12,1)},
 'walk':{**_arms((.14,-.35,-1),(.08,-.55,-1),(-.14,.35,-1),(-.08,.12,-1)),'upperleg01.L':(.05,.32,-1),'lowerleg01.L':(.03,.62,-1),'upperleg01.R':(-.05,-.42,-1),'lowerleg01.R':(-.03,-.12,-1),'spine01':(0,-.15,1)},
 'reach':{**_arms((.15,-1,-.12),(.02,-1,.10)),'spine01':(0,-.2,1)},
 'peer':{**_arms((.16,.03,-1),(.10,-.12,-1)),'spine03':(-.30,-.10,1),'spine01':(-.50,-.12,1),'neck01':(-.75,-.1,1)},
 'wave':{**_arms((.16,.03,-1),(.10,-.12,-1),(-.8,-.1,.45),(-.25,-.1,1))},
 'point':{**_arms((.16,.03,-1),(.10,-.12,-1),(-.25,-1,.02),(-.12,-1,.02))},
 'crouch':{**_arms((.35,-.8,-.8),(.05,-.7,-1)),'upperleg01.L':(.45,-1,.15),'upperleg01.R':(-.45,-1,.15),'lowerleg01.L':(-.1,.55,-1),'lowerleg01.R':(.1,.55,-1),'foot.L':(.2,-1,-.35),'foot.R':(-.2,-1,-.35),'spine05':(0,-.55,1),'spine03':(0,-.9,1),'spine01':(0,-1.1,1),'neck01':(0,-1,.6)},
}
def _rot(a,b):
    a=a/np.linalg.norm(a); b=b/np.linalg.norm(b); v=np.cross(a,b); c=float(a@b)
    if c<-.9999: return np.diag([1.,-1.,-1.])
    K=np.array([[0,-v[2],v[1]],[v[2],0,-v[0]],[-v[1],v[0],0]]); return np.eye(3)+K+K@K/(1+c)
def _axis(ax,deg):
    t=math.radians(deg); c,s=math.cos(t),math.sin(t)
    return {'x':np.array([[1,0,0],[0,c,-s],[0,s,c]]),'y':np.array([[c,0,s],[0,1,0],[-s,0,c]]),'z':np.array([[c,-s,0],[s,c,0],[0,0,1]])}[ax]
def pose_verts(body='man', pose='stand', head=(0,0,0), mouth=0.0):
    D=_data(); V=D['v_'+body].astype(float)+mouth*D['v_'+body+'__open'].astype(float)
    V=np.stack([V[:,0],-V[:,2],V[:,1]],1)*0.1                       # metres, z up, facing -y
    names=[str(n) for n in D['names']]; par=D['par']; nb=len(names)
    H=np.array([V[D['jh_%d'%i]].mean(0) for i in range(nb)]); T=np.array([V[D['jt_%d'%i]].mean(0) for i in range(nb)])
    P=POSES[pose] if isinstance(pose,str) else pose
    P={k:v for k,v in P.items() if k!='_seated'}
    R=[None]*nb; O=[None]*nb
    def solve(i):
        if R[i] is not None: return
        p=par[i]
        if p<0: Rp,Op=np.eye(3),H[i]; pos=H[i]
        else: solve(p); Rp=R[p]; pos=Rp@(H[i]-H[p])+O[p]
        r=Rp; n=names[i]
        if n in P: r=_rot(T[i]-H[i],np.array(P[n],float))
        if n=='neck01' and n not in P: r=Rp
        if n=='head': r=_axis('z',head[0])@_axis('x',head[1])@_axis('y',head[2])@(Rp if 'neck01' not in P else 0.5*(Rp+np.eye(3)))
        if n=='head':
            u,_,vt=np.linalg.svd(r); r=u@vt
        R[i]=r; O[i]=pos
    for i in range(nb): solve(i)
    wi=D['wi'].astype(int); ww=D['ww'].astype(float); out=np.zeros_like(V)
    Ra=np.array(R); Oa=np.array(O)
    for k in range(4):
        b=wi[:,k]; out+=ww[:,k:k+1]*(np.einsum('nij,nj->ni',Ra[b],V-H[b])+Oa[b])
    J={names[i]:Oa[i] for i in range(nb)}; J['head_tail']=Ra[names.index('head')]@(T-H)[names.index('head')]+Oa[names.index('head')]
    return out,J,names,wi,ww,Ra
def _mesh(name,V,F,m,sub=1,smooth=0,noise=0.0,ns=.08,seed=0):
    used=np.unique(F); mp=-np.ones(len(V),int); mp[used]=np.arange(len(used)); f=[]
    for q in mp[F]:
        q=list(dict.fromkeys(int(x) for x in q)); 
        if len(q)>2: f.append(q)
    me=bpy.data.meshes.new(name); me.from_pydata([tuple(v) for v in V[used]],[],f); me.update()
    for p in me.polygons: p.use_smooth=True
    o=bpy.data.objects.new(name,me); bpy.context.collection.objects.link(o); me.materials.append(m)
    if smooth: s=o.modifiers.new('s','SMOOTH'); s.factor=.5; s.iterations=smooth
    if sub: s=o.modifiers.new('ss','SUBSURF'); s.levels=s.render_levels=sub
    if noise:
        t=bpy.data.textures.new(name,'CLOUDS'); t.noise_scale=ns; t.noise_depth=3
        d=o.modifiers.new('d','DISPLACE'); d.texture=t; d.strength=noise; d.mid_level=.5; d.texture_coords='LOCAL'
    return o
def _normals(V,F):
    n=np.zeros_like(V); a=np.cross(V[F[:,2]]-V[F[:,0]],V[F[:,3]]-V[F[:,1]])
    for k in range(4): np.add.at(n,F[:,k],a)
    return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9)
def cloth(name,col,rough=.95,scale=60):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']; L=nt.links.new
    b.inputs['Roughness'].default_value=rough; b.inputs['Sheen Weight'].default_value=.15
    tc=nt.nodes.new('ShaderNodeTexCoord'); n1=nt.nodes.new('ShaderNodeTexNoise'); n1.inputs['Scale'].default_value=5; n1.inputs['Detail'].default_value=9
    cr=nt.nodes.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].position=.3; cr.color_ramp.elements[0].color=(*[c*.45 for c in col],1); cr.color_ramp.elements[1].position=.7; cr.color_ramp.elements[1].color=(*col,1)
    L(tc.outputs['Object'],n1.inputs['Vector']); L(n1.outputs['Fac'],cr.inputs['Fac']); L(cr.outputs['Color'],b.inputs['Base Color'])
    n2=nt.nodes.new('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value=scale*4; n3=nt.nodes.new('ShaderNodeTexNoise'); n3.inputs['Scale'].default_value=9; n3.inputs['Distortion'].default_value=1.5
    L(tc.outputs['Object'],n2.inputs['Vector']); L(tc.outputs['Object'],n3.inputs['Vector'])
    b1=nt.nodes.new('ShaderNodeBump'); b1.inputs['Strength'].default_value=.25; b1.inputs['Distance'].default_value=.002
    b2=nt.nodes.new('ShaderNodeBump'); b2.inputs['Strength'].default_value=.7; b2.inputs['Distance'].default_value=.03
    L(n2.outputs['Fac'],b1.inputs['Height']); L(n3.outputs['Fac'],b2.inputs['Height']); L(b2.outputs['Normal'],b1.inputs['Normal']); L(b1.outputs['Normal'],b.inputs['Normal'])
    return m
def skin(name,col=(.55,.40,.33),dead=False):
    if dead: col=(.36,.37,.36)
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']; L=nt.links.new
    b.inputs['Roughness'].default_value=.5; b.inputs['Subsurface Weight'].default_value=.12; b.inputs['Subsurface Radius'].default_value=(.02,.008,.005)
    tc=nt.nodes.new('ShaderNodeTexCoord'); n=nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=14; n.inputs['Detail'].default_value=10
    cr=nt.nodes.new('ShaderNodeValToRGB'); k=.5 if dead else .72
    cr.color_ramp.elements[0].position=.32; cr.color_ramp.elements[0].color=(col[0]*k,col[1]*k*.92,col[2]*k*.95,1); cr.color_ramp.elements[1].position=.68; cr.color_ramp.elements[1].color=(*col,1)
    L(tc.outputs['Object'],n.inputs['Vector']); L(n.outputs['Fac'],cr.inputs['Fac']); L(cr.outputs['Color'],b.inputs['Base Color'])
    n2=nt.nodes.new('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value=180; bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.3; bp.inputs['Distance'].default_value=.001
    L(tc.outputs['Object'],n2.inputs['Vector']); L(n2.outputs['Fac'],bp.inputs['Height']); L(bp.outputs['Normal'],b.inputs['Normal'])
    return m
def _simple(name,col,rough,emit=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*col,1); b.inputs['Roughness'].default_value=rough
    if emit: b.inputs['Emission Color'].default_value=(*col,1); b.inputs['Emission Strength'].default_value=emit
    return m
def human(body='man', pose='stand', outfit='coat', loc=(0,0,0), yaw=0.0, head=(0,0,0), mouth=0.0, eyes='black', dead=True,
          hair='short', cap=False, hood=False, top=(.20,.16,.10), legs=(.045,.045,.055), haircol=(.06,.045,.035), skincol=(.55,.40,.33), scale=1.0, sub=1, seed=0):
    V,J,names,wi,ww,Ra=pose_verts(body,pose,head,mouth); D=_data(); V0=D['v_'+body]; B=D['f_body'].astype(int); objs=[]
    nm=np.array(names); W=np.zeros((len(V),6))      # region weights: torso, arm, leg, foot, hand, head
    def reg(n):
        if n.startswith(('foot','toe')): return 3
        if n.startswith(('upperleg','lowerleg')): return 2
        if n.startswith(('wrist','finger','metacarpal')): return 4
        if n.startswith(('upperarm','lowerarm')): return 1
        if n.startswith(('spine','root','pelvis','breast','clavicle','shoulder')): return 0
        return 5
    rg=np.array([reg(n) for n in names])
    for k in range(4): np.add.at(W,(np.arange(len(V)),rg[wi[:,k]]),ww[:,k])
    N=_normals(V,B); z=V[:,2]; hipz=(J['upperleg01.L'][2]+J['upperleg01.R'][2])/2; seated=(pose in('sit','crouch')) if isinstance(pose,str) else bool(pose.get('_seated'))
    fw=W[B].mean(1); dom=fw.argmax(1)
    sk=skin('skin%d'%seed,skincol,dead); T=cloth('top%d'%seed,top); L=cloth('legs%d'%seed,legs); bt=_simple('boot%d'%seed,(.025,.018,.013),.55)
    # skin: only head, neck, hands (feet for the gown)
    keep=(dom==5)|(dom==4)|((dom==0)&(fw[:,5]>.05))|((dom==1)&(fw[:,4]>.12)); 
    if outfit=='gown': keep|=(dom==3)|(dom==2)
    objs.append(_mesh('skin',V,B[keep],sk,sub))
    tors=(dom==0)&(fw[:,5]<.45); arm=(dom==1)&(fw[:,4]<.35); leg=(dom==2)|((dom==3)&(fw[:,2]>.3)); foot=(dom==3)|((dom==2)&(fw[:,3]>.10))
    if outfit!='gown':
        objs.append(_mesh('legs',V+N*.016,B[leg|((dom==0)&(fw[:,2]>.03))],L,sub,3,.012,.10,seed))
        from scipy.spatial import ConvexHull                 # boots: smoothed hull round each foot, plus a shaft
        fv=np.unique(B[foot]); ft=np.unique(B[dom==3])
        for sd in(1,-1):
            pts=(V+N*.012)[ft[np.sign(V0[ft,0])==sd]]; h=ConvexHull(pts); hs=[]
            c_=pts.mean(0)
            for a,b,c in h.simplices:
                if np.dot(np.cross(pts[b]-pts[a],pts[c]-pts[a]),pts[a]-c_)<0: b,c=c,b
                hs.append((a,b,c,c))
            o=_mesh('boot',pts,np.array(hs),bt,0); rm=o.modifiers.new('r','REMESH'); rm.mode='VOXEL'; rm.voxel_size=.009; rm.use_smooth_shade=True; sm=o.modifiers.new('s2','SMOOTH'); sm.iterations=4; objs.append(o)
        objs.append(_mesh('shaft',V+N*.022,B[(dom==2)&(fw[:,3]>.02)],bt,sub,3))
    thick=.030 if outfit!='gown' else .028
    upl=(dom==2)&(fw[:,0]>.22)
    objs.append(_mesh('top',V+N*thick,B[tors|arm|(upl if seated else False)],T,sub,4,.020,.12,seed+1))
    lowest=min(V[np.unique(B)][:,2])
    if not seated:                                    # hem of the jacket / long coat / gown: rings hanging from the waist
        c=(J['upperleg01.L']+J['upperleg01.R'])/2; zb=lowest+{'coat':hipz-lowest-.10,'long':.34,'gown':.12}[outfit]; n=64; r=random.Random(seed+3); vs=[];fs=[]
        band=V[np.unique(B[(dom==0)|(dom==2)])]; band=band[np.abs(band[:,2]-(hipz+.05))<.10]; c=(band.max(0)+band.min(0))/2; wx=np.ptp(band[:,0])/2+thick; wy=np.ptp(band[:,1])/2+thick
        ph=[r.uniform(0,6.3) for _ in range(4)]
        for i in range(15):
            u=i/14; zz=(hipz+.21)*(1-u)+zb*u; g_={'coat':.35,'long':1,'gown':.8}[outfit]; rx=wx-.012+.02*min(1,u*3)+.09*u*g_; ry=wy-.012+.02*min(1,u*3)+.09*u*g_
            for j in range(n):
                a=2*math.pi*j/n; f=1+(.02+.09*u)*(math.sin(a*7+ph[0])+.6*math.sin(a*11+ph[1]))*.6
                vs.append((c[0]+math.cos(a)*rx*f,c[1]+math.sin(a)*ry*f,zz+.015*u*math.sin(a*5+ph[2])))
        for i in range(14):
            for j in range(n): fs.append((i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j))
        objs.append(_mesh('skirt',np.array(vs),np.array(fs),T,sub,1,.015,.12,seed+2))
    if outfit!='gown':                                  # collar
        nk=J['neck01']; bpy.ops.mesh.primitive_torus_add(major_radius=.068,minor_radius=.017,location=(nk[0],nk[1]-.004,nk[2]+.012),rotation=(math.radians(14),0,0)); o=bpy.context.object; o.scale=(1.1,1.15,2.0); o.data.materials.append(T); objs.append(o)
        for p in o.data.polygons: p.use_smooth=True
    # eyes
    ec={'black':(.003,.003,.003),'pale':(.55,.58,.58),'normal':(.5,.48,.45)}[eyes]; em=_simple('eye%d'%seed,ec,.08)
    for s in 'lr':
        f=D['f_helper-%s-eye'%s].astype(int); objs.append(_mesh('eye',V,f,em,1))
    if eyes=='normal' or eyes=='pale':
        pu=_simple('pupil%d'%seed,(.004,.004,.004),.1); hr=Ra[names.index('head')]
        for s in 'lr':
            f=np.unique(D['f_helper-%s-eye'%s].astype(int)); c=V[f].mean(0); r_=np.linalg.norm(V[f]-c,axis=1).max()
            fd=hr@np.array([0,-1.,0]); bpy.ops.mesh.primitive_uv_sphere_add(radius=r_*(.42 if eyes=='normal' else .2),location=tuple(c+fd*r_*.75)); objs.append(bpy.context.object); bpy.context.object.data.materials.append(pu)
    if mouth>.05:
        dk=_simple('mouth%d'%seed,(.004,.002,.002),.8); hd=J['head']; 
    # hair / cap / hood from the scalp
    hv=V; R_=Ra[names.index('head')]; hj=J['head']; loc_h=(V-hj)@R_                       # head-local coordinates
    hf=B[(dom==5)]; c=loc_h[hf].mean(1); topz=loc_h[np.unique(hf)][:,2].max(); 
    hh=topz                                             # height of the crown above the head joint
    hm=_simple('hair%d'%seed,haircol,.6)
    ymid=loc_h[np.unique(hf)][:,1]; back=ymid.max(); front=ymid.min()
    fy=(c[:,1]-front)/(back-front); fz=c[:,2]/hh
    scalp=(fz>.80)|((fy>.52)&(fz>.28))|((fy>.36)&(fz>.62))
    if cap:
        cm=cloth('cap%d'%seed,(.05,.05,.055),scale=90); line=fz+.10*fy        # tilted: lower at the back
        objs.append(_mesh('cap',V+N*.012,hf[line>.60],cm,sub,3)); objs.append(_mesh('cuff',V+N*.019,hf[(line>.58)&(line<.80)],cm,sub,3))
    if hood:
        h=hf[(fy>.30)|(fz>.84)]; objs.append(_mesh('hood',V+N*.035,h,T,sub,10,.012,.08,seed+5))
    if hair!='none' and not hood:
        objs.append(_mesh('scalp',V+N*.002,hf[scalp],hm,sub,1)); under=(fz+.10*fy<.66) if cap else True
        _strands(V,hf[scalp&under],N,hj,R_,hm,objs,seed,hair)
    off=np.array([0,0,-lowest+.012])
    if pose=='sit' or (isinstance(pose,dict) and pose.get('_seated')=='sit'): off=-np.array([J['root'][0],(J['upperleg01.L'][1]),J['upperleg01.L'][2]-.10])
    bpy.ops.object.empty_add(location=(0,0,0)); e=bpy.context.object
    for o in objs:
        o.parent=e; o.location=Vector(o.location)+Vector(off)
    e.scale=(scale,)*3; e.location=loc; e.rotation_euler=(0,0,yaw); return e
def _strands(V,F,N,hj,R,m,objs,seed,kind):
    r=random.Random(seed+9); cu=bpy.data.curves.new('strands','CURVE'); cu.dimensions='3D'; cu.bevel_depth=.0009 if kind!='short' else .0006; cu.bevel_resolution=0
    long=kind in('long','veil'); num=5200 if long else 9000; n_=10 if long else 4; fwd=R@np.array([0,-1.,0]); side=R@np.array([1.,0,0])
    fc=V[np.unique(F)].mean(0)
    for i in range(num):
        q4=F[r.randrange(len(F))]; w=np.array([r.random() for _ in range(4)]); w/=w.sum()          # random point on the scalp face
        p=(V[q4]*w[:,None]).sum(0); n=N[q4].mean(0); f=float((p-fc)@fwd); sd=float((p-fc)@side)
        L=r.uniform(.30,.44) if long else r.uniform(.018,.034); s=cu.splines.new('POLY'); s.points.add(n_-1)
        q=p.copy(); ph=r.uniform(0,6.3); part=(1 if sd>=0 else -1)
        for j in range(n_):
            s.points[j].co=(*q,1); s.points[j].radius=1-.6*j/n_
            if long:
                d=np.array([0,0,-1.])+n*max(0,.55-j*.25)
                if kind=='long' and f>-.02: d=d+side*part*max(0,.95-j*.30)-fwd*max(0,1.0-j*.22)     # swept off the face
                d=d+np.array([math.sin(ph+j*.7),math.cos(ph+j*.6),0])*.07
            else: d=n*.35-fwd*.6+np.array([0,0,-.5])+np.array([r.uniform(-.3,.3) for _ in range(3)])
            q=q+d/np.linalg.norm(d)*L/n_
    cu.materials.append(m); o=bpy.data.objects.new('strands',cu); bpy.context.collection.objects.link(o); objs.append(o)

def blend(a,b,t):
    """In-between of two poses (names or dicts), t 0..1. Use for animated figures; keeps the seated flag of `a`."""
    A=dict(POSES[a]) if isinstance(a,str) else dict(a); B=dict(POSES[b]) if isinstance(b,str) else dict(b); out={}
    seated=A.pop('_seated',a if a in('sit','crouch') else None) if not isinstance(a,dict) else A.pop('_seated',None); B.pop('_seated',None)
    rest={'neck01':(0,-.35,1),'spine01':(0,-.05,1),'spine03':(0,.05,1),'spine05':(0,0,1)}
    for k in set(A)|set(B):
        x=np.array(A.get(k,rest.get(k,B.get(k))),float); y=np.array(B.get(k,rest.get(k,A.get(k))),float)
        out[k]=tuple(x/np.linalg.norm(x)*(1-t)+y/np.linalg.norm(y)*t)
    if seated: out['_seated']=seated
    return out
def remove(e):
    for o in list(e.children): bpy.data.objects.remove(o,do_unlink=True)
    bpy.data.objects.remove(e,do_unlink=True)
