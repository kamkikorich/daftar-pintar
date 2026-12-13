from engine import *
from collections import defaultdict
def require(test,reason):
 if not test:raise ValueError(reason)
def digest(x):return hashlib.sha256(json.dumps(x).encode()).hexdigest()
def structure(f,path,pages):
 doc=PdfReader(path);ref=PdfReader(src(f)).pages[0]
 require(len(doc.pages)==len(pages),'pagination')
 for p,expected in zip(doc.pages,pages):
  require(geo(p)==geo(ref),'geometry')
  a=p['/Contents']
  require(len(a)==3 and a[0].get_object().get_data()==b'q\n' and a[1].get_object().get_data()==ref['/Contents'].get_data(),'template stream')
  require(a[2].get_object().get_data()==stream(expected,ref.rotation),'changed content/clip')
  require([str(t.get_object().get('/Rect')) for t in p.get('/Annots',[])]==[str(t.get_object().get('/Rect')) for t in ref.get('/Annots',[])] and p.get('/UserUnit',1)==1,'annotations or scaling')
  require(str(p['/Resources']['/Font']['/AuditMono']['/BaseFont'])=='/Courier' and p['/Resources']['/Font']['/AuditMono']['/Encoding']=='/WinAnsiEncoding','overlay font')
def region(x,y,h=1):
 return (round(x*h-11*h),round(y*h-17*h),round(x*h+11*h),round(y*h+17*h))
def validate(a,b,boxes,f,h=1):
 d=rgbdiff(a,b);mask=Image.new('L',d.size);dr=ImageDraw.Draw(mask)
 seen=defaultdict(set);gray=a.convert('L')
 for k,j,ch,x,y,size in boxes:
  require((f,k) in allowed,'protected zone '+k)
  rect=region(x,y,h)
  require(0<rect[0]<rect[2]<a.width and 0<rect[1]<rect[3]<a.height,'overflow')
  require(gray.crop(rect).getextrema()[0]>232,'printed ink '+str((k,x,y)))
  bb=d.crop(rect).getbbox()
  require(bb and bb[0]>=1 and bb[1]>=1 and bb[2]<22*h and bb[3]<34*h,'missing or clipped '+str((k,ch,x,y,bb)))
  for xx in range(round(x)-11,round(x)+11):
   require(not any(z in seen[xx] for z in range(round(y)-33,round(y)+34)),'overlap')
   seen[xx].add(round(y))
  dr.rectangle((rect[0],rect[1],rect[2]-1,rect[3]-1),fill=255)
 outside=C.subtract(d,mask)
 require(not outside.getbbox(),'outside '+str(outside.getbbox()))
 return mask,d
def evidence(a,b,mask,d,key,boxes):
 save(mask,'masks/'+key+'.png')
 heat=Image.new('RGB',a.size,'white');heat.paste('#b00035',mask=d)
 save(heat,'compare/'+key+'-heat.png')
 side=Image.new('RGB',(a.width*2,a.height));side.paste(a);side.paste(b,(a.width,0))
 save(side,'compare/'+key+'-pair.png')
 marked=b.copy();draw=ImageDraw.Draw(marked)
 for k,i,ch,x,y,s in boxes:draw.rectangle(region(x,y),outline='#d62c2c',width=1)
 save(marked,'boxes/'+key+'.png')
matrix=list(csv.DictReader(open('../../docs/FIELD_VALIDATION_MATRIX.csv',encoding='utf-8-sig')))
allowed={(r['Form_ID'],r['Field_ID']) for r in matrix if r['Proposed_Classification'] not in ['MANUAL_AFTER_PRINT','OFFICIAL_USE_ONLY']}
def run(f):
 pre();ref=json.loads(P('locked.json').read_text())[f];result=[];covered=set()
 require(list(ref)==cases(f),'case inventory')
 for case in cases(f):
  path,pages=generate(f,case)
  require(ref[case]==digest(pages),'unexpected data, field or pagination '+str(path))
  structure(f,path,pages)
  if case.startswith('row'):
   n=int(case[3:]);require(len(pages)==(n+9)//10,'pagination')
   for i,boxes in enumerate(pages):
    ids=''.join(r[2] for r in boxes if r[0]=='A2')
    require(ids==''.join(f'00000000{j:04}' for j in range(i*10+1,min(n,10*i+10)+1)),'ID sequence')
  for i,boxes in enumerate(pages,1):
   for k,*_ in boxes:covered.add(k)
   stem=f'{f}-{case}-{i}'
   dump('boxes/'+stem+'.json',boxes)
   for e in ['pop','mu']:
    key=stem+'-'+e
    a=Image.open('render/'+f+'-original-'+e+'.png').convert('RGB')
    b=render(path,i,e)
    mask,d=validate(a,b,boxes,f)
    save(b,'render/'+key+'.png')
    if case in ['full','row21','address','special','long','sabah','local','oral','other','mark','reg'] and i==1:
     evidence(a,b,mask,d,key,boxes)
    result.append([stem,e,len(boxes),count(d),0,'PASS'])
    if case in ['full','row21','long','address','reg','special','sabah','local','oral','other','mark'] and i==1:
     aa=render(src(f),1,e,600);bb=render(path,i,e,600)
     validate(aa,bb,boxes,f,2)
     if case in ('full','row21'):
      for label,box in critical[f].items():
       rect=tuple(round(v*8.25) for v in box)
       save(bb.crop(rect),'crops/'+key+'-'+label+'-600.png')
       save(aa.crop(rect),'crops/'+f+'-'+e+'-'+label+'-original600.png')
     result.append([stem+'-600',e,len(boxes),count(rgbdiff(aa,bb)),0,'PASS'])
     del aa,bb
 try:project(f,'overflow')
 except ValueError:pass
 else:raise ValueError('silent overflow')
 require(covered=={k for form,k in allowed if form==f},str((f,covered^{k for form,k in allowed if form==f})))
 dump('reports/'+f+'-qa.json',result)
 print(f,len(result),'PASS')
critical={'B1':{'head':(180,18,495,65),'fax':(130,389,550,412)},'S1':{'selection':(80,466,540,530)},'ID':{'declaration':(40,540,335,620)},'PA':{'date':(310,380,570,413)},'DOM':{'waris':(125,593,583,656)},'B2':{'row':(76,380,628,437)},'S2':{'row':(76,380,628,437)}}
if __name__=='__main__':
 for f in sys.argv[1:] or files:run(f)
