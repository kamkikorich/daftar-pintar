import fs from 'node:fs'
import assert from 'node:assert/strict'
const {suggest,plan,mapped}=new Function('templates',fs.readFileSync('web/pdf.js','utf8')+';return {suggest,plan,mapped}')(Object.fromEntries(Object.entries(JSON.parse(fs.readFileSync('web/layout.json'))).map(([f,layout])=>[f,{layout,stars:[]}])))
const cases=[]
function test(desc,fn){fn();cases.push(desc)}
const args={mode:'new',type:'local'}
test('foreign employer does not imply foreign workers',()=>assert.deepEqual(suggest({...args,nationality:'foreign'},[]),suggest(args,[])))
test('foreign worker route',()=>assert.deepEqual(suggest({...args,type:'foreign'},[]),['B1','PA']))
test('portal route',()=>assert.deepEqual(suggest({mode:'portal'},[]),['ID']))
test('distinct emails',()=>assert.equal(mapped({email:'E',appEmail:'A',repEmail:'R'}, {}, 'ID').B4,'A'))
test('representative reuse',()=>assert.equal(mapped({sameApplicant:true,appEmail:'A',repEmail:'R'}, {}, 'ID').B4,'R'))
test('alternate address suppression',()=>assert.equal(mapped({sameAddress:true,premise:'X'}, {}, 'S1').A3,undefined))
test('worker documents separated',()=>assert.equal(mapped({}, {type:'dom',pass:'P'}, 'DOM').A11,undefined))
test('date formatting',()=>assert.equal(mapped({}, {start:'2026-02-01'}, 'B2').A7,'01022026'))
test('original partnership issue handled manually',()=>assert(!plan({entity:'partner'},[],['S1'],s=>s).jobs[0].pages[0].length))
test('blank templates no data',()=>assert(plan({},[],['B1','S1','B2','S2','ID','PA','DOM'],s=>s).jobs.every(j=>!j.pages[0].length)))
test('mismatched worker excluded by selection',()=>assert(!plan({},[{forms:['DOM'],name:'XXX'}],['PA'],s=>s).jobs[0].pages[0].length))
test('unsupported glyph fails without truncation',()=>assert(plan({company:'Ñ'},[],['B1'],s=>s).errors.length))
test('phone optional',()=>assert(!plan({company:'UJIAN'},[],['B1'],s=>s).errors.length))
test('unknown employer code warning',()=>assert(plan({},[],['B2'],s=>s).warnings.some(w=>w.includes('Kod majikan'))))
fs.writeFileSync('artifacts/web/unit.json',JSON.stringify(cases,null,2))
console.log(cases.length,'PASS')
