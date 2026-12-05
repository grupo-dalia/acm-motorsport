import sys; sys.path.insert(0,'/home/claude/bf')
from common import *
PH=1150
IMG={};FOC={}
def cover(c,img,cx,cy,zoom=1.0,rot=0,dx=0,dy=0,a=1.0,rect=(0,0,W,PH)):
    x0,y0,x1,y1=rect; pw,ph=x1-x0,y1-y0
    s=max(pw/img.width(),ph/img.height())*zoom*(1+abs(rot)*0.012)
    hw,hh=pw/2/s,ph/2/s; cx=min(max(cx,hw),img.width()-hw); cy=min(max(cy,hh),img.height()-hh)
    c.save(); c.clipRect(skia.Rect(x0,y0,x1,y1)); c.translate((x0+x1)/2+dx,(y0+y1)/2+dy); c.rotate(rot); c.scale(s,s); c.translate(-cx,-cy)
    p=skia.Paint(AntiAlias=True); p.setAlphaf(clamp(a)); c.drawImage(img,0,0,skia.SamplingOptions(skia.FilterMode.kLinear),p); c.restore()
def car(c,n,zoom=1.0,rot=0,dx=0,dy=0,a=1,rect=(0,0,W,PH)):
    fx,fy=FOC[n]; cover(c,IMG[n],fx,fy,zoom,rot,dx,dy,a,rect)
def card(c,img,cx,cy,w,t,rot=0,pad=22,h=None):
    if t<=0: return
    s=back(clamp(t),2); ih=img.height()*w/img.width()
    if h and ih>h: w=w*h/ih; ih=h
    c.save(); c.translate(cx,cy); c.rotate(rot); c.scale(s,s)
    r=skia.RRect.MakeRectXY(skia.Rect(-w/2-pad,-ih/2-pad,w/2+pad,ih/2+pad),22,22)
    c.drawRRect(r,P((0,0,0),110,blur=16)); c.drawRRect(r,P(WHITE)); c.drawRRect(r,P(INK,stroke=6))
    c.drawImageRect(img,skia.Rect(-w/2,-ih/2,w/2,ih/2),skia.SamplingOptions(skia.FilterMode.kLinear),skia.Paint(AntiAlias=True)); c.restore()
