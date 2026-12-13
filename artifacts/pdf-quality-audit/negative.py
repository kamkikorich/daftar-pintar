from gate import *
import tempfile
results=[]
def reject(name,fn):
 try:fn()
 except ValueError as err:results.append([name,'PASS',str(err)]);return
 raise RuntimeError('Missed '+name)
path=P('test/B1-full.pdf');b=load('boxes/B1-full-1.json')
a=Image.open('render/B1-original-pop.png').convert('RGB')
out=Image.open('render/B1-full-1-pop.png').convert('RGB')
def patch(rect,color):
 im=out.copy();ImageDraw.Draw(im).rectangle(rect,fill=color);return im
reject('title',lambda:validate(a,patch((1300,105,1308,112),'red'),b,'B1'))
reject('office',lambda:validate(a,patch((230,2880,238,2889),'red'),b,'B1'))
reject('overlap',lambda:validate(a,out,b+[b[0]],'B1'))
reject('data loss',lambda:validate(a,patch(region(*b[0][3:5]),'white'),b,'B1'))
reject('overflow',lambda:project('B1','overflow'))
reject('pagination',lambda:structure('B1',path,[b,b]))
reject('wrong coordinate',lambda:structure('B1',path,[[b[0][:3]+[400,100,7]]+b[1:]]))
reject('unexpected field',lambda:validate(a,out,[['O1']+b[0][1:]]+b[1:],'B1'))
reject('changed value',lambda:structure('B1',path,[[b[0][:2]+['9']+b[0][3:]]+b[1:]]))
with tempfile.TemporaryDirectory() as d:
 for key in ['rotation','geometry','clip']:
  w=PdfWriter(clone_from=str(path));p=w.pages[0]
  if key=='rotation':p.rotate(90)
  elif key=='geometry':p.cropbox.upper_right=(600,775)
  else:
   s=p['/Contents'][2].get_object();s.set_data(s.get_data().replace(b'Q q',b'Q q 0 0 10 10 re W n'))
  tmp=P(d)/'bad.pdf';w.write(tmp)
  reject(key,lambda:structure('B1',tmp,[b]))
dump('reports/negative.json',results);print('PASS',len(results))
