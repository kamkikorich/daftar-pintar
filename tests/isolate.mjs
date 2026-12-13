import vm from 'node:vm'
import fs from 'node:fs'
const { parseHTML, DOMParser } = await import(
  process.env.LINKEDOM ||
    process.env.HOME + '/.bun/install/cache/linkedom@0.18.13@@@1/worker.js'
)
let { document } = parseHTML('<html><body><div id="root"></div></body></html>')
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
  },
  { codeGeneration: { strings: false, wasm: false } },
)
vm.runInContext('this.window=this;this.self=this;', ctx)
vm.runInContext(content, ctx)
await vm.runInContext(
  `(async()=>{
 const pdf=await makePDF(plan({},[],['B1'],t).jobs[0])
 const z=await zipped([{f:'B1',bytes:pdf}])
 if(pdf[0]!==37||z[0]!==80)throw Error("bad output")
})()`,
  ctx,
)
console.log('PASS unmodified inline script with restricted code generation')
