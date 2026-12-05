import sys, os, json; sys.path.insert(0,'/home/claude/v13')
from helpers import *
import helpers as HP
B='/home/claude/v13/'; S=B+'src/'
VV=os.environ.get('V','a'); CFG=json.load(open(B+'segs.json'))[VV]
SEGS=[tuple(x) for x in CFG['segs']]; DUR=CFG['dur']; OFF=CFG['off']; HOOK=CFG['hook']
# poses en tiempo A
MAIN_A=[(0,'point_ul','wow'),(3.4,'talk','smile'),(7.0,'shrug','laugh'),(8.8,'talk','smile'),(11.3,'point_ul','wow'),(14.5,'shrug','wow'),(16.5,'talk','smile'),
(19.5,'finger','smug'),(20.5,'point_ul','wow'),(22.9,'talk','smile'),(26.4,'finger','smug'),(28.5,'point_ul','happy'),(31.8,'up','happy'),(33.5,'talk','smile'),
(39.2,'up','happy'),(42.6,'point_ul','smile'),(46.9,'point_l','happy'),(49.4,'talk','smile')]
EXPR_A=[(0,'wow'),(1.5,'esceptico'),(3.4,'explica'),(7.0,'risa'),(8.8,'neutro'),(10.8,'esceptico'),(11.3,'explica'),(14.5,'wow'),(16.5,'explica'),(19.57,'esceptico'),
(20.58,'wow'),(22.9,'explica'),(26.44,'enfadado'),(28.5,'sonrisa'),(31.8,'explica'),(33.5,'sonrisa'),(39.2,'risa'),(42.6,'explica'),(45.7,'wow'),(46.9,'sonrisa'),(49.4,'explica')]
HOOKX={'a':[],'b':[(0,'point_ul','wow','wow')],'c':[(0,'point_ul','wow','explica'),(2.88,'shrug','laugh','risa')]}[VV]
def to_v(lst):
    if VV=='a': return lst
    out=[(h[0],h[1],h[2]) for h in HOOKX]
    for t,*r in lst:
        tv=t-OFF
        if tv>=HOOK: out.append((tv,*r))
    return out
MAIN=to_v(MAIN_A)
EXPR=[(h[0],h[3]) for h in HOOKX] if VV!='a' else []
for t,e in EXPR_A:
    tv=t-OFF
    if VV=='a' or tv>=HOOK: EXPR.append((tv,e))
setup(SEGS,MAIN,B+VV+'/rms.npy')
def L(p): return sk(S+p)
for n in ['m70','mau','pat','ter','m93','mpk','sam','fab']: HP.IMG[n]=L(n+'.jpg')
HP.FOC.update({'m70':(640,420),'mau':(640,620),'pat':(700,430),'ter':(720,380),'m93':(560,560),'mpk':(650,360),'sam':(640,520),'fab':(800,420)})
LOGO={'ford':L('logo_ford.png'),'nissan':L('logo_nissan.png')}
import PIL.Image as PIM, PIL.ImageFilter as PIF
SAMBLUR=img_from_pil(PIM.open(S+'sam.jpg').filter(PIF.GaussianBlur(28)))
HD={n:L('hd_'+n+'.png') for n in ['neutro','sonrisa','habla','wow','esceptico','enfadado','risa','explica']}
PAIR={'wow':('wow','wow'),'esceptico':('esceptico','habla'),'explica':('neutro','explica'),'risa':('sonrisa','risa'),'neutro':('neutro','habla'),'enfadado':('enfadado','habla'),'sonrisa':('sonrisa','risa')}
def expr_at(t):
    e=EXPR[0][1]
    for tt,x in EXPR:
        if t>=tt: e=x
    return e
RMS=M.RMS
def mouth_open(fi):
    w=[RMS[min(max(0,fi+k),len(RMS)-1)] for k in (-1,0,1)]; return sum(w)/3>0.33
def draw_head(c,cx,bot,H,fi,t):
    e=expr_at(t); n=PAIR[e][1 if mouth_open(fi) else 0]; I=HD[n]; s=H/I.height()
    c.save(); c.translate(cx,bot); c.rotate(math.sin(t*1.7)*3); c.scale(s,s)
    c.drawImage(I,-I.width()/2,-I.height(),skia.SamplingOptions(skia.FilterMode.kLinear),skia.Paint(AntiAlias=True)); c.restore()
