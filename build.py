"""Compile the audited Python field layout to offline, fixed browser slot tables."""
from pathlib import Path as P
import json,hashlib,base64,csv,sys,inspect,ast,os
from PIL import Image
root=P(__file__).resolve().parent
os.chdir(root)
sys.path.insert(0,str(root/'artifacts/pdf-quality-audit'))
from engine import project,files,pre
pre()
os.chdir(root)
# Use the same source for all coordinates. Replace only the synthetic value sink.
tree=ast.parse(inspect.getsource(project))
rec=next(t for t in ast.walk(tree) if isinstance(t,ast.FunctionDef) and t.name=='field')
rec.body=ast.parse('boxes.append((k,x,y,step,cols,dy,rows,skip,size))').body
ns={};exec(compile(tree,'engine.project','exec'),ns)
def capture(f,c):
 out={}
 for key,x,y,step,n,dy,rows,skip,s in ns['project'](f,c,0,10):
  slots=out.setdefault(key,[])
  if f in ['B2','S2'] and key[0]=='A':slots.append([]);slots=slots[-1]
  linear=not step
  if not step:
   limits={'B1':{'A7':27,'A8':29,'A8.2':27},'S1':{'A7':30,'A8':29,'A8.2':27},'B2':{'A1':5,'B8':23,'A4':28,'A6':3,'A8':11,'B4':55},'ID':{'C2':16,'C3':14,'B4':57},'PA':{'A2':26,'A4':20,'A6':25,'A8':22,'A13':28,'B5':32,'C4':13,'C3':25,'D2':36},'DOM':{'A2':27,'A4':27,'A6':68,'A9':68,'A11':14,'A13':26,'A18s':26,'B4':14,'B5':15,'B8':17,'C4':17,'C2':68,'D2':35}}
   single=key in ['T1','A8.1','A9'] or (f,key) in [('ID','A3'),('DOM','A5'),('DOM','A18'),('DOM','A10'),('PA','A14'),('PA','A7')] or f in ('B2','S2') and key=='A5' or f=='PA' and key.startswith(('A3','A5')) or f=='DOM' and key.startswith(('A3','A12','A14','A15','A16'))
   if f=='DOM' and key=='A9':single=False
   n=1 if single else limits.get('B2' if f=='S2' else f,{}).get(key,26)
   if f in ('B1','S1') and key=='A9':n=1
   step=s*.81
  for row in range(rows):
   for j in range(n):
    if j not in skip:slots.append([round((x+(j*s*.81 if linear else j*step))*4.125,2),round((y+row*dy)*4.125,2)])
 return out
data={}
matrix=list(csv.DictReader(open('docs/FIELD_VALIDATION_MATRIX.csv',encoding='utf-8-sig')))
for f,file in files.items():
 raw=P(file).read_bytes()
 layout=capture(f,'full')
 for c in (['sabah','other'] if f in ('B1','S1') else ['oral','local'] if f=='DOM' else ['mark'] if f in ('B2','S2') else []):
  for k,v in capture(f,c).items():
   if layout.get(k)!=v:layout[k+'_'+c if k in layout else k]=v
 allowed={r['Field_ID'] for r in matrix if r['Form_ID']==f and r['Proposed_Classification'] not in ('OFFICIAL_USE_ONLY','MANUAL_AFTER_PRINT')}
 assert {k.split('_')[0] for k in layout}==allowed
 data[f]=dict(hash=hashlib.sha256(raw).hexdigest(),pdf=base64.b64encode(raw).decode(),layout=layout,stars=[r['Field_ID'] for r in matrix if r['Form_ID']==f and r['Printed_Required_Marker']=='*'])
P('web/layout.json').write_text(json.dumps({f:o['layout'] for f,o in data.items()}))
if not P('web/app.js').exists():quit()
web=P('web')
js='const templates='+json.dumps(data)+';\n'+(web/'vendor/bundle.js').read_text()+'\n;'+(web/'pdf.js').read_text()+'\n'+(web/'app.js').read_text()
js=js.replace('</script','<\\/script')
html=(web/'index.html').read_text().replace('/*CSS*/',(web/'style.css').read_text()).replace('/*JS*/',js)
P('Daftar-Pintar.html').write_text(html)
