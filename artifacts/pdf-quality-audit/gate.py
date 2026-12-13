from verify import *
def load(p):return json.loads(P(p).read_text())
def value(b,k):return ''.join(t[2] for t in b if t[0]==k)
def inspect_page(pg,coords):
 traces=[t for t in pg.get_texttrace() if t['font']=='Courier']
 glyphs=[c for t in traces for c in t['chars']]
 require(len(coords)==len(glyphs),'extra or missing glyph')
 for (k,idx,v,x,y,s),(code,g,point,rect) in zip(coords,glyphs):
  a,b=mu.Point(point)*pg.rotation_matrix
  require(chr(code)==v and g>0 and abs(a-x*.24+.3*s)<.01 and abs(b-y*.24-.29*s)<.01,'wrong codepoint or position '+str((pg.parent.name,k,v,code,g,a,b,x*.24-.3*s,y*.24+.29*s)))
def main():
 pre();locked=load('locked.json')
 rows=[];stats={};allvalues={};prints=[]
 for f in files:
  coverage=defaultdict(list)
  hist=load(f'reports/{f}-history.json')
  for name,e,i,ok,change,bbox in hist:
   require(ok and ((change>0 and bbox[3]<270) if name.startswith('Semakan-') else change==0),'historic '+name)
  q=load(f'reports/{f}-qa.json')
  for key,e,qty,ink,out,status in q:
   require(not out and status=='PASS','regression')
  stats[f]=[len(cases(f)),sum(r[1]=='pop' and not r[0].endswith('-600') for r in q),sum(r[1]=='pop' and r[0].endswith('-600') for r in q)]
  for case in cases(f):
   path=P('test',f+'-'+case+'.pdf')
   with mu.open(path) as doc:
    coords=[load(f'boxes/{f}-{case}-{i+1}.json') for i in range(len(doc))]
    require(digest(coords)==locked[f][case],'frozen map')
    structure(f,path,coords)
    for i,(pg,b) in enumerate(zip(doc,coords)):
     inspect_page(pg,b)
     for e in ('pop','mu'):
      key=f'{f}-{case}-{i+1}'
      require(any(t[:3]==[key,e,len(b)] for t in q),'missing test')
     for k in set(t[0] for t in b):coverage[k].append(case)
     if f in ('B2','S2') and case.startswith('row'):
      ids=value(b,'A2');seq=list(range(i*10+1,min(int(case[3:]),10*(i+1))+1))
      require(ids==''.join(f'00000000{j:04}' for j in seq),'wrong ID')
      require(value(b,'A3')=='01011990'*len(seq) and value(b,'A7')=='01012026'*len(seq),'dates')
      require(value(b,'A4')==''.join(f'PEKERJAUJIAN{j:02}' for j in seq),'worker name')
    allvalues[f,case]=coords[0]
  for row in matrix:
   if row['Form_ID']!=f:continue
   k=row['Field_ID'];hit=coverage[k]
   require(bool(hit)==((f,k) in allowed),'coverage '+f+k)
   rows.append([f,k,row['Field_Label'],'overlay' if hit else 'protected',' '.join(sorted(set(hit))),'PASS'])
  for e in ('pop','mu'):
   im=Image.open(f'render/{f}-full-1-{e}.png').convert('L')
   l,t,r,b=C.invert(im).getbbox()
   for paper in ('Letter','A4'):
    W,H=(im.size if paper=='Letter' else ((2480,3508) if im.width<im.height else (3508,2480)))
    for mode,s in [('actual',1),('fit',min(W/im.width,H/im.height))]:
     dx=(W-s*im.width)/2;dy=(H-s*im.height)/2
     margin=min(dx+s*l,dy+s*t,W-dx-s*r,H-dy-s*b)
     prints.append([f,e,paper,mode,s,round(margin,2),'PASS' if margin>=0 else 'FAIL'])
 for c in set.intersection(*(set(cases(f)) for f in files)):
  for keys in [{'B1':'A1','S1':'A1','B2':'B4','S2':'B4','PA':'B2','DOM':'B3','ID':'A4'}, {'B1':'H1','S1':'H1'}, {'B2':'H1','S2':'H1','PA':'B1','DOM':'B1','ID':'A2'}]:
   if c!='minimum':require(len({value(allvalues[f,c],k) for f,k in keys.items()})==1,'inconsistent '+c)
 for name,header,data in [('fields','form,id,label,test,cases,status',rows),('print','form,engine,paper,mode,ratio,margin_px,status',prints)]:
  with open('reports/'+name+'.csv','w',newline='',encoding='utf-8-sig') as h:
   w=csv.writer(h);w.writerow(header.split(','));w.writerows(data)
 require(len(rows)==189,'missing fields')
 dump('reports/summary.json',stats);print(stats,len(rows),len(allowed),sum(r[-1]=='FAIL' for r in prints))
 for e,dpi,p,changed,*_ in load('reports/title.json'):
  require((changed>0)==p.startswith('Semakan-'),'title drift')
 if any(any(t[3]) for t in load('reports/ink.json') if t[1]>=300):
  print('FAIL B1 original ink collision. NO-GO');sys.exit(2)
 print('NOT VERIFIED: owner review and physical print');sys.exit(3)
if __name__=='__main__':main()
