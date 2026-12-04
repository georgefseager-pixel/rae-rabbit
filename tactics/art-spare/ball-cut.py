from PIL import Image
import numpy as np
from scipy import ndimage
U='/root/.claude/uploads/e7c1bc46-2a52-5a42-9213-f8f3f17d7a50/'
O='/tmp/claude-0/-home-user-rae-rabbit/e7c1bc46-2a52-5a42-9213-f8f3f17d7a50/scratchpad/ball/'
POSES=['', 'axe', 'lance', 'staff', 'bow', 'book', 'hook']
def figures(f):
    im=np.array(Image.open(U+f).convert('RGBA')); a=im[...,3]
    m=a>128; lab,n=ndimage.label(m); sz=ndimage.sum(m,lab,range(1,n+1))
    out=[]
    for i,s in enumerate(sz):
        if s<2000: continue
        comp=ndimage.binary_dilation(lab==i+1,iterations=3)&(a>40)
        ys,xs=np.where(comp); x0,y0,x1,y1=xs.min(),ys.min(),xs.max()+1,ys.max()+1
        fig=im.copy(); fig[~comp,3]=0
        out.append(((y0+y1)/2,(x0+x1)/2,Image.fromarray(fig[y0:y1,x0:x1])))
    return out
def fit(img,kind):
    if kind=='token': W=512; return img.resize((W,round(img.height*W/img.width)),Image.LANCZOS)
    H={'portrait':900,'battle':640}[kind]; return img.resize((round(img.width*H/img.height),H),Image.LANCZOS)
# portraits and tokens: left silver (★), right gold (★★)
for f,kind in [('2b1b1a40-image.png','portrait'),('ce9fe688-image.png','token')]:
    figs=sorted(figures(f),key=lambda t:t[1])
    for (_,_,img),e in zip(figs,['','elite']): fit(img,kind).save(O+f'ball{e}-{kind}.png')
# battle: two rows of seven, sword axe lance staff bow book hook
figs=figures('b3b2f5a1-image.png')
rows=[sorted([t for t in figs if t[0]<440],key=lambda t:t[1]), sorted([t for t in figs if t[0]>=440],key=lambda t:t[1])]
for row,e in zip(rows,['','elite']):
    assert len(row)==7
    for (_,_,img),p in zip(row,POSES): fit(img,'battle').save(O+f'ball{e}{p}-battle.png')
