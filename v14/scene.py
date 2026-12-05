import sys, os, json; sys.path.insert(0,'/home/claude/v14')
from helpers import *
import helpers as HP
B='/home/claude/v14/'; S=B+'src/'
VV=os.environ.get('V','sa'); R=VV[0]
# ---------- textos (tiempo A) ----------
SA=[(0.17,1.98,"Este Suzuki tiene más de diez nombres."),(2.04,4.18,"En Colombia era Chevrolet…"),(4.30,5.98,"y en España se hacía en Jaén."),(6.05,6.97,"Es el Samurai."),(7.11,8.69,"En Linares lo hacía Santana,"),(8.82,9.62,"la de los Land Rover."),(9.70,11.38,"En Australia era un Holden."),(11.48,12.17,"Soy Andrés,"),(12.33,13.07,"piloto de rally,"),(13.16,14.86,"y esto es el Expediente diez:"),(15.02,16.46,"mismo coche, otro nombre."),(16.59,18.40,"En la India, Maruti Gypsy…"),(18.53,20.76,"y lo fabricaron hasta 2018."),(20.94,21.59,"En Pakistán,"),(21.67,22.57,"Potohar."),(22.71,24.00,"En Indonesia, Katana."),(24.10,25.56,"Y en Tailandia… Caribian."),(25.73,27.40,"Te lo cuento con la camiseta de mi equipo,"),(27.92,28.69,"ACM Motorsport."),(29.12,29.67,"Sígueme,"),(29.80,30.98,"que el once es un Lada…"),(31.15,31.90,"que era italiano."),(32.02,33.34,"¿Y en tu país cómo se llamaba?"),(33.45,33.73,"Te leo."),(33.85,34.38,"Porque sí:"),(34.45,35.27,"este Suzuki…")]
FA=[(0.08,1.49,"El Lada era un Fiat."),(1.71,3.70,"Y el SEAT 124 también."),(4.11,6.06,"Este coche tuvo al menos cinco nombres."),(6.21,7.81,"Fiat 124 en Italia,"),(7.95,9.40,"SEAT 124 en España,"),(9.47,11.40,"Lada en la Unión Soviética."),(11.48,12.19,"Soy Andrés,"),(12.35,13.09,"piloto de rally,"),(13.18,14.80,"y esto es el Expediente once:"),(15.11,16.57,"mismo coche, otro nombre."),(16.69,18.28,"En Turquía se llamaba Murat,"),(18.47,19.25,"como un sultán."),(19.39,20.17,"Luego, Serçe…"),(20.50,21.56,"que significa gorrión."),(22.05,23.46,"Y en la India, Premier:"),(23.62,24.49,"con motor Nissan…"),(24.61,26.63,"y listas de espera de hasta seis años."),(26.85,27.69,"Solo el Lada,"),(27.82,29.06,"con todas sus versiones,"),(29.30,30.58,"pasó de quince millones."),(30.81,32.32,"Te lo cuento con la camiseta de mi equipo,"),(32.97,33.77,"ACM Motorsport."),(34.09,34.63,"Sígueme,"),(34.77,36.10,"que el doce es un Renault…"),(36.24,37.56,"que en Rumanía era un Dacia."),(37.87,40.60,"¿En tu familia hubo un 124 o un Lada?"),(40.68,41.00,"Te leo."),(41.08,41.62,"Porque sí:"),(41.70,42.24,"el Lada…")]
CFG={'sa':(SA,0,0,[],0,35.35),'sb':(SA,3.09,2.92,[(0.34,2.84,"Este todoterreno japonés se fabricaba en Jaén.")],3,32.26),
'sc':(SA,3.52,2.48,[(0.07,2.44,"En Colombia este Suzuki era un Chevrolet.")],3,31.83),
'fa':(FA,0,0,[],0,42.36),'fb':(FA,0.47,3.35,[(0.43,3.2,"El coche más famoso de la Unión Soviética… es italiano.")],2,41.89),
'fc':(FA,0.30,3.55,[(0.08,3.19,"En la India había que esperar seis años para comprar este coche.")],2,42.06)}
AS,OFF,HOOK,HS,FIRST,DUR=CFG[VV]
SEGS=HS+[(round(a-OFF,2),round(b-OFF,2),s) for a,b,s in AS[FIRST:]] if VV[1]!='a' else AS
# ---------- poses/expresiones (tiempo A) ----------
if R=='s':
    MAIN_A=[(0,'point_ul','wow'),(2.0,'talk','smile'),(4.3,'point_ul','wow'),(6.0,'talk','smile'),(9.7,'shrug','laugh'),(11.4,'talk','smile'),(16.5,'point_ul','wow'),(20.9,'talk','smile'),(25.7,'up','happy'),(29.1,'point_ul','smile'),(32.0,'point_l','happy'),(33.8,'talk','smile')]
    EXPR_A=[(0,'wow'),(2.0,'explica'),(4.3,'wow'),(6.0,'explica'),(9.7,'risa'),(11.4,'sonrisa'),(16.5,'explica'),(18.5,'wow'),(20.9,'risa'),(22.7,'explica'),(24.1,'risa'),(25.7,'sonrisa'),(29.1,'explica'),(31.1,'wow'),(32.0,'sonrisa'),(33.8,'wow')]
    HOOKX={'b':[(0,'point_ul','wow','wow')],'c':[(0,'point_ul','wow','wow')]}.get(VV[1],[])
