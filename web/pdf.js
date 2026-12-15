const codes = ['B1', 'S1', 'B2', 'S2', 'ID', 'PA', 'DOM']
const strings = (v) => String(v ?? '').trim()
const dateDigits = (v) => (v ? v.split('-').reverse().join('') : '')
const titleCase = (v) =>
  strings(v)
    .replace(/\s+/g, ' ')
    .toLowerCase()
    .replace(/(^|[\s\-'’/().])([a-z])/g, (_, a, b) => a + b.toUpperCase())
const upperField = (v) => strings(v).replace(/\s+/g, ' ').toUpperCase()
const emailField = (v) => strings(v).replace(/\s+/g, '').toLowerCase()
const icFormat = (v) => {
  const d = strings(v).replace(/\D/g, '')
  if (d.length > 12) return d
  if (d.length <= 6) return d
  if (d.length <= 8) return d.slice(0, 6) + '-' + d.slice(6)
  return d.slice(0, 6) + '-' + d.slice(6, 8) + '-' + d.slice(8)
}
const phoneFormat = (v) => {
  let d = strings(v).replace(/\D/g, '')
  if (d.startsWith('60')) d = '0' + d.slice(2)
  else if (d && !d.startsWith('0')) d = '0' + d
  if (!/^0(1|[3-9])/.test(d) || d.length < 8) return d
  const p = d.startsWith('01') || d.startsWith('08') ? 3 : 2
  return d.slice(0, p) + '-' + d.slice(p)
}
const fieldKind = {
  employer: 'title',
  company: 'title',
  other: 'title',
  trade: 'title',
  address: 'title',
  city: 'title',
  state: 'title',
  premise: 'title',
  pState: 'title',
  country: 'title',
  rep: 'title',
  app: 'title',
  sign: 'title',
  job: 'title',
  signJob: 'title',
  name: 'title',
  site: 'title',
  link: 'title',
  kin: 'title',
  kinAddress: 'title',
  relation: 'title',
  scope: 'title',
  reg: 'upper',
  code: 'upper',
  pass: 'upper',
  permit: 'upper',
  kind: 'upper',
  race: 'upper',
  sex: 'upper',
  type: 'lower',
  box: 'upper',
  bag: 'upper',
  wdt: 'upper',
  pBox: 'upper',
  pBag: 'upper',
  pWdt: 'upper',
  post: 'digits',
  pPost: 'digits',
  from: 'digits',
  to: 'digits',
  personalID: 'ic',
  repID: 'ic',
  appID: 'ic',
  signID: 'ic',
  id: 'ic',
  tel: 'phone',
  mobile: 'phone',
  mobile2: 'phone',
  fax: 'phone',
  personalTel: 'phone',
  repTel: 'phone',
  appTel: 'phone',
  signTel: 'phone',
  signFax: 'phone',
  phone: 'phone',
  kinPhone: 'phone',
  home: 'phone',
  email: 'email',
  personalEmail: 'email',
  repEmail: 'email',
  appEmail: 'email',
  signEmail: 'email',
  kinEmail: 'email',
}
function normalizeField(k, v) {
  const s = strings(v),
    kind = fieldKind[k]
  if (kind === 'title') return titleCase(s)
  if (kind === 'upper') return upperField(s)
  if (kind === 'lower') return s.replace(/\s+/g, ' ').toLowerCase()
  if (kind === 'ic') return icFormat(s)
  if (kind === 'phone') return phoneFormat(s)
  if (kind === 'email') return emailField(s)
  if (kind === 'digits') return s.replace(/\D/g, '')
  return s.replace(/[ \t]+/g, ' ')
}
const fitKind = {
  B2: { A2: 'ic', A8: 'phone', B5: 'ic', B7: 'phone' },
  S2: { A2: 'ic', A8: 'phone', B5: 'ic', B7: 'phone' },
  B1: { A4: 'phone', A5: 'phone', A6: 'phone', B3: 'ic' },
  S1: { A4: 'phone', A5a: 'phone', A5b: 'phone', A6: 'phone', B3: 'ic' },
  ID: { A1: 'ic', B2: 'ic', B3: 'phone' },
  PA: {
    A11: 'phone',
    A12: 'phone',
    B3: 'phone',
    B4: 'phone',
    B5: 'ic',
    C3: 'phone',
  },
  DOM: {
    A7: 'phone',
    A8: 'phone',
    A10: 'ic',
    B5: 'ic',
    B7: 'phone',
    C3: 'phone',
  },
}
const compactValue = (v) => String(v).replace(/[-\s().]/g, '')
const gapAt = (slots, i = 3) => {
  if (
    !slots ||
    slots.length <= i ||
    !Array.isArray(slots[0]) ||
    typeof slots[0][0] !== 'number'
  )
    return false
  const d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])
  const step = d(slots[1], slots[0])
  return step > 0 && d(slots[i], slots[i - 1]) > step * 1.5
}
const manualDate = {
  B1: [408, 618],
  S1: [408, 644],
  B2: [595, 482],
  S2: [595, 482],
  PA: [418, 726],
  DOM: [472, 752],
  ID: [488, 581],
}
const dateSlots = (x, y) => {
  const out = []
  for (let j = 0; j < 8; j++) {
    const px =
      x + 7 + 13.6 * j + (j >= 2 ? 2.3 : 0) + (j >= 4 ? 2.3 : 0)
    out.push([
      Math.round(px * 4.125 * 100) / 100,
      Math.round(y * 4.125 * 100) / 100,
    ])
  }
  return out
}
/* Kotak tandatangan dalam pt paparan (bukan skala 800 manualDate), diukur
   daripada templat tersemat: ruang kosong di atas garisan tandatangan. */
const sigBox = {
  B1: { x: 89.1, y: 576.5, w: 133.2, h: 24.5 },
  S1: { x: 88.9, y: 602.5, w: 132.7, h: 24.5 },
  B2: { x: 84.4, y: 466, w: 137.8, h: 17.5 },
  S2: { x: 84.4, y: 466, w: 137, h: 17.5 },
  ID: { x: 58.35, y: 558, w: 110, h: 19.5 },
  PA: { x: 255.2, y: 686.5, w: 244.4, h: 12.5 },
  DOM: { x: 242.3, y: 710, w: 182, h: 12.5 },
}
const sigRect = (f) => ({ ...sigBox[f], rot: ['B2', 'S2'].includes(f) ? 90 : 0 })
const fitSignature = (iw, ih, r) => {
  const s = Math.min((r.w * 0.92) / iw, (r.h * 0.92) / ih)
  const w = iw * s,
    h = ih * s
  return { x: r.x + (r.w - w) / 2, y: r.y + (r.h - h) / 2, w, h }
}
const sigMatrix = (r, rot) =>
  rot
    ? [0, r.w, -r.h, 0, r.y + r.h, r.x]
    : [r.w, 0, 0, r.h, r.x, 792 - (r.y + r.h)]
/* Seksyen C borang ID: garisan asal dan baseline untuk nama/tarikh. */
const idSectionC = {
  signLine: { x1: 55.5, x2: 171.2, y: 591.12 },
  dateLine: { x1: 483.1, x2: 548.9, y: 590.64 },
  nameBaseline: 586.5,
  dateBaseline: 586,
  step: 4.2,
}
const lineMid = (l) => (l.x1 + l.x2) / 2
const glyphSlots = (text, line, baseline, step = 4.2) => {
  const start = lineMid(line) - (text.length * step) / 2
  return Array.from(text, (_, i) => [
    Math.round(((start + i * step + 2.1) / 0.24) * 100) / 100,
    Math.round(((baseline - 2.03) / 0.24) * 100) / 100,
  ])
}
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
  const company = m.sameName ? m.employer : m.company || m.employer,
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
function surPages(m, jobs, t) {
  const company = strings(
    m.sameName ? m.employer : m.company || m.employer,
  )
  const rep = { name: m.rep, id: m.repID, tel: m.repTel, job: m.job }
  const signer = m.sameSigner
    ? rep
    : { name: m.sign, id: m.signID, tel: m.signTel, job: m.signJob }
  const entities = {
    sole: t('Tuanpunyaan tunggal', 'Sole proprietor'),
    partner: t('Perkongsian', 'Partnership'),
    sdn: 'Sendirian Berhad',
    bhd: 'Berhad',
    plt: t('Perkongsian Liabiliti Terhad', 'Limited liability partnership'),
    association: t('Pertubuhan / Persatuan', 'Association / Society'),
    coop: t('Koperasi', 'Cooperative'),
    individual: t('Individu', 'Individual'),
    domestic: t('Majikan pekerja domestik', 'Household employer'),
    other: t('Lain-lain', 'Other'),
  }
  const names = {
    B1: t('Borang 1 - Pendaftaran Majikan', 'Form 1 - Employer registration'),
    S1: t('Borang SIP 1 - Pendaftaran Majikan', 'SIP 1 - Employer registration'),
    B2: t('Borang 2 - Pendaftaran Pekerja', 'Form 2 - Employee registration'),
    S2: t('Borang SIP 2 - Pendaftaran Pekerja', 'SIP 2 - Employee registration'),
    ID: t('Permohonan ID Portal', 'Portal ID application'),
    PA: t('Pekerja asing', 'Foreign workers'),
    DOM: t('Pekerja domestik', 'Domestic workers'),
  }
  const T = (x, y, s, sz = 9, b = 0, c = 0) => ['T', x, y, sz, b, c, s]
  const B = (x, y, w, h, c = 0, wdt = 1) => ['B', x, y, w, h, c, wdt]
  const L = (x1, y1, x2, y2, c = 0) => ['L', x1, y1, x2, y2, c]
  const sigSlot = (line, x, y, sz = 9) => {
    const key = line.includes('Tandatangan') ? 'Tandatangan' : 'Signature'
    const i = line.indexOf(key)
    if (i < 0) return null
    const m2 = /^[^_]*?(_+)/.exec(line.slice(i + key.length))
    if (!m2) return null
    const ch = 0.6 * sz
    const start = x + (i + key.length + m2[0].length - m2[1].length) * ch
    return ['I', start, y - 13, m2[1].length * ch, 12]
  }
  const ctr = (s, sz) => (612 - s.length * 0.6 * sz) / 2
  const wrap = (s, n = 92) => {
    const words = strings(s).split(/\s+/).filter(Boolean)
    const out = []
    let line = ''
    for (const w of words) {
      const next = line ? line + ' ' + w : w
      if (next.length > n && line) {
        out.push(line)
        line = w
      } else line = next
    }
    if (line) out.push(line)
    return out.length ? out : ['']
  }
  const val = (v) => strings(v) || t('(tiada)', '(none)')
  const draf = t(
    'DRAF · BUKAN DOKUMEN RASMI PERKESO',
    'DRAFT · NOT AN OFFICIAL PERKESO DOCUMENT',
  )
  const head = (p) => {
    p.push(
      T(
        54,
        40,
        t(
          'DAFTAR PINTAR PERKESO · VERSI UJIAN TEMPATAN · DATA SINTETIK SAHAJA',
          'DAFTAR PINTAR PERKESO · LOCAL TEST VERSION · SYNTHETIC DATA ONLY',
        ),
        7,
        0,
        1,
      ),
    )
    p.push(B(54, 52, 504, 20, 2))
    p.push(T(ctr(draf, 10), 58, draf, 10, 1, 2))
  }
  const p1 = []
  head(p1)
  const judul = t('SURAT PENGESAHAN BERSAMA', 'JOINT COVER LETTER')
  const sub = t('LAMPIRAN PENGEMUKAAN PORTAL ASSIST', 'PORTAL ASSIST SUBMISSION ATTACHMENTS')
  p1.push(T(ctr(judul, 14), 92, judul, 14, 1))
  p1.push(T(ctr(sub, 10), 112, sub, 10, 1))
  let y = 142
  const surDate = /^\d{8}$/.test(dateDigits(strings(m.formDate)))
    ? dateDigits(strings(m.formDate)).replace(
        /(\d{2})(\d{2})(\d{4})/,
        '$1/$2/$3',
      )
    : '______ / ______ / ____________'
  p1.push(T(54, y, t('Tarikh: ', 'Date: ') + surDate))
  y += 24
  p1.push(T(54, y, 'Tuan/Puan,'))
  y += 14
  p1.push(T(54, y, t('Dengan hormatnya,', 'Dear Sir/Madam,')))
  y += 16
  for (const line of wrap(t(
    'Saya mengesahkan pakej borang pendaftaran berikut telah dilengkapkan menggunakan aplikasi Daftar Pintar PERKESO dan sedia dihantar bersama-sama surat ini melalui Portal ASSIST.',
    'I confirm that the following registration package was prepared with the Daftar Pintar PERKESO application and is ready to be submitted together with this letter through the ASSIST Portal.',
  )))
    p1.push(T(54, y, line)),
      (y += 13)
  y += 8
  p1.push(T(54, y, t('MAJIKAN', 'EMPLOYER'), 10, 1))
  y += 15
  const rows = [
    [t('Nama majikan', 'Employer name'), val(m.employer)],
    [t('No. pendaftaran', 'Registration no.'), val(m.reg)],
    [
      t('Jenis urusan', 'Service'),
      t('Majikan baharu', 'New employer') +
        (m.entity ? ' · ' + (entities[m.entity] || m.entity) : ''),
    ],
    [
      t('Alamat', 'Address'),
      val(m.address) + ', ' + val(m.post) + ' ' + val(m.state),
    ],
    [
      t('Wakil', 'Representative'),
      val(rep.name) + ' · ' + t('No. KP', 'ID no.') + ': ' + val(rep.id),
    ],
    [
      t('Jawatan', 'Position'),
      val(rep.job) + ' · ' + t('Telefon', 'Phone') + ': ' + val(rep.tel),
    ],
  ]
  for (const [k, v] of rows) {
    const lines = wrap(v, 66)
    p1.push(T(60, y, k + ' :'))
    lines.forEach((line, i) => p1.push(T(200, y + i * 13, line)))
    y += 13 * lines.length
  }
  y += 6
  p1.push(T(54, y, t('BORANG TERJANA', 'GENERATED FORMS'), 10, 1))
  y += 15
  if (!jobs.length) p1.push(T(60, y, t('- tiada -', '- none -')))
  for (const j of jobs) {
    p1.push(B(60, y, 9, 9))
    p1.push(
      T(76, y, (names[j.f] || j.f) + ' · ' + j.pages.length + t(' halaman', ' page(s)')),
    )
    y += 15
  }
  y += 6
  p1.push(
    T(54, y, t('LAMPIRAN BERSAMA (tanda yang disertakan)', 'ATTACHMENTS (tick those enclosed)'), 10, 1),
  )
  y += 15
  for (const a of [
    t('Salinan kad pengenalan wakil majikan', 'Copy of the representative identity card'),
    t('Salinan SSM / lesen perniagaan / dokumen pendaftaran entiti', 'Copy of SSM / business licence / entity registration document'),
    t('Peta lakaran lokasi perniagaan (halaman berikutnya)', 'Sketch map of the business location (next page)'),
    t('Dokumen lain (nyatakan): ______________________________', 'Other documents (state): ______________________________'),
  ]) {
    p1.push(B(60, y, 9, 9))
    p1.push(T(76, y, a))
    y += 15
  }
  y += 6
  p1.push(T(54, y, t('PENGESAHAN PENYEDIA', 'PREPARER DECLARATION'), 10, 1))
  y += m.esig ? 34 : 15
  const decl =
    t(
      'Tandatangan: ______________________________    Tarikh: ',
      'Signature: ______________________________    Date: ',
    ) + surDate
  p1.push(T(60, y, decl))
  p1.push(sigSlot(decl, 60, y))
  y += 14
  p1.push(T(60, y, t('Nama: ', 'Name: ') + val(signer.name)))
  y += 13
  p1.push(
    T(
      60,
      y,
      t('No. kad pengenalan: ', 'Identity card no.: ') +
        val(signer.id) +
        '    ' +
        t('Jawatan: ', 'Position: ') +
        val(signer.job),
    ),
  )
  const nota1 = t(
    'Surat ini draf penjanaan tempatan dan bukan pengesahan atau kelulusan rasmi PERKESO.',
    'This letter is a locally generated draft and not an official PERKESO confirmation or approval.',
  )
  const nota2 = t(
    'Pengemukaan sebenar melalui Portal ASSIST tertakluk kepada semakan PERKESO.',
    'The actual submission through the ASSIST Portal remains subject to PERKESO review.',
  )
  p1.push(T(ctr(nota1, 7), 750, nota1, 7, 0, 1))
  p1.push(T(ctr(nota2, 7), 761, nota2, 7, 0, 1))
  const p2 = []
  head(p2)
  const judul2 = t('PETA LAKARAN LOKASI PERNIAGAAN', 'SKETCH MAP OF BUSINESS LOCATION')
  p2.push(T(ctr(judul2, 13), 92, judul2, 13, 1))
  let y2 = 124
  p2.push(T(54, y2, t('Nama perusahaan: ', 'Business name: ') + val(company)))
  y2 += 13
  for (const [i, line] of wrap(t('Alamat: ', 'Address: ') + val(m.address) + ', ' + val(m.post) + ' ' + val(m.state)).entries())
    p2.push(T(54, y2 + i * 13, line))
  p2.push(B(54, 168, 504, 396, 0, 1.5))
  p2.push(T(ctr(t('Lakar peta lokasi di sini selepas cetak.', 'Sketch the location map here after printing.'), 8), 350, t('Lakar peta lokasi di sini selepas cetak.', 'Sketch the location map here after printing.'), 8, 0, 1))
  p2.push(T(ctr(t('Tandakan (X) bangunan perusahaan, jalan utama dan mercu tanda.', 'Mark (X) the business building, main road and landmark.'), 8), 364, t('Tandakan (X) bangunan perusahaan, jalan utama dan mercu tanda.', 'Mark (X) the business building, main road and landmark.'), 8, 0, 1))
  p2.push(T(499, 176, 'U', 10, 1))
  p2.push(L(504, 214, 504, 188))
  p2.push(L(504, 188, 499, 196))
  p2.push(L(504, 188, 509, 196))
  let y3 = 584
  for (const [i, line] of [
    t('Jalan utama berdekatan : ________________________________________________', 'Nearest main road       : ________________________________________________'),
    t('Mercu tanda            : ________________________________________________', 'Landmark                : ________________________________________________'),
    t('Dilakar oleh           : ____________________  Tandatangan: ________________', 'Drawn by                : ____________________  Signature: ________________'),
  ].entries()) {
    if (i === 2 && m.esig) y3 += 16
    p2.push(T(54, y3, line))
    p2.push(sigSlot(line, 54, y3))
    y3 += 14
  }
  const nota3 = t(
    'Bingkai sengaja dikosongkan untuk lakaran tangan. Peta ini lampiran manual, bukan lakaran berskala.',
    'The frame is intentionally blank for a hand sketch. This map is a manual attachment, not a scale drawing.',
  )
  p2.push(T(ctr(nota3, 7), 750, nota3, 7, 0, 1))
  return [p1, p2]
}
function plan(m, workers, selected, t) {
  const warnings = new Set(),
    errors = [],
    jobs = [],
    newEmployer = m.mode === 'new'
  if (selected.some((f) => ['B1', 'S1', 'ID'].includes(f)) && !m.reg)
    warnings.add(
      t(
        'Semak nombor pendaftaran atau pengenalan.',
        'Review registration or identification number.',
      ),
    )
  if (
    selected.some((f) => ['B1', 'S1', 'B2', 'S2', 'PA'].includes(f)) &&
    !(m.sameName ? m.employer : m.company || m.employer)
  )
    warnings.add(t('Nama perusahaan kosong.', 'Business name is blank.'))
  if (selected.includes('DOM'))
    warnings.add(
      t(
        'Semak pilihan masa am/pm dan sertakan alamat kerja tambahan jika berkaitan.',
        'Check am/pm and any additional work addresses.',
      ),
    )
  if (
    !m.code &&
    !newEmployer &&
    selected.some((f) => !['B1', 'S1'].includes(f))
  )
    warnings.add(
      t(
        'Kod majikan / MyCoID kosong.',
        'Employer code / MyCoID is blank.',
      ),
    )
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
      lay = templates[f].layout,
      codeField = ['B2', 'S2'].includes(f)
        ? 'H1'
        : ['PA', 'DOM'].includes(f)
          ? 'B1'
          : ''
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
            if (
              templates[f].stars.includes(k) &&
              !(newEmployer && k === codeField)
            )
              missing.add(k)
            continue
          }
          let slots = lay[k]
          if (table && k.startsWith('A')) slots = slots[row]
          const fk = fitKind[f] && fitKind[f][k]
          if (fk === 'phone' && gapAt(slots)) {
            v = compactValue(v)
          } else if (fk && slots && v.length > slots.length) {
            const compact = compactValue(v)
            if (compact.length <= slots.length) v = compact
          }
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
          const centred =
            f === 'ID' && k === 'C2'
              ? glyphSlots(v, idSectionC.signLine, idSectionC.nameBaseline)
              : null
          Array.from(v).forEach((ch, i) => {
            if (ch !== ' ')
              marks.push([k, ch, ...(centred ? centred[i] : slots[i])])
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
      const dateKey = {
        B1: 'B5',
        S1: 'B5',
        B2: 'B2',
        S2: 'B2',
        PA: 'D4',
        DOM: 'D3',
        ID: 'C5',
      }[f]
      const datePos = manualDate[f]
      const dateValue = dateDigits(strings(m.formDate))
      if (dateKey && datePos && /^\d{8}$/.test(dateValue)) {
        if (f === 'ID') {
          const text =
            dateValue.slice(0, 2) +
            '/' +
            dateValue.slice(2, 4) +
            '/' +
            dateValue.slice(4)
          const boxes = glyphSlots(text, idSectionC.dateLine, idSectionC.dateBaseline)
          Array.from(text).forEach((ch, i) =>
            marks.push([dateKey, ch, ...boxes[i]]),
          )
        } else {
          const dateBoxes = dateSlots(datePos[0], datePos[1])
          for (let i = 0; i < 8; i++)
            marks.push([dateKey, dateValue[i], ...dateBoxes[i]])
        }
      }
      pages.push(marks)
    }
    jobs.push({ f, pages })
  }
  if (m.mode === 'new')
    jobs.push({ f: 'Surat', pages: surPages(m, jobs, t) })
  return { jobs, warnings: [...warnings], errors }
}
async function makeSurPDF(pages, sig) {
  const { PDFDocument, StandardFonts, rgb } = PDFLib
  const doc = await PDFDocument.create({ updateMetadata: false })
  const mono = await doc.embedFont(StandardFonts.Courier)
  const bold = await doc.embedFont(StandardFonts.CourierBold)
  const img = sig
    ? sig.kind === 'jpg'
      ? await doc.embedJpg(sig.bytes)
      : await doc.embedPng(sig.bytes)
    : null
  const colors = [
    rgb(0, 0, 0),
    rgb(0.45, 0.45, 0.45),
    rgb(0.55, 0.05, 0.05),
  ]
  for (const ops of pages) {
    const page = doc.addPage([612, 792])
    for (const op of ops) {
      if (!op) continue
      if (op[0] === 'I') {
        if (!img) continue
        const [, x, y, w, h] = op
        const fit = fitSignature(img.width, img.height, { x, y, w, h })
        page.drawImage(img, {
          x: fit.x,
          y: 792 - fit.y - fit.h,
          width: fit.w,
          height: fit.h,
        })
      } else if (op[0] === 'T') {
        const [, x, y, sz, b, c, s] = op
        page.drawText(s, {
          x,
          y: 792 - y - sz,
          size: sz,
          font: b ? bold : mono,
          color: colors[c],
        })
      } else if (op[0] === 'B') {
        const [, x, y, w, h, c, bw] = op
        page.drawRectangle({
          x,
          y: 792 - y - h,
          width: w,
          height: h,
          borderColor: colors[c],
          borderWidth: bw,
        })
      } else if (op[0] === 'L') {
        const [, x1, y1, x2, y2, c] = op
        page.drawLine({
          start: { x: x1, y: 792 - y1 },
          end: { x: x2, y: 792 - y2 },
          thickness: 1,
          color: colors[c],
        })
      }
    }
  }
  if (sig) markSigned(doc, sig)
  return doc.save({ useObjectStreams: false, addDefaultPage: false })
}
function markSigned(doc, sig) {
  const at = sig.at || new Date().toISOString()
  doc.setSubject(
    'Tandatangan elektronik (imej): ' + (sig.name || '-') + ' · ' + at,
  )
  doc.setKeywords(['tandatangan-elektronik', 'draf-tempatan'])
}
async function makePDF({ f, pages }, sig) {
  if (f === 'Surat') return makeSurPDF(pages, sig)
  const { PDFDocument, PDFName: N, PDFArray, PDFDict } = PDFLib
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
  const img = sig
    ? sig.kind === 'jpg'
      ? await doc.embedJpg(sig.bytes)
      : await doc.embedPng(sig.bytes)
    : null
  const rect = sig ? sigRect(f) : null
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
    const streams = [
      ctx.register(ctx.stream('q\n')),
      orig,
      ctx.register(ctx.stream(s + 'Q')),
    ]
    if (img) {
      const fit = fitSignature(img.width, img.height, rect)
      const mat = sigMatrix(fit, rect.rot)
        .map((v) => v.toFixed(4))
        .join(' ')
      const res = node.Resources()
      let xo = res.lookup(N.of('XObject'))
      if (!(xo instanceof PDFDict)) {
        xo = ctx.obj({})
        res.set(N.of('XObject'), xo)
      }
      xo.set(N.of('Sig'), img.ref)
      streams.push(ctx.register(ctx.stream('q 0 g ' + mat + ' cm /Sig Do Q\n')))
    }
    node.set(N.of('Contents'), ctx.obj(streams))
  }
  if (sig) markSigned(doc, sig)
  return doc.save({
    useObjectStreams: false,
    addDefaultPage: false,
    updateFieldAppearances: false,
  })
}
