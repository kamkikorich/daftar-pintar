from pathlib import Path
import subprocess as sp,os,numpy as np,json
from PIL import Image
from io import BytesIO
from pypdf import PdfWriter
from pypdf.generic import DecodedStreamObject,NameObject
os.chdir(Path(__file__).resolve().parent)
def render(f):
 return np.array(Image.open(BytesIO(sp.check_output(['pdftoppm','-singlefile','-png','-r','300',str(f)]))))
def text(f):
 return sp.check_output(['pdftotext','-layout',str(f),'-']).split()
orig=render('../../../Borang_1_Pendaftaran_Majikan.pdf')
log=[]
for f in sorted(Path('../results').glob('*-B1.pdf')):
 dst=Path('Semakan-'+f.name)
 w=PdfWriter(clone_from=str(f));p=w.pages[0];arr=p['/Contents']
 old=arr[1].get_object().get_data()
 head,rest=old[:1400],old[1400:]
 for a,b in [(b'314.52 757.44 Tm',b'314.52 762 Tm'),(b'-47.6117 -6.96 Td',b'-47.6117 -10 Td'),(b'-70.8163 -6.84 Td',b'-70.8163 -10 Td'),(b'312.12 737.4 Tm',b'312.12 732 Tm')]:
  assert head.count(a)==1
  head=head.replace(a,b)
 s=DecodedStreamObject();s.set_data(head+rest);arr[1]=w._add_object(s);w.write(dst)
 a,b=render(f),render(dst)
 assert np.array_equal(a[75:270,780:2010],orig[75:270,780:2010])
 assert text(f)==text(dst)
 d=np.any(a!=b,2);d[75:270,780:2010]=False
 assert not d.any()
 crop=b[75:270,780:2010]
 y=np.where((crop<220).any((1,2)))[0];runs=np.split(y,np.where(np.diff(y)>1)[0]+1)
 gaps=[int(n[0]-m[-1]-1) for m,n in zip(runs,runs[1:])]
 assert len(runs)==4 and min(gaps)>5
 log.append([dst.name,gaps,int(d.sum()),'PASS'])
 if 'sabah' in f.name:Image.fromarray(crop).save('tajuk.png')
assert len(log)==6
print(log)
Path('hasil.json').write_text(json.dumps(log,indent=2))
