import sys, os, subprocess, math, random
from lib import *
from PIL import Image, ImageOps, ImageEnhance, ImageFilter
DUR=54.6; N=int(DUR*FPS)
RMS=np.load('rms.npy')
MED='/home/claude/acm-motorsport/public/media/'
SEGS=[(1.71,4.23,"En España no se podía llamar por su nombre."),(4.75,8.46,"Mitsubishi lo bautizó en honor a un gato salvaje de Sudamérica,"),
(8.83,10.38,"el Leopardus pajeros."),(10.89,12.40,"Hasta ahí, todo normal."),(13.07,17.50,"El problema es que en España, «pajero»... significa otra cosa."),
(17.99,20.21,"Así que aquí lo llamaron Montero."),(20.68,22.48,"Y en Reino Unido, Shogun."),(22.99,24.92,"3 nombres para el mismo coche."),
(25.41,27.24,"Pero lo gordo no es el nombre."),(27.64,29.43,"Es lo que hizo en el desierto."),(29.91,32.77,"12 victorias en el Dakar... ¡12!"),
(33.11,36.34,"Y 7 seguidas, de 2001 a 2007."),(36.74,38.78,"Ninguna marca ha ganado tanto."),
(39.22,45.50,"Y en 2001, con uno de estos, Jutta Kleinschmidt se convirtió en la primera mujer en ganar el Dakar."),
(46.06,47.18,"Yo corro con uno..."),(47.55,49.83,"Y no, no pienso cambiarle el nombre."),(50.46,53.08,"Sígueme, que hay más historias como esta.")]
# tiempos por palabra (proporcional a letras)
WORDS=[]
for si,(a,b,txt) in enumerate(SEGS):
    ws=txt.split(); wt=[len(w.strip('.,¡!«»…'))+2+(3 if w[-1] in ',.' else 0) for w in ws]; tot=sum(wt); t=a
    for wi,(w,k) in enumerate(zip(ws,wt)):
        d=(b-a)*k/tot; WORDS.append((t,t+d,w,si,wi)); t+=d
def cue(si,word):
    for t0,t1,w,s,wi in WORDS:
        if s==si and word.lower() in w.lower(): return t0
    raise KeyError(word)
# grupos de subtítulos
GROUPS=[]
for si in range(len(SEGS)):
    ws=[w for w in WORDS if w[3]==si]; g=[]
    for w in ws:
        g.append(w)
        if len(g)>=3 or w[2][-1] in ',.!…': GROUPS.append(g); g=[]
    if g: GROUPS.append(g)
# ---------- recursos ----------
def load_photo(name,ar=4/3,fx=0.5,fy=0.5,crop=None):
    im=Image.open(MED+name+'.jpg').convert('RGB')
    if crop: im=im.crop(crop)
    w,h=im.size
    if w/h>ar: nw=int(h*ar); x=int((w-nw)*fx); im=im.crop((x,0,x+nw,h))
    else: nh=int(w/ar); y=int((h-nh)*fy); im=im.crop((0,y,w,y+nh))
    return ImageEnhance.Contrast(im).enhance(1.08)
def polaroid(name,pw=720,caption='',**kw):
    ph=load_photo(name,**kw); ph=ph.resize((pw,int(pw/ (4/3 if 'ar' not in kw else kw['ar']))),Image.LANCZOS)
    b=26; bot=96 if caption else 40
    card=Image.new('RGBA',(pw+2*b,ph.height+b+bot),(252,251,248,255)); card.paste(ph,(b,b))
    si=img_from_pil(card)
    if caption:
        surf=skia.Surface(card.width,card.height); c=surf.getCanvas(); c.drawImage(si,0,0)
        text(c,caption,card.width/2,card.height-30,'cv',58,INK,align='c'); si=surf.makeImageSnapshot()
    return si
IMG={}
def prep():
    IMG['car']=polaroid('garrotxa-pajero-tramo',700,fx=0.55)
    IMG['car2']=polaroid('garrotxa-pajero-tramo',600,caption='3 nombres, 1 coche',fx=0.55)
    IMG['p1']=polaroid('garrotxa-vadeo',380,caption='La Garrotxa',fx=0.6)
    IMG['p2']=polaroid('salou-dorsal-21',380,caption='Salou',fx=0.5)
    IMG['p3']=polaroid('selva-salida-euro4x4parts',380,caption='La Selva',fx=0.5)
    IMG['paper']=make_paper()