def flag(c,kind,cx,cy,t,w=170,rot=6):
    if t<=0: return
    h=w*2/3; s=back(clamp(t),2); c.save(); c.translate(cx,cy); c.rotate(rot); c.scale(s,s)
    c.drawRect(skia.Rect(-w/2-6,-h/2-6,w/2+6,h/2+6),P((0,0,0),100,blur=10))
    R=lambda x0,y0,x1,y1,col: c.drawRect(skia.Rect(-w/2+x0*w,-h/2+y0*h,-w/2+x1*w,-h/2+y1*h),P(col))
    if kind=='jp': R(0,0,1,1,WHITE); c.drawCircle(0,0,h*0.3,P((188,0,45)))
    elif kind=='es': R(0,0,1,1,RED); R(0,0.25,1,0.75,YEL)
    elif kind=='pt': R(0,0,1,1,(255,0,0)); R(0,0,0.4,1,(0,102,0)); c.drawCircle(-w/2+0.4*w,0,h*0.22,P(YEL))
    elif kind=='eu':
        R(0,0,1,1,(0,51,153))
        for k in range(12): a=k*math.pi/6; c.drawCircle(math.cos(a)*h*0.32,math.sin(a)*h*0.32,h*0.05,P((255,204,0)))
    elif kind=='us':
        for k in range(13): R(0,k/13,1,(k+1)/13,(178,34,52) if k%2==0 else WHITE)
        R(0,0,0.42,7/13,(60,59,110))
        for i in range(5):
            for j in range(4): c.drawCircle(-w/2+(0.05+i*0.08)*w,-h/2+(0.07+j*0.13)*h,h*0.02,P(WHITE))
    elif kind=='ca':
        R(0,0,1,1,WHITE); R(0,0,0.25,1,(216,6,30)); R(0.75,0,1,1,(216,6,30))
        lf=skia.Path(); lf.moveTo(0,-h*0.32); lf.lineTo(h*0.12,-h*0.08); lf.lineTo(h*0.3,-h*0.12); lf.lineTo(h*0.2,h*0.12); lf.lineTo(h*0.04,h*0.12); lf.lineTo(0,h*0.3); lf.lineTo(-h*0.04,h*0.12); lf.lineTo(-h*0.2,h*0.12); lf.lineTo(-h*0.3,-h*0.12); lf.lineTo(-h*0.12,-h*0.08); lf.close(); c.drawPath(lf,P((216,6,30)))
    elif kind=='fr': R(0,0,1/3,1,(0,35,149)); R(1/3,0,2/3,1,WHITE); R(2/3,0,1,1,(237,41,57))
    elif kind=='ar':
        R(0,0,1,1,(116,172,223)); R(0,1/3,1,2/3,WHITE); c.drawCircle(0,0,h*0.11,P((246,180,14)))
    elif kind=='br':
        R(0,0,1,1,(0,156,59)); d=skia.Path(); d.moveTo(-w*0.4,0); d.lineTo(0,-h*0.4); d.lineTo(w*0.4,0); d.lineTo(0,h*0.4); d.close(); c.drawPath(d,P((255,223,0))); c.drawCircle(0,0,h*0.2,P((0,39,118)))
    elif kind=='in':
        R(0,0,1,1/3,(255,153,51)); R(0,1/3,1,2/3,WHITE); R(0,2/3,1,1,(19,136,8)); c.drawCircle(0,0,h*0.12,P((0,0,128),stroke=3))
    elif kind=='fi':
        R(0,0,1,1,WHITE); R(0.28,0,0.46,1,(0,47,108)); R(0,0.39,1,0.61,(0,47,108))
    elif kind=='de': R(0,0,1,1/3,(0,0,0)); R(0,1/3,1,2/3,(221,0,0)); R(0,2/3,1,1,(255,206,0))
    elif kind=='it': R(0,0,1/3,1,(0,146,70)); R(1/3,0,2/3,1,WHITE); R(2/3,0,1,1,(206,43,55))
    elif kind=='yu':
        R(0,0,1,1/3,(0,56,147)); R(0,1/3,1,2/3,WHITE); R(0,2/3,1,1,(206,17,38))
        st=skia.Path()
        for k in range(10):
            a=-math.pi/2+k*math.pi/5; r=h*0.3 if k%2==0 else h*0.12
            (st.moveTo if k==0 else st.lineTo)(math.cos(a)*r,math.sin(a)*r)
        st.close(); c.drawPath(st,P((206,17,38))); c.drawPath(st,P((252,209,22),stroke=3))
    elif kind=='co': R(0,0,1,1,(206,17,38)); R(0,0,1,0.5,(252,209,22)); R(0,0.5,1,0.75,(0,56,147))
    elif kind=='ec': R(0,0,1,1,(237,28,36)); R(0,0,1,0.5,(255,221,0)); R(0,0.5,1,0.75,(3,78,162)); c.drawCircle(0,0,h*0.14,P((120,90,40)))
    elif kind=='pk':
        R(0,0,1,1,(1,65,28)); R(0,0,0.25,1,WHITE); c.drawCircle(0.12*w,0,h*0.26,P(WHITE)); c.drawCircle(0.17*w,-0.05*h,h*0.23,P((1,65,28)))
    elif kind=='id': R(0,0,1,0.5,(206,17,38)); R(0,0.5,1,1,WHITE)
    elif kind=='th': R(0,0,1,1,(165,25,49)); R(0,1/6,1,5/6,WHITE); R(0,1/3,1,2/3,(45,42,74))
    elif kind=='tr':
        R(0,0,1,1,(227,10,23)); c.drawCircle(-0.08*w,0,h*0.25,P(WHITE)); c.drawCircle(-0.03*w,0,h*0.2,P((227,10,23))); c.drawCircle(0.12*w,0,h*0.07,P(WHITE))
    elif kind=='ro': R(0,0,1/3,1,(0,43,127)); R(1/3,0,2/3,1,(252,209,22)); R(2/3,0,1,1,(206,17,38))
    c.drawRect(skia.Rect(-w/2,-h/2,w/2,h/2),P(INK,stroke=5)); c.restore()
def slam(c,s,t,x=540,y=880,col=WHITE,size=150,rot=-4,bg=None):
    if t<=0: return
    sc=2.0-1.0*back(clamp(t),1.8)
    tw_=tw(s,'bc9',size)
    if tw_>980: size=size*980/tw_; tw_=980
    c.save(); c.translate(x,y); c.rotate(rot); c.scale(sc,sc)
    if bg:
        q=skia.Path(); q.moveTo(-tw_/2-40,-size*0.62); q.lineTo(tw_/2+60,-size*0.62); q.lineTo(tw_/2+30,size*0.52); q.lineTo(-tw_/2-70,size*0.52); q.close()
        c.drawPath(q,P((0,0,0),120,blur=14)); c.drawPath(q,P(bg))
    text(c,s,0,size*0.36,'bc9',size,col,int(255*clamp(t*4)),align='c',stroke=0 if bg else 16,stroke_col=INK); c.restore()
def counter(c,n,t,tn):
    cx,cy,r=880,250,96
    pop=1+0.35*(1-eo(prog(t,tn,0.3)))
    c.save(); c.translate(cx,cy); c.scale(pop,pop)
    c.drawCircle(0,0,r+8,P((0,0,0),110,blur=12)); c.drawCircle(0,0,r,P(NAVY))
    arc=skia.Path(); arc.addArc(skia.Rect(-r+12,-r+12,r-12,r-12),-90,360*n/11); c.drawPath(arc,P(YEL if n<11 else RED,stroke=16))
    text(c,f'{n}',0,18,'bc9',96,WHITE,align='c'); text(c,'/11',0,64,'bc8',38,(200,210,240),align='c'); c.restore()
def whip(c,t,t0,a,b,d=0.22,draw=None):
    u=prog(t,t0-d/2,d); draw=draw or car
    if u<=0: draw(c,a); return
    if u>=1: draw(c,b); return
    e=eio(u)
    for k in range(3):
        draw(c,a,dx=-e*W*1.1+k*30,rot=-5*e,a=0.45); draw(c,b,dx=(1-e)*W*1.1-k*30,rot=5*(1-e),a=0.45)
