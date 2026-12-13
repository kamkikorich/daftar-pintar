from common import *
# Units are 1/800 of page long edge, top left in displayed orientation.
def project(f,case,row0=0,n=1):
 name={'long':'PERUSAHAAN SIMULASI UJIAN KOTAK AKSARA PANJANG ABC','special':"UJIAN A&B (O'NEIL)","sabah":"LESEN UJIAN SABAH"}.get(case,'ENTITI UJIAN')
 reg='TEST0000000123456789' if case=='reg' and f!='ID' else ('TEST12345678' if case=='reg' else 'TEST000001')
 addr='BLOK UJIAN';phone='0001234567';code='TESTCODE01'
 if case=='address':addr='JALAN SIMULASI ALAMAT PANJANG BLOK UJIAN KENINGAU SABAH'
 if case=='overflow':name='A'*151
 if case=='nocode':code=''
 boxes=[]
 def field(k,v,x,y,step=0,cols=0,dy=0,rows=1,skip=(),size=7):
  if not v or case=='empty' or case=='minimum' and k not in ('A1' if f in ('PA','DOM','S1','B1') else 'A4',):return
  if case=='optional' and k in ('A2s','A2b','A2w','A3s','A3b','A3w','A6' if f in ('B1','S1') else '-', 'B8' if f in ('B2','S2') else '-','B4' if f=='PA' else '-','A11' if f=='PA' else '-','A7' if f=='DOM' else '-'):return
  if not v.isascii() or not v.isprintable():raise ValueError(k+' glyph unsupported, review input')
  if step:
   points=[(x+j*step,y+i*dy) for i in range(rows) for j in range(cols) if j not in skip]
   if len(v)>len(points):raise ValueError(f+k+' overflow: review complete source, use approved continuation')
  else:points=[(x+j*size*.81,y) for j in range(len(v))]
  for idx,(ch,(u,t)) in enumerate(zip(v,points)):
   if ch!=' ':boxes.append([k,idx,ch,round(u*4.125,2),round(t*4.125,2),size])
 def date(k,v,x,y):
  for j,ch in enumerate(v):field(k,ch,x+7+13.6*j+(2.3 if j>=2 else 0)+(2.3 if j>=4 else 0),y)
 def tel(k,x,y):field(k,phone,x,y,13.72,13,skip=(3,))
 def rep(x,y,pre):
  field(pre+'2','WAKIL UJIAN',x,y)
 if f in ['B1','S1']:
  b=f=='B1'
  field('H1',reg,350.5,103,11.24,20)
  field('A1',name,143.6,162.5,13.23,25,13.2,2)
  for k,x,y,z in [('A2',47.7,209,267),('A3',46.2,299,357)]:
   field(k,addr if k=='A2' else 'PREMIS UJIAN',x,y,13.72,38,13.8,3)
   field(k+'p','00000',x+67.5,y+43,13.75,5)
   field(k+'n','SABAH',x+205,y+43,13.75,10)
   for s,xx in zip('sbw',[108,296,446]):field(k+s,'123',xx,z,13.72,5)
  tel('A4',148,380);tel('A5' if b else 'A5a',423,380)
  if not b and case=='full':tel('A5b',423,402)
  tel('A6',145,400 if b else 423)
  field('A7','X@EXAMPLE.INVALID',396,395 if b else 418)
  field('A8','SIMULASI',143,414 if b else 445)
  if case=='sabah':
   field('A8.1','X',284 if b else 298,445 if b else 479)
   field('A8.1','X',299 if b else 298,475 if b else 506)
  elif case=='other':field('A8.2','LAIN',139,502 if b else 530)
  else:field('A8.1','X',102,446 if b else 488)
  field('A9','X',187,529 if b else 556)
  for k,v,y in [('B2','WAKIL UJIAN',618 if b else 644),('B3','000000000001',632 if b else 658),('B4','WAKIL',645 if b else 672)]:field(k,v,190,y)
 elif f in ('B2','S2'):
  field('H1',code,507,82,13.43,20)
  for i in range(n):
   y=178+i*(26.24 if f=='B2' else 26.16);seq=row0+i+1
   field('A1','KP',50,y+6)
   field('A2',f'00000000{seq:04}',86,y,13.23,14)
   field('A3','01011990',165.5,y+13.1,13.2,8)
   field('A4',f'PEKERJA UJIAN {seq:02}',278,y+6)
   field('A5','P' if seq%2 else 'L',464,y+6)
   field('A6','T',498,y+6)
   field('A7','01012026',520.5,y,13.22,8)
   field('A8','UJIAN',630,y+6)
   if case=='mark':field('A9','/',734,y+6)
  for k,v,x,y in [('B3','WAKIL UJIAN',182,513),('B4',name,119,529),('B5','000000000001',90,545),('B6','WAKIL',420,546),('B7',phone,193,562),('B8',phone,418,562),('B9','X@EXAMPLE.INVALID',600,562)]:
   if len(v)>55:raise ValueError(k+' overflow: review source')
   field(k,v,x,y)
 elif f=='ID':
  field('T1','X',167,145);field('A1',reg,189,187,13.64,12)
  field('A2',code,189,216,13.75,12);field('A3','X',190,244)
  field('A4',name,190,275,13.73,29,14.5,2)
  field('A5',addr,191,314,13.72,29,16.2,2)
  field('A5b','KENINGAU',399,347,13.72,13);field('A5p','00000',259,365,13.75,5)
  field('A5n','SABAH',399,365,13.72,13)
  field('B1','WAKIL UJIAN',190,405,13.72,29)
  field('B2','000000000001',223,450,13.8,12);field('B3',phone,222,482,13.72,12)
  field('B4','ID@EXAMPLE.INVALID',228,508)
  field('C2','WAKIL UJIAN',69,589);field('C3','WAKIL',220,590)
 else:
  p=f=='PA'
  field('A1',name if case in ('special','long','overflow') else 'PEKERJA UJIAN',119.5 if p else 121,127 if p else 84,13.7,33,13.7,2)
  if p:
   field('A2','TESTP001',125,160);date('A3a','01012025',180,185);date('A3b','31122029',346,185)
   field('A4','PASS01',180,212);date('A5a','01012026',235,233);date('A5b','31122026',404,233)
   field('A6','UJIAN',128,259);date('A7','01011990',409,265)
   field('A8','UJIAN',130,283);field('A9','X',476,298)
   field('A10',addr,43.4,322,13.86,39,14,2)
   field('A10p','00000',112,350,13.75,5);field('A10n','SABAH',252,350,13.75,8)
   tel('A11',128,369);field('A12',phone,404,369,13.73,12,skip=(3,))
   field('A13','W@EXAMPLE.INVALID',105,392);field('A14','01',427.5,396,13.6,2);field('A14','01',467,396,13.6,2);field('A14','2026',501,396,13.6,4)
   field('B1',code,148,444,13.72,12);field('B2',name,148,461,13.72,32,13.7,2)
   tel('B3',148,495);field('B4',phone,422,495,13.72,12,skip=(3,))
   field('B5','X@EXAMPLE.INVALID',150,511)
   field('C1','WARIS UJIAN',137,552,13.72,32)
   field('C2','ALAMAT WARIS',144,585);field('C3',phone,144,621)
   field('C4','WARIS',496,618);field('C5','K@EXAMPLE.INVALID',144,637)
   rep(100,726,'D');field('D3','WAKIL',100,748)
  else:
   field('A2','UJIAN',140,116);date('A3','01011990',414,115)
   field('A4','UJIAN',144,138);field('A5','X',479,146)
   field('A6',addr,168,160);tel('A7',143,194);tel('A8',411,194)
   field('A9','LOKASI UJIAN',166,206)
   if case=='local':
    for j,ch in enumerate('000000000001'):field('A10',ch,217.5+j*13.8+(8 if j>=6 else 0)+(6 if j>=8 else 0),254)
   else:
    field('A11','TESTP001',487,250);date('A12a','01012025',217,275);date('A12b','31122029',388,275)
    field('A13','PASS01',195,306);date('A15a','01012026',232,333);date('A15b','31122026',403,333)
   date('A14','01012026',462,304);date('A16a','01012026',234,362);date('A16b','31122026',405,362)
   field('A17a','0800',184,390,13.7,4);field('A17b','0500',320,390,13.7,4)
   field('A18','X',223 if case=='oral' else 157,412)
   if case=='oral':field('A18s','UJIAN',411,407)
   field('B1',code,149,465,13.7,12);field('B2','X@EXAMPLE.INVALID',380,461)
   field('B3',name,150,484,13.7,32,14.8,2)
   field('B4','UJIAN',155,520);field('B5','000000000001',484,522)
   field('B6','ALAMAT UJIAN',158,539);tel('B7',149,569);field('B8','MAJIKAN',467,567)
   field('C1','WARIS UJIAN',147,606,13.7,32)
   field('C2','ALAMAT WARIS',160,634);tel('C3',152,672);field('C4','WARIS',467,669)
   rep(95,752,'D')
 return boxes
