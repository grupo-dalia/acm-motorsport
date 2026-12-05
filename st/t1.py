from lib import *
surf=skia.Surface(W,H); c=surf.getCanvas(); c.drawImage(make_paper(),0,0)
for i,(p,f) in enumerate([('idle','smile'),('talk','smile'),('point_ul','smile'),('shrug','awk'),('up','wow'),('thumb','happy'),('mouth','awk'),('hips','smug'),('cross','smug'),('jump','laugh')]):
    stick(c,150+(i%5)*200,800+(i//5)*700,420,POSES[p],face=f,talk=0.5 if i==1 else 0,blush=1 if f=='awk' else 0,sweat=0.5 if p=='mouth' else 0,girl=(i==4),helmet=(i==4))
Image.fromarray(surf.makeImageSnapshot().toarray(colorType=skia.kRGBA_8888_ColorType)).convert('RGB').save('/tmp/st.jpg',quality=85)
