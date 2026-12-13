from common import *
pre()
stages=[src('B1'),P('test/B1-reload.pdf'),P('test/B1-empty.pdf'),P('test/B1-full.pdf'),P('../pdf-poc/results/sabah-B1.pdf'),P('../pdf-poc/semakan-tajuk/Semakan-sabah-B1.pdf')]
r=[]
for e in ['pop','mu']:
 for dpi in [72,96,150,300,600]:
  box=[int(x*dpi/72) for x in [185,18,485,65]]
  for j,p in enumerate(stages):
   im=render(p,1,e,dpi,box)
   if not j:
    a=im;strip=Image.new('RGB',(im.width,im.height*6),'white')
   strip.paste(im,(0,j*im.height))
   vals=np.array(im.convert('L'))
   runs=[]
   for threshold in [128,225]:
    y=np.where((vals<threshold).any(1))[0]
    lines=np.split(y,np.where(np.diff(y)>1)[0]+1)
    runs.append([int(b[0]-a1[-1]-1) for a1,b in zip(lines,lines[1:])])
   r.append([e,dpi,p.name,count(rgbdiff(a,im)),*runs])
  save(strip,f'crops/title-{e}-{dpi}.png')
dump('reports/title.json',r)
pg=PdfReader(stages[0]).pages[0]
fd=pg['/Resources']['/Font']['/R9']['/FontDescriptor']
print({k:str(v) for k,v in fd.items() if k not in ['/CharSet','/FontFile3']},pg['/Resources']['/ExtGState']['/R7'])
for x in r:
 if x[2]=='B1.pdf' or x[3] and x[1]==300:print(x)
