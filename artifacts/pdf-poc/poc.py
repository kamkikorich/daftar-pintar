"""Offline synthetic PDF regression. Run with Python 3, pypdf 6, numpy, Pillow, Poppler."""
from pathlib import Path
import subprocess as sp, json, hashlib, tempfile, os
from pypdf import PdfReader,PdfWriter
from pypdf.generic import NameObject as N,ArrayObject,DictionaryObject,DecodedStreamObject
import numpy as np
from PIL import Image
here=Path(__file__).resolve().parent
root=here.parents[1]
out=here/'results'
out.mkdir(exist_ok=True)
sources={k:next(root.glob(p)) for k,p in [('B1','Borang_1_*.pdf'),('S1','Borang_SIP_1*.pdf'),('B2','Borang_2_*.pdf')]}
def verify():
 for l in (here/'original.sha256').read_text().splitlines():
  h,f=l.split('  ',1)
  assert hashlib.sha256((root/f).read_bytes()).hexdigest()==h
verify()
def render(path,i=1):
 with tempfile.TemporaryDirectory() as d:
  sp.run(['pdftoppm','-singlefile','-f',str(i),'-r','300','-png',str(path),d+'/p'],check=True)
  return np.asarray(Image.open(d+'/p.png').convert('RGB'))
base={k:render(p) for k,p in sources.items()}
for f,a in base.items():Image.fromarray(a).save(out/(f+'-original.png'))
def fields(f,m,workers):
 boxes=[]
 def put(x,y,w,h,v,size=8):
  if not v or v==' ':return
  if not v.isascii() or not v.isprintable() or len(v)*size*2.5>w-4:raise ValueError('width')
  boxes.append((round(x),round(y),round(x+w),round(y+h),v,size))
 def grid(x,y,step,h,n,v,rows=1,skip=()):
  if not v:return
  cells=[(x+j*step,y+i*h) for i in range(rows) for j in range(n) if j not in skip]
  if len(v)>len(cells):raise ValueError('capacity')
  for (xx,yy),ch in zip(cells,v):put(xx+9,yy+8,step-18,h-16,ch)
 if f!='B2':
  b=f=='B1'
  grid(1423,397,46.4,56,20,m['reg'])
  grid(566,644,54.55,54,25,m['name'],2)
  grid(169,836,56.55,57,38,m['address'],1)
  if len(m['extra'])!=2:raise ValueError('address lines')
  for j in [1,2]:
   grid(169,[0,893,950][j],56.55,57,38,m['extra'][j-1])
  grid(582,1540,56.65,53,14,m['phone'],skip=(3,))
  if m['kind']=='company':put(398,1820 if b else 1990,44,43,'X')
  if m['kind']=='sabah':
   put(1150 if b else 1207,1815 if b else 1955,42,41,'X')
   put(1213 if b else 1207,1940 if b else 2069,43,41,'X')
 else:
  grid(2067,310,55.8,56,20,m['code'])
  put(500,2144,1400,48,m['name'],7)
  for i,w in enumerate(workers):
   y=[708,816,925,1034,1142,1250,1358,1466,1574,1682][i]
   grid(328,y,54.6,54,14,w['id'])
   grid(656,y+54,54.5,54,8,w['dob'])
   put(1104,y+11,730,83,w['name'])
   put(1855,y+10,120,85,w['gender'])
   grid(2120,y,54.5,54,8,w['start'])
   put(2565,y+10,320,85,'UJIAN')
 return boxes
def add(writer,f,boxes):
 p=writer.add_page(PdfReader(sources[f]).pages[0])
 font=DictionaryObject({N('/Type'):N('/Font'),N('/Subtype'):N('/Type1'),N('/BaseFont'):N('/Courier')})
 p['/Resources']['/Font'][N('/TestMono')]=writer._add_object(font)
 def stream(data):
  s=DecodedStreamObject();s.set_data(data.encode('ascii'));return writer._add_object(s)
 old=p.raw_get('/Contents')
 cmd=['Q q 0 g']
 for x,y,r,b,val,size in boxes:
  u=(x+r)*.12-len(val)*size*.3
  v=(y+b)*.12+size*.29
  matrix=f'0 1 -1 0 {v} {u}' if p.rotation==90 else f'1 0 0 1 {u} {792-v}'
  cmd.append(f'BT /TestMono {size} Tf {matrix} Tm <{val.encode().hex()}> Tj ET')
 cmd.append('Q')
 p[N('/Contents')]=ArrayObject([stream('q\n'),*(old.get_object() if isinstance(old.get_object(),ArrayObject) else [old]),stream('\n'+'\n'.join(cmd))])
