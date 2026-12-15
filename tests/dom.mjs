import fs from 'node:fs'
import assert from 'node:assert/strict'
import { signaturePng } from './png.mjs'
const { parseHTML, DOMParser } = await import(
  process.env.LINKEDOM ||
    process.env.HOME + '/.bun/install/cache/linkedom@0.18.13@@@1/worker.js'
)
const source = fs.readFileSync('Daftar-Pintar.html', 'utf8')
let { document, window } = parseHTML(
  '<html><body><div id="root"></div></body></html>',
)
window.HTMLElement.prototype.scrollIntoView = () => {}
const run = new Function(
  'document',
  'window',
  'DOMParser',
  'scrollTo',
  'confirm',
  'fetch',
  source
    .split('<script>')[1]
    .split('</script>')[0]
    .replace(
      'const codes =',
      'const {icons,JSZip,PDFLib}=window;const codes =',
    ) +
    ';return {plan,generate,workbook,zipped,makePDF,appendWorker,mapped,suggest,get:()=>({m,workers,previews,chosen,staged,step,msg}),draw,reset,templates}',
)
const app = run(
  document,
  window,
  DOMParser,
  () => {},
  () => true,
  () => {
    throw Error('network')
  },
)
const $ = (s) => document.querySelector(s),
  click = (a) => {
    const el = $('[data-act="' + a + '"]')
    assert(el, a)
    el.click()
  }
const set = (id, value) => {
  const el = $('#' + id)
  assert(el, id)
  if (el.tagName === 'SELECT')
    Object.defineProperty(el, 'value', { value, configurable: true })
  else if (el.type === 'checkbox') el.checked = value
  else el.value = value
  el.dispatchEvent(
    new window.Event(
      el.tagName === 'SELECT' || el.type === 'checkbox' ? 'change' : 'input',
      { bubbles: true },
    ),
  )
}
const log = []
function pass(x) {
  log.push(x)
  console.log('PASS', x)
}
const dir = 'artifacts/web/'
const write = (f, bytes) => fs.writeFileSync(dir + f, bytes)
const wait = async (cb) => {
  for (let i = 0; i < 300; i++) {
    if (cb()) return
    await new Promise((r) => setTimeout(r, 20))
  }
  throw Error('timeout ' + app.get().msg)
}
assert.match(document.body.innerHTML, /Isi Sekali/)
click('lang')
assert.match(document.body.innerHTML, /Enter Once/)
click('lang')
pass('landing and language')
click('start-new')
set('m-entity', 'sole')
set('m-registry', 'agency')
set('m-method', 'sabah')
set('m-nationality', 'foreign')
assert.deepEqual(app.get().chosen.sort(), ['B1', 'B2', 'S1', 'S2'])
set('m-entity', 'sdn')
assert(!$('#m-registry'))
pass('category change and independent citizenship')
for (let k of ['ID', 'PA', 'DOM']) {
  let el = $('[data-form="' + k + '"]')
  el.checked = true
  el.dispatchEvent(new window.Event('change', { bubbles: true }))
}
click('next')
assert.equal(
  $('#m-employer').getAttribute('placeholder'),
  'Contoh: Maju Jaya Sdn. Bhd. atau Ali bin Abu',
)
assert.match($('#m-code').getAttribute('placeholder'), /^Contoh:/)
assert.equal($('#m-sameName').hasAttribute('checked'), true)
assert.equal($('#m-company'), null)
assert(
  document.body.textContent.includes(
    'Masukkan nama majikan / perusahaan (entiti) sekali sahaja',
  ),
)
assert(document.body.textContent.includes('No. Kod Majikan / MyCoID'))
assert(document.body.textContent.includes('atau biarkan kosong'))
set('m-employer', 'ENTITI ')
assert.equal($('#m-employer').value, 'Entiti ')
assert.equal(app.get().m.employer, 'Entiti')
set('m-employer', 'ENTITI UJIAN')
set('m-sameName', true)
app.get().m.method = 'kp'
set('m-reg', '900101145678')
assert.equal(app.get().m.reg, '900101-14-5678')
app.get().m.method = 'sabah'
set('m-reg', 'TEST000001')
set('m-code', 'TESTCODE01')
set('m-address', 'BLOK UJIAN')
set('m-post', '00000')
set('m-state', 'SABAH')
set('m-sameAddress', true)
set('m-tel', '+60 12-000 0000')
assert.equal(app.get().m.tel, '012-0000000')
set('m-request', 'new')
set('m-branch', 'main')
click('next')
set('m-rep', 'WAKIL UJIAN')
set('m-sameApplicant', true)
set('m-sameSigner', true)
assert($('#m-formDate'), 'm-formDate')
set('m-formDate', '2026-12-14')
assert.equal($('#m-formDate').value, '2026-12-14')
click('next')
for (const [i, type] of [
  [1, 'local'],
  [2, 'foreign'],
  [3, 'dom'],
]) {
  click('add')
  if (i !== 1) set(i + '-type', type)
  set(i + '-name', 'PEKERJA UJIAN 0' + i)
  set(i + '-dob', '1990-01-01')
  set(i + '-start', '2026-01-01')
  set(i + '-sex', 'P')
  if (i === 2) set('2-pass', 'TESTP001')
  else set(i + '-id', '00000000000' + i)
  if (i === 2) set('2-phone', '+60 12-000 0001')
  if (i > 1) set(i + '-kin', 'WARIS UJIAN')
}
assert.equal(app.get().workers[0].id, '000000-00-0001')
assert.equal(app.get().workers[0].name, 'Pekerja Ujian 01')
assert.equal(app.get().workers[1].phone, '012-0000001')
assert.match($('#1-name').getAttribute('placeholder'), /^Contoh: Ahmad bin Ali/)
assert.match($('#2-phone').getAttribute('placeholder'), /^Contoh: 012-3456789/)
assert.equal($('#1-kind').closest('details'), null)
assert.equal($('#3-home').closest('details'), null)
click('add')
click('del-4')
assert.equal(app.get().workers.length, 3)
pass('add edit delete mixed workers')
click('next')
click('generate')
await wait(() => app.get().previews.length === 8)
pass('generate seven via DOM events')
const { m, workers, previews, chosen } = app.get()
let plan = app.plan(m, workers, chosen, (a) => a)
assert.deepEqual(plan.errors, [])
for (const p of previews) {
  assert.equal(p.n, p.f === 'Surat' ? 2 : 1)
  write(p.f + '.pdf', p.bytes)
  assert.equal(new TextDecoder().decode(p.bytes.slice(0, 4)), '%PDF')
}
write('expected.json', JSON.stringify(plan.jobs))
assert.equal(
  $('#download').getAttribute('href'),
  $('iframe').getAttribute('src'),
)
const bytes = await app.zipped(previews)
write('all.zip', bytes)
const zip = await window.JSZip.loadAsync(bytes)
for (const p of previews)
  assert.deepEqual(await zip.file(p.f + '.pdf').async('uint8array'), p.bytes)