def logo(c,k,cx,cy,w,a,rot=0,pad=20):
    if a<=0: return
    I=LOGO[k]; h=I.height()*w/I.width(); s=back(clamp(a),2)
    c.save(); c.translate(cx,cy); c.rotate(rot); c.scale(s,s)
    r=skia.RRect.MakeRectXY(skia.Rect(-w/2-pad,-h/2-pad,w/2+pad,h/2+pad),24,24); c.drawRRect(r,P((0,0,0),110,blur=14)); c.drawRRect(r,P(WHITE)); c.drawRRect(r,P(INK,stroke=6))
    c.drawImageRect(I,skia.Rect(-w/2,-h/2,w/2,h/2),skia.SamplingOptions(skia.FilterMode.kLinear),skia.Paint(AntiAlias=True)); c.restore()
def thumb(c,n,cx,cy,w,h,a,rot=0,label=None,stampN=0):
    if a<=0: return
    s=back(clamp(a),2); I=HP.IMG[n]; fx,fy=HP.FOC[n]
    c.save(); c.translate(cx,cy); c.rotate(rot); c.scale(s,s)
    r=skia.Rect(-w/2-10,-h/2-10,w/2+10,h/2+10); c.drawRect(r,P((0,0,0),110,blur=14)); c.drawRect(r,P(WHITE))
    cover(c,I,fx,fy,1.0,rect=(-w/2,-h/2,w/2,h/2))
    if label: M.tag(c,label,0,h/2+6,1,rot=-3,size=44,bg=NAVY,fg=WHITE)
    if stampN>0: M.stamp(c,'NISSAN',0,-6,stampN,rot=-12,size=70)
    c.restore()
def textcard(c,cx,cy,w,h,a,l1,l2,rot=0):
    if a<=0: return
    s=back(clamp(a),2); c.save(); c.translate(cx,cy); c.rotate(rot); c.scale(s,s)
    r=skia.Rect(-w/2-10,-h/2-10,w/2+10,h/2+10); c.drawRect(r,P((0,0,0),110,blur=14)); c.drawRect(r,P(WHITE)); c.drawRect(skia.Rect(-w/2,-h/2,w/2,h/2),P((230,232,240)))
    text(c,l1,0,-4,'bc9',64,NAVY,align='c'); text(c,l2,0,56,'bc9',40,RED,align='c'); c.restore()
def hook_a(c,t,z=1.0):
    car(c,'m93',z+0.05*t)
    slam(c,'¿TIENES UN',prog(t,0.05,0.25),y=250,size=100,col=WHITE)
    slam(c,'FORD MAVERICK?',prog(t,0.3,0.25),y=380,size=120,bg=NAVY,col=WHITE)
    logo(c,'ford',780,580,300,prog(t,0.4,0.3),rot=5)
    n=prog(t,1.51,0.2)
    if n>0:
        logo(c,'nissan',780,600,260,n,rot=-6)
        slam(c,'…IGUAL ES UN NISSAN',n,x=430,y=780,size=95,bg=RED,rot=3)
def hook_b(c,t):
    car(c,'fab',1.05+0.04*t)
    slam(c,'ESTE FORD…',prog(t,0.05,0.25),y=250,size=130,bg=NAVY,col=WHITE)
    logo(c,'ford',300,560,300,prog(t,0.3,0.3),rot=-5)
    slam(c,'SE HACÍA EN NISSAN',prog(t,1.2,0.25),x=430,y=780,size=100,bg=RED,rot=3)
    flag(c,'es',820,560,prog(t,2.0,0.3),w=170)
def hook_c(c,t):
    car(c,'m93',1.05+0.04*t)
    slam(c,'1 NOMBRE',prog(t,0.05,0.25),y=260,size=150,bg=NAVY,col=WHITE)
    slam(c,'5 COCHES',prog(t,1.92,0.2),y=430,size=150,bg=YEL,col=NAVY,rot=3)
    n=prog(t,2.88,0.2)
    if n>0: logo(c,'nissan',540,620,300,n,rot=-5); slam(c,'Y 2 ERAN NISSAN',n,x=430,y=800,size=95,bg=RED)
