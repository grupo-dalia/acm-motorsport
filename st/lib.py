import skia, math, numpy as np
from PIL import Image
W,H,FPS=1080,1920,25
F='/home/claude/st/fonts/'
def TF(n): return skia.Typeface.MakeFromFile(F+n)
TFS={'bc9':TF('barlow-condensed-latin-900-italic.ttf'),'bc8':TF('barlow-condensed-latin-800-italic.ttf'),'bc7':TF('barlow-condensed-latin-700-italic.ttf'),
     'b9':TF('barlow-latin-900-italic.ttf'),'b6':TF('barlow-latin-600-normal.ttf'),'mk':TF('marker.ttf'),'cv':TF('caveat.ttf')}
def font(k,s): return skia.Font(TFS[k],s)
def C(rgb,a=255): return skia.Color(rgb[0],rgb[1],rgb[2],int(a))
PAPER=(243,239,230); INK=(22,25,34); NAVY=(10,26,68); RED=(227,20,30); YEL=(247,198,0); WHITE=(255,255,255); SAND=(226,190,130); GREEN=(40,160,80); TEE=(14,14,16)
clamp=lambda x:max(0.,min(1.,x))
def prog(t,a,d): return clamp((t-a)/d) if d>0 else float(t>=a)
def eo(x): x=clamp(x); return 1-(1-x)**3
def ei(x): x=clamp(x); return x**3
def eio(x): x=clamp(x); return x*x*(3-2*x)
def back(x,s=1.7): x=clamp(x); x-=1; return x*x*((s+1)*x+s)+1
def elastic(x):
    x=clamp(x)
    if x in (0,1): return x
    return 2**(-10*x)*math.sin((x*10-0.75)*2*math.pi/3)+1
def P(col,a=255,stroke=None,cap=True,blur=0):
    p=skia.Paint(AntiAlias=True,Color=C(col,a))
    if stroke: p.setStyle(skia.Paint.kStroke_Style); p.setStrokeWidth(stroke)
    if cap: p.setStrokeCap(skia.Paint.kRound_Cap); p.setStrokeJoin(skia.Paint.kRound_Join)
    if blur: p.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle,blur))
    return p
def text(c,s,x,y,k,size,col,a=255,align='l',stroke=None,stroke_col=None):
    f=font(k,size); w=f.measureText(s)
    if align=='c': x-=w/2
    elif align=='r': x-=w
    if stroke:
        c.drawString(s,x,y,f,P(stroke_col or WHITE,a,stroke=stroke))
    c.drawString(s,x,y,f,P(col,a)); return w
def tw(s,k,size): return font(k,size).measureText(s)
def img_from_pil(im): return skia.Image.fromarray(np.array(im.convert('RGBA')),colorType=skia.kRGBA_8888_ColorType)
# ---------- papel ----------
def make_paper():
    rng=np.random.default_rng(1)
    y,x=np.mgrid[0:H,0:W].astype(np.float32)
    base=np.array(PAPER,np.float32)
    n=rng.normal(0,3.0,(H,W)).astype(np.float32)
    v=np.hypot((x-W/2)/W,(y-H/2)/H); vig=np.clip(v-0.35,0,1)*40
    rgb=base[None,None,:]+n[...,None]-vig[...,None]
    im=np.dstack([np.clip(rgb,0,255),np.full((H,W),255)]).astype(np.uint8)
    # cuadrícula de puntos
    im[::40,:,:3]=im[::40,:,:3]  # no-op
    for yy in range(20,H,44):
        for xx in range(20,W,44):
            im[yy:yy+3,xx:xx+3,:3]=(205,200,190)
    return skia.Image.fromarray(im,colorType=skia.kRGBA_8888_ColorType)
# ---------- monigote ----------
POSES={
 'idle':dict(ra=(18,6),la=(-18,-6),rl=(7,-3),ll=(-7,3)),
 'talk':dict(ra=(38,70),la=(-38,-70),rl=(7,-3),ll=(-7,3)),
 'talk2':dict(ra=(55,85),la=(-25,-40),rl=(7,-3),ll=(-7,3)),
 'point_ul':dict(ra=(20,8),la=(-140,-5),rl=(7,-3),ll=(-9,3)),
 'point_l':dict(ra=(20,8),la=(-100,0),rl=(7,-3),ll=(-9,3)),
 'point_ur':dict(ra=(140,5),la=(-20,-8),rl=(9,-3),ll=(-7,3)),
 'point_r':dict(ra=(100,0),la=(-20,-8),rl=(9,-3),ll=(-7,3)),
 'shrug':dict(ra=(75,95),la=(-75,-95),rl=(7,-3),ll=(-7,3)),
 'up':dict(ra=(155,15),la=(-155,-15),rl=(10,-4),ll=(-10,4)),
 'thumb':dict(ra=(35,150),la=(-18,-6),rl=(7,-3),ll=(-7,3)),
 'mouth':dict(ra=(25,165),la=(-30,-150),rl=(7,-3),ll=(-7,3)),
 'hips':dict(ra=(50,-115),la=(-50,115),rl=(12,-3),ll=(-12,3)),
 'cross':dict(ra=(15,115),la=(-15,-115),rl=(9,-3),ll=(-9,3)),
 'beckon':dict(ra=(60,120),la=(-18,-6),rl=(7,-3),ll=(-7,3)),
 'clap':dict(ra=(28,105),la=(-28,-105),rl=(7,-3),ll=(-7,3)),
 'finger':dict(ra=(45,140),la=(-18,-6),rl=(7,-3),ll=(-7,3)),
 'jump':dict(ra=(150,25),la=(-150,-25),rl=(35,-70),ll=(-35,70)),
 'hold_up':dict(ra=(165,0),la=(-165,0),rl=(7,-3),ll=(-7,3)),
}
def lerp_pose(a,b,t):
    return {k:(a[k][0]+(b[k][0]-a[k][0])*t,a[k][1]+(b[k][1]-a[k][1])*t) for k in a}
