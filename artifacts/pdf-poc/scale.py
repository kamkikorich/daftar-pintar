"""Digital paper simulation only. Centered, zero printer margins."""
from PIL import Image,ImageChops
from pathlib import Path
import csv
out=Path(__file__).resolve().parent/'results'
with (out/'scale.csv').open('w',newline='') as h:
 c=csv.writer(h);c.writerow(['file','paper','mode','percent','image_width','image_height','ink_clipped','content_fit'])
 for stem in ['panjang-B1','panjang-S1','pekerja21-B2']:
  im=Image.open(out/(stem+'.png')).convert('L')
  for paper in ['Letter','A4']:
   w,h=im.size if paper=='Letter' else ((2480,3508) if im.width<im.height else (3508,2480))
   for mode,s in [('actual',1),('fit',min(w/im.width,h/im.height)),('95%',.95)]:
    img=im.resize((round(im.width*s),round(im.height*s)))
    x=(w-img.width)//2;y=(h-img.height)//2
    l,t,r,b=ImageChops.invert(img).getbbox()
    clip=x+l<0 or t+y<0 or x+r>w or y+b>h
    c.writerow([stem,paper,mode,round(100*s,3),*img.size,clip,'FAIL' if clip else 'PASS'])