def draw_card(c,img,cx,cy,sc=1.0,rot=0.0,a=1.0,shadow=True,tape=True):
    if a<=0 or sc<=0: return
    c.save(); c.translate(cx,cy); c.rotate(rot); c.scale(sc,sc)
    w,h=img.width(),img.height()
    if shadow:
        c.drawRect(skia.Rect(-w/2+10,-h/2+18,w/2+10,h/2+18),P((0,0,0),70*a,blur=18))
    p=skia.Paint(AntiAlias=True); p.setAlphaf(a)
    c.drawImageRect(img,skia.Rect(-w/2,-h/2,w/2,h/2),skia.SamplingOptions(skia.FilterMode.kLinear),p)
    if tape:
        c.save(); c.translate(0,-h/2); c.rotate(-4)
        c.drawRect(skia.Rect(-70,-22,70,22),P((235,220,170),200*a)); c.restore()
    c.restore()
def slap(t):  # escala de pegatina
    if t<=0: return 0
    return 1+0.6*(1-back(t,2.2)) if t<1 else 1
def tag(c,s,cx,cy,t,rot=0,bg=WHITE,fg=INK,size=74,flag=None,k='bc9'):
    if t<=0: return
    sc=1.8-0.8*back(clamp(t),1.8); a=clamp(t*4)
    w=tw(s,k,size)+60+(80 if flag else 0); h=size*1.3
    c.save(); c.translate(cx,cy); c.rotate(rot); c.scale(sc,sc)
    r=skia.RRect.MakeRectXY(skia.Rect(-w/2,-h/2,w/2,h/2),16,16)
    c.drawRRect(r.makeOffset(6,10) if hasattr(r,'makeOffset') else r,P((0,0,0),60*a,blur=8))
    c.drawRRect(r,P(bg,255*a)); c.drawRRect(r,P(INK,255*a,stroke=5))
    x0=-w/2+30
    if flag:
        fx0,fy0,fw,fh=x0,-h*0.28,62,h*0.56
        if flag=='es':
            c.drawRect(skia.Rect(fx0,fy0,fx0+fw,fy0+fh),P(RED,255*a)); c.drawRect(skia.Rect(fx0,fy0+fh*0.25,fx0+fw,fy0+fh*0.75),P(YEL,255*a))
        elif flag=='uk':
            c.drawRect(skia.Rect(fx0,fy0,fx0+fw,fy0+fh),P((20,40,120),255*a))
            c.drawLine(fx0,fy0,fx0+fw,fy0+fh,P(WHITE,255*a,stroke=8,cap=False)); c.drawLine(fx0+fw,fy0,fx0,fy0+fh,P(WHITE,255*a,stroke=8,cap=False))
            c.drawRect(skia.Rect(fx0,fy0+fh*0.38,fx0+fw,fy0+fh*0.62),P(WHITE,255*a)); c.drawRect(skia.Rect(fx0+fw*0.4,fy0,fx0+fw*0.6,fy0+fh),P(WHITE,255*a))
            c.drawRect(skia.Rect(fx0,fy0+fh*0.43,fx0+fw,fy0+fh*0.57),P(RED,255*a)); c.drawRect(skia.Rect(fx0+fw*0.45,fy0,fx0+fw*0.55,fy0+fh),P(RED,255*a))
        elif flag=='jp':
            c.drawRect(skia.Rect(fx0,fy0,fx0+fw,fy0+fh),P(WHITE,255*a)); c.drawRect(skia.Rect(fx0,fy0,fx0+fw,fy0+fh),P(INK,255*a,stroke=2))
            c.drawCircle(fx0+fw/2,fy0+fh/2,fh*0.3,P(RED,255*a))
        x0+=80
    text(c,s,x0,size*0.36,k,size,fg,255*a); c.restore()
def stamp(c,s,cx,cy,t,rot=-12,col=RED,size=96):
    if t<=0: return
    sc=2.2-1.2*eo(clamp(t*1.6)); a=clamp(t*3)*0.92
    w=tw(s,'bc9',size)+70; h=size*1.35
    c.save(); c.translate(cx,cy); c.rotate(rot); c.scale(sc,sc)
    c.drawRect(skia.Rect(-w/2,-h/2,w/2,h/2),P(col,255*a,stroke=10,cap=False))
    c.drawRect(skia.Rect(-w/2+16,-h/2+16,w/2-16,h/2-16),P(col,255*a,stroke=4,cap=False))
    text(c,s,0,size*0.36,'bc9',size,col,255*a,align='c'); c.restore()
def marker(c,s,x,y,t,size=90,col=RED,rot=0,k='mk',align='l'):
    if t<=0: return
    w=tw(s,k,size); x0=x-(w/2 if align=='c' else 0)
    c.save(); c.translate(x0,y); c.rotate(rot)
    c.clipRect(skia.Rect(-10,-size*1.2,-10+(w+20)*eo(t),size*0.5))
    text(c,s,0,0,k,size,col); c.restore()
def highlight(c,x,y,w,h,t,col=YEL,a=150):
    if t<=0: return
    c.drawRect(skia.Rect(x,y,x+w*eo(t),y+h),P(col,a))
