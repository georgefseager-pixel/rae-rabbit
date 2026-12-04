from PIL import Image
import numpy as np, glob
from scipy import ndimage
def hsl(x):
    r,g,b=[x[...,i]/255 for i in range(3)]; mx=np.max(x[...,:3],-1)/255; mn=np.min(x[...,:3],-1)/255; l=(mx+mn)/2; d=mx-mn
    s=np.where(d==0,0,d/np.where(l>.5,2-mx-mn,mx+mn+1e-9))
    h=np.where(mx==r,((g-b)/(d+1e-9))%6,np.where(mx==g,(b-r)/(d+1e-9)+2,(r-g)/(d+1e-9)+4))*60
    return h%360,s,l
# the green felt skin: hue 50–110 (gold suits are about 35–45, silver has no hue)
def skinmask(f):
    x=np.array(Image.open(f).convert('RGBA')).astype(float); h,s,l=hsl(x); a=x[...,3]>40
    cand=a&(h>=52)&(h<=115)&(s>.12)&(l>.2)
    sm=ndimage.binary_opening(ndimage.uniform_filter(cand.astype(float),3)>.5,iterations=1)
    lab,n=ndimage.label(sm); sz=ndimage.sum(sm,lab,range(1,n+1))
    big=np.isin(lab,[i+1 for i,v in enumerate(sz) if v>400])
    skin=ndimage.binary_closing(ndimage.binary_dilation(big,iterations=1)&(cand|big),iterations=2)&a
    holes=ndimage.binary_fill_holes(skin)&~skin; hl,hn=ndimage.label(holes); hs=ndimage.sum(holes,hl,range(1,hn+1))
    skin|=np.isin(hl,[i+1 for i,v in enumerate(hs) if v<150])
    return x,skin
if __name__=='__main__':
    out=[]
    for f in sorted(glob.glob('ball*-*.png')):
        x,sk=skinmask(f); v=x[...,:3].copy(); v[sk]=v[sk]*.35+np.array([255,0,255])*.65
        bg=np.zeros_like(v)+[30,30,120]; al=x[...,3:]/255; v=v*al+bg*(1-al)
        o=Image.fromarray(v.astype(np.uint8)); out.append(o.resize((round(o.width*420/o.height),420)))
    rows=[out[:9],out[9:]]
    s=Image.new('RGB',(max(sum(o.width for o in r) for r in rows),840))
    for k,r in enumerate(rows):
        xx=0
        for o in r: s.paste(o,(xx,420*k)); xx+=o.width
    s.save('../ball_mask.png')