else:
    MAIN_A=[(0,'point_ul','wow'),(1.7,'talk','smile'),(4.1,'up','happy'),(6.2,'talk','smile'),(11.4,'talk','smile'),(16.6,'point_ul','wow'),(19.4,'shrug','laugh'),(22.0,'talk','smile'),(24.6,'up','wow'),(26.8,'point_ul','wow'),(30.8,'up','happy'),(34.0,'point_ul','smile'),(37.8,'point_l','happy'),(41.0,'talk','smile')]
    EXPR_A=[(0,'wow'),(1.7,'esceptico'),(4.1,'explica'),(9.4,'esceptico'),(11.4,'sonrisa'),(16.6,'explica'),(19.4,'risa'),(22.0,'explica'),(24.6,'wow'),(26.8,'wow'),(29.3,'explica'),(30.8,'sonrisa'),(34.0,'explica'),(36.2,'wow'),(37.8,'sonrisa'),(41.0,'wow')]
    HOOKX={'b':[(0,'point_ul','wow','esceptico')],'c':[(0,'point_ul','wow','wow')]}.get(VV[1],[])
def to_v(lst,k):
    if VV[1]=='a': return lst
    out=[(h[0],)+tuple(h[1:3] if k=='m' else (h[3],)) for h in HOOKX]
    for t,*r in lst:
        tv=t-OFF
        if tv>=HOOK: out.append((tv,*r))
    return out
MAIN=to_v(MAIN_A,'m'); EXPR=to_v(EXPR_A,'e')
setup(SEGS,MAIN,B+VV+'/rms.npy')
def L(p): return sk(p)
for n in ['csam','hold','gyp','pot','kat','car','lin','f124','s124','lada','mur','pre','dac','sam']: HP.IMG[n]=L(S+n+'.jpg')
HP.FOC.update({'csam':(430,420),'hold':(620,420),'gyp':(640,560),'pot':(780,560),'kat':(700,600),'car':(700,400),'lin':(800,360),'f124':(700,440),'s124':(540,620),'lada':(640,520),'mur':(480,560),'pre':(560,480),'dac':(560,460),'sam':(640,520)})
import PIL.Image as PIM, PIL.ImageFilter as PIF
BLUR={n:img_from_pil(PIM.open(S+n+'.jpg').filter(PIF.GaussianBlur(26))) for n in ['lada','dac']}
FD='/home/claude/v13/src/'
HD={n:L(FD+'hd_'+n+'.png') for n in ['neutro','sonrisa','habla','wow','esceptico','enfadado','risa','explica']}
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
# ---------- piezas ----------
def punch(t,t0): return 1.0+0.10*(1-eo(prog(t,t0,0.35)))   # zoom de golpe en cada cambio
def photo(c,t,t0,n,zoom=1.04,fx=None,fy=None):
    fx0,fy0=HP.FOC[n]; cover(c,HP.IMG[n],fx or fx0,fy or fy0,(zoom+0.03*(t-t0))*punch(t,t0))
