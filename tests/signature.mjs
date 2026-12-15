import vm from 'node:vm'
import fs from 'node:fs'
import path from 'node:path'
import { signaturePng } from './png.mjs'
const { parseHTML, DOMParser } = await import(
  process.env.LINKEDOM ||
    process.env.HOME + '/.bun/install/cache/linkedom@0.18.13@@@1/worker.js'
)
const out = 'artifacts/web/signature'
fs.mkdirSync(out, { recursive: true })
const { document } = parseHTML('<html><body><div id="root"></div></body></html>')
const content = fs
  .readFileSync('Daftar-Pintar.html', 'utf8')
  .split('<script>')[1]
  .split('</script>')[0]
const ctx = vm.createContext(
  {
    document,
    DOMParser,
    console,
    TextEncoder,
    TextDecoder,
    atob,
    btoa,
    crypto,
    Blob,
    URL,
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
    scrollTo() {},
    addEventListener() {},
    pngB64: signaturePng().toString('base64'),
    save(name, bytes) {
      fs.writeFileSync(path.join(out, name), Buffer.from(bytes))
    },
  },
  { codeGeneration: { strings: false, wasm: false } },
)
vm.runInContext('this.window=this;this.self=this;', ctx)
vm.runInContext(content, ctx)
const summary = await vm.runInContext(
  `(async()=>{
  const codes=['B1','S1','B2','S2','ID','PA','DOM']
  const m={mode:'new',type:'local',employer:'MAJU JAYA SDN. BHD.',company:'MAJU JAYA SDN. BHD.',rep:'ALI BIN ABU',job:'PENGURUS',formDate:'2026-12-15'}
  const jobs=plan(m,[],codes,s=>s).jobs
  const png=Uint8Array.from(atob(this.pngB64),c=>c.charCodeAt(0))
  const sig={bytes:png,kind:'png',name:'ALI BIN ABU',at:'2026-12-15T00:00:00.000Z'}
  save('signature.png',png)
  for(const j of jobs){
    save(j.f+'-plain.pdf',await makePDF(j))
    save(j.f+'-signed.pdf',await makePDF(j,sig))
  }
  return jobs.map(j=>j.f+':'+j.pages.length).join(',')
})()`,
  ctx,
)
console.log('PASS signed and plain PDFs written —', summary)
