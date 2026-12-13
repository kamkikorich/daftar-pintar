from pathlib import Path as P
import json
from PIL import Image
data=json.load(open('web/layout.json'))
extra={'B1':[(205,446),(102,476),(284,445),(436,445),*[(x,y) for x in [299,451] for y in [462,475.5,489]],*[(x,529) for x in [187,284,377,446]]],'S1':[(205,485),(102,505),(298,479),*[(298,y) for y in [492,505.5,519]],*[(x,556) for x in [187,284,377,446]]],'PA':[(416,298),(476,298)],'ID':[(167,145),(362,145),(190,244),(255,244)],'DOM':[(420,146),(479,146)]}
count=0
for f,m in data.items():
 for engine in ['mu','pop']:
  im=Image.open(f'artifacts/pdf-quality-audit/render/{f}-original-{engine}.png').convert('L')
  for k,rows in {**m,'ticks':[(x*4.125,y*4.125) for x,y in extra.get(f,[])]}.items():
   if not rows:continue
   for slots in rows if isinstance(rows[0][0],list) else [rows]:
    for i,(x,y) in enumerate(slots):
     assert im.crop((round(x)-11,round(y)-17,round(x)+11,round(y)+17)).getextrema()[0]>232,(f,engine,k,i)
     count+=1
print(count,'slots checked')
