import sys, os, subprocess, math, random, json
sys.path.insert(0,'/home/claude/st'); _a=sys.argv; sys.argv=['x']
import main as M
from main import *
sys.argv=_a
from PIL import Image as PI, ImageEnhance
MED='/home/claude/acm-motorsport/public/media/'
POSES['self']=dict(ra=(22,145),la=(-18,-6),rl=(7,-3),ll=(-7,3))
POSES['down']=dict(ra=(20,-10),la=(-25,-25),rl=(7,-3),ll=(-7,3))
def setup(segs,main_keys,rms):
    W_=[]
    for si,(a,b,txt) in enumerate(segs):
        ws=txt.split(); wt=[len(w.strip('.,¡!¿?«»…:'))+2+(3 if w[-1] in ',.?!:' else 0) for w in ws]; tot=sum(wt); t=a
        for wi,(w,k) in enumerate(zip(ws,wt)):
            d=(b-a)*k/tot; W_.append((t,t+d,w,si,wi)); t+=d
    G=[]
    for si in range(len(segs)):
        ws=[w for w in W_ if w[3]==si]; g=[]
        for w in ws:
            g.append(w)
            if len(g)>=3 or w[2][-1] in ',.!?…:': G.append(g); g=[]
        if g: G.append(g)
    M.WORDS=W_; M.GROUPS=G; M.MAIN=main_keys; M.RMS=np.load(rms)
cue=lambda s,w: M.cue(s,w)
def sk(path): return img_from_pil(PI.open(path))
def draw_img(c,img,cx,cy,w,a=1.0,rot=0,sx=1.0,shadow=True):
    if a<=0: return
    h=img.height()*w/img.width()
    c.save(); c.translate(cx,cy); c.rotate(rot)
    if shadow: c.drawOval(skia.Rect(-w*0.36,h*0.42,w*0.36,h*0.52),P((0,0,0),60*a,blur=14))
    c.scale(max(sx,0.02),1)
    p=skia.Paint(AntiAlias=True); p.setAlphaf(clamp(a))
    c.drawImageRect(img,skia.Rect(-w/2,-h/2,w/2,h/2),skia.SamplingOptions(skia.FilterMode.kLinear),p); c.restore()
def polar(path,pw,caption,ar=4/3,fx=0.5,fy=0.5):
    im=PI.open(path).convert('RGB'); w,h=im.size
    if w/h>ar: nw=int(h*ar); x=int((w-nw)*fx); im=im.crop((x,0,x+nw,h))
    else: nh=int(w/ar); y=int((h-nh)*fy); im=im.crop((0,y,w,y+nh))
    im=ImageEnhance.Contrast(im).enhance(1.06).resize((pw,int(pw/ar)),PI.LANCZOS)
    b=24; bot=90 if caption else 30
    card=PI.new('RGBA',(pw+2*b,im.height+b+bot),(252,251,248,255)); card.paste(im,(b,b))
    surf=skia.Surface(card.width,card.height); c=surf.getCanvas(); c.drawImage(img_from_pil(card),0,0)
    if caption: text(c,caption,card.width/2,card.height-28,'cv',54,INK,align='c')
    return surf.makeImageSnapshot()
def bubble(c,cx,cy,t,txt,size=58,col=WHITE,fg=INK,rot=-3):
    if t<=0: return
    s=back(t,2); w=tw(txt,'bc9',size)+70; h=size*1.5
    c.save(); c.translate(cx,cy); c.rotate(rot); c.scale(s,s)
    r=skia.RRect.MakeRectXY(skia.Rect(-w/2,-h/2,w/2,h/2),30,30)
    tail=skia.Path(); tail.moveTo(-w*0.2,h/2-4); tail.lineTo(-w*0.32,h/2+40); tail.lineTo(-w*0.05,h/2-4); tail.close()
    c.drawRRect(r,P(col)); c.drawPath(tail,P(col)); c.drawRRect(r,P(INK,stroke=5)); c.drawPath(tail,P(INK,stroke=5))
    c.drawRect(skia.Rect(-w*0.2+3,h/2-8,-w*0.05-3,h/2+2),P(col))
    text(c,txt,0,size*0.36,'bc9',size,fg,align='c'); c.restore()
def poll(c,cx,cy,t,a_lab,b_lab,tt):
    if t<=0: return
    s=back(t,1.6); c.save(); c.translate(cx,cy); c.scale(s,s)
    c.drawRRect(skia.RRect.MakeRectXY(skia.Rect(-430,-170,430,170),26,26),P((0,0,0),60,blur=14))
    c.drawRRect(skia.RRect.MakeRectXY(skia.Rect(-430,-170,430,170),26,26),P(WHITE)); c.drawRRect(skia.RRect.MakeRectXY(skia.Rect(-430,-170,430,170),26,26),P(INK,stroke=5))
    v=0.5+0.08*math.sin(tt*3.1)+0.05*math.sin(tt*7.3)
    for i,(lab,frac,col) in enumerate([(a_lab,v,NAVY),(b_lab,1-v,RED)]):
        y=-80+i*120; bw=780*frac*eo(clamp(t*1.5))
        c.drawRRect(skia.RRect.MakeRectXY(skia.Rect(-390,y-40,390,y+40),20,20),P((235,232,225)))
        c.drawRRect(skia.RRect.MakeRectXY(skia.Rect(-390,y-40,-390+bw,y+40),20,20),P(col))
        text(c,lab,-370,y+16,'bc9',46,INK,stroke=8,stroke_col=WHITE)
        text(c,f'{int(round(frac*100))}%',370,y+18,'bc9',52,INK,align='r')
    c.restore()
