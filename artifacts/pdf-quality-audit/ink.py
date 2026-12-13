from common import *
# Diagnostic only: isolate each title line in RAM. No PDF saved.
data=P('reports/B1.stream').read_bytes()
lines=data.splitlines(keepends=True)
indexes=[i for i,v in enumerate(lines) if v.endswith(b']TJ\n')][:5]
groups=[indexes[:1],indexes[1:2],indexes[2:4],indexes[4:]]
rows=[]
for e in ['pop','mu']:
 for dpi in [72,96,150,300,600]:
  masks=[]
  for group in groups:
   w=PdfWriter(clone_from=str(src('B1')))
   temp=DecodedStreamObject()
   temp.set_data(b''.join((b'3 Tr\n'+v+b'0 Tr\n') if i in indexes and i not in group else v for i,v in enumerate(lines)))
   w.pages[0][NameObject('/Contents')]=w._add_object(temp)
   buf=io.BytesIO();w.write(buf)
   if e=='pop':
    raw=sp.check_output(['pdftoppm','-singlefile','-gray','-r',str(dpi),'-H',str(int(dpi*.87)),'-'],input=buf.getvalue())
    arr=np.asarray(Image.open(io.BytesIO(raw)))
   else:
    d=mu.open(stream=buf.getvalue(),filetype='pdf');pix=d[0].get_pixmap(dpi=dpi,clip=mu.Rect(0,0,612,62),colorspace=mu.csGRAY)
    arr=np.frombuffer(pix.samples,np.uint8).reshape(pix.height,pix.width)
   masks.append(arr[:,int(190*dpi/72):int(481*dpi/72)])
  for th in (128,225):
   z=[m<th for m in masks]
   collisions=[int((a&b).sum()) for a,b in zip(z,z[1:])]
   gaps=[int(np.where(b)[0].min()-np.where(a)[0].max()-1) for a,b in zip(z,z[1:])]
   if dpi==600 and th==128:
    yy,xx=np.where(z[2]&z[3]);print(e,xx.min(),yy.min());img=Image.new("RGB",(z[2].shape[1],z[2].shape[0]),"white");im=np.array(img);im[z[2]]=[14,85,147];im[z[3]]=[12,135,74];im[z[2]&z[3]]=[255,0,0];save(Image.fromarray(im).crop((int(xx.min())-100,290,int(xx.min())+130,500)).resize((690,630),Image.Resampling.NEAREST),"crops/contact-"+e+".png")
   rows.append([e,dpi,th,collisions,gaps])
dump('reports/ink.json',rows)
print(*rows,sep='\n')