def stream(boxes,rot):
 lines=['Q q 0 g']
 for k,j,ch,x,y,size in boxes:
  u=x*.24-size*.3;v=y*.24+size*.29
  mat=f'0 1 -1 0 {v:.4f} {u:.4f}' if rot else f'1 0 0 1 {u:.4f} {792-v:.4f}'
  lines.append(f'BT /AuditMono {size} Tf {mat} Tm <{ord(ch):02X}> Tj ET')
 return ('\n'+'\n'.join(lines)+'\nQ').encode()
def generate(f,case):
 w=PdfWriter();pages=[]
 n=int(case[3:]) if case.startswith('row') else 1
 for i in range(0,n,10):
  p=w.add_page(PdfReader(src(f)).pages[0])
  boxes=project(f,case,i,min(10,n-i));pages.append(boxes)
  def add(data):
   s=DecodedStreamObject();s.set_data(data);return w._add_object(s)
  p['/Resources']['/Font'][NameObject('/AuditMono')]=w._add_object(DictionaryObject({NameObject('/Type'):NameObject('/Font'),NameObject('/Subtype'):NameObject('/Type1'),NameObject('/Encoding'):NameObject('/WinAnsiEncoding'),NameObject('/BaseFont'):NameObject('/Courier')}))
  p[NameObject('/Contents')]=ArrayObject([add(b'q\n'),p.raw_get('/Contents'),add(stream(boxes,p.rotation))])
 path=P('test',f+'-'+case+'.pdf');w.write(path)
 return path,pages
def cases(f):
 return 'empty minimum full long address special reg optional nocode'.split()+(['row1','row10','row11','row20','row21','mark'] if f in ('B2','S2') else ['sabah','other'] if f in ('B1','S1') else ['local','oral'] if f=='DOM' else [])
if __name__=='__main__':
 pre()
 for f in files:
  for c in cases(f):generate(f,c)