def chaos(c,t,cx,cy,r=260):
    if t<=0: return
    rnd=random.Random(int(t*8))
    pth=skia.Path(); x,y=cx,cy; pth.moveTo(x,y)
    for i in range(40):
        x=cx+rnd.uniform(-r,r); y=cy+rnd.uniform(-r*0.6,r*0.6); pth.lineTo(x,y)
    c.drawPath(pth,P(INK,int(140*clamp(t*3)),stroke=5))
def phrase_slam(c,t,t0,lines,cols,y=520,size=150):
    """frase de la camiseta cayendo palabra a palabra"""
    k=0
    for li,(line,col) in enumerate(zip(lines,cols)):
        f=font('bc9',size); w=f.measureText(line)
        lt=prog(t,t0+li*0.35,0.3)
        if lt<=0: continue
        sc=1.7-0.7*back(lt,1.8)
        c.save(); c.translate(W/2,y+li*size*0.95); c.rotate(-4); c.scale(sc,sc)
        text(c,line,0,size*0.36,'bc9',size,col,255*clamp(lt*3),align='c',stroke=14,stroke_col=PAPER); c.restore()
# ---------- tramo final común ----------
def promo(c,t,P0,cues,tee_img,phrase_end):
    """P0: inicio del tramo Black Friday. cues: dict(codigos, boton, lunes)"""
    pin=eo(prog(t,P0-0.1,0.45))
    if pin<=0: return
    x0=-(1-pin)*W
    c.save(); c.translate(x0,0)
    # panel navy
    pth=skia.Path(); pth.moveTo(40,170); pth.lineTo(1040,170); pth.lineTo(1040,900); pth.lineTo(40,930); pth.close()
    c.drawPath(pth,P((0,0,0),80,blur=20)); c.drawPath(pth,P(NAVY))
    for i,col in enumerate([RED,YEL,RED]):
        w=[60,120,60][i]; xs=60+sum([60,120,60][:i])+i*14
        q=skia.Path(); q.moveTo(xs+20,905); q.lineTo(xs+w+20,905); q.lineTo(xs+w,925); q.lineTo(xs,925); q.close(); c.drawPath(q,P(col))
    # kicker
    kt=prog(t,P0+0.2,0.3)
    if kt>0:
        q=skia.Path(); q.moveTo(90,220); q.lineTo(560,220); q.lineTo(540,300); q.lineTo(70,300); q.close(); c.drawPath(q,P(RED,255*kt))
        text(c,'BLACK FRIDAY',100,284,'bc9',72,WHITE,255*kt)
    # -20%
    bt=prog(t,cues['veinte'],0.35)
    if bt>0:
        s=2.2-1.2*back(bt,1.8); c.save(); c.translate(800,420); c.rotate(-8); c.scale(s,s)
        c.drawCircle(0,0,150,P(YEL)); c.drawCircle(0,0,150,P(INK,stroke=8))
        text(c,'−20%',0,42,'bc9',120,DEEP if False else NAVY,align='c'); c.restore()
    # camiseta
    tt=prog(t,P0,0.5)
    if tt>0: c.drawCircle(290,500,215,P((60,90,170),255*clamp(tt*3)))
    draw_img(c,tee_img,290,500,340,a=clamp(tt*3),rot=-4*(1-eo(tt)))
    # precios
    for i,(lab,old,new,tp) in enumerate([('CAMISETAS','29,95 €','23,95 €',cues['veinte']+0.6),('SUDADERAS','44,95 €','35,95 €',cues['veinte']+1.0)]):
        a=prog(t,tp,0.3)
        if a<=0: continue
        y=730+i*90; xo=(1-eo(a))*-600
        text(c,lab,90+xo,y,'bc9',56,WHITE,255*a)
        text(c,old,420+xo,y,'bc8',50,(170,180,210),255*a)
        ow=tw(old,'bc8',50); st=prog(t,tp+0.25,0.2)
        if st>0: c.drawLine(415+xo,y-18,415+xo+(ow+10)*st,y-18,P(RED,255*a,stroke=7))
        q=skia.Path(); q.moveTo(640+xo,y-58); q.lineTo(960+xo,y-58); q.lineTo(945+xo,y+14); q.lineTo(625+xo,y+14); q.close(); c.drawPath(q,P(YEL,255*a))
        text(c,new,792+xo,y,'bc9',68,NAVY,255*a,align='c')
    text(c,'EN TODA LA TIENDA',90,880,'bc8',48,(201,211,238),255*prog(t,cues['veinte']+1.4,0.3))
    # sin códigos
    st=prog(t,cues['codigos'],0.3)
    if st>0:
        c.save(); c.translate(300,1040); c.rotate(-3); s=back(st,2); c.scale(s,s)
        c.drawRRect(skia.RRect.MakeRectXY(skia.Rect(-200,-46,200,46),14,14),P(WHITE)); text(c,'SIN CÓDIGOS',30,20,'bc9',54,NAVY,align='c')
        M.check(c,-150,0,50,st,width=10); c.restore()
    c.restore()
