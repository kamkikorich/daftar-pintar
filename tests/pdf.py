from pathlib import Path
import sys
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'artifacts/pdf-quality-audit'))
from gate import *
pre()
d=root/'artifacts/web'
def test(path,f,pages,hi):
 structure(f,path,pages)
 doc=mu.open(path)
 for i,boxes in enumerate(pages):
  inspect_page(doc[i],boxes)
  for e in ['pop','mu']:
   for h in ([1,2] if hi else [1]):
    a=render(src(f),1,e,300*h);b=render(path,i+1,e,300*h)
    mask,diff=validate(a,b,boxes,f,h)
    if hi and h==1 and e=='pop':
     b.thumbnail((700,700));save(b,artifact(f+'.png'))
    results.append([path.name,i+1,e,300*h,len(boxes),count(diff),0,'PASS'])
    del a,b
browser=sys.argv[1] if len(sys.argv)>1 else ''
def artifact(name):
 return d/'browser'/(browser+'-'+name) if browser else d/name
results=[]
for job in load(d/'expected.json'):
 f=job['f'];pages=[[[k,i,ch,x,y,7] for i,(k,ch,x,y) in enumerate(row)] for row in job['pages']]
 test(artifact(f+'.pdf'),f,pages,True)
 print(f,'PASS',flush=True)
for f in ['B2','S2']:
 for n in [1,10,11,20,21]:
  pages=[[b for b in project(f,'row'+str(n),j,min(10,n-j)) if b[0] in (('A2','A3','A4','A5','A7','A8') if browser else ('A2','A3','A4','A7'))] for j in range(0,n,10)]
  if browser:
   for page in pages:
    for b in page:
     if b[0]=='A5':b[2]='P'
  test(artifact(f+'-'+str(n)+'.pdf'),f,pages,False)
dump(artifact('visual.json'),results)
print(len(results),'PASS')