def vec(a): r=math.radians(a); return (math.sin(r),math.cos(r))
def stick(c,x,y,h,pose,face='smile',talk=0.0,look=0.0,t=0.0,tee=True,girl=False,blush=0,sweat=0,lean=0,helmet=False,scale_x=1):
    """x,y = pies. pose dict. talk 0..1 apertura boca"""
    c.save(); c.translate(x,y); c.rotate(lean); c.scale(scale_x,1)
    s=h; ink=P(INK,stroke=s*0.028)
    hip=(0,-0.47*s); neck=(0,-0.79*s); sh=(0,-0.75*s)
    bob=math.sin(t*2*math.pi*0.9)*s*0.006
    hip=(hip[0],hip[1]+bob); neck=(neck[0],neck[1]+bob*1.3); sh=(sh[0],sh[1]+bob*1.3)
    hc=(look*s*0.012,-0.895*s+bob*1.5); hr=0.105*s
    def limb(o,a,b,l1,l2):
        u=vec(a); m=(o[0]+u[0]*l1,o[1]+u[1]*l1); v=vec(a+b); e=(m[0]+v[0]*l2,m[1]+v[1]*l2); return m,e
    # piernas
    for k in ('ll','rl'):
        a,b=pose[k]; m,e=limb(hip,a,b,0.24*s,0.235*s)
        pth=skia.Path(); pth.moveTo(*hip); pth.lineTo(*m); pth.lineTo(*e); c.drawPath(pth,ink)
        c.drawLine(e[0],e[1],e[0]+(0.05*s if k=='rl' else -0.05*s),e[1],P(INK,stroke=s*0.03))
    # torso
    c.drawLine(*neck,*hip,ink)
    if not tee: c.drawLine(-0.075*s,sh[1]+0.012*s,0.075*s,sh[1]+0.012*s,ink)
    arms={}; SH={'la':(-0.075*s,sh[1]+0.012*s),'ra':(0.075*s,sh[1]+0.012*s)}
    for k in ('la','ra'):
        a,b=pose[k]; arms[k]=limb(SH[k],a,b,0.19*s,0.19*s)
    if tee:
        for k in ('la','ra'):
            m,e=arms[k]; o=SH[k]; sx=o[0]+(m[0]-o[0])*0.5; sy=o[1]+(m[1]-o[1])*0.5
            c.drawLine(o[0],o[1],sx,sy,P(TEE,stroke=s*0.085,cap=True))
        tp=skia.Path(); w1,w2=0.095*s,0.085*s; ny=neck[1]+0.01*s
        tp.moveTo(-0.035*s,ny); tp.quadTo(0,ny+0.04*s,0.035*s,ny)
        tp.quadTo(w1,ny-0.002*s,w1,ny+0.04*s)
        tp.lineTo(w2,hip[1]+0.02*s); tp.quadTo(0,hip[1]+0.04*s,-w2,hip[1]+0.02*s)
        tp.lineTo(-w1,ny+0.04*s); tp.quadTo(-w1,ny-0.002*s,-0.035*s,ny); tp.close()
        c.drawPath(tp,P(TEE))
        # logo en el pecho (lado izq del que la lleva = derecha de pantalla)
        lx,ly=0.015*s,neck[1]+0.07*s; lw,lh=0.062*s,0.026*s
        lp=skia.Path(); sk=lh*0.35
        lp.moveTo(lx+sk,ly); lp.lineTo(lx+lw+sk,ly); lp.lineTo(lx+lw,ly+lh); lp.lineTo(lx,ly+lh); lp.close(); c.drawPath(lp,P(RED))
        text(c,'ACM',lx+lw*0.12,ly+lh*0.86,'b9',lh*0.95,WHITE)
    for k in ('la','ra'):
        m,e=arms[k]; pth=skia.Path(); pth.moveTo(*SH[k]); pth.lineTo(*m); pth.lineTo(*e)
        if tee: c.drawPath(pth,P(PAPER,stroke=s*0.028+7))
        c.drawPath(pth,ink)
        c.drawCircle(e[0],e[1],s*0.022,P(INK))
    # cabeza
    c.drawCircle(hc[0],hc[1],hr,P(WHITE)); c.drawCircle(hc[0],hc[1],hr,P(INK,stroke=s*0.026))
    if girl:
        pt=skia.Path(); pt.moveTo(hc[0]-hr*0.9,hc[1]-hr*0.3)
        sw=math.sin(t*6)*hr*0.15
        pt.cubicTo(hc[0]-hr*1.6,hc[1]-hr*0.2,hc[0]-hr*1.5+sw,hc[1]+hr*0.8,hc[0]-hr*1.2+sw,hc[1]+hr*1.2)
        c.drawPath(pt,P(INK,stroke=s*0.045))
    if helmet:
        hp=skia.Path(); hp.addArc(skia.Rect(hc[0]-hr*1.12,hc[1]-hr*1.12,hc[0]+hr*1.12,hc[1]+hr*1.12),180,180); hp.close()
        c.drawPath(hp,P(RED)); c.drawLine(hc[0]-hr*1.1,hc[1]-hr*0.05,hc[0]+hr*1.1,hc[1]-hr*0.05,P(INK,stroke=s*0.02))
    ex=look*hr*0.25; ey=hc[1]-hr*0.08
    blink=(t+0.5)%3.7<0.12
    for sx in (-1,1):
        cx=hc[0]+sx*hr*0.38+ex
        if face in ('happy','laugh'):
            ap=skia.Path(); ap.addArc(skia.Rect(cx-hr*0.16,ey-hr*0.1,cx+hr*0.16,ey+hr*0.2),200,140); c.drawPath(ap,P(INK,stroke=s*0.014))
        elif blink: c.drawLine(cx-hr*0.12,ey,cx+hr*0.12,ey,P(INK,stroke=s*0.012))
        else:
            r=hr*(0.15 if face=='wow' else 0.12); c.drawCircle(cx,ey,r,P(INK))
            c.drawCircle(cx+r*0.35,ey-r*0.35,r*0.32,P(WHITE))
        # cejas
        by=ey-hr*0.32
        if face=='awk': c.drawLine(cx-hr*0.15,by+(sx*hr*0.06),cx+hr*0.15,by-(sx*hr*0.06),P(INK,stroke=s*0.012))
        elif face=='wow': c.drawLine(cx-hr*0.14,by-hr*0.1,cx+hr*0.14,by-hr*0.12,P(INK,stroke=s*0.012))
        elif face=='smug': c.drawLine(cx-hr*0.15,by+(-sx*hr*0.05),cx+hr*0.15,by+(sx*hr*0.05),P(INK,stroke=s*0.012))
    mx,my=hc[0]+ex,hc[1]+hr*0.45
    op=clamp(talk)
    if op>0.08 and face not in ('wow',):
        rr=skia.RRect.MakeRectXY(skia.Rect(mx-hr*0.26,my-hr*0.05,mx+hr*0.26,my+hr*(0.06+0.32*op)),hr*0.2,hr*0.2)
        c.drawRRect(rr,P(INK)); c.drawOval(skia.Rect(mx-hr*0.15,my+hr*(0.02+0.2*op),mx+hr*0.15,my+hr*(0.06+0.3*op)),P((214,70,80)))
    elif face=='wow':
        c.drawOval(skia.Rect(mx-hr*0.13,my-hr*0.08,mx+hr*0.13,my+hr*(0.2+0.15*op)),P(INK))
    elif face=='awk':
        wp=skia.Path(); wp.moveTo(mx-hr*0.25,my+hr*0.05)
        for i in range(4): wp.quadTo(mx-hr*0.25+hr*0.125*(2*i+1),my+hr*(0.12 if i%2 else -0.02),mx-hr*0.25+hr*0.125*(2*i+2),my+hr*0.05)
        c.drawPath(wp,P(INK,stroke=s*0.012))
    elif face=='flat': c.drawLine(mx-hr*0.2,my+hr*0.05,mx+hr*0.2,my+hr*0.05,P(INK,stroke=s*0.013))
    else:
        ap=skia.Path(); ap.addArc(skia.Rect(mx-hr*0.28,my-hr*0.22,mx+hr*0.28,my+hr*0.18),20,140); c.drawPath(ap,P(INK,stroke=s*0.015))
    if blush:
        for sx in (-1,1): c.drawOval(skia.Rect(hc[0]+sx*hr*0.62-hr*0.16,hc[1]+hr*0.2,hc[0]+sx*hr*0.62+hr*0.16,hc[1]+hr*0.34),P((240,120,130),int(170*blush)))
    if sweat:
        dx,dy=hc[0]+hr*1.05,hc[1]-hr*0.35+sweat*hr*0.3; dp=skia.Path(); dp.moveTo(dx,dy-hr*0.25); dp.quadTo(dx+hr*0.16,dy,dx,dy+hr*0.08); dp.quadTo(dx-hr*0.16,dy,dx,dy-hr*0.25)
        c.drawPath(dp,P((90,170,230))); 
    c.restore()
    return hc