pass('same preview URL and ZIP bytes')
click('back')
click('back')
click('back')
click('back')
assert.equal(app.get().previews.length, 0)
set('m-employer', 'ENTITI KEDUA')
click('next')
click('next')
click('next')
click('generate')
await wait(() => app.get().previews.length === 8)
for (const p of app.get().previews)
  assert.notDeepEqual(p.bytes, previews.find((a) => a.f === p.f).bytes)
pass('invalidate and regenerate after master edit')
click('reset')
assert.equal(app.get().workers.length, 0)
assert.equal(app.get().previews.length, 0)
pass('session reset')
click('start-portal')
click('next')
click('next')
click('next')
assert.equal(app.get().step, 4)
click('generate')
await wait(() => app.get().previews.length === 1)
pass('portal only empty optional fields')
click('reset')
for (const n of [1, 10, 11, 20, 21]) {
  click('start-worker')
  click('next')
  click('next')
  click('next')
  for (let i = 1; i <= n; i++)
    app.appendWorker({
      name: 'PEKERJA UJIAN ' + String(i).padStart(2, '0'),
      id: String(i).padStart(12, '0'),
      type: 'local',
      dob: '1990-01-01',
      start: '2026-01-01',
    })
  app.draw()
  click('next')
  click('generate')
  await wait(() => app.get().previews.length === 2)
  for (const p of app.get().previews) {
    assert.equal(p.n, Math.ceil(n / 10))
    write(p.f + '-' + n + '.pdf', p.bytes)
  }
  pass('pagination ' + n)
  click('reset')
}
const excel = async (rows) => {
  let z = new window.JSZip()
  z.file(
    'xl/worksheets/sheet1.xml',
    '<worksheet><sheetData>' +
      rows
        .map(
          (r, i) =>
            '<row>' +
            r
              .map(
                (v, j) =>
                  '<c r="' +
                  String.fromCharCode(65 + j) +
                  (i + 1) +
                  '" t="inlineStr"><is><t>' +
                  v +
                  '</t></is></c>',
              )
              .join('') +
            '</row>',
        )
        .join('') +
      '</sheetData></worksheet>',
  )
  return new Blob([await z.generateAsync({ type: 'uint8array' })])
}
const excel21 = await app.workbook(
  new Blob([fs.readFileSync(dir + 'Pekerja-21.xlsx')]),
)
assert.equal(excel21.length, 21)
assert.equal(excel21[20].id, '000000-00-0021')
assert.equal(excel21[20].name, 'Pekerja Ujian 21')
pass('xlsx fixture 21 rows')
let rows = [
  ['name', 'id', 'type'],
  ['UJIAN', '000000000001', 'local'],
]
let file = await excel(rows)
const imported = await app.workbook(file)
assert.equal(imported[0].id, '000000-00-0001')
assert.equal(imported[0].name, 'Ujian')
await assert.rejects(app.workbook(await excel([...rows, rows[1]])))
click('start-worker')
click('next')
click('next')
click('next')
Object.defineProperty($('#excel'), 'files', { value: [file] })
$('#excel').dispatchEvent(new window.Event('change', { bubbles: true }))
await wait(() => app.get().staged.length === 1)
assert.equal(app.get().workers.length, 0)
click('accept')
assert.equal(app.get().workers.length, 1)
pass('xlsx review acceptance and duplicate rejection')
click('reset')
click('start-new')
const paForm = $('[data-form="PA"]')
paForm.checked = true
paForm.dispatchEvent(new window.Event('change', { bubbles: true }))
click('next')
set('m-employer', 'ENTITI BAHARU')
set('m-sameName', true)
const newPlan = app.plan(
  app.get().m,
  app.get().workers,
  app.get().chosen,
  (x) => x,
)
assert(!newPlan.warnings.some((w) => w.includes('Kod majikan')))
assert(!newPlan.warnings.some((w) => w.includes('B1')))
pass('new employer code optional')
click('reset')
assert(
  app.plan({ company: 'X'.repeat(51) }, [], ['B1'], (x) => x).errors.length,
)
pass('overflow rejection')
click('start-worker')
click('next')
click('next')
set('m-esig', true)
assert($('#m-esigMode'), 'm-esigMode')
set('m-esigMode', 'upload')
assert($('#sigfile'), 'sigfile')
const sigPng = signaturePng()
Object.defineProperty($('#sigfile'), 'files', {
  value: [new Blob([sigPng], { type: 'image/png' })],
  configurable: true,
})
$('#sigfile').dispatchEvent(new window.Event('change', { bubbles: true }))
await wait(() => !!app.get().m.esigData)
assert.match(app.get().m.esigData, /^data:image\/png;base64,/)
const sigJob = app.plan(app.get().m, app.get().workers, ['B1'], (x) => x).jobs[0]
const sigBytes = await app.makePDF(sigJob, {
  bytes: new Uint8Array(sigPng),
  kind: 'png',
  name: 'WAKIL UJIAN',
  at: '2026-12-15T00:00:00.000Z',
})
const plainBytes = await app.makePDF(sigJob)
const latin = new TextDecoder('latin1')
assert.match(latin.decode(sigBytes), /\/Subtype\s*\/Image/)
assert.doesNotMatch(latin.decode(plainBytes), /\/Subtype\s*\/Image/)
pass('signature upload and image embedding')
assert(
  !/\b(localStorage|sessionStorage|indexedDB|sendBeacon|XMLHttpRequest|fetch)\b/.test(
    fs.readFileSync('web/app.js', 'utf8') +
      fs.readFileSync('web/pdf.js', 'utf8'),
  ),
)
pass('static privacy controls')
write('dom.json', JSON.stringify(log, null, 2))
