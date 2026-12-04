from PIL import Image
import numpy as np, glob, sys
from scipy import ndimage
def hsl(x):
    r,g,b=[x[...,i]/255 for i in range(3)]; mx=np.max(x[...,:3],-1)/255; mn=np.min(x[...,:3],-1)/255; l=(mx+mn)/2; d=mx-mn
    s=np.where(d==0,0,d/np.where(l>.5,2-mx-mn,mx+mn+1e-9))
    h=np.where(mx==r,((g-b)/(d+1e-9))%6,np.where(mx==g,(b-r)/(d+1e-9)+2,(r-g)/(d+1e-9)+4))*60
    return h%360,s,l
P=dict(h0=17,h1=28.5,s0=.18,l0=.42,min=300,thick=5)
def furmask(f):
    x=np.array(Image.open(f).convert('RGBA')).astype(float); h,s,l=hsl(x); a=x[...,3]>40
    cand=a&(h>=P['h0'])&(h<=P['h1'])&(s>P['s0'])&(l>P['l0'])
    sm=ndimage.uniform_filter(cand.astype(float),5)>.5
    sm=ndimage.binary_opening(sm,iterations=2)
    # thin things (shafts, bowstrings, handles) have no pixel far from their edge: grow the fur back only from thick areas
    dt=ndimage.distance_transform_edt(sm); sm=ndimage.binary_dilation(dt>P['thick'],iterations=P['thick']+1)&sm
    lab,n=ndimage.label(sm); sz=ndimage.sum(sm,lab,range(1,n+1))
    if 'token' in f: P2=max(sz)*.08
    else: P2=P['min']
    big=np.isin(lab,[i+1 for i,v in enumerate(sz) if v>P2])
    fur=ndimage.binary_closing(ndimage.binary_dilation(big,iterations=2)&(cand|big),iterations=2)&a&~(ndimage.binary_dilation(~ndimage.binary_dilation(big,iterations=3)))
    holes=ndimage.binary_fill_holes(fur)&~fur; hl,hn=ndimage.label(holes); hs=ndimage.sum(holes,hl,range(1,hn+1))
    small=np.isin(hl,[i+1 for i,v in enumerate(hs) if v<80]); fur|=small&(h>=12)&(h<=32)&(l>.3)
    for (x0,y0,x1,y1) in ERASE.get(f.split('/')[-1],[]): fur[y0:y1,x0:x1]=False
    if 'battle' in f:   # in the battle poses, fur comes in big pieces (head, ears, paws): small ones are shirt fronts, handles and blades
        lab,n=ndimage.label(fur); sz=ndimage.sum(fur,lab,range(1,n+1)); fur&=np.isin(lab,[i+1 for i,v in enumerate(sz) if v>=1000])
    if f.endswith('galaelite-battle.png'):   # the gold sword blade runs diagonally past the cheek: erase right of its left edge
        yy,xx=np.mgrid[0:fur.shape[0],0:fur.shape[1]]; fur&=~((yy>=250)&(yy<372)&(xx>359-(yy-250)*.75))
    return x,fur
# hand fixes (pixel boxes on the 640-high battle art): bow limbs, the gold sword and axe blades, shirt-front specks
ERASE={'galabow-battle.png':[(285,400,340,485),(195,338,218,378)],
       'galaelitebow-battle.png':[(300,400,345,485)], 'galahook-battle.png':[(193,353,243,404)],
       'galaelite-battle.png':[(350,190,405,250)],
       'gala-portrait.png':[(295,410,372,492)], 'galaelite-portrait.png':[(295,410,372,492)],
       'galaeliteaxe-battle.png':[(280,252,392,432),(255,285,285,345)]}
if __name__=='__main__':
    out=[]
    for f in sorted(glob.glob('gala*-*.png')):
        if 'skin' in f: continue
        x,fur=furmask(f); v=x[...,:3].copy(); v[fur]=v[fur]*.35+np.array([255,0,255])*.65
        bg=np.zeros_like(v)+[30,120,60]; al=x[...,3:]/255; v=v*al+bg*(1-al)
        o=Image.fromarray(v.astype(np.uint8)); out.append(o.resize((round(o.width*300/o.height),300)))
    W=sum(o.width for o in out[:9]); s=Image.new('RGB',(max(W,sum(o.width for o in out[9:])),600)); xx=0
    for o in out[:9]: s.paste(o,(xx,0)); xx+=o.width
    xx=0
    for o in out[9:]: s.paste(o,(xx,300)); xx+=o.width
    s.save('../gala_mask.png')