def scene_a(c,t):
    if t<3.4: hook_a(c,t); return
    if t<8.8:  # cinco coches
        c.drawRect(skia.Rect(0,0,W,PH),P(NAVY))
        slam(c,'5 COCHES',prog(t,3.45,0.25),y=150,size=110,col=WHITE)
        st=prog(t,6.99,0.25)
        items=[('m70','1970'),('mau','1988'),('m93','1993'),(None,'2001'),('mpk','2022')]
        pos=[(280,380),(800,380),(280,640),(800,640),(280,900)]
        for k,((n,y),(x,yy)) in enumerate(zip(items,pos)):
            a=prog(t,3.7+k*0.45,0.25)
            if n: thumb(c,n,x,yy,400,230,a,rot=(-3,3)[k%2],label=y,stampN=st if k in (1,2) else 0)
            else: textcard(c,x,yy,400,230,a,'2001','UN SUV',rot=3)
        return
    if t<11.3:  # 1970
        if t<8.95: whip(c,t,8.9,'m93','m70')
        else: car(c,'m70',1.05+0.04*(t-8.8))
        M.tag(c,'1970 · TURISMO',540,260,prog(t,8.9,0.25),rot=-3,size=80,bg=NAVY,fg=WHITE); flag(c,'us',880,260,prog(t,9.1,0.3),w=150)
        slam(c,'NORMAL',prog(t,10.81,0.2),y=700,size=170,bg=YEL,col=NAVY,rot=3)
        return
    if t<16.5:  # Australia
        if t<14.5:
            if t<11.45: whip(c,t,11.4,'m70','mau')
            else: car(c,'mau',1.03+0.04*(t-11.3))
            M.tag(c,'AUSTRALIA · 1988',540,320,prog(t,11.4,0.25),rot=-3,size=76,bg=RED,fg=WHITE)
            logo(c,'ford',820,860,220,prog(t,13.58,0.25),rot=6)
        else:
            u=eo(prog(t,14.5,0.3))
            car(c,'mau',1.1,rect=(0,0,W,575),dx=-(1-u)*W); car(c,'pat',1.05,rect=(0,575,W,PH),dx=(1-u)*W)
            c.drawRect(skia.Rect(0,567,W,583),P(WHITE))
            logo(c,'ford',150,470,180,prog(t,14.6,0.25),rot=-5); logo(c,'nissan',150,690,170,prog(t,14.8,0.25),rot=5)
            slam(c,'MISMO COCHE, OTRO ESCUDO',prog(t,15.3,0.25),y=575,size=72,bg=YEL,col=NAVY,rot=-2)
        return
    if t<22.9:  # Europa 1993 -> Barcelona
        if t<20.55:
            if t<16.65: whip(c,t,16.6,'pat','m93')
            else: car(c,'m93',1.04+0.04*(t-16.5))
            M.tag(c,'EUROPA · 1993',540,300,prog(t,16.6,0.25),rot=-3,size=80,bg=NAVY,fg=WHITE); flag(c,'eu',880,300,prog(t,16.8,0.3),w=150)
            slam(c,'¿DÓNDE SE HACÍA?',prog(t,19.57,0.2),y=700,size=110,bg=RED,rot=3)
        else:
            if t<20.7: whip(c,t,20.65,'m93','fab')
            else: car(c,'fab',1.04+0.05*(t-20.6))
            slam(c,'BARCELONA',prog(t,20.6,0.2),y=300,size=150,bg=YEL,col=NAVY,rot=-3); flag(c,'es',860,470,prog(t,20.8,0.3),w=170)
            M.tag(c,'FÁBRICA DE NISSAN · ZONA FRANCA',540,760,prog(t,21.59,0.25),rot=2,size=54,bg=NAVY,fg=WHITE)
        return
    if t<28.45:  # Terrano = Maverick
        u=eo(prog(t,22.9,0.3))
        car(c,'ter',1.1,rect=(0,0,W,575),dx=-(1-u)*W); car(c,'m93',1.1,rect=(0,575,W,PH),dx=(1-u)*W)
        c.drawRect(skia.Rect(0,567,W,583),P(WHITE))
        M.tag(c,'NISSAN TERRANO II',300,470,prog(t,23.1,0.25),rot=-4,size=58,bg=RED,fg=WHITE)
        M.tag(c,'FORD MAVERICK',280,1060,prog(t,24.3,0.25),rot=3,size=58,bg=NAVY,fg=WHITE)
        e=prog(t,24.6,0.25)
        if e>0 and t<26.44:
            c.save(); c.translate(900,575); s=back(e,2); c.scale(s,s); c.drawCircle(0,0,80,P(YEL)); c.drawCircle(0,0,80,P(INK,stroke=8)); text(c,'=',0,50,'bc9',150,NAVY,align='c'); c.restore()
        n=prog(t,26.44,0.2)
        if n>0:
            c.drawRect(skia.Rect(0,0,W,PH),P((0,0,0),int(120*n))); M.stamp(c,'NI UNA PIEZA DE FORD',540,575,n,rot=-8,size=88)
        return
    if t<33.45:  # hoy pick-up
        if t<28.6: whip(c,t,28.55,'m93','mpk')
        else: car(c,'mpk',1.0+0.04*(t-28.5))
        M.tag(c,'HOY · AMÉRICA',540,260,prog(t,28.6,0.25),rot=-3,size=80,bg=NAVY,fg=WHITE)
        slam(c,'¡UNA PICK-UP!',prog(t,30.65,0.2),y=420,size=120,bg=RED,rot=3)
        slam(c,'5 COCHES',prog(t,31.79,0.2),y=600,size=140,bg=YEL,col=NAVY,rot=-3)
        slam(c,'1 NOMBRE',prog(t,32.79,0.2),y=770,size=140,bg=NAVY,col=WHITE,rot=3)
        return
    if t<39.15:  # Expediente 9
        c.drawRect(skia.Rect(0,0,W,PH),P(NAVY))
        for k in range(-3,8):
            x=k*220+((t*60)%220); q=skia.Path(); q.moveTo(x,0); q.lineTo(x+90,0); q.lineTo(x+90-600,PH); q.lineTo(x-600,PH); q.close(); c.drawPath(q,P((120,160,255),22))
        M.tag(c,'SOY ANDRÉS · PILOTO DE RALLY',540,240,prog(t,33.56,0.25),rot=-2,size=58,bg=RED,fg=WHITE)
        a=prog(t,35.41,0.3)
        if a>0:
            c.save(); c.translate(540,560); s=back(a,2); c.scale(s,s); c.rotate(-4)
            r=skia.RRect.MakeRectXY(skia.Rect(-400,-150,400,150),20,20); c.drawRRect(r,P((0,0,0),120,blur=16)); c.drawRRect(r,P((240,232,210))); c.drawRRect(r,P(INK,stroke=8))
            text(c,'EXPEDIENTE',0,-20,'bc9',110,NAVY,align='c'); text(c,'Nº 9',0,105,'bc9',120,RED,align='c'); c.restore()
        slam(c,'MISMO COCHE, OTRO NOMBRE',prog(t,37.31,0.25),y=800,size=80,bg=YEL,col=NAVY,rot=2)
        return
    if t<42.6:  # camiseta
        c.drawRect(skia.Rect(0,0,W,PH),P(NAVY))
        slam(c,'LA CAMISETA DE MI EQUIPO',prog(t,39.25,0.25),y=330,size=84,col=WHITE)
        slam(c,'ACM MOTORSPORT',prog(t,41.21,0.2),y=520,size=140,bg=RED,rot=-3)
        M.tag(c,'acmmotorsport.com',540,720,prog(t,41.4,0.3),rot=2,size=66,bg=WHITE,fg=NAVY)
        return
    if t<46.9:  # teaser #10
        u=prog(t,45.71,0.8)
        cover(c,SAMBLUR,640,520,1.05,a=1); car(c,'sam',1.05,a=0.55*eo(u))
        c.drawRect(skia.Rect(0,0,W,PH),P((5,12,37),110))
        slam(c,'SÍGUEME',prog(t,42.7,0.2),y=260,size=150,bg=RED,rot=-3)
        M.tag(c,'EXPEDIENTE Nº 10',540,450,prog(t,43.3,0.25),rot=2,size=70,bg=WHITE,fg=NAVY)
        q=prog(t,43.9,0.3)
        if q>0 and u<=0: text(c,'?',540,820,'bc9',int(300*back(q,2)),YEL,align='c')
        if u>0: slam(c,'HECHO EN LINARES',u,y=780,size=100,bg=YEL,col=NAVY,rot=-3); flag(c,'es',870,640,u,w=150)
        return
    if t<49.35:  # comenta
        car(c,'m93',1.12); c.drawRect(skia.Rect(0,0,W,PH),P((5,12,37),150))
        a=prog(t,46.95,0.3)
        if a>0:
            c.save(); c.translate(540,480); s=back(a,1.8); c.scale(s,s)
            r=skia.RRect.MakeRectXY(skia.Rect(-450,-170,450,170),40,40); c.drawRRect(r,P((0,0,0),100,blur=14)); c.drawRRect(r,P(WHITE)); c.drawRRect(r,P(INK,stroke=6))
            tl=skia.Path(); tl.moveTo(-300,165); tl.lineTo(-360,250); tl.lineTo(-220,165); tl.close(); c.drawPath(tl,P(WHITE))
            text(c,'EN TU PAÍS,',0,-40,'bc9',86,NAVY,align='c'); text(c,'¿QUÉ ERA EL MAVERICK?',0,70,'bc9',76,RED,align='c'); c.restore()
        return
    # A: vuelta al gancho
    u=prog(t,49.4,51.77-49.4); car(c,'m93',1.0+0.25*(1-eio(u)))
