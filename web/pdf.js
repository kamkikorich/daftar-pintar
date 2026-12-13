const codes = ['B1', 'S1', 'B2', 'S2', 'ID', 'PA', 'DOM']
const strings = (v) => String(v ?? '').trim()
const dateDigits = (v) => (v ? v.split('-').reverse().join('') : '')
function suggest(m, workers) {
  const set = new Set(
    m.mode === 'portal' ? ['ID'] : m.mode === 'new' ? ['B1'] : [],
  )
  if (m.mode !== 'portal') {
    const types = workers.length
      ? workers.map((w) => w.type)
      : [m.type || 'local']
    if (types.some((v) => ['local', 'dom'].includes(v))) {
      if (m.mode === 'new') set.add('S1')
      set.add('S2')
    }
    if (types.includes('local')) set.add('B2')
    if (types.includes('foreign')) set.add('PA')
    if (types.some((v) => v.startsWith('dom'))) set.add('DOM')
  }
  return [...set]
}
function mapped(m, w = {}, f) {
  const company = m.sameName ? m.employer : m.company,
    id = m.reg
  const rep = {
    name: m.rep,
    id: m.repID,
    tel: m.repTel,
    email: m.repEmail,
    job: m.job,
  }
  const applicant = m.sameApplicant
    ? rep
    : { name: m.app, id: m.appID, tel: m.appTel, email: m.appEmail }
  const signer = m.sameSigner
    ? rep
    : {
        name: m.sign,
        id: m.signID,
        tel: m.signTel,
        email: m.signEmail,
        job: m.signJob,
      }
  const empty = {},
    d = dateDigits
  const header = {
    H1: m.code,
    B3: signer.name,
    B4: company,
    B5: signer.id,
    B6: signer.job,
    B7: signer.tel,
    B8: m.signFax,
    B9: signer.email,
  }
  if (f === 'ID')
    return {
      T1: m.request,
      A1: id,
      A2: m.code,
      A3: m.branch,
      A4: m.employer,
      A5: m.address,
      A5p: m.post,
      A5b: m.city,
      A5n: m.state,
      B1: applicant.name,
      B2: applicant.id,
      B3: applicant.tel,
      B4: applicant.email,
      C2: signer.name,
      C3: signer.job,
    }
  if (f === 'B1' || f === 'S1') {
    const a = {
      H1: id,
      A1: company,
      A2: m.address,
      A2p: m.post,
      A2n: m.state,
      A2s: m.box,
      A2b: m.bag,
      A2w: m.wdt,
      A4: m.tel,
      A6: m.fax,
      A7: m.email,
      A8: m.trade,
      'A8.1': m.entity,
      'A8.2': ['sole', 'partner', 'sdn', 'bhd', 'plt'].includes(m.entity)
        ? ''
        : m.other,
      A9: m.pay,
      B2: signer.name,
      B3: signer.id,
      B4: signer.job,
    }
    if (!m.sameAddress)
      Object.assign(a, {
        A3: m.premise,
        A3p: m.pPost,
        A3n: m.pState,
        A3s: m.pBox,
        A3b: m.pBag,
        A3w: m.pWdt,
      })
    if (f === 'S1') {
      a.A5a = m.mobile
      a.A5b = m.mobile2
    } else a.A5 = m.mobile
    return a
  }
  if (f === 'B2' || f === 'S2')
    return {
      ...header,
      A1: w.kind,
      A2: w.id,
      A3: d(w.dob),
      A4: w.name,
      A5: w.sex,
      A6: w.race,
      A7: d(w.start),
      A8: w.job,
      A9: w[f + 'mark'] ? '/' : '',
    }
  const kin = {
    C1: w.kin,
    C2: w.kinAddress,
    C3: w.kinPhone,
    C4: w.relation,
    D2: signer.name,
  }
  if (f === 'PA')
    return {
      ...kin,
      A1: w.name,
      A2: w.pass,
      A3a: d(w.passFrom),
      A3b: d(w.passTo),
      A4: w.permit,
      A5a: d(w.permitFrom),
      A5b: d(w.permitTo),
      A6: w.country,
      A7: d(w.dob),
      A8: w.job,
      A9: w.sex,
      A10: w.address,
      A10p: w.post,
      A10n: w.state,
      A11: w.home,
      A12: w.phone,
      A13: w.email,
      A14: d(w.start),
      B1: m.code,
      B2: company,
      B3: m.tel,
      B4: m.fax,
      B5: m.email,
      C5: w.kinEmail,
      D3: signer.job,
    }
  return {
    ...kin,
    A1: w.name,
    A2: w.country,
    A3: d(w.dob),
    A4: w.job,
    A5: w.sex,
    A6: w.address,
    A7: w.home,
    A8: w.phone,
    A9: w.sameSite ? m.address : w.site,
    A10: w.type === 'dom' ? w.id : '',
    ...(w.type === 'domForeign'
      ? {
          A11: w.pass,
          A12a: d(w.passFrom),
          A12b: d(w.passTo),
          A13: w.permit,
          A15a: d(w.permitFrom),
          A15b: d(w.permitTo),
        }
      : empty),
    A14: d(w.start),
    A16a: d(w.contractFrom),
    A16b: d(w.contractTo),
    A17a: w.from,
    A17b: w.to,
    A18: w.contract,
    A18s: w.contract === 'oral' ? w.scope : '',
    B1: m.code,
    B2: m.personalEmail,
    B3: m.employer,
    B4: m.country,
    B5: m.personalID,
    B6: m.address,
    B7: m.personalTel,
    B8: w.link,
  }
}
function plan(m, workers, selected, t) {
  const warnings = new Set(),
    errors = [],
    jobs = []
  if (selected.some((f) => ['B1', 'S1', 'ID'].includes(f)) && !m.reg)
    warnings.add(
      t(
        'Semak nombor pendaftaran atau pengenalan.',
        'Review registration or identification number.',
      ),
    )
  if (
    selected.some((f) => ['B1', 'S1', 'B2', 'S2', 'PA'].includes(f)) &&
    !(m.sameName ? m.employer : m.company)
  )
    warnings.add(t('Nama perusahaan kosong.', 'Business name is blank.'))
  if (selected.includes('DOM'))
    warnings.add(
      t(
        'Semak pilihan masa am/pm dan sertakan alamat kerja tambahan jika berkaitan.',
        'Check am/pm and any additional work addresses.',
      ),
    )
  if (!m.code && selected.some((f) => !['B1', 'S1'].includes(f)))
    warnings.add(t('Kod majikan kosong.', 'Employer code is blank.'))
  if (!m.employer)
    warnings.add(t('Nama majikan belum diisi.', 'Employer name is blank.'))
  if (selected.includes('B1'))
    warnings.add(
      t(
        'Borang 1 mempunyai pertindihan tajuk asal. Penggunaan rasmi belum diluluskan.',
        'Form 1 has a known title overlap. Official use is not approved.',
      ),
    )
  for (const f of selected) {
    const table = ['B2', 'S2'].includes(f),
      single = ['DOM', 'PA'].includes(f),
      lay = templates[f].layout
    const group = workers.filter((w) => w.forms.includes(f))
    const pages = []
    if (table || single) {
      if (!group.length)
        warnings.add(
          f +
            t(
              ' · Tiada pekerja dipilih. Halaman kosong disediakan.',
              ' · No workers selected. A blank page will be prepared.',
            ),
        )
    }
    const pageCount = table
      ? Math.ceil(group.length / 10)
      : single
        ? group.length
        : 1
    for (let p = 0; p < Math.max(1, pageCount); p++) {
      const marks = [],
        missing = new Set()
      const rows = table
        ? group.slice(p * 10, p * 10 + 10)
        : single
          ? group.slice(p, p + 1)
          : []
      if (!rows.length) rows.push({})
      rows.forEach((w, row) => {
        const vals = mapped(m, w, f)
        if ((table || single) && !w.name)
          warnings.add(
            f + t(' · Semak nama pekerja.', ' · Check employee names.'),
          )
        if (table && w.name && (!w.id || !w.start))
          warnings.add(
            f +
              t(' · Semak ID dan tarikh mula.', ' · Check ID and start date.'),
          )
        function tick(k, x, y) {
          marks.push([
            k,
            'X',
            Math.round(x * 412.5) / 100,
            Math.round(y * 412.5) / 100,
          ])
        }
        for (const [k, raw] of Object.entries(vals)) {
          if (row && k[0] !== 'A') continue
          let v = strings(raw)
          if (!v) {
            if (templates[f].stars.includes(k)) missing.add(k)
            continue
          }
          let slots = lay[k]
          if (table && k.startsWith('A')) slots = slots[row]
          if (['B1', 'S1'].includes(f)) {
            const b = f === 'B1'
            if (k === 'A8.1') {
              if (v === 'sdn') v = 'X'
              else if (v === 'bhd') {
                tick(k, 205, b ? 446 : 485)
                continue
              } else if (v === 'plt') {
                tick(k, 102, b ? 476 : 505)
                continue
              } else if (['sole', 'partner'].includes(v)) {
                const solo = v === 'sole'
                if (!solo && !b) {
                  warnings.add(
                    t(
                      'SIP 1 · Kotak perkongsian asal bertindih. Semak dan tandakan secara manual.',
                      'SIP 1 · Printed partnership boxes overlap. Review and mark manually.',
                    ),
                  )
                  continue
                }
                tick(k, solo ? (b ? 284 : 298) : 436, b ? 445 : 479)
                const j = ['ssm', 'agency', 'none'].indexOf(m.registry)
                if (j >= 0)
                  tick(
                    k,
                    solo ? (b ? 299 : 298) : 451,
                    (b ? 462 : 492) + j * 13.5,
                  )
                continue
              } else {
                if (!m.other)
                  warnings.add(
                    f + t(' · Semak A8.2 lain-lain.', ' · Check A8.2 other.'),
                  )
                continue
              }
            }
            if (k === 'A9') {
              tick(
                k,
                { portal: 187, bank: 284, cd: 377, form: 446 }[v],
                b ? 529 : 556,
              )
              continue
            }
          }
          if (f === 'ID' && k === 'T1') {
            tick(k, v === 'new' ? 167 : 362, 145)
            continue
          }
          if (f === 'ID' && k === 'A3') {
            tick(k, v === 'main' ? 190 : 255, 244)
            continue
          }
          if ((f === 'PA' && k === 'A9') || (f === 'DOM' && k === 'A5')) {
            tick(
              k,
              f === 'PA' ? (v === 'L' ? 416 : 476) : v === 'L' ? 420 : 479,
              f === 'PA' ? 298 : 146,
            )
            continue
          }
          if (
            f === 'DOM' &&
            ['A17a', 'A17b'].includes(k) &&
            !/^([01]\d|2[0-3])[0-5]\d$/.test(v)
          ) {
            errors.push('DOM · ' + k + ' — HHMM (0000–2359)')
            continue
          }
          if (f === 'DOM' && k === 'A18') {
            if (v === 'oral') slots = lay.A18_oral
            v = 'X'
          }
          const issue =
            f +
            ' · ' +
            k +
            (w.uid
              ? t(' (pekerja ', ' (worker ') + (workers.indexOf(w) + 1) + ')'
              : '')
          if (!slots || v.length > slots.length) {
            errors.push(
              issue +
                ' — ' +
                v.length +
                '/' +
                (slots?.length || 0) +
                t(
                  ' aksara. Semak teks atau gunakan lampiran yang dibenarkan.',
                  ' characters. Check text or use an authorised attachment.',
                ),
            )
            continue
          }
          if (!/^[ -~]+$/.test(v)) {
            errors.push(
              issue +
                t(
                  ' · Aksara tidak disokong. Tiada teks dipotong.',
                  ' · Unsupported character. Nothing was truncated.',
                ),
            )
            continue
          }
          Array.from(v).forEach((ch, i) => {
            if (ch !== ' ') marks.push([k, ch, ...slots[i]])
          })
        }
      })
      if (missing.size)
        warnings.add(
          f +
            ' · ' +
            t(
              'Semak medan bertanda * mengikut kes ',
              'Review starred fields where applicable ',
            ) +
            [...missing].join(', '),
        )
      pages.push(marks)
    }
    jobs.push({ f, pages })
  }
  return { jobs, warnings: [...warnings], errors }
}
async function makePDF({ f, pages }) {
  const { PDFDocument, PDFName: N, PDFArray } = PDFLib
  const raw = Uint8Array.from(atob(templates[f].pdf), (x) => x.charCodeAt(0))
  const hash = Array.from(
    new Uint8Array(await crypto.subtle.digest('SHA-256', raw)),
    (x) => x.toString(16).padStart(2, '0'),
  ).join('')
  if (hash !== templates[f].hash) throw Error('SHA-256 ' + f)
  const input = await PDFDocument.load(raw, { updateMetadata: false }),
    doc = await PDFDocument.create({ updateMetadata: false })
  const ctx = doc.context,
    font = ctx.register(
      ctx.obj({
        Type: 'Font',
        Subtype: 'Type1',
        BaseFont: 'Courier',
        Encoding: 'WinAnsiEncoding',
      }),
    )
  for (const marks of pages) {
    const [page] = await doc.copyPages(input, [0])
    doc.addPage(page)
    const rot = page.getRotation().angle,
      node = page.node
    if (rot !== (['B2', 'S2'].includes(f) ? 90 : 0)) throw Error('Rotation')
    const orig = node.get(N.of('Contents'))
    const fonts = node.Resources().lookup(N.of('Font'))
    fonts.set(N.of('AuditMono'), font)
    let s = '\nQ q 0 g\n'
    for (const [k, ch, x, y] of marks) {
      const u = (x * 0.24 - 2.1).toFixed(4),
        v = y * 0.24 + 2.03
      const mat = rot
        ? '0 1 -1 0 ' + v.toFixed(4) + ' ' + u
        : '1 0 0 1 ' + u + ' ' + (792 - v).toFixed(4)
      s +=
        'BT /AuditMono 7 Tf ' +
        mat +
        ' Tm <' +
        ch.charCodeAt(0).toString(16).toUpperCase() +
        '> Tj ET\n'
    }
    node.set(
      N.of('Contents'),
      ctx.obj([
        ctx.register(ctx.stream('q\n')),
        orig,
        ctx.register(ctx.stream(s + 'Q')),
      ]),
    )
  }
  return doc.save({
    useObjectStreams: false,
    addDefaultPage: false,
    updateFieldAppearances: false,
  })
}
