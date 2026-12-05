import sys; sys.path.insert(0,'/home/claude/bf')
from common import *
H2=1920
def bg(c):
    sh=skia.GradientShader.MakeRadial((W*0.78,H2*0.3),H2*0.9,[skia.Color(29,63,166),skia.Color(19,46,134),skia.Color(10,26,82),skia.Color(5,12,37)],[0,0.3,0.62,1])
    p=skia.Paint(); p.setShader(sh); c.drawRect(skia.Rect(0,0,W,H2),p)
    for i in range(-4,10):
        x=i*220; q=skia.Path(); q.moveTo(x,0); q.lineTo(x+90,0); q.lineTo(x+90-900,H2); q.lineTo(x-900,H2); q.close()
        c.drawPath(q,P((120,160,255) if i%3 else RED,24 if i%3 else 26))
def im(c,path,cx,cy,w,rot=0):
    I=sk(path); h=I.height()*w/I.width()
    c.save(); c.translate(cx,cy); c.rotate(rot)
    c.drawOval(skia.Rect(-w*0.45,h*0.36,w*0.45,h*0.55),P((0,0,0),120,blur=22))
    c.drawImageRect(I,skia.Rect(-w/2,-h/2,w/2,h/2),skia.SamplingOptions(skia.FilterMode.kLinear),skia.Paint(AntiAlias=True)); c.restore()
def photo(c,path,x0,y0,x1,y1,cx=None,cy=None):
    I=sk(path); pw,ph=x1-x0,y1-y0; s=max(pw/I.width(),ph/I.height())
    cx=I.width()/2 if cx is None else cx; cy=I.height()/2 if cy is None else cy
    hw,hh=pw/2/s,ph/2/s; cx=min(max(cx,hw),I.width()-hw); cy=min(max(cy,hh),I.height()-hh)
    c.drawRect(skia.Rect(x0-10,y0-10,x1+10,y1+10),P((0,0,0),120,blur=20)); c.drawRect(skia.Rect(x0-8,y0-8,x1+8,y1+8),P(WHITE))
    c.save(); c.clipRect(skia.Rect(x0,y0,x1,y1)); c.translate((x0+x1)/2,(y0+y1)/2); c.scale(s,s); c.translate(-cx,-cy)
    c.drawImage(I,0,0,skia.SamplingOptions(skia.FilterMode.kLinear),skia.Paint(AntiAlias=True)); c.restore()
    for (a,b,dx,dy) in [(x0-8,y0-8,1,1),(x1+8,y1+8,-1,-1)]:
        c.drawRect(skia.Rect(min(a,a+dx*70),min(b,b+dy*14),max(a,a+dx*70),max(b,b+dy*14)),P(RED)); c.drawRect(skia.Rect(min(a,a+dx*14),min(b,b+dy*70),max(a,a+dx*14),max(b,b+dy*70)),P(RED))
def head(c,l1,l2,y=330,s1=150,s2=150):
    c.save(); c.translate(W/2,y); c.rotate(-3)
    text(c,l1,0,0,'bc9',s1,WHITE,align='c',stroke=14,stroke_col=(5,12,37))
    text(c,l2,0,s2*0.95,'bc9',s2,RED,align='c',stroke=14,stroke_col=WHITE)
    c.restore()
    for i,(col,w) in enumerate([(RED,86),(YEL,170),(RED,86)]):
        x=W/2-171+[0,96,276][i]; q=skia.Path(); q.moveTo(x+14,y+s2+50); q.lineTo(x+w+14,y+s2+50); q.lineTo(x+w,y+s2+72); q.lineTo(x,y+s2+72); q.close(); c.drawPath(q,P(col))
def tag(c,s,x,y,bg=RED,fg=WHITE,size=70,rot=-4):
    w=tw(s,'bc9',size)+60
    c.save(); c.translate(x,y); c.rotate(rot); q=skia.Path(); q.moveTo(-w/2+16,-size*0.7); q.lineTo(w/2+16,-size*0.7); q.lineTo(w/2-16,size*0.55); q.lineTo(-w/2-16,size*0.55); q.close()
    c.drawPath(q,P((0,0,0),110,blur=10)); c.drawPath(q,P(bg)); text(c,s,0,size*0.3,'bc9',size,fg,align='c'); c.restore()
def logo_card(c,path,cx,cy,w,rot=0):
    I=sk(path); h=I.height()*w/I.width()
    c.save(); c.translate(cx,cy); c.rotate(rot); r=skia.RRect.MakeRectXY(skia.Rect(-w/2-18,-h/2-18,w/2+18,h/2+18),16,16)
    c.drawRRect(r,P((0,0,0),110,blur=10)); c.drawRRect(r,P(WHITE)); c.drawImageRect(I,skia.Rect(-w/2,-h/2,w/2,h/2),skia.SamplingOptions(skia.FilterMode.kLinear),skia.Paint(AntiAlias=True)); c.restore()
def plate(c):
    y=1640; q=skia.Path(); q.moveTo(250,y); q.lineTo(830,y); q.lineTo(800,y+90); q.lineTo(250,y+90); q.close(); c.drawPath(q,P(NAVY)); c.drawRect(skia.Rect(250,y,264,y+90),P(RED))
    text(c,'ACM MOTORSPORT',540,y+66,'bc9',62,WHITE,align='c')