def check(c,cx,cy,sz,t,col=GREEN,width=24):
    if t<=0: return
    pth=skia.Path(); pth.moveTo(cx-sz*0.5,cy); pth.lineTo(cx-sz*0.12,cy+sz*0.38); pth.lineTo(cx+sz*0.55,cy-sz*0.45)
    pnt=P(col,stroke=width); pnt.setPathEffect(skia.PathEffect.MakeTrim(0,eo(t))) if hasattr(skia.PathEffect,'MakeTrim') else None
    try: pnt.setPathEffect(skia.TrimPathEffect.Make(0,eo(t)))
    except Exception: pass
    c.drawPath(pth,pnt)
def trim_paint(col,w,t,a=255):
    p=P(col,a,stroke=w)
    try: p.setPathEffect(skia.TrimPathEffect.Make(0,clamp(t)))
    except Exception: pass
    return p
# Sudamérica aproximada (x,y en 0..1)
SA=[(0.22,0.02),(0.34,0.0),(0.46,0.04),(0.56,0.08),(0.66,0.12),(0.80,0.17),(0.96,0.24),(1.0,0.29),(0.93,0.37),(0.86,0.45),(0.80,0.52),(0.70,0.57),(0.62,0.62),(0.55,0.67),(0.50,0.72),(0.44,0.77),(0.40,0.83),(0.38,0.90),(0.36,0.97),(0.34,1.0),
    (0.29,0.96),(0.27,0.88),(0.27,0.78),(0.28,0.66),(0.30,0.55),(0.26,0.45),(0.16,0.38),(0.08,0.32),(0.02,0.24),(0.06,0.16),(0.12,0.08)]
def sa_path(x,y,w,h):
    pth=skia.Path(); pts=[(x+px*w,y+py*h) for px,py in SA]; pth.moveTo(*pts[0])
    for i in range(1,len(pts)):
        a,b=pts[i-1],pts[i]; pth.quadTo(a[0]+(b[0]-a[0])*0.5+3,a[1]+(b[1]-a[1])*0.5-3,b[0],b[1])
    pth.close(); return pth
def cat(c,cx,cy,sz,t,look=0):
    if t<=0: return
    sc=back(t,2.0); c.save(); c.translate(cx,cy); c.scale(sc,sc)
    ink=P(INK,stroke=sz*0.06); fur=P((214,180,130))
    for sx in (-1,1):
        ear=skia.Path(); ear.moveTo(sx*sz*0.2,-sz*0.32); ear.lineTo(sx*sz*0.44,-sz*0.62); ear.lineTo(sx*sz*0.48,-sz*0.18); ear.close()
        c.drawPath(ear,fur); c.drawPath(ear,ink)
    c.drawOval(skia.Rect(-sz*0.55,-sz*0.45,sz*0.55,sz*0.42),fur); c.drawOval(skia.Rect(-sz*0.55,-sz*0.45,sz*0.55,sz*0.42),ink)
    for i in (-1,0,1): c.drawLine(i*sz*0.12,-sz*0.43,i*sz*0.1,-sz*0.28,P((150,100,60),stroke=sz*0.05))
    for sx in (-1,1):
        c.drawOval(skia.Rect(sx*sz*0.22-sz*0.1,-sz*0.12,sx*sz*0.22+sz*0.1,sz*0.06),P((160,200,90))); c.drawOval(skia.Rect(sx*sz*0.22-sz*0.03,-sz*0.11,sx*sz*0.22+sz*0.03,sz*0.05),P(INK))
        for k in (-1,1): c.drawLine(sx*sz*0.2,sz*0.18+k*sz*0.03,sx*sz*0.75,sz*0.12+k*sz*0.1,P(INK,stroke=sz*0.025))
    nose=skia.Path(); nose.moveTo(-sz*0.07,sz*0.1); nose.lineTo(sz*0.07,sz*0.1); nose.lineTo(0,sz*0.18); nose.close(); c.drawPath(nose,P((210,110,120)))
    c.restore()