def flash(c,t,t0):
    a=1-prog(t,t0,0.12)
    if a>0 and t>=t0: c.drawRect(skia.Rect(0,0,W,PH),P(WHITE,int(170*a)))
def place(c,t,t0,label,fl=None,y=250):
    M.tag(c,label,520,y,prog(t,t0+0.05,0.2),rot=-3,size=74,bg=NAVY,fg=WHITE)
    if fl: flag(c,fl,900,y-10,prog(t,t0+0.15,0.25),w=150)
def big(c,t,t0,s,y=700,bg=RED,col=WHITE,size=120,rot=3,x=430):
    slam(c,s,prog(t,t0,0.18),x=x,y=y,size=size,bg=bg,col=col,rot=rot)
def idcard(c,t,t0,num,t1):
    c.drawRect(skia.Rect(0,0,W,PH),P(NAVY))
    for k in range(-3,8):
        x=k*220+((t*90)%220); q=skia.Path(); q.moveTo(x,0); q.lineTo(x+90,0); q.lineTo(x+90-600,PH); q.lineTo(x-600,PH); q.close(); c.drawPath(q,P((120,160,255),22))
    M.tag(c,'SOY ANDRÉS · PILOTO DE RALLY',540,200,prog(t,t0,0.2),rot=-2,size=58,bg=RED,fg=WHITE)
    a=prog(t,t0+0.9,0.25)
    if a>0:
        c.save(); c.translate(540,470); s=back(a,2); c.scale(s,s); c.rotate(-4)
        r=skia.RRect.MakeRectXY(skia.Rect(-400,-150,400,150),20,20); c.drawRRect(r,P((0,0,0),120,blur=16)); c.drawRRect(r,P((240,232,210))); c.drawRRect(r,P(INK,stroke=8))
        text(c,'EXPEDIENTE',0,-20,'bc9',110,NAVY,align='c'); text(c,f'Nº {num}',0,105,'bc9',120,RED,align='c'); c.restore()
    slam(c,'MISMO COCHE, OTRO NOMBRE',prog(t,t1,0.2),x=440,y=770,size=74,bg=YEL,col=NAVY,rot=2)
def tee(c,t,t0,t1):
    c.drawRect(skia.Rect(0,0,W,PH),P(NAVY))
    slam(c,'LA CAMISETA DE MI EQUIPO',prog(t,t0,0.2),y=300,size=84,col=WHITE)
    slam(c,'ACM MOTORSPORT',prog(t,t1,0.18),y=490,size=140,bg=RED,rot=-3)
    M.tag(c,'acmmotorsport.com',540,690,prog(t,t1+0.2,0.25),rot=2,size=66,bg=WHITE,fg=NAVY)
def tease(c,t,t0,n,num,t1,lab,fl):
    u=prog(t,t1,0.8)
    cover(c,BLUR[n],*HP.FOC[n],1.08); car(c,n,1.08,a=0.5*eo(u))
    c.drawRect(skia.Rect(0,0,W,PH),P((5,12,37),110))
    slam(c,'SÍGUEME',prog(t,t0,0.18),y=240,size=150,bg=RED,rot=-3)
    M.tag(c,f'EXPEDIENTE Nº {num}',540,430,prog(t,t0+0.3,0.25),rot=2,size=70,bg=WHITE,fg=NAVY)
    q=prog(t,t0+0.6,0.3)
    if q>0 and u<=0: text(c,'?',540,760,'bc9',int(300*back(q,2)),YEL,align='c')
    if u>0: slam(c,lab,u,x=430,y=720,size=110,bg=YEL,col=NAVY,rot=-3); flag(c,fl,880,580,u,w=150)