def make(name,draw):
    s=skia.Surface(W,H2); c=s.getCanvas(); bg(c); draw(c); plate(c)
    a=s.makeImageSnapshot().toarray(colorType=skia.kRGBA_8888_ColorType)
    from PIL import Image; Image.fromarray(a[:,:,:3]).save(name+'.jpg',quality=92)
R='/home/claude/'
V7=R+'v7/src/'; V8=R+'v8/src/'
def t7(c):
    head(c,'8 MARCAS','1 SOLO COCHE')
    photo(c,V7+'trooper.jpg',90,720,990,1300,cx=820,cy=520)
    for k,n in enumerate(['isuzu','opel','vauxhall','chevrolet','holden','subaru','honda','acura']):
        cx=150+(k%4)*260; cy=1400+(k//4)*125
        r=skia.RRect.MakeRectXY(skia.Rect(cx-115,cy-52,cx+115,cy+52),14,14); c.drawRRect(r,P((0,0,0),110,blur=10)); c.drawRRect(r,P(WHITE))
        I=sk(V7+'logo_'+n+'.png'); s=min(200/I.width(),88/I.height()); w,h=I.width()*s,I.height()*s
        c.drawImageRect(I,skia.Rect(cx-w/2,cy-h/2,cx+w/2,cy+h/2),skia.SamplingOptions(skia.FilterMode.kLinear),skia.Paint(AntiAlias=True))
def t8(c):
    head(c,'SE RIÓ DE ÉL','Y NACIÓ ESTO')
    im(c,V8+'tractor_cut.png',300,1050,560,rot=-3)
    logo_card(c,V8+'flogo.png',820,880,170,rot=8)
    im(c,V8+'llogo.png',700,1230,330,rot=-6)
    tag(c,'TRACTORES',300,1370,bg=YEL,fg=NAVY,size=66)
def t2(c):
    head(c,'MI HYUNDAI ES','UN MITSUBISHI',s1=130,s2=140)
    im(c,R+'st2/galloper_cut.png',540,880,860,rot=-2); im(c,R+'st2/pajero_cut.png',540,1330,820,rot=2)
    c.save(); c.translate(900,1110); c.drawCircle(0,0,70,P(YEL)); c.drawCircle(0,0,70,P(INK,stroke=7)); text(c,'=',0,44,'bc9',130,NAVY,align='c'); c.restore()
    tag(c,'HYUNDAI',230,720,bg=WHITE,fg=NAVY,size=60); tag(c,'MITSUBISHI',260,1530,bg=RED,size=60)
def t1(c):
    head(c,'EN ESPAÑA NO','PODÍA LLAMARSE',s1=130,s2=130)
    im(c,R+'st2/pajero_cut.png',540,1060,960)
    tag(c,'PAJ      ',540,1420,bg=WHITE,fg=NAVY,size=110,rot=-5)
    c.save(); c.translate(540,1420); c.rotate(-5); c.drawRect(skia.Rect(40,-70,250,40),P(INK)); c.restore()
def t4(c):
    head(c,'¿MERCEDES','O PEUGEOT?')
    im(c,R+'p4/g_cut.png',330,950,560,rot=-3); im(c,R+'p4/p4_cut.png',720,1250,640,rot=3)
    tag(c,'CLASE G',260,700,bg=WHITE,fg=NAVY,size=60); tag(c,'PEUGEOT P4',760,1510,bg=RED,size=60)
def t5(c):
    head(c,'MOTOR DE F1','EN UNA FURGO')
    im(c,R+'v5/espf1_cut.png',540,1050,960)
    tag(c,'800 CV',260,1380,bg=YEL,fg=NAVY,size=90); tag(c,'V10',820,1380,bg=RED,size=90,rot=4)
def t6(c):
    head(c,'ESTE NISSAN','NO ES JAPONÉS',s1=140,s2=140)
    im(c,R+'v6/patrol_cut.png',540,1080,980)
    c.save(); c.translate(820,760); c.rotate(6); c.drawRect(skia.Rect(-120,-80,120,80),P(WHITE)); c.drawCircle(0,0,48,P(RED)); c.drawRect(skia.Rect(-120,-80,120,80),P(INK,stroke=5)); c.drawLine(-130,-90,130,90,P(RED,stroke=18)); c.restore()
    tag(c,'¿ENTONCES?',300,1420,bg=YEL,fg=NAVY,size=80)
def t3(c):
    head(c,'EL LAND ROVER','HECHO EN JAÉN',s1=130,s2=140)
    im(c,R+'st3/lr_cut.png',540,1090,960)
    c.save(); c.translate(830,760); c.rotate(6); c.drawRect(skia.Rect(-120,-80,120,80),P(RED)); c.drawRect(skia.Rect(-120,-40,120,40),P(YEL)); c.drawRect(skia.Rect(-120,-80,120,80),P(INK,stroke=5)); c.restore()
    tag(c,'SANTANA',300,1420,bg=WHITE,fg=NAVY,size=80)

def t11(c):
    head(c,'PELOTILLA, FITITO','O BOLITA',s1=130,s2=150)
    im(c,R+'v11/src/seat_cut.png',380,880,700,rot=-3)
    im(c,R+'v11/src/fitito_cut.png',700,1150,760,rot=3)
    tag(c,'¿CÓMO LO LLAMABAIS?',540,1480,bg=YEL,fg=NAVY,size=80)
make('th11',t11)
