const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { pathToFileURL } = require('node:url')
const { chromium } = require('playwright')
const JSZip = require('jszip')
let signaturePng
const target = pathToFileURL(path.resolve('Daftar-Pintar.html')).href
const directory = 'artifacts/web/browser'
async function run() {
  ;({ signaturePng } = await import('./png.mjs'))
  const browser = await chromium.launch(
    process.env.CHROME ? { executablePath: process.env.CHROME } : {},
  )
  try {
    for (const [name, width, height] of [
      ['desktop', 1440, 900],
      ['mobile', 390, 844],
    ]) {
      const ctx = await browser.newContext({
        viewport: { width, height },
        acceptDownloads: true,
      })
      const requests = [],
        errors = []
      ctx.on('request', (r) => {
        if (!['file:', 'blob:', 'data:'].includes(new URL(r.url()).protocol))
          requests.push(r.method())
      })
      await ctx.route(/^https?:/, (route) => route.abort())
      const page = await ctx.newPage()
      page.on('pageerror', (e) => errors.push(e.name))
      page.on('dialog', (d) => d.accept())
      const press = (a) =>
        page.locator('[data-act="' + a + '"]').click({ timeout: 6000 })
      const view = async (key) => {
        assert(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth + 1,
          ),
        )
        await page.screenshot({
          path: directory + '/' + name + key + '.png',
          fullPage: true,
        })
      }
      fs.mkdirSync(directory, { recursive: true })
      await page.goto(target)
      await view('-home')
      await press('lang')
      await page.getByText('Start registration').waitFor()
      await press('lang')
      await press('start-new')
      await page.selectOption('#m-entity', 'sole')
      await page.selectOption('#m-registry', 'agency')
      await page.selectOption('#m-entity', 'sdn')
      assert.equal(await page.locator('#m-registry').count(), 0)
      for (const f of ['ID', 'PA', 'DOM'])
        await page.check('[data-form="' + f + '"]')
      await press('next')
      await page.fill('#m-employer', 'ENTITI UJIAN')
      await page.check('#m-sameName')
      await page.fill('#m-reg', 'TEST000001')
      await page.fill('#m-code', 'TESTCODE01')
      await page.fill('#m-address', 'BLOK UJIAN')
      await page.fill('#m-post', '00000')
      await page.fill('#m-state', 'SABAH')
      await page.check('#m-sameAddress')
      await page.fill('#m-tel', '+60 12-000 0000')
      assert.equal(await page.inputValue('#m-tel'), '012-0000000')
      await page.selectOption('#m-request', 'new')
      await page.selectOption('#m-branch', 'main')
      await view('-employer')
      await press('next')
      await page.fill('#m-rep', 'WAKIL UJIAN')
      await page.check('#m-sameApplicant')
      await page.check('#m-sameSigner')
      await press('next')
      for (const [i, type] of [
        [1, 'local'],
        [2, 'foreign'],
        [3, 'dom'],
      ]) {
        await press('add')
        const field = (k) => '[id="' + i + '-' + k + '"]'
        if (i > 1) await page.selectOption(field('type'), type)
        await page.fill(field('name'), 'PEKERJA UJIAN 0' + i)
        await page.fill(field('dob'), '1990-01-01')
        await page.fill(field('start'), '2026-01-01')
        await page.selectOption(field('sex'), 'P')
        if (i === 2) await page.fill(field('pass'), 'TESTP001')
        else {
          await page.fill(field('id'), '90010114567' + i)
          assert.equal(
            await page.inputValue(field('id')),
            '900101-14-567' + i,
          )
        }
        if (i > 1) await page.fill(field('kin'), 'WARIS UJIAN')
      }
      await press('next')
      await view('-review')
      await press('generate')
      const save = async (selector, filename) => {
        const [dl] = await Promise.all([
          page.waitForEvent(
            'download',
            (d) => !filename || d.suggestedFilename() === filename,
          ),
          page.locator(selector).click(),
        ])
        const dst = directory + '/' + name + '-' + dl.suggestedFilename()
        await dl.saveAs(dst)
        return fs.readFileSync(dst)
      }
      const zip = await JSZip.loadAsync(
        await save('[data-act=zip]', 'Daftar-Pintar.zip'),
      )
      assert.equal(Object.keys(zip.files).length, 8)
      for (let i = 0; i < 8; i++) {
        await press('view-' + i)
        assert.equal(
          await page.getAttribute('iframe', 'src'),
          await page.getAttribute('#download', 'href'),
        )
        const file = await page.getAttribute('#download', 'download')
        assert.deepEqual(
          await save('#download', file),
          await zip.file(file).async('nodebuffer'),
        )
      }
      for (let i = 0; i < 4; i++) await press('back')
      await page.fill('#m-employer', 'UJIAN BARU')
      for (let i = 0; i < 3; i++) await press('next')
      await press('generate')
      const revised = await JSZip.loadAsync(await save('[data-act=zip]', 'Daftar-Pintar.zip'))
      assert.notDeepEqual(
        await revised.file('B1.pdf').async('nodebuffer'),
        await zip.file('B1.pdf').async('nodebuffer'),
      )
      await page.locator('[data-act=reset]').first().click()
      for (const n of [1, 10, 11, 20, 21]) {
        await press('start-worker')
        for (let j = 0; j < 3; j++) await press('next')
        await page.setInputFiles(
          '#excel',
          'artifacts/web/Pekerja-' + n + '.xlsx',
        )
        await page.locator('[data-act=accept]').waitFor()
        assert.equal(await page.locator('.employee').count(), 0)
        await press('accept')
        assert.equal(await page.locator('.employee').count(), n)
        await press('next')
        await press('generate')
        const z = await JSZip.loadAsync(await save('[data-act=zip]', 'Daftar-Pintar.zip'))
        for (const f of ['B2', 'S2'])
          fs.writeFileSync(
            directory + '/' + name + '-' + f + '-' + n + '.pdf',
            await z.file(f + '.pdf').async('nodebuffer'),
          )
        await page.locator('[data-act=reset]').first().click()
      }
      await press('start-worker')
      for (let j = 0; j < 2; j++) await press('next')
      await page.check('#m-esig')
      await page.selectOption('#m-esigMode', 'type')
      await page.fill('#m-esigName', 'WAKIL UJIAN')
      await press('sigtype')
      assert.equal(await page.locator('.sig-preview').count(), 1)
      await page.selectOption('#m-esigMode', 'draw')
      const pad = page.locator('#sigpad')
      const box = await pad.boundingBox()
      await page.mouse.move(box.x + 40, box.y + box.height / 2)
      await page.mouse.down()
      await page.mouse.move(box.x + box.width / 2, box.y + 30, { steps: 6 })
      await page.mouse.move(box.x + box.width - 40, box.y + box.height / 2, {
        steps: 6,
      })
      await page.mouse.up()
      assert.equal(await page.locator('.sig-preview').count(), 1)
      await view('-signature')
      await press('next')
      await page.setInputFiles('#excel', 'artifacts/web/Pekerja-1.xlsx')
      await page.locator('[data-act=accept]').waitFor()
      await press('accept')
      await press('next')
      await press('generate')
      await page.locator('#download').waitFor()
      const sigZip = await JSZip.loadAsync(await save('[data-act=zip]', 'Daftar-Pintar.zip'))
      const sigFiles = Object.keys(sigZip.files)
      assert.equal(sigFiles.length, 2)
      for (const f of sigFiles)
        assert.match(
          (await sigZip.file(f).async('nodebuffer')).toString('latin1'),
          /\/Subtype\s*\/Image/,
        )
      await page.locator('[data-act=reset]').first().click()
      await press('start-worker')
      for (let j = 0; j < 2; j++) await press('next')
      await page.check('#m-esig')
      await page.selectOption('#m-esigMode', 'upload')
      await page.setInputFiles('#sigfile', {
        name: 'padded.png',
        mimeType: 'image/png',
        buffer: signaturePng(1200, 600),
      })
      await page.locator('.sig-preview').waitFor()
      await press('next')
      await page.setInputFiles('#excel', 'artifacts/web/Pekerja-1.xlsx')
      await page.locator('[data-act=accept]').waitFor()
      await press('accept')
      await press('next')
      await press('generate')
      await page.locator('#download').waitFor()
      const paddedZip = await JSZip.loadAsync(
        await save('[data-act=zip]', 'Daftar-Pintar.zip'),
      )
      const paddedPdf = (
        await paddedZip.file('B2.pdf').async('nodebuffer')
      ).toString('latin1')
      assert.doesNotMatch(paddedPdf, /\/Width 1200\b/)
      assert.doesNotMatch(paddedPdf, /\/Height 600\b/)
      await page.locator('[data-act=reset]').first().click()
      assert.deepEqual(requests, [])
      assert.deepEqual(errors, [])
      assert.equal(
        await page.evaluate(() => localStorage.length + sessionStorage.length),
        0,
      )
      console.log(name, 'PASS')
      await ctx.close()
    }
  } finally {
    await browser.close()
  }
}
run().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