def trophy(c,cx,cy,sz,t,col=YEL):
    if t<=0: return
    sc=back(t,2.2); c.save(); c.translate(cx,cy); c.scale(sc,sc)
    ink=P(INK,stroke=sz*0.07)
    cup=skia.Path(); cup.moveTo(-sz*0.38,-sz*0.5); cup.lineTo(sz*0.38,-sz*0.5); cup.quadTo(sz*0.36,sz*0.05,0,sz*0.12); cup.quadTo(-sz*0.36,sz*0.05,-sz*0.38,-sz*0.5); cup.close()
    for sx in (-1,1):
        hp=skia.Path(); hp.moveTo(sx*sz*0.36,-sz*0.4); hp.quadTo(sx*sz*0.62,-sz*0.38,sx*sz*0.5,-sz*0.18); hp.quadTo(sx*sz*0.4,-sz*0.05,sx*sz*0.26,-sz*0.05)
        c.drawPath(hp,ink)
    c.drawPath(cup,P(col)); c.drawPath(cup,ink)
    c.drawRect(skia.Rect(-sz*0.06,sz*0.12,sz*0.06,sz*0.32),P(col)); c.drawRect(skia.Rect(-sz*0.06,sz*0.12,sz*0.06,sz*0.32),ink)
    c.drawRect(skia.Rect(-sz*0.28,sz*0.32,sz*0.28,sz*0.46),P(NAVY)); c.drawRect(skia.Rect(-sz*0.28,sz*0.32,sz*0.28,sz*0.46),ink)
    c.drawLine(-sz*0.2,-sz*0.4,-sz*0.14,-sz*0.1,P(WHITE,170,stroke=sz*0.06))
    c.restore()
R=random.Random(4)
CONF=[(R.uniform(-1,1),R.uniform(-1.4,-0.4),R.choice([RED,YEL,NAVY,(40,160,80)]),R.uniform(0,360),R.uniform(10,22)) for _ in range(70)]
def confetti(c,cx,cy,t,spread=700):
    if t<=0 or t>=1.6: return
    for vx,vy,col,ang,sz in CONF:
        x=cx+vx*spread*t; y=cy+vy*900*t+1100*t*t
        c.save(); c.translate(x,y); c.rotate(ang+t*500*vx); c.drawRect(skia.Rect(-sz/2,-sz/4,sz/2,sz/4),P(col,255*clamp(1.6-t))); c.restore()
def dunes(c,t,base=1260):
    if t<=0: return
    off=(1-eo(t))*700
    for i,(col,amp,ph,yy) in enumerate([((233,205,150),50,0.0,0),((222,186,124),70,1.5,120),((206,165,100),60,3.0,260)]):
        pth=skia.Path(); y0=base+yy+off; pth.moveTo(0,H)
        for x in range(0,W+40,40): pth.lineTo(x,y0-amp*math.sin(x/W*math.pi*1.6+ph))
        pth.lineTo(W,H); pth.close(); c.drawPath(pth,P(col))
# ---------- monigote: claves ----------
MAIN=[(0.0,'point_ul','smile'),(1.7,'talk','smile'),(2.7,'finger','smug'),(4.6,'talk','smile'),(6.3,'point_l','smile'),(8.8,'point_ul','smug'),
(10.9,'thumb','happy'),(13.0,'talk2','flat'),(15.0,'mouth','awk'),(17.9,'point_ul','smile'),(23.0,'shrug','happy'),(25.4,'finger','smug'),
(27.6,'point_ul','wow'),(29.9,'talk','wow'),(31.9,'jump','laugh'),(33.1,'point_ul','smile'),(36.7,'point_l','smug'),(38.2,'hips','smug'),
(39.2,'talk','smile'),(41.2,'point_l','wow'),(44.0,'clap','happy'),(46.0,'point_ul','smug'),(47.5,'cross','smug'),(50.4,'beckon','happy'),(53.2,'up','laugh')]
def main_pose(t):
    i=max(k for k in range(len(MAIN)) if MAIN[k][0]<=t)
    tk,pn,face=MAIN[i]; prev=MAIN[i-1][1] if i>0 else pn
    pose=lerp_pose(POSES[prev],POSES[pn],eio((t-tk)/0.22))
    if pn=='clap':
        o=(math.sin(t*2*math.pi*3.2)+1)/2; pose['ra']=(pose['ra'][0],pose['ra'][1]+o*25); pose['la']=(pose['la'][0],pose['la'][1]-o*25)
    if pn=='beckon':
        o=math.sin(t*2*math.pi*2.2); pose['ra']=(pose['ra'][0]+o*8,pose['ra'][1]+o*30)
    if pn=='finger':
        o=math.sin(t*2*math.pi*2.5); pose['ra']=(pose['ra'][0]+o*10,pose['ra'][1])
    return pose,face,pn
# ---------- subtítulos ----------
def captions(c,t):
    g=None
    for gr in GROUPS:
        if gr[0][0]-0.05<=t<gr[-1][1]+0.15: g=gr
    if not g: return
    size=78; k='bc9'; sp=34
    words=[w[2].upper().strip('«»') for w in g]
    widths=[tw(w,k,size) for w in words]; total=sum(widths)+sp*(len(words)-1)
    x=W/2-total/2; y=1590
    tin=eo(prog(t,g[0][0]-0.05,0.12))
    for (t0,t1,w,si,wi),ww,wd in zip(g,words,widths):
        act=t0<=t<t1+0.08
        yy=y+(1-tin)*30
        if act:
            pth=skia.Path(); sk=12
            pth.moveTo(x-8+sk,yy-size*0.82); pth.lineTo(x+wd+8+sk,yy-size*0.82); pth.lineTo(x+wd+8-sk,yy+size*0.16); pth.lineTo(x-8-sk,yy+size*0.16); pth.close()
            c.drawPath(pth,P(RED))
            text(c,ww,x,yy,k,size,WHITE)
        else:
            text(c,ww,x,yy,k,size,NAVY,255*tin,stroke=10,stroke_col=PAPER)
        x+=wd+sp