def check(path,f,i,boxes):
 p=PdfReader(path).pages[i-1];src=PdfReader(sources[f]).pages[0]
 geometry=(p.rotation==src.rotation and p.mediabox==src.mediabox and p.cropbox==src.cropbox)
 a=base[f];b=render(path,i)
 diff=np.any(a!=b,axis=2);mask=np.zeros_like(diff)
 errors=[]
 for x,y,r,t,v,size in boxes:
  d=diff[y:t,x:r]
  if mask[y:t,x:r].any() or not d.any() or d[[0,-1]].any() or d[:,[0,-1]].any() or (a[y:t,x:r]<230).any():errors.append([x,y])
  mask[y:t,x:r]=1
 outside=int((diff & ~mask).sum())
 if path.stem in ('panjang-B1','panjang-S1','pekerja21-B2') and i==1:
  Image.fromarray(b).save(path.with_suffix('.png'))
  vis=np.full_like(a,255);vis[diff]=[0,110,160];vis[diff&~mask]=[255,0,0]
  Image.fromarray(vis).save(out/(path.stem+'-diff.png'))
 return dict(file=path.name,page=i,geometry=geometry,regions=len(boxes),changed=int(diff.sum()),outside=outside,errors=errors,status='PASS' if geometry and not outside and not errors else 'FAIL')
def fixture(kind,n):
 m=dict(kind=kind,name='ENTITI UJIAN',reg='TEST000001',phone='0001234567',address='BLOK UJIAN',extra=['',''],code='TESTCODE01')
 if kind=='sabah':m.update(reg='SABTEST001',name='LESEN UJIAN SABAH')
 if kind=='individual':m.update(reg='000000000001',name='INDIVIDU UJIAN')
 if kind=='company':m.update(name='CONTOH UJIAN SDN BHD')
 if kind=='nocode':m.update(code='')
 if kind=='blank':m.update(phone='',address='',code='',reg='')
 if kind=='panjang':m.update(name='PERUSAHAAN SIMULASI UJIAN KOTAK AKSARA PANJANG ABC',address='BANGUNAN SIMULASI PUSAT UJIAN CONTOH',extra=['TINGKAT PALING ATAS BLOK PERCUBAAN','JALAN REKAAN ZON UJIAN SABAH'])
 return m,[dict(id=f'00000000{i:04}',name=f'PEKERJA UJIAN {i:02}',dob='01011990',start='01012026',gender='P' if i%2 else 'L') for i in range(1,n+1)]
baseline=json.loads((here/'baseline.json').read_text())
report=[];maps={};checks=[]
# Mutation must update all three projections without stale values.
m,w=fixture('company',1)
before={f:fields(f,m,w) for f in sources}
m['name']='UJIAN BARU'
for f in sources:
 assert before[f]!=fields(f,m,w)
 checks.append([f,'master-name-update','PASS'])

for kind,n in [('sabah',1),('individual',1),('company',1),('nocode',1),('panjang',1),('blank',1),('pekerja1',1),('pekerja10',10),('pekerja11',11),('pekerja21',21)]:
 m,workers=fixture(kind,n)
 for f in sources:
  if kind.startswith('pekerja') and f!='B2':continue
  file=out/f'{kind}-{f}.pdf'
  writer=PdfWriter();pages=[]
  for j in range(0,n if f=='B2' else 1,10):
   boxes=fields(f,m,workers[j:j+10]);pages.append(boxes);add(writer,f,boxes)
  writer.write(file)
  pdf=PdfReader(file)
  assert len(pdf.pages)==((n+9)//10 if f=='B2' else 1)
  if f=='B2':
   txt=sp.check_output(['pdftotext','-layout',str(file),'-']).decode()
   assert all(txt.count(w['name'])==1 for w in workers)
  if not m['code'] and f=='B2':
   assert all(not any(y<400 for x,y,*rest in page) for page in pages)
   checks.append([file.name,'PASS','Peringatan: kod majikan belum tersedia.'])
  maps[file.name]=pages
  for i,bb in enumerate(pages,1):
   expected=baseline[file.name][i-1]
   assert [list(b) for b in bb]==expected
   res=check(file,f,i,expected);report.append(res)
   if res['status']=='FAIL':print(file.name,i,res['outside'],res['errors'][:6],flush=True)
for key in ['name','address','reg']:
 m,w=fixture('blank',1);m[key]='X'*150
 for f in ['B1','S1']:
  try:fields(f,m,w)
  except ValueError:
   checks.append([f,key+' overflow','PASS']);continue
  raise AssertionError(key)
verify()
(out/'checks.json').write_text(json.dumps(checks,indent=2))
(out/'regions.json').write_text(json.dumps(maps))
(out/'report.json').write_text(json.dumps(report,indent=2))
print(len(report),sum(r['status']=='PASS' for r in report))
assert all(r['status']=='PASS' for r in report)