def cta(c,t,t0,l1,l2,bgimgs):
    for i,n in enumerate(bgimgs):
        x0=(i%2)*W/2; y0=(i//2)*PH/3; cover(c,HP.IMG[n],*HP.FOC[n],1.0,rect=(x0,y0,x0+W/2,y0+PH/3))
    c.drawRect(skia.Rect(0,0,W,PH),P((5,12,37),150))
    a=prog(t,t0+0.05,0.3)
    if a>0:
        c.save(); c.translate(540,450); s=back(a,1.8); c.scale(s,s)
        r=skia.RRect.MakeRectXY(skia.Rect(-450,-170,450,170),40,40); c.drawRRect(r,P((0,0,0),100,blur=14)); c.drawRRect(r,P(WHITE)); c.drawRRect(r,P(INK,stroke=6))
        tl=skia.Path(); tl.moveTo(-300,165); tl.lineTo(-360,250); tl.lineTo(-220,165); tl.close(); c.drawPath(tl,P(WHITE))
        text(c,l1,0,-40,'bc9',84,NAVY,align='c'); text(c,l2,0,70,'bc9',70,RED,align='c'); c.restore()
def grid5(c,t,t0,ns,labels):
    c.drawRect(skia.Rect(0,0,W,PH),P(NAVY))
    pos=[(280,330),(800,330),(280,600),(800,600),(280,870)]
    for k,(n,lb) in enumerate(zip(ns,labels)):
        a=prog(t,t0+k*0.28,0.2)
        if a<=0: continue
        s=back(a,2); x,y=pos[k]; c.save(); c.translate(x,y); c.rotate((-3,3)[k%2]); c.scale(s,s)
        c.drawRect(skia.Rect(-210,-125,210,125),P((0,0,0),110,blur=14)); c.drawRect(skia.Rect(-210,-125,210,125),P(WHITE))
        cover(c,HP.IMG[n],*HP.FOC[n],1.0,rect=(-200,-115,200,115)); M.tag(c,lb,0,118,1,rot=-3,size=42,bg=RED,fg=WHITE); c.restore()
# ---------- guion visual ----------
def scene_s(c,t):
    if t<2.04: photo(c,t,0,'sam',1.05); big(c,t,0.15,'+10 NOMBRES',y=300,bg=YEL,col=NAVY,size=150,rot=-3,x=540); return
    if t<4.30: photo(c,t,2.04,'csam'); flash(c,t,2.04); place(c,t,2.04,'COLOMBIA','co'); big(c,t,3.0,'¡CHEVROLET!',y=720); return
    if t<6.05: photo(c,t,4.30,'lin'); flash(c,t,4.30); place(c,t,4.30,'ESPAÑA · JAÉN','es'); return
    if t<7.11: photo(c,t,6.05,'sam',1.15,fx=520,fy=640); flash(c,t,6.05); big(c,t,6.1,'SUZUKI SAMURAI',y=300,bg=NAVY,size=110,rot=-3,x=540); return
    if t<9.70:
        photo(c,t,7.11,'lin',1.35,fx=1000,fy=330); flash(c,t,7.11); place(c,t,7.11,'LINARES · SANTANA')
        if t>=8.82: big(c,t,8.82,'LA DE LOS LAND ROVER',y=720,size=84)
        return
    if t<11.48: photo(c,t,9.70,'hold'); flash(c,t,9.70); place(c,t,9.70,'AUSTRALIA'); big(c,t,10.4,'HOLDEN DROVER',y=720,size=110); return
    if t<16.59: idcard(c,t,11.48,10,15.02); return
    if t<20.94:
        photo(c,t,16.59,'gyp'); flash(c,t,16.59); place(c,t,16.59,'INDIA','in'); big(c,t,17.3,'MARUTI GYPSY',y=660,size=110)
        if t>=18.53: big(c,t,18.53,'¡HASTA 2018!',y=820,bg=YEL,col=NAVY,size=110,rot=-3)
        return
    if t<22.71: photo(c,t,20.94,'pot'); flash(c,t,20.94); place(c,t,20.94,'PAKISTÁN','pk'); big(c,t,21.67,'POTOHAR',y=720); return
    if t<24.10: photo(c,t,22.71,'kat'); flash(c,t,22.71); place(c,t,22.71,'INDONESIA','id'); big(c,t,23.3,'KATANA',y=720); return
    if t<25.73: photo(c,t,24.10,'car'); flash(c,t,24.10); place(c,t,24.10,'TAILANDIA','th'); big(c,t,24.9,'CARIBIAN',y=720); return
    if t<29.12: tee(c,t,25.73,27.92); return
    if t<32.02: tease(c,t,29.12,'lada',11,31.15,'ERA ITALIANO','it'); return
    if t<33.85: cta(c,t,32.02,'Y EN TU PAÍS,','¿CÓMO SE LLAMABA?',['csam','hold','gyp','pot','kat','car']); return
    u=prog(t,33.85,35.35-33.85); car(c,'sam',1.05+0.15*(1-eio(u)))
def scene_f(c,t):
    if t<1.71:
        photo(c,t,0,'lada',1.05); big(c,t,0.1,'EL LADA…',y=280,bg=NAVY,size=140,rot=-3,x=540)
        if t>=0.75: big(c,t,0.75,'¡ERA UN FIAT!',y=720,size=130)
        return
    if t<4.11: photo(c,t,1.71,'s124'); flash(c,t,1.71); place(c,t,1.71,'SEAT 124','es'); big(c,t,2.9,'¡TAMBIÉN!',y=720,bg=YEL,col=NAVY,size=140); return
    if t<6.21: grid5(c,t,4.11,['f124','s124','lada','mur','pre'],['ITALIA','ESPAÑA','URSS','TURQUÍA','INDIA']); big(c,t,4.2,'5 NOMBRES',y=130,bg=RED,size=110,rot=-2,x=540); return
    if t<7.95: photo(c,t,6.21,'f124'); flash(c,t,6.21); place(c,t,6.21,'FIAT 124 · ITALIA','it'); return
    if t<9.47: photo(c,t,7.95,'s124',1.1,fx=640,fy=560); flash(c,t,7.95); place(c,t,7.95,'SEAT 124 · ESPAÑA','es'); return
    if t<11.48: photo(c,t,9.47,'lada'); flash(c,t,9.47); place(c,t,9.47,'LADA · UNIÓN SOVIÉTICA'); return
    if t<16.69: idcard(c,t,11.48,11,15.11); return
    if t<22.05:
        photo(c,t,16.69,'mur'); flash(c,t,16.69); place(c,t,16.69,'TURQUÍA','tr'); big(c,t,17.2,'TOFAS MURAT',y=660,size=110)
        if 18.47<=t<19.39: M.tag(c,'COMO EL SULTÁN MURAD I',480,800,prog(t,18.47,0.2),rot=2,size=56,bg=WHITE,fg=NAVY)
        if t>=19.39: big(c,t,19.39,'SERÇE = GORRIÓN',y=820,bg=YEL,col=NAVY,size=96,rot=-3)
        return
    if t<26.85:
        photo(c,t,22.05,'pre'); flash(c,t,22.05); place(c,t,22.05,'INDIA','in'); big(c,t,22.6,'PREMIER 118NE',y=600,size=100)
        if t>=23.62: M.tag(c,'MOTOR NISSAN',400,740,prog(t,23.62,0.2),rot=-2,size=60,bg=WHITE,fg=NAVY)
        if t>=24.61: big(c,t,24.61,'6 AÑOS DE ESPERA',y=860,bg=YEL,col=NAVY,size=80,rot=3)
        return
    if t<30.81:
        photo(c,t,26.85,'lada',1.15,fx=700,fy=480); flash(c,t,26.85); c.drawRect(skia.Rect(0,0,W,PH),P((5,12,37),90))
        n=int(15_000_000*eo(prog(t,27.0,3.2))); s=f'+{n:,}'.replace(',','.')
        big(c,t,26.9,'SOLO EL LADA',y=240,bg=NAVY,size=110,rot=-3,x=540)
        text(c,s,540,620,'bc9',150,YEL,align='c')
        return
    if t<34.09: tee(c,t,30.81,32.97); return
    if t<37.87: tease(c,t,34.09,'dac',12,36.24,'¡ERA UN DACIA!','ro'); return
    if t<41.08: cta(c,t,37.87,'¿EN TU FAMILIA HUBO','UN 124 O UN LADA?',['f124','s124','lada','mur','pre','dac']); return
    u=prog(t,41.08,42.36-41.08); car(c,'lada',1.05+0.15*(1-eio(u)))
SA_=scene_s if R=='s' else scene_f
def hook(c,t):
    if VV=='sb': photo(c,t,0,'lin',1.05); big(c,t,0.3,'JAPONÉS…',y=300,bg=NAVY,size=140,rot=-3,x=540); big(c,t,1.5,'¡HECHO EN JAÉN!',y=720,size=120); flag(c,'es',880,500,prog(t,1.6,0.25),w=160)
    elif VV=='sc': photo(c,t,0,'csam',1.05); big(c,t,0.1,'EN COLOMBIA…',y=300,bg=NAVY,size=130,rot=-3,x=540); big(c,t,1.3,'¡ERA CHEVROLET!',y=720,size=120); flag(c,'co',880,500,prog(t,0.3,0.25),w=160)
    elif VV=='fb': photo(c,t,0,'lada',1.05); big(c,t,0.4,'EL COCHE DE LA URSS…',y=300,bg=NAVY,size=96,rot=-3,x=540); big(c,t,2.45,'¡ES ITALIANO!',y=720,size=130); flag(c,'it',880,500,prog(t,2.5,0.25),w=160)
    elif VV=='fc': photo(c,t,0,'pre',1.05); place(c,t,0.0,'INDIA','in'); big(c,t,1.2,'6 AÑOS',y=620,bg=YEL,col=NAVY,size=170); big(c,t,1.9,'DE LISTA DE ESPERA',y=800,size=90)
def scene(c,t):
    if VV[1]=='a': SA_(c,t); return
    if t<HOOK: hook(c,t); return
    ta=t+OFF
    if t>DUR-0.35:
        u=prog(t,DUR-0.35,0.35); SA_(c,min(ta,DUR+OFF-0.4)); c.saveLayerAlpha(None,int(255*u)); hook(c,0.0); c.restore(); return
    SA_(c,ta)
HITS={'s':[(0.15,12),(2.04,8),(3.0,12),(4.30,8),(6.05,8),(7.11,6),(8.82,8),(9.70,8),(10.4,10),(11.48,8),(12.4,12),(15.02,8),(16.59,8),(17.3,10),(18.53,12),(20.94,8),(21.67,10),(22.71,8),(23.3,10),(24.10,8),(24.9,10),(27.92,12),(29.12,10),(31.15,12),(32.02,8)],
      'f':[(0.1,10),(0.75,14),(1.71,8),(2.9,12),(4.2,10),(6.21,8),(7.95,8),(9.47,8),(11.48,8),(12.4,12),(15.11,8),(16.69,8),(17.2,10),(19.39,12),(22.05,8),(22.6,10),(24.61,12),(26.85,10),(32.97,12),(34.09,10),(36.24,12),(37.87,8)]}[R]
for t,a in HITS:
    tv=t-OFF
    if VV[1]=='a' or tv>=HOOK: hit(tv,a)
if VV[1]!='a': hit(0.2,10); hit({'sb':1.5,'sc':1.3,'fb':2.45,'fc':1.2}[VV],14)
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
if __name__=='__main__': run('v14'+VV,frame,DUR,sys.argv)