# ---------- frame ----------
SHAKES=[]
def hit(t0,amp): SHAKES.append((t0,amp))
def frame(fi):
    t=fi/FPS
    surf=skia.Surface(W,H); c=surf.getCanvas()
    # cámara
    zz=1.0+0.012*math.sin(t*0.5); dx=dy=0
    for t0,amp in SHAKES:
        u=t-t0
        if 0<=u<0.3:
            k=(1-u/0.3); zz+=0.03*k*(amp/20); r=random.Random(fi); dx+=r.uniform(-amp,amp)*k; dy+=r.uniform(-amp,amp)*k
    c.save(); c.translate(W/2+dx,H/2+dy); c.scale(zz,zz); c.translate(-W/2,-H/2)
    c.drawImage(IMG['paper'],0,0)
    # ===== escenas =====
    # A gancho 0-4.7
    if t<4.9:
        out=ei(prog(t,4.55,0.3)); ox=-out*1200
        c.save(); c.translate(ox,0)
        marker(c,'¿SABÍAS QUE...?',70,300,prog(t,0.15,0.5),size=70,col=NAVY)
        u=prog(t,0.1,0.4); draw_card(c,IMG['car'],470,700+(1-back(u,1.5))*-1400,1.0,-3)
        tag(c,'NOMBRE: ',230,1015,prog(t,1.3,0.3),rot=-3,size=64)
        if t>1.6:
            bw=230*eo(prog(t,1.6,0.25)); hw=(tw('NOMBRE: ','bc9',64)+60)/2; c.save(); c.translate(230,1015); c.rotate(-3); c.drawRect(skia.Rect(hw+10,-34,hw+10+bw,34),P(INK)); c.restore()
        stamp(c,'PROHIBIDO EN ESPAÑA',520,610,prog(t,cue(0,'podía'),0.35),rot=-10,size=88)
        c.restore()
    # B mapa 4.7-12.7
    if 4.6<t<12.9:
        out=ei(prog(t,12.5,0.3)); c.save(); c.translate(-out*1200,(1-eo(prog(t,4.65,0.3)))*0)
        mx,my,mw,mh=90,330,420,700
        pth=sa_path(mx,my,mw,mh)
        tm=prog(t,4.75,1.3)
        if tm>0:
            c.drawPath(pth,P((230,214,182),255*clamp(tm*2-0.6)))
            c.drawPath(pth,trim_paint(INK,9,tm))
        marker(c,'Sudamérica',120,300,prog(t,5.4,0.6),size=58,col=NAVY,k='mk')
        marker(c,'Mitsubishi, 1982',560,420,prog(t,cue(1,'Mitsubishi'),0.6),size=56,col=INK,k='mk')
        # gato en Argentina
        ct=prog(t,cue(1,'gato'),0.45)
        if ct>0:
            c.drawCircle(mx+0.33*mw,my+0.78*mh,95*eo(ct),P(RED,255,stroke=7))
            dpth=skia.Path(); dpth.moveTo(mx+0.33*mw+90,my+0.75*mh); dpth.quadTo(620,820,720,700)
            pd=trim_paint(RED,6,prog(t,cue(1,'gato')+0.2,0.5)); c.drawPath(dpth,pd)
        cat(c,800,620,230,ct)
        # etiqueta científica
        lt=prog(t,8.83,0.35)
        if lt>0:
            c.save(); c.translate(640,870); c.rotate(3); sc=back(lt,1.6); c.scale(sc,sc)
            c.drawRRect(skia.RRect.MakeRectXY(skia.Rect(-250,-80,250,80),10,10),P((0,0,0),60,blur=10))
            c.drawRRect(skia.RRect.MakeRectXY(skia.Rect(-250,-80,250,80),10,10),P(WHITE))
            highlight(c,-185,-8,370,40,prog(t,cue(2,'pajeros')-0.2,0.4))
            text(c,'Leopardus pajeros',0,20,'cv',76,INK,align='c')
            text(c,'gato de las pampas',0,64,'cv',38,(100,100,110),align='c')
            c.restore()
        check(c,330,660,220,prog(t,10.9,0.4),width=34)
        marker(c,'todo normal',110,1130,prog(t,11.1,0.5),size=72,col=GREEN)
        c.restore()
    # C la palabra 13.0-17.7
    if 12.9<t<17.9:
        inn=eo(prog(t,12.95,0.3)); out=ei(prog(t,17.55,0.3))
        c.save(); c.translate((1-inn)*1200,-out*1600)
        tag(c,'EN ESPAÑA',300,330,prog(t,cue(4,'España'),0.3),rot=-5,flag='es',size=64)
        word='PAJERO'; size=230; f=font('bc9',size); total=f.measureText(word); x=W/2-total/2
        for i,ch in enumerate(word):
            lt=prog(t,13.3+i*0.07,0.3)
            if lt>0:
                yy=640-(1-back(lt,2))*200
                pulse=1+0.08*math.sin(prog(t,cue(4,'pajero'),0.4)*math.pi)
                c.save(); c.translate(x+f.measureText(word[:i])+f.measureText(ch)/2,yy); c.scale(pulse,pulse)
                text(c,ch,0,0,'bc9',size,NAVY,255*clamp(lt*3),align='c'); c.restore()
        bt=prog(t,cue(4,'significa'),0.25)
        if bt>0:
            x1=x+f.measureText('P')+10; c.save(); c.translate(0,560); c.rotate(-2)
            c.drawRect(skia.Rect(x1,-110,x1+(total-f.measureText('P')+10)*eo(bt),95),P(INK)); c.restore()
        marker(c,'¡UPS!',600,900,prog(t,cue(4,'otra'),0.4),size=120,col=RED,rot=-8)
        c.restore()
    # D tres nombres 17.9-25.2
    if 17.8<t<25.4:
        inn=eo(prog(t,17.85,0.35)); out=prog(t,25.05,0.35)
        c.save(); c.translate(0,(1-inn)*1500)
        draw_card(c,IMG['car2'],540,640,1.0,2,a=1-out)
        for (s,fl,x,y,r,tt) in [('MONTERO','es',290,1010,-6,cue(5,'Montero')),('SHOGUN','uk',330,1150,4,cue(6,'Shogun')),('PAJERO','jp',540,300,-3,cue(7,'nombres')-0.4)]:
            fly=ei(out); tag(c,s,x+(x-540)*fly*3,y-fly*900,prog(t,tt,0.3),rot=r,flag=fl,size=70)
        c.restore()
        if 22.99<t<25.2: hit(cue(7,'nombres')-0.4,0) if False else None
    # E desierto 25.3-29.9
    dz=prog(t,25.3,0.6)*(1-prog(t,33.0,0.6))
    if dz>0:
        c.save(); sunr=110*eo(prog(t,25.5,0.6))*(1-prog(t,33.0,0.4))
        c.drawCircle(910,330,sunr+12,P((250,220,120),120)); c.drawCircle(910,330,sunr,P(YEL)); c.restore()
        dunes(c,dz)
    if 25.3<t<30.1:
        marker(c,'Lo gordo...',90,420,prog(t,25.6,0.6),size=96,col=NAVY)
        # ruta París -> Dakar
        rp=skia.Path(); rp.moveTo(180,620); rp.cubicTo(420,560,300,860,560,860); rp.cubicTo(760,860,700,1080,900,1120)
        rt=prog(t,27.7,1.6); out=prog(t,29.8,0.3)
        if rt>0:
            p=P(RED,255*(1-out),stroke=10); tr=skia.TrimPathEffect.Make(0,rt); da=skia.DashPathEffect.Make([30,22],0); p.setPathEffect(skia.PathEffect.MakeCompose(da,tr) if tr is not None else da)
            c.drawPath(rp,p)
            for (s,x,y,tt) in [('PARÍS',110,590,27.7),('DAKAR',780,1190,29.0)]:
                a=prog(t,tt,0.3)*(1-out)
                if a>0: c.drawCircle(x+70,y+30 if s=='PARÍS' else y-70,16,P(RED,255*a)); text(c,s,x,y,'bc9',72,INK,255*a)
            # coche en la ruta
            pm=skia.PathMeasure(rp,False)
            if True:
                pos,tan=pm.getPosTan(pm.getLength()*eio(rt))
                c.save(); c.translate(pos.x(),pos.y()); c.rotate(math.degrees(math.atan2(tan.y(),tan.x())))
                c.drawRRect(skia.RRect.MakeRectXY(skia.Rect(-36,-20,36,14),6,6),P(INK,255*(1-out))); c.drawCircle(-20,16,10,P(INK,255*(1-out))); c.drawCircle(22,16,10,P(INK,255*(1-out)))
                c.restore()
    # F 12 victorias 29.9-33
    if 29.8<t<33.2:
        out=ei(prog(t,32.9,0.3)); c.save(); c.translate(0,-out*1400)
        a=prog(t,29.9,0.25)
        text(c,'VICTORIAS EN EL DAKAR',W/2,360,'bc8',62,NAVY,255*a,align='c')
        n=int(round(12*eio(prog(t,30.0,1.7))))
        big=cue(10,'¡12!')
        pun=1+0.35*(1-eo(prog(t,big,0.35)))*(t>=big)
        c.save(); c.translate(W/2,560); c.scale(pun,pun)
        text(c,str(n),0,150,'bc9',420,RED if t>=big else NAVY,255*a,align='c'); c.restore()
        for i in range(12):
            tt=30.0+1.7*((i+1)/12)**0.5-0.12
            trophy(c,100+(i%6)*110,860+(i//6)*130,90,prog(t,tt,0.3))
        confetti(c,W/2,700,t-big if t>=big else 0)
        c.restore()
    # G racha + gráfico 33.1-39
    if 33.0<t<39.1:
        inn=eo(prog(t,33.0,0.3)); out=ei(prog(t,38.85,0.3))
        c.save(); c.translate((1-inn)*1200-out*1200,0)
        text(c,'7 SEGUIDAS',90,330,'bc9',96,RED,255*prog(t,33.2,0.2))
        x0,x1,y=110,970,470
        c.drawLine(x0,y,x0+(x1-x0)*eo(prog(t,33.2,0.5)),y,P(INK,stroke=8))
        for i in range(7):
            xx=x0+i*(x1-x0)/6; tt=34.0+i*0.32
            if t>33.3+i*0.05:
                c.drawCircle(xx,y,22,P(WHITE)); c.drawCircle(xx,y,22,P(INK,stroke=6))
                text(c,str(2001+i),xx,y+70,'bc8',42,INK,align='c')
            if t>=tt:
                c.drawCircle(xx,y,22*back(prog(t,tt,0.2)),P(RED)); check(c,xx,y-60,60,prog(t,tt,0.25),col=GREEN,width=12)
        ct=prog(t,36.6,0.3)
        if ct>0:
            text(c,'VICTORIAS POR MARCA (COCHES)',90,700,'bc8',44,NAVY,255*ct)
            for i,(nm,v,col) in enumerate([('MITSUBISHI',12,RED),('PEUGEOT',7,NAVY),('MINI',6,NAVY)]):
                yy=770+i*100; bt=eo(prog(t,36.8+i*0.15,0.7))
                text(c,nm,90,yy+45,'bc8',46,INK,255*ct)
                bw=(v/12)*520*bt; c.drawRect(skia.Rect(370,yy,370+bw,yy+62),P(col))
                if bt>0.6: text(c,str(v),370+bw+18,yy+52,'bc9',60,col)
        c.restore()
    # H Jutta 39.2-45.7
    if 39.1<t<45.9:
        out=ei(prog(t,45.6,0.3))
        c.save(); c.translate(-out*1200,0)
        wx=-200+(330+200)*eo(prog(t,39.3,0.9))
        walking=39.3<=t<40.2
        gp=dict(POSES['talk']); 
        if walking:
            o=math.sin(t*2*math.pi*2.4); gp=dict(POSES['idle']); gp['rl']=(o*25,-8); gp['ll']=(-o*25,8); gp['ra']=(-o*20,10); gp['la']=(o*20,-10)
        if t>=cue(13,'primera'): gp=lerp_pose(POSES['talk'],POSES['hold_up'],eio(prog(t,cue(13,'primera'),0.25)))
        hc=stick(c,wx,1430,470,gp,face='happy' if t>cue(13,'primera') else 'smile',t=t,tee=False,girl=True,helmet=True,look=0.5)
        if t>=cue(13,'primera'): trophy(c,wx,1430-470*1.32,120,prog(t,cue(13,'primera'),0.3))
        nt=prog(t,cue(13,'Jutta'),0.3)
        if nt>0:
            c.save(); c.translate(-(1-eo(nt))*600,0)
            pl=skia.Path(); pl.moveTo(60,330); pl.lineTo(760,330); pl.lineTo(730,440); pl.lineTo(60,440); pl.close(); c.drawPath(pl,P(NAVY)); c.drawRect(skia.Rect(60,330,74,440),P(RED))
            text(c,'JUTTA KLEINSCHMIDT',96,408,'bc9',72,WHITE); c.restore()
        tag(c,'2001',870,320,prog(t,cue(13,'2001'),0.3),rot=6,bg=YEL,size=80)
        bt=prog(t,cue(13,'primera'),0.35)
        if bt>0:
            c.save(); c.translate(W/2,560); c.rotate(-3); sc=back(bt,1.8); c.scale(sc,sc)
            rb=skia.Path(); rb.moveTo(-440,-70); rb.lineTo(440,-70); rb.lineTo(400,0); rb.lineTo(440,70); rb.lineTo(-440,70); rb.lineTo(-400,0); rb.close()
            c.drawPath(rb,P(RED)); text(c,'PRIMERA MUJER EN GANAR EL DAKAR',0,22,'bc9',58,WHITE,align='c'); c.restore()
        marker(c,'con uno de estos',420,760,prog(t,cue(13,'estos')-0.3,0.5),size=54,col=NAVY)
        if t>cue(13,'estos')-0.3:
            draw_card(c,IMG['car'],560,920,0.36*back(prog(t,cue(13,'estos')-0.3,0.35)),5,tape=False)
        confetti(c,wx,700,t-cue(13,'ganar') if t>=cue(13,'ganar') else 0,spread=500)
        c.restore()
    # I yo corro con uno 46-50.3
    if 45.9<t<50.4:
        out=ei(prog(t,50.1,0.3)); c.save(); c.translate(0,-out*1600)
        for i,(k,x,y,r) in enumerate([('p1',290,560,-8),('p3',790,600,7),('p2',540,520,-1)]):
            u=prog(t,46.05+i*0.25,0.35); draw_card(c,IMG[k],x,y+(1-back(u,1.5))*1300,1.0,r)
        marker(c,'¡el mío!',90,980,prog(t,46.4,0.5),size=80,col=RED,rot=-6)
        tt=prog(t,cue(15,'nombre')-0.6,0.3)
        tag(c,'PAJERO',450,1080,tt,rot=-4,flag='jp',size=78)
        if tt>0:
            ft=prog(t,cue(15,'nombre')-0.2,0.5)
            c.save(); c.translate(450+ft*600,1080-ft*500); c.rotate(-4+ft*90)
            c.drawRect(skia.Rect(-60,-45,200,45),P(INK,255*(1-ft))); c.restore()
        c.restore()
    # J cierre
    if t>50.3:
        a=prog(t,50.5,0.3)
        marker(c,'¡SÍGUEME!',W/2,430,prog(t,50.5,0.6),size=150,col=RED,align='c',rot=-3)
        text(c,'@andrescuberomoreno',W/2,560,'b6',54,INK,255*a,align='c')
        text(c,'MÁS CURIOSIDADES 4X4',W/2,660,'bc8',56,NAVY,255*prog(t,51.0,0.3),align='c')
        text(c,'acmmotorsport.com',W/2,1000,'b6',36,(120,120,130),255*prog(t,52.0,0.4),align='c')
    # ===== monigote principal =====
    pose,face,pn=main_pose(t)
    fi_=min(fi,len(RMS)-1); talk=RMS[fi_]*1.3 if face not in ('wow',) else RMS[fi_]
    mx=800
    if t>50.4: mx=800-(800-540)*eio(prog(t,50.4,0.6))
    appear=back(prog(t,0.3,0.35),1.8)
    jy=0
    if pn=='jump': jy=-abs(math.sin((t-31.9)*math.pi*2.2))*120*(1-prog(t,32.9,0.2))
    look=-1 if pn in ('point_ul','point_l') else (0.6 if pn=='point_ur' else 0)
    if pn=='cross': look=math.sin(t*2*math.pi*2.0)*(1-prog(t,48.6,0.3))
    if appear>0:
        c.save(); c.translate(mx,1430); c.scale(appear,appear); c.translate(-mx,-1430)
        stick(c,mx,1430+jy,470,pose,face=face,talk=talk,look=look,t=t,blush=1 if face=='awk' else 0,sweat=prog(t,15.3,1.5) if face=='awk' else 0)
        c.restore()
    c.restore()  # cámara
    captions(c,t)
    return surf.makeImageSnapshot().toarray(colorType=skia.kRGBA_8888_ColorType)
def setup_hits():
    hit(cue(0,'podía'),14); hit(cue(4,'significa'),12); hit(cue(10,'¡12!'),22); hit(cue(13,'primera'),12)
    for s,w in [(5,'Montero'),(6,'Shogun')]: hit(cue(s,w),7)
    hit(cue(7,'nombres')-0.4,7); hit(0.45,10)
if __name__=='__main__':
    prep(); setup_hits()
    if sys.argv[1]=='check':
        for s in sys.argv[2:]:
            Image.fromarray(frame(int(float(s)*FPS))).convert('RGB').save(f'chk_{s}.jpg',quality=85)
    else:
        tmp='out.v.tmp.mp4'
        p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-crf','20','-preset','veryfast','-pix_fmt','yuv420p',tmp],stdin=subprocess.PIPE)
        for fi in range(N): p.stdin.write(frame(fi).tobytes())
        p.stdin.close(); p.wait(); os.replace(tmp,'out.v.mp4')
