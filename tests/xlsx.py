from zipfile import ZipFile,ZIP_DEFLATED
from pathlib import Path
from xml.sax.saxutils import escape
headers='name type id dob start job sex pass permit country phone address kin kinPhone'.split()
def make(n):
 fn=Path('artifacts/web')/('Pekerja-'+str(n)+'.xlsx' if n else 'Templat-Pekerja.xlsx')
 with ZipFile(fn,'w',ZIP_DEFLATED) as z:
  z.writestr('[Content_Types].xml','<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>')
  for path,kind,target in [('_rels/.rels','officeDocument','xl/workbook.xml'),('xl/_rels/workbook.xml.rels','worksheet','worksheets/sheet1.xml')]:
   z.writestr(path,f'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/{kind}" Target="{target}"/></Relationships>')
  z.writestr('xl/workbook.xml','<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Pekerja" sheetId="1" r:id="rId1"/></sheets></workbook>')
  rows=[headers]+[[f'PEKERJA UJIAN {i:02}','local',f'{i:012}','1990-01-01','2026-01-01','UJIAN','P'] for i in range(1,n+1)]
  xml='<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><cols><col min="1" max="14" width="23" customWidth="1"/></cols><sheetData>'
  for i,row in enumerate(rows,1):
   xml+=f'<row r="{i}">'+''.join(f'<c t="inlineStr" r="{chr(65+j)}{i}"><is><t>{escape(v)}</t></is></c>' for j,v in enumerate(row))+'</row>'
  z.writestr('xl/worksheets/sheet1.xml',xml+'</sheetData></worksheet>')
for n in [0,1,10,11,20,21]:make(n)
