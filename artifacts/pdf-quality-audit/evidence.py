from common import *
import zipfile
for f in files:
 a=Image.open(f'render/{f}-original-pop.png');b=Image.open(f'render/{f}-full-1-pop.png')
 for img in [a,b]:img.thumbnail((700,700))
 c=Image.new('RGB',(a.width*2+10,a.height),'#dee2e6');c.paste(a);c.paste(b,(a.width+10,0))
 save(c,f'compare/{f}-review.png')
for e in ('pop','mu'):
 a=Image.open(f'render/B1-original-{e}.png')
 b=Image.open(f'historical/Semakan-sabah-B1-1-{e}.png')
 crop=(780,70,2010,270)
 d=rgbdiff(a.crop(crop),b.crop(crop))
 save(d,'compare/rejected-title-'+e+'.png')
with zipfile.ZipFile('Sampel-7.zip','w',zipfile.ZIP_DEFLATED) as z:
 for f in files:z.write('test/'+f+'-full.pdf',f+'-full.pdf')
for folder in ['original','test','render','historical','masks','compare','boxes','crops','reports']:
 print(folder,len(list(P(folder).glob('*'))))
