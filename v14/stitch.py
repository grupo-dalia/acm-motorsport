import sys,glob
from PIL import Image
R='/tmp/claude-tool-results/6701bca2-5ae2-5aa3-884a-196a3e52cf4c/'
def f(k): return glob.glob(R+'*'+k+'*')[0]
def stitch(out,W,H,ids,cols=2):
    im=Image.new('RGB',(W,H))
    for n,k in enumerate(ids):
        tx,ty=n%cols,n//cols
        t=Image.open(f(k)).convert('RGB').crop((0,0,760,560))
        im.paste(t,(tx*760,ty*560))
    im.save('/home/claude/v14/src/'+out,quality=95); print(out,im.size)
if __name__=='__main__':
    a=sys.argv; stitch(a[1],int(a[2]),int(a[3]),a[4:])
