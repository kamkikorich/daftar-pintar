from common import *
pre()
prior=json.loads(P('../pdf-poc/baseline.json').read_text())
def investigate(f):
 path=src(f);pg=PdfReader(path).pages[0]
 w=PdfWriter(clone_from=str(path));w.write('test/'+f+'-reload.pdf')
 data=pg.get_contents().get_data()
 with mu.open(path) as doc:
  page=doc[0];fonts=page.get_fonts()
  dump('reports/'+f+'-source.json',dict(geometry=geo(pg),fonts=[(font,len(doc.extract_font(font[0])[3])) for font in fonts],resources=str(pg['/Resources'].get('/ExtGState')),streams=page.get_contents(),matrix=str(page.transformation_matrix),rotation=str(page.rotation_matrix),traces=[{k:v for k,v in t.items() if k!='chars'} for t in page.get_texttrace()]))
 P('reports/'+f+'.stream').write_bytes(data)
 results=[]
 for e in ['pop','mu']:
  a=render(path,1,e);save(a,'render/'+f+'-original-'+e+'.png')
  for p in [P('test/'+f+'-reload.pdf'),*P('../pdf-poc/results').glob('*-'+f+'.pdf'),*P('../pdf-poc/semakan-tajuk').glob('*-'+f+'.pdf')]:
   name=p.stem;old=p.name.replace('Semakan-','')
   for i,pg2 in enumerate(PdfReader(p).pages,1):
    b=render(p,i,e);save(b,f'historical/{name}-{i}-{e}.png')
    d=rgbdiff(a,b);mask=Image.new('L',a.size);dr=ImageDraw.Draw(mask)
    if old in prior:
     for x,y,r,t,*_ in prior[old][i-1]:dr.rectangle((x,y,r-1,t-1),fill=255)
    outside=C.subtract(d,mask)
    results.append([name,e,i,geo(pg2)==geo(pg),count(outside),outside.getbbox()])
 dump('reports/'+f+'-history.json',results)
if __name__=='__main__':
 from concurrent.futures import ThreadPoolExecutor as ProcessPoolExecutor
 with ProcessPoolExecutor(1) as pool:list(pool.map(investigate,files))
