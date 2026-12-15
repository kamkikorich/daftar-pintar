import vm from 'node:vm'
import fs from 'node:fs'
import path from 'node:path'
import { signaturePng, trimPng } from './png.mjs'

const { parseHTML, DOMParser } = await import(
  process.env.LINKEDOM ||
    process.env.HOME + '/.bun/install/cache/linkedom@0.18.13@@@1/worker.js'
)
const out = 'artifacts/web/sectionc'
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
    save(name, bytes) {
      fs.writeFileSync(path.join(out, name), Buffer.from(bytes))
    },
    writeText(name, text) {
      fs.writeFileSync(path.join(out, name), text)
    },
  },
  { codeGeneration: { strings: false, wasm: false } },
)
vm.runInContext('this.window=this;this.self=this;', ctx)
vm.runInContext(content, ctx)

const normal = signaturePng(480, 160)
const paddedRaw = signaturePng(1200, 600)
const padded = trimPng(paddedRaw)
const variants = [
  { id: 'short', name: 'ALI BIN ABU', sig: normal },
  { id: 'medium', name: 'AHMAD BIN ABDULLAH', sig: normal },
  { id: 'long', name: 'ABCDEFGHIJKLMNOPQR', sig: normal },
  { id: 'small', name: 'ALI BIN ABU', sig: signaturePng(120, 40) },
  { id: 'large', name: 'ALI BIN ABU', sig: signaturePng(1200, 400) },
  { id: 'padded', name: 'AHMAD BIN ABDULLAH', sig: padded.bytes, w: padded.width, h: padded.height },
  { id: 'long-padded', name: 'ABCDEFGHIJKLMNOPQR', sig: padded.bytes, w: padded.width, h: padded.height },
  { id: 'name-only', name: 'AHMAD BIN ABDULLAH', sig: null },
]
const meta = []
for (const v of variants) {
  const b64 = v.sig ? Buffer.from(v.sig).toString('base64') : ''
  const dims = v.sig
    ? v.w
      ? [v.w, v.h]
      : [signaturePngSourceWidth(v.sig), signaturePngSourceHeight(v.sig)]
    : null
  const info = await vm.runInContext(
    `(async()=>{
    const sigBytes=${b64 ? `Uint8Array.from(atob(${JSON.stringify(b64)}),c=>c.charCodeAt(0))` : 'null'}
    const m={mode:'portal',rep:${JSON.stringify(v.name)},sameSigner:true,formDate:'2026-12-15'}
    const j=plan(m,[],['ID'],s=>s).jobs[0]
    const sig=sigBytes?{bytes:sigBytes,kind:'png',name:${JSON.stringify(v.name)},at:'2026-12-15T00:00:00.000Z'}:undefined
    save(${JSON.stringify(v.id + '.pdf')},await makePDF(j,sig))
    return JSON.stringify({id:${JSON.stringify(v.id)},name:${JSON.stringify(v.name)},sig:!!sigBytes,
      sigRect:sigRect('ID'),fit:sigBytes?fitSignature(${dims ? dims[0] : 0},${dims ? dims[1] : 0},sigRect('ID')):null,
      section:idSectionC,dateText:'15/12/2026'})
  })()`,
    ctx,
  )
  meta.push(JSON.parse(info))
}
function signaturePngSourceWidth(buf) {
  return buf.readUInt32BE(16)
}
function signaturePngSourceHeight(buf) {
  return buf.readUInt32BE(20)
}
fs.writeFileSync(path.join(out, 'manifest.json'), JSON.stringify(meta, null, 2))
console.log('PASS', meta.length, 'Section C PDFs written')