def scene(c,t):
    if VV=='a': scene_a(c,t); return
    if t<HOOK: (hook_b if VV=='b' else hook_c)(c,t); return
    ta=t+OFF
    if t>DUR-0.35:  # bucle: vuelve al arranque del gancho
        u=prog(t,DUR-0.35,0.35); scene_a(c,min(ta,49.3))
        c.saveLayerAlpha(None,int(255*u)); (hook_b if VV=='b' else hook_c)(c,0.0); c.restore(); return
    scene_a(c,ta)
HIT_A=[(1.51,12),(3.45,9),(6.99,14),(8.9,8),(10.81,10),(11.4,8),(14.5,9),(16.6,8),(19.57,9),(20.6,12),(22.9,9),(26.44,16),(28.55,8),(30.65,10),(31.79,9),(32.79,9),(35.41,12),(41.21,12),(42.7,10),(45.71,12),(46.95,8)]
for t,a in HIT_A:
    tv=t-OFF
    if VV=='a' or tv>=HOOK: hit(tv,a)
if VV=='b': hit(1.2,12)
if VV=='c': hit(1.92,10); hit(2.88,14)
paper=make_paper()
def frame(fi):
    t=fi/FPS
    surf=skia.Surface(W,H); c=surf.getCanvas()
    zz=1.0; dx=dy=0
    for t0,amp in SH:
        u=t-t0
        if 0<=u<0.3:
            k=1-u/0.3; zz+=0.03*k*(amp/20); r=random.Random(fi); dx+=r.uniform(-amp,amp)*k; dy+=r.uniform(-amp,amp)*k
    c.save(); c.translate(W/2+dx,H/2+dy); c.scale(zz,zz); c.translate(-W/2,-H/2)
    c.drawImage(paper,0,0)
    c.save(); c.clipRect(skia.Rect(0,0,W,PH)); scene(c,t); c.restore()
    c.drawRect(skia.Rect(0,PH-8,W,PH+6),P(RED))
    pose,face,pn=M.main_pose(t)
    X,Y,HH=830,1450,430
    hc=stick(c,X,Y,HH,pose,face=face,talk=0,look=0,t=t)
    draw_head(c,X+hc[0],Y+hc[1]+0.105*HH*1.25,340,fi,t)
    c.restore()
    M.captions(c,t)
    return surf.makeImageSnapshot().toarray(colorType=skia.kRGBA_8888_ColorType)
if __name__=='__main__': run('v13'+VV,frame,DUR,sys.argv)