def arrow_down(c,t,t0,x=540):
    a=prog(t,t0,0.3)
    if a<=0: return
    r=skia.RRect.MakeRectXY(skia.Rect(x-250,1640,x+250,1725),42,42)
    c.drawRRect(r,P(YEL,255*a)); c.drawRRect(r,P(INK,255*a,stroke=5)); text(c,'TOCA AQUÍ ABAJO',x,1702,'bc9',54,NAVY,255*a,align='c')
    b=math.sin(t*9)*16
    c.save(); c.translate(x,1830+b); s=back(a,2); c.scale(s,s)
    pth=skia.Path(); pth.moveTo(-38,-90); pth.lineTo(38,-90); pth.lineTo(38,-10); pth.lineTo(90,-10); pth.lineTo(0,75); pth.lineTo(-90,-10); pth.lineTo(-38,-10); pth.close()
    c.drawPath(pth,P((0,0,0),80,blur=10)); c.drawPath(pth,P(RED)); c.drawPath(pth,P(WHITE,stroke=7)); c.restore()
def lunes(c,t,t0,x=300,y=1300):
    a=prog(t,t0,0.3)
    if a<=0: return
    c.save(); c.translate(x,y); c.rotate(6); s=back(a,2); c.scale(s,s)
    c.drawRRect(skia.RRect.MakeRectXY(skia.Rect(-120,-110,120,120),18,18),P(WHITE)); c.drawRRect(skia.RRect.MakeRectXY(skia.Rect(-120,-110,120,120),18,18),P(INK,stroke=6))
    c.drawRect(skia.Rect(-120,-110,120,-40),P(RED)); text(c,'HASTA EL',0,-60,'bc9',40,WHITE,align='c'); text(c,'LUN 30',0,70,'bc9',84,NAVY,align='c'); c.restore()
# ---------- render ----------
SH=[]
def hit(t0,a): SH.append((t0,a))
def make_frame(scene,dur,stick_x=lambda t:800,extra_top=None):
    paper=make_paper()
    def frame(fi):
        t=fi/FPS
        surf=skia.Surface(W,H); c=surf.getCanvas()
        zz=1.0+0.012*math.sin(t*0.5); dx=dy=0
        for t0,amp in SH:
            u=t-t0
            if 0<=u<0.3:
                k=1-u/0.3; zz+=0.03*k*(amp/20); r=random.Random(fi); dx+=r.uniform(-amp,amp)*k; dy+=r.uniform(-amp,amp)*k
        c.save(); c.translate(W/2+dx,H/2+dy); c.scale(zz,zz); c.translate(-W/2,-H/2)
        c.drawImage(paper,0,0)
        scene(c,t)
        pose,face,pn=M.main_pose(t)
        talk=M.RMS[min(fi,len(M.RMS)-1)]*1.3
        mx=stick_x(t); appear=back(prog(t,0.25,0.35),1.8)
        look=-1 if pn in ('point_ul','point_l') else (0.8 if pn in ('point_r','point_ur') else 0)
        jy=-abs(math.sin(t*math.pi*2.2))*110 if pn=='jump' else 0
        if appear>0:
            c.save(); c.translate(mx,1430); c.scale(appear,appear); c.translate(-mx,-1430)
            stick(c,mx,1430+jy,470,pose,face=face,talk=talk,look=look,t=t,blush=1 if face=='awk' else 0)
            c.restore()
        if extra_top: extra_top(c,t)
        c.restore()
        M.captions(c,t)
        return surf.makeImageSnapshot().toarray(colorType=skia.kRGBA_8888_ColorType)
    return frame
def run(name,frame,dur,argv):
    N=int(dur*FPS)
    if argv[1]=='check':
        for s in argv[2:]: PI.fromarray(frame(int(float(s)*FPS))).convert('RGB').save(f'chk_{s}.jpg',quality=85)
        return
    tmp='out.v.tmp.mp4'
    p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-crf','20','-preset','veryfast','-pix_fmt','yuv420p',tmp],stdin=subprocess.PIPE)
    for fi in range(N): p.stdin.write(frame(fi).tobytes())
    p.stdin.close(); p.wait(); os.replace(tmp,'out.v.mp4')
