'use strict'
let en = false,
  step = -1,
  m = {},
  workers = [],
  chosen = [],
  manual = false,
  previews = [],
  active = 0,
  revision = 0,
  staged = [],
  msg = '',
  busy = false,
  uid = 0
const t = (a, b) => (en ? b : a)
const todayISO = () => {
  const d = new Date()
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10)
}
const esc = (x) =>
  String(x ?? '').replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';')
const root = document.getElementById('root')
const icon = (k) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
  icons[k]
    .map(
      ([tag, attrs]) =>
        '<' +
        tag +
        ' ' +
        Object.entries(attrs)
          .map(([a, v]) => a + '="' + esc(v) + '"')
          .join(' ') +
        '/>',
    )
    .join('') +
  '</svg>'
const btn = (id, text, ic = '', cls = '') =>
  '<button type="button" data-act="' +
  id +
  '" class="' +
  cls +
  '">' +
  (ic ? icon(ic) : '') +
  text +
  '</button>'
const grid = (...s) => '<div class="grid">' + s.join('') + '</div>'
const detail = (title, content) =>
  '<details><summary>' + title + '</summary>' + content + '</details>'
const block = (title, content) =>
  '<div class="field-block"><h4>' + title + '</h4>' + content + '</div>'
const title = (x) => '<h3>' + x + '</h3>'
const note = (x, c = 'note') => '<div class="' + c + '">' + x + '</div>'
const nameOf = (f) =>
  ({
    B1: t('Borang 1 · Majikan', 'Form 1 · Employer'),
    B2: t('Borang 2 · Pekerja', 'Form 2 · Employees'),
    S1: t('SIP 1 · Majikan', 'EIS 1 · Employer'),
    S2: t('SIP 2 · Pekerja', 'EIS 2 · Employees'),
    ID: t('Permohonan ID Portal', 'Portal ID application'),
    DOM: t('Pekerja domestik', 'Domestic workers'),
    PA: t('Pekerja asing', 'Foreign workers'),
    Surat: t('Surat pengesahan + peta lakaran', 'Cover letter + sketch map'),
  })[f]
const types = () => ({
  local: t('Tempatan', 'Local'),
  foreign: t('Asing', 'Foreign'),
  dom: t('Domestik tempatan', 'Local domestic'),
  domForeign: t('Domestik asing', 'Foreign domestic'),
})
const modes = () => ({
  new: t('Majikan baharu', 'New employer'),
  existing: t('Majikan sedia ada', 'Existing employer'),
  worker: t('Pekerja tambahan', 'Additional employees'),
  portal: t('Permohonan ID Portal', 'Portal ID application'),
})
const entities = () => ({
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
})
const formsFor = (type) =>
  type === 'foreign'
    ? ['PA']
    : type === 'domForeign'
      ? ['DOM']
      : type === 'dom'
        ? ['DOM', 'S2']
        : ['B2', 'S2']
function invalidate() {
  revision++
  for (const a of previews) URL.revokeObjectURL(a.url)
  previews = []
  active = 0
  msg = ''
  busy = false
}
function reset() {
  invalidate()
  m = {}
  workers = []
  staged = []
  chosen = []
  manual = false
  step = -1
  uid = 0
}
function start(mode) {
  if (step < 0 && !m.mode) {
    m = {
      mode,
      type: 'local',
      sameName: true,
      formDate: todayISO(),
      esigMode: 'draw',
    }
    manual = false
  } else if (m.mode !== mode) {
    invalidate()
    m.mode = mode
    manual = false
    staged = []
  }
  step = 0
}
function header() {
  return (
    '<header><nav class="wrap">' +
    btn(
      'home',
      '<span class="mark">' +
        icon('Files') +
        '</span><span>Daftar Pintar<small>PERKESO</small></span>',
      '',
      'brand',
    ) +
    '<div class="row">' +
    (m.mode
      ? btn('reset', t('Reset', 'Reset'), 'RotateCcw')
      : btn('help', t('Panduan', 'Guide'), 'BookOpen', 'plain wide')) +
    btn('lang', en ? 'BM' : 'EN', 'Globe') +
    '</div></nav></header>'
  )
}
const disclaimer = () =>
  t(
    'PDF yang dijana ialah draf. Pendaftaran rasmi perlu dilengkapkan melalui saluran PERKESO termasuk Portal ASSIST.',
    'Generated PDFs are drafts. Complete official registration via PERKESO channels including the ASSIST Portal.',
  )
function landing() {
  const card = (mode, ic, label, desc) =>
    btn(
      'start-' + mode,
      '<span class="tile">' +
        icon(ic) +
        '</span><span>' +
        label +
        '<small>' +
        desc +
        '</small></span>' +
        icon('ChevronRight'),
      '',
      'card',
    )
  return (
    '<main><div class="hero"><div class="wrap"><div><div class="tag">' +
    icon('ShieldCheck') +
    t('Penyediaan borang majikan', 'Employer form preparation') +
    '</div><h1>' +
    t(
      'Isi Sekali.<br><span>Jana Pelbagai Borang.</span>',
      'Enter Once.<br><span>Generate Multiple Forms.</span>',
    ) +
    '</h1><p>' +
    t(
      'Sediakan borang pendaftaran PERKESO untuk majikan dan pekerja. Isi maklumat yang sama sekali sahaja, semak dan muat turun PDF.',
      'Prepare PERKESO forms for employers and employees. Enter shared details once, review and download your PDFs.',
    ) +
    '</p>' +
    btn(
      'start-new',
      (m.mode
        ? t('Sambung Pendaftaran', 'Resume registration')
        : t('Mulakan Pendaftaran', 'Start registration')) + icon('ArrowRight'),
      '',
      'primary',
    ) +
    '</div><div class="art" aria-hidden="true"><div class="sheet left"></div><div class="sheet back"></div><div class="sheet"><b>' +
    t('BORANG 1', 'FORM 1') +
    '</b><i></i><i></i><em></em><em></em><i></i><em></em></div><div class="seal">' +
    icon('Check') +
    '</div></div></div></div><div class="wrap"><div class="cards">' +
    card(
      'worker',
      'Users',
      t('Pendaftaran Pekerja', 'Employee registration'),
      t(
        'Tambah seorang atau import daripada Excel.',
        'Add an employee or import from Excel.',
      ),
    ) +
    card(
      'portal',
      'IdCard',
      nameOf('ID'),
      t(
        'Sediakan butiran pemohon atau wakil.',
        'Prepare applicant or representative details.',
      ),
    ) +
    '</div><section id="help"><h2>' +
    t('Cara menggunakan Daftar Pintar', 'How it works') +
    '</h2><div class="steps">' +
    [
      [
        t('Pilih urusan', 'Select a service'),
        t(
          'Nyatakan kategori majikan dan semak cadangan borang.',
          'Choose the employer category and review suggested forms.',
        ),
      ],
      [
        t('Isi maklumat', 'Enter details'),
        t(
          'Gunakan semula alamat dan butiran wakil yang sama.',
          'Reuse the same address or representative details.',
        ),
      ],
      [
        t('Semak dan cetak', 'Review and print'),
        t(
          'Pratonton PDF sebenar, kemudian muat turun satu persatu atau dalam ZIP.',
          'Preview the PDFs, then download individually or as a ZIP.',
        ),
      ],
    ]
      .map(
        ([a, b], i) =>
          '<article><b>0' +
          (i + 1) +
          '</b><h3>' +
          a +
          '</h3><p>' +
          b +
          '</p></article>',
      )
      .join('') +
    '</div></section><section class="cols"><div class="panel"><h2>' +
    t('Borang disokong', 'Supported forms') +
    '</h2>' +
    codes
      .map((k) => '<div class="pair"><b>' + k + '</b>' + nameOf(k) + '</div>')
      .join('') +
    '</div><div class="panel"><span class="tile mint">' +
    icon('LockKeyhole') +
    '</span><h3>' +
    t('Privasi dalam pelayar', 'Privacy in your browser') +
    '</h3><p>' +
    t(
      'Tiada akaun atau pangkalan data. Maklumat diproses pada peranti ini. Tekan Reset selepas selesai. Fail yang dimuat turun perlu dipadam secara berasingan.',
      'No account or database. Data stays on this device. Reset when finished. Delete downloaded files separately.',
    ) +
    '</p>' +
    note(disclaimer(), 'warn') +
    '</div></section></div></main>'
  )
}
function example(k) {
  return (
    {
      employer: t(
        'Contoh: Maju Jaya Sdn. Bhd. atau Ali bin Abu',
        'Example: Maju Jaya Sdn. Bhd. or Ali bin Abu',
      ),
      company: t(
        'Contoh: Kedai Makan Maju Jaya (jika berbeza)',
        'Example: Maju Jaya Restaurant (if different)',
      ),
      reg: t(
        'Contoh: 202301234567 atau 900101-14-5678',
        'Example: 202301234567 or 900101-14-5678',
      ),
      code: t(
        'Contoh: E1234567890 / MyCoID',
        'Example: E1234567890 / MyCoID',
      ),
      trade: t('Contoh: Kedai runcit', 'Example: Grocery shop'),
      other: t(
        'Contoh: Yayasan / badan berkanun',
        'Example: Foundation / statutory body',
      ),
      address: t(
        'Contoh: No. 12, Jalan Merdeka, Taman Maju',
        'Example: No. 12, Jalan Merdeka, Taman Maju',
      ),
      city: t('Contoh: Keningau', 'Example: Keningau'),
      post: t('Contoh: 89000', 'Example: 89000'),
      state: t('Contoh: Sabah', 'Example: Sabah'),
      premise: t(
        'Contoh: Lot 5, Jalan Perindustrian',
        'Example: Lot 5, Jalan Perindustrian',
      ),
      pPost: t('Contoh: 89000', 'Example: 89000'),
      pState: t('Contoh: Sabah', 'Example: Sabah'),
      tel: t('Contoh: 03-12345678', 'Example: 03-12345678'),
      email: t('Contoh: admin@syarikat.com', 'Example: admin@company.com'),
      mobile: t('Contoh: 012-3456789', 'Example: 012-3456789'),
      mobile2: t('Contoh: 019-8765432', 'Example: 019-8765432'),
      fax: t('Contoh: 03-12345678', 'Example: 03-12345678'),
      box: t('Contoh: 12345', 'Example: 12345'),
      bag: t('Contoh: 12345', 'Example: 12345'),
      wdt: t('Contoh: 12345', 'Example: 12345'),
      pBox: t('Contoh: 12345', 'Example: 12345'),
      pBag: t('Contoh: 12345', 'Example: 12345'),
      pWdt: t('Contoh: 12345', 'Example: 12345'),
      country: t('Contoh: Malaysia', 'Example: Malaysia'),
      personalID: t('Contoh: 900101-14-5678', 'Example: 900101-14-5678'),
      personalEmail: t('Contoh: ali@email.com', 'Example: ali@email.com'),
      personalTel: t('Contoh: 012-3456789', 'Example: 012-3456789'),
      rep: t('Contoh: Ali bin Abu', 'Example: Ali bin Abu'),
      repID: t('Contoh: 900101-14-5678', 'Example: 900101-14-5678'),
      repTel: t('Contoh: 012-3456789', 'Example: 012-3456789'),
      repEmail: t('Contoh: ali@email.com', 'Example: ali@email.com'),
      job: t('Contoh: Pengurus', 'Example: Manager'),
      signJob: t('Contoh: Pengurus', 'Example: Manager'),
      app: t('Contoh: Siti binti Ahmad', 'Example: Siti binti Ahmad'),
      appID: t('Contoh: 900101-14-5678', 'Example: 900101-14-5678'),
      appTel: t('Contoh: 012-3456789', 'Example: 012-3456789'),
      appEmail: t('Contoh: siti@email.com', 'Example: siti@email.com'),
      sign: t('Contoh: Ali bin Abu', 'Example: Ali bin Abu'),
      signID: t('Contoh: 900101-14-5678', 'Example: 900101-14-5678'),
      signTel: t('Contoh: 012-3456789', 'Example: 012-3456789'),
      signEmail: t('Contoh: ali@email.com', 'Example: ali@email.com'),
      signFax: t('Contoh: 03-12345678', 'Example: 03-12345678'),
      name: t('Contoh: Ahmad bin Ali', 'Example: Ahmad bin Ali'),
      id: t('Contoh: 900101-14-5678', 'Example: 900101-14-5678'),
      pass: t('Contoh: A12345678', 'Example: A12345678'),
      permit: t('Contoh: PLKS 123456', 'Example: PLKS 123456'),
      phone: t('Contoh: 012-3456789', 'Example: 012-3456789'),
      site: t(
        'Contoh: No. 12, Jalan Merdeka',
        'Example: No. 12, Jalan Merdeka',
      ),
      link: t(
        'Contoh: Bapa / Ibu / Suami',
        'Example: Father / Mother / Husband',
      ),
      from: t('Contoh: 0800', 'Example: 0800'),
      to: t('Contoh: 1700', 'Example: 1700'),
      scope: t(
        'Contoh: Menjaga rumah dan memasak',
        'Example: Housekeeping and cooking',
      ),
      kin: t('Contoh: Siti binti Ahmad', 'Example: Siti binti Ahmad'),
      kinAddress: t(
        'Contoh: No. 12, Jalan Merdeka',
        'Example: No. 12, Jalan Merdeka',
      ),
      kinPhone: t('Contoh: 012-3456789', 'Example: 012-3456789'),
      relation: t('Contoh: Isteri', 'Example: Wife'),
      kinEmail: t('Contoh: siti@email.com', 'Example: siti@email.com'),
      home: t('Contoh: 087-123456', 'Example: 087-123456'),
      kind: t('Contoh: KP', 'Example: KP'),
      race: t('Contoh: MYS', 'Example: MYS'),
      formDate: t('Contoh: 14/12/2026', 'Example: 14/12/2026'),
      dob: t('Contoh: 01/01/1990', 'Example: 01/01/1990'),
      start: t('Contoh: 01/01/2026', 'Example: 01/01/2026'),
      passFrom: t('Contoh: 01/01/2025', 'Example: 01/01/2025'),
      passTo: t('Contoh: 31/12/2029', 'Example: 31/12/2029'),
      permitFrom: t('Contoh: 01/01/2026', 'Example: 01/01/2026'),
      permitTo: t('Contoh: 31/12/2026', 'Example: 31/12/2026'),
      contractFrom: t('Contoh: 01/01/2026', 'Example: 01/01/2026'),
      contractTo: t('Contoh: 31/12/2026', 'Example: 31/12/2026'),
    }[k] || ''
  )
}
function field(o, k, label, options, kind = 'text') {
  const id = (o === m ? 'm' : o.uid) + '-' + k,
    val = o[k] ?? '',
    ex = kind === 'text' || kind === 'date' ? example(k) : '',
    a =
      'id="' +
      id +
      '" data-field="' +
      k +
      '" data-owner="' +
      (o === m ? 'm' : o.uid) +
      '"'
  if (kind === 'check')
    return (
      '<label class="check"><input type="checkbox" ' +
      a +
      (val ? ' checked' : '') +
      '>' +
      label +
      '</label>'
    )
  return (
    '<label>' +
    label +
    (options
      ? '<select ' +
        a +
        '><option value="">—</option>' +
        Object.entries(options)
          .map(
            ([v, l]) =>
              '<option value="' +
              v +
              '"' +
              (val === v ? ' selected' : '') +
              '>' +
              l +
              '</option>',
          )
          .join('') +
        '</select>'
      : '<input autocomplete="off" spellcheck="false" ' +
        a +
        ' type="' +
        kind +
        '" value="' +
        esc(val) +
        '"' +
        (kind === 'text' && ex
          ? ' placeholder="' + esc(ex) + '"'
          : '') +
        (ex ? ' title="' + esc(ex) + '"' : '') +
        '>') +
    '</label>'
  )
}
const F = (k, l, v) => field(m, k, l, v),
  check = (o, k, l) => field(o, k, l, null, 'check')
function formChecks() {
  return grid(
    ...codes.map(
      (k) =>
        '<label class="check"><input type="checkbox" data-form="' +
        k +
        '" ' +
        (chosen.includes(k) ? 'checked' : '') +
        '>' +
        nameOf(k) +
        '</label>',
    ),
  )
}
function intro() {
  return (
    grid(
      F('mode', t('Jenis urusan', 'Service'), modes()),
      F('entity', t('Entiti majikan', 'Employer entity'), entities()),
      F('method', t('Kaedah pengenalan majikan', 'Employer identification'), {
        ssm: 'SSM / MyCoID',
        kp: t('Kad pengenalan', 'Identity card'),
        passport: t('Pasport', 'Passport'),
        sabah: t('Lesen perniagaan Sabah', 'Sabah business licence'),
        sarawak: t('Lesen perniagaan Sarawak', 'Sarawak business licence'),
        agency: t('Agensi lain', 'Other agency'),
        other: t('Lain-lain', 'Other'),
      }),
      F(
        'nationality',
        t('Status kewarganegaraan majikan', 'Employer citizenship'),
        {
          local: t('Warganegara', 'Citizen'),
          foreign: t('Bukan warganegara', 'Non-citizen'),
          na: t('Tidak berkenaan', 'Not applicable'),
        },
      ),
      ['sole', 'partner'].includes(m.entity)
        ? F(
            'registry',
            t('Status pendaftaran perniagaan', 'Business registration'),
            {
              ssm: 'SSM',
              agency: t('Agensi lain', 'Other agency'),
              none: t('Tidak berdaftar', 'Unregistered'),
            },
          )
        : '',
      m.mode !== 'portal'
        ? F(
            'type',
            t('Kategori pekerja awal', 'Initial worker category'),
            types(),
          )
        : '',
    ) +
    note(
      t(
        'Pilih "Majikan baharu" jika belum mempunyai kod majikan. Kod majikan diperoleh selepas pendaftaran majikan.',
        'Choose "New employer" if you do not have an employer code yet. The employer code is issued after employer registration.',
      ),
    ) +
    note(
      t(
        'Cadangan sahaja. Sahkan keperluan dengan PERKESO, terutama kes campuran, majikan asing, lesen negeri dan domestik asing. Dokumen tambahan seperti pengisytiharan tanggungan mungkin diperlukan.',
        'Suggestions only. Confirm requirements with PERKESO, particularly mixed workforces, foreign employers, state licences and foreign domestic workers. Additional documents such as dependant declarations may be needed.',
      ),
    ) +
    title(t('Pilihan borang', 'Select forms')) +
    formChecks() +
    btn(
      'suggest',
      t('Gunakan cadangan semula', 'Restore suggestions'),
      'RotateCcw',
    )
  )
}
function employer() {
  const biz = chosen.some((x) => ['B1', 'S1'].includes(x)),
    id = chosen.includes('ID'),
    dom = chosen.includes('DOM'),
    pa = chosen.includes('PA')
  const enterprise = chosen.some((x) =>
    ['B1', 'S1', 'B2', 'S2', 'PA'].includes(x),
  )
  const address = biz || id || dom
  return (
    grid(
      F(
        'employer',
        t(
          'Nama majikan / perusahaan (entiti)',
          'Employer / business name (entity)',
        ),
      ),
      biz || id
        ? F(
            'reg',
            t(
              'No. pendaftaran / pengenalan mengikut kes',
              'Registration / identification as applicable',
            ),
          )
        : '',
      chosen.some((x) => !['B1', 'S1'].includes(x))
        ? F(
            'code',
            m.mode === 'new'
              ? t(
                  'No. kod majikan / MyCoID (kosongkan jika belum ada)',
                  'Employer code / MyCoID (leave blank if not available)',
                )
              : t(
                  'No. kod majikan / MyCoID (jika ada)',
                  'Employer code / MyCoID (if available)',
                ),
          )
        : '',
    ) +
    (m.mode === 'new' && chosen.some((x) => !['B1', 'S1'].includes(x))
      ? note(
          t(
            'Borang 2/SIP 2 mempunyai ruangan "No. Kod Majikan / MyCoID". Majikan baharu belum mempunyai kod majikan: masukkan MyCoID/No. pendaftaran perniagaan jika ada, atau biarkan kosong. Kod majikan dikeluarkan oleh PERKESO selepas pendaftaran.',
            'Form 2/EIS 2 has an "Employer Code / MyCoID" header. A new employer does not have an employer code yet: enter MyCoID/business registration number if available, or leave it blank. The employer code is issued by PERKESO after registration.',
          ),
        )
      : '') +
    (enterprise
      ? check(
          m,
          'sameName',
          t(
            'Nama perusahaan sama dengan nama majikan',
            'Business name matches employer',
          ),
        ) +
        grid(
          !m.sameName
            ? F(
                'company',
                t(
                  'Nama perusahaan (jika berbeza)',
                  'Business name (if different)',
                ),
              )
            : '',
          biz ? F('trade', t('Jenis perusahaan', 'Business activity')) : '',
          biz && !['sole', 'partner', 'sdn', 'bhd', 'plt'].includes(m.entity)
            ? F('other', t('Entiti lain (A8.2)', 'Other entity (A8.2)'))
            : '',
          biz
            ? F('pay', t('Kaedah bayaran', 'Payment method'), {
                portal: 'Portal PERKESO',
                bank: t('Perbankan Internet', 'Online banking'),
                cd: 'CD',
                form: t('Borang caruman bulanan', 'Monthly contribution form'),
              })
            : '',
        ) +
        note(
          t(
            'Masukkan nama majikan / perusahaan (entiti) sekali sahaja. Kotak "Nama perusahaan sama dengan nama majikan" ditanda secara lalai supaya anda tidak mengisi nama yang sama dua kali. Nyahtandakan kotak itu jika perniagaan menggunakan nama lain, kemudian isi Nama perusahaan (cth "Syarikat ABC Sdn Bhd"). Ruangan "Nama majikan / wakil majikan" pada borang ialah penandatangan, diisi di langkah seterusnya.',
            'Enter the employer / business name (entity) once. The "Business name matches employer" box is checked by default so you do not enter the same name twice. Untick it if the business uses a different name, then fill in Business name (e.g. "Syarikat ABC Sdn Bhd"). The "Employer name / representative" field on the form is the signatory, entered in the next step.',
          ),
        )
      : '') +
    (address
      ? title(
          t('Alamat majikan / surat-menyurat', 'Employer / mailing address'),
        ) +
        grid(
          F('address', t('Alamat', 'Address')),
          id ? F('city', t('Bandar', 'City')) : '',
          biz || id ? F('post', t('Poskod', 'Postcode')) : '',
          biz || id ? F('state', t('Negeri', 'State')) : '',
        )
      : '') +
    (biz
      ? check(
          m,
          'sameAddress',
          t(
            'Alamat perusahaan sama (A3 dibiarkan kosong)',
            'Same business address (leave A3 blank)',
          ),
        ) +
        (!m.sameAddress
          ? grid(
              F('premise', t('Alamat perusahaan', 'Business address')),
              F('pPost', t('Poskod premis', 'Business postcode')),
              F('pState', t('Negeri premis', 'Business state')),
            )
          : '')
      : '') +
    (biz || pa
      ? title(t('Perhubungan perusahaan', 'Business contact')) +
        grid(
          F('tel', t('Telefon (digit sahaja)', 'Phone (digits only)')),
          F('email', t('E-mel perusahaan', 'Business email')),
          biz ? F('mobile', t('Telefon bimbit', 'Mobile')) : '',
        ) +
        detail(
          t('Maklumat tambahan', 'Additional details'),
          grid(
            F('fax', t('Faks', 'Fax')),
            chosen.includes('S1')
              ? F('mobile2', t('Bimbit kedua', 'Second mobile'))
              : '',
            ...(biz
              ? [
                  'box',
                  'bag',
                  'wdt',
                  ...(!m.sameAddress ? ['pBox', 'pBag', 'pWdt'] : []),
                ].map((k, i) =>
                  F(
                    k,
                    (i < 3 ? 'A2 · ' : 'A3 · ') +
                      [
                        t('Peti surat', 'PO box'),
                        t('Beg berkunci', 'Locked bag'),
                        'WDT',
                      ][i % 3],
                  ),
                )
              : []),
          ),
        )
      : '') +
    (dom
      ? title(t('Majikan domestik', 'Domestic employer')) +
        grid(
          F('country', t('Negara kewarganegaraan', 'Nationality')),
          F('personalID', t('ID / Pasport majikan', 'Employer ID / passport')),
          F('personalEmail', t('E-mel majikan', 'Employer email')),
          F('personalTel', t('Telefon majikan', 'Employer phone')),
        )
      : '') +
    (id
      ? title(nameOf('ID')) +
        grid(
          F('request', t('Permohonan', 'Request'), {
            new: t('Baharu', 'New'),
            update: t('Kemas kini', 'Update'),
          }),
          F('branch', t('Kategori', 'Category'), {
            main: t('Utama', 'Main'),
            branch: t('Cawangan', 'Branch'),
          }),
        )
      : '')
  )
}
function people() {
  const id = chosen.includes('ID'),
    tab = chosen.includes('B2') || chosen.includes('S2')
  const info = (name, key, tel, email, job) =>
    grid(
      F(name, t('Nama penuh', 'Full name')),
      key ? F(key, t('No. pengenalan', 'Identity number')) : '',
      tel ? F(tel, t('Telefon', 'Phone')) : '',
      email ? F(email, t('E-mel', 'Email')) : '',
      job ? F(job, t('Jawatan', 'Position')) : '',
    )
  const needsID = tab || chosen.some((f) => ['S1', 'B1'].includes(f)),
    needsJob = needsID || id || chosen.includes('PA')
  return (
    note(
      t(
        'Gunakan semula maklumat hanya apabila individu dan tujuan perhubungan sama. Tandatangan, tarikh perakuan dan cap dilengkapkan selepas cetakan.',
        'Reuse details only for the same person and contact purpose. Sign, date and stamp after printing.',
      ),
    ) +
    title(
      t(
        'Wakil majikan (penandatangan)',
        'Employer representative (signatory)',
      ),
    ) +
    note(
      t(
        'Nama pada blok pengesahan/tandatangan borang (B1, S1, B2, S2, ID, PA, DOM) diambil daripada ruangan ini atau bahagian Penandatangan. Ruangan ini ialah orang yang menandatangani, bukan nama perusahaan.',
        'The name in the form’s declaration/signature block (B1, S1, B2, S2, ID, PA, DOM) comes from this section or the Signatory section. This is the person signing, not the business name.',
      ),
    ) +
    info(
      'rep',
      (needsID || id) && 'repID',
      (tab || id) && 'repTel',
      (tab || id) && 'repEmail',
      needsJob && 'job',
    ) +
    (id
      ? title(t('Pemohon ID Portal', 'Portal ID applicant')) +
        check(
          m,
          'sameApplicant',
          t('Pemohon ialah wakil di atas', 'Use representative as applicant'),
        ) +
        (m.sameApplicant ? '' : info('app', 'appID', 'appTel', 'appEmail'))
      : '') +
    title(t('Penandatangan', 'Signatory')) +
    check(
      m,
      'sameSigner',
      t('Penandatangan ialah wakil di atas', 'Use representative as signatory'),
    ) +
    (m.sameSigner
      ? ''
      : info(
          'sign',
          needsID && 'signID',
          tab && 'signTel',
          tab && 'signEmail',
          needsJob && 'signJob',
        )) +
    (tab
      ? detail(
          t('Maklumat tambahan', 'Additional details'),
          F('signFax', t('Faks', 'Fax')),
        )
      : '') +
    title(t('Tarikh borang', 'Form date')) +
    grid(
      field(
        m,
        'formDate',
        t('Tarikh perakuan / borang', 'Declaration / form date'),
        null,
        'date',
      ),
    ) +
    note(
      t(
        'Tarikh ini dicetak pada ruangan Tarikh borang. Tandatangan dan cap masih dilengkapkan selepas cetak.',
        'This date is printed in the form date field. Signatures and stamps are still completed after printing.',
      ),
    ) +
    title(t('Tandatangan elektronik (pilihan)', 'Electronic signature (optional)')) +
    check(
      m,
      'esig',
      t(
        'Sertakan tandatangan elektronik pada PDF',
        'Embed an electronic signature in the PDF',
      ),
    ) +
    (m.esig
      ? '<details open><summary>' +
        t('Tetapan tandatangan', 'Signature settings') +
        '</summary>' +
        grid(
          field(
            m,
            'esigMode',
            t('Kaedah', 'Method'),
            {
              draw: t('Lukis pada kanvas', 'Draw on canvas'),
              type: t('Taip nama', 'Type name'),
              upload: t('Muat naik imej', 'Upload image'),
            },
            'select',
          ),
        ) +
        sigSurface() +
        '</details>'
      : '') +
    note(
      t(
        'Tandatangan elektronik imej untuk draf tempatan. Penerimaan PERKESO belum disahkan dan tandatangan ini bukan tandatangan digital bertauliah. Gunakan tandatangan sintetik dalam ujian.',
        'Image electronic signature for local drafts. PERKESO acceptance is unverified and this is not a certified digital signature. Use a synthetic signature in tests.',
      ),
    )
  )
}
function sigSurface() {
  const mode = m.esigMode || 'draw'
  if (mode === 'type')
    return (
      grid(
        F('esigName', t('Nama untuk tandatangan', 'Name for signature')),
        btn(
          'sigtype',
          t('Jana tandatangan', 'Generate signature'),
          'PenLine',
        ),
      ) + sigPreview()
    )
  if (mode === 'upload')
    return (
      grid(
        '<label>' +
          t('Fail imej PNG/JPG', 'PNG/JPG image file') +
          '<input type="file" id="sigfile" accept="image/png,image/jpeg"></label>',
      ) + sigPreview()
    )
  return (
    '<canvas id="sigpad" class="sigpad" width="900" height="240" aria-label="' +
    t('Kanvas tandatangan', 'Signature canvas') +
    '"></canvas>' +
    '<div class="sig-tools">' +
    btn('sigclear', t('Kosongkan', 'Clear'), 'RotateCcw') +
    '</div>' +
    sigPreview()
  )
}
function sigPreview() {
  return m.esigData
    ? '<img class="sig-preview" alt="' +
        t('Pratonton tandatangan', 'Signature preview') +
        '" src="' +
        esc(m.esigData) +
        '">'
    : ''
}
function trimCanvas(c) {
  const x = c.getContext && c.getContext('2d')
  if (!x) return ''
  const w = c.width,
    h = c.height
  const d = x.getImageData(0, 0, w, h).data
  let minX = w,
    minY = h,
    maxX = -1,
    maxY = -1
  for (let y = 0; y < h; y++)
    for (let i = 0; i < w; i++)
      if (d[(y * w + i) * 4 + 3] > 8) {
        if (i < minX) minX = i
        if (i > maxX) maxX = i
        if (y < minY) minY = y
        if (y > maxY) maxY = y
      }
  if (maxX < 0) return ''
  const pad = 6
  minX = Math.max(0, minX - pad)
  minY = Math.max(0, minY - pad)
  maxX = Math.min(w - 1, maxX + pad)
  maxY = Math.min(h - 1, maxY + pad)
  const o = document.createElement('canvas')
  o.width = maxX - minX + 1
  o.height = maxY - minY + 1
  o.getContext('2d').drawImage(c, minX, minY, o.width, o.height, 0, 0, o.width, o.height)
  return o.toDataURL('image/png')
}
function typedSignature(name) {
  const c = document.createElement('canvas')
  if (!c.getContext) return ''
  c.width = 900
  c.height = 240
  const x = c.getContext('2d')
  x.fillStyle = '#111'
  x.textAlign = 'center'
  x.textBaseline = 'middle'
  x.font =
    'italic 700 120px "Segoe Script","Brush Script MT","URW Chancery L",cursive'
  x.fillText(String(name || ''), 450, 120)
  return trimCanvas(c)
}
async function trimSignatureURL(url) {
  if (typeof Image === 'undefined') return url
  const c = document.createElement('canvas')
  if (!c.getContext) return url
  return new Promise((resolve) => {
    const im = new Image()
    im.onload = () => {
      if (im.width * im.height > 25000000) {
        resolve('')
        return
      }
      const s = Math.min(1, 1600 / Math.max(im.width, im.height))
      c.width = Math.max(1, Math.round(im.width * s))
      c.height = Math.max(1, Math.round(im.height * s))
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height)
      resolve(trimCanvas(c) || url)
    }
    im.onerror = () => resolve(url)
    im.src = url
  })
}
function wireSignature() {
  const c = document.getElementById('sigpad')
  if (!c || !c.getContext) return
  const x = c.getContext('2d')
  if (m.esigData && typeof Image !== 'undefined') {
    const im = new Image()
    im.onload = () => x.drawImage(im, 0, 0, c.width, c.height)
    im.src = m.esigData
  }
  let down = false,
    last = null
  const pos = (ev) => {
    const r = c.getBoundingClientRect()
    return [
      ((ev.clientX - r.left) * c.width) / r.width,
      ((ev.clientY - r.top) * c.height) / r.height,
    ]
  }
  c.addEventListener('pointerdown', (ev) => {
    down = true
    last = pos(ev)
    if (c.setPointerCapture) c.setPointerCapture(ev.pointerId)
    ev.preventDefault()
  })
  c.addEventListener('pointermove', (ev) => {
    if (!down) return
    const p = pos(ev)
    x.strokeStyle = '#111'
    x.lineWidth = 3.4
    x.lineCap = 'round'
    x.lineJoin = 'round'
    x.beginPath()
    x.moveTo(last[0], last[1])
    x.lineTo(p[0], p[1])
    x.stroke()
    last = p
    ev.preventDefault()
  })
  const end = () => {
    if (!down) return
    down = false
    const data = trimCanvas(c)
    if (data) {
      m.esigData = data
      invalidate()
      draw()
    }
  }
  c.addEventListener('pointerup', end)
  c.addEventListener('pointerleave', end)
  c.addEventListener('pointercancel', end)
}
function dataURLBytes(url) {
  const b64 = String(url).split(',')[1] || ''
  return Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))
}
function employee(w, i) {
  const W = (k, l, opts) => field(w, k, l, opts),
    D = (k, l) => field(w, k, l, null, 'date'),
    C = (k, l) => check(w, k, l)
  const foreign = ['foreign', 'domForeign'].includes(w.type),
    dom = w.type.startsWith('dom'),
    pa = w.type === 'foreign'
  return (
    '<div class="employee" data-emp="' +
    w.uid +
    '"><div class="employee-head"><b>' +
    (i + 1) +
    '. <span>' +
    esc(w.name || t('Pekerja', 'Worker')) +
    '</span></b> · ' +
    types()[w.type] +
    '</div>' +
    grid(
      W('type', t('Kategori pekerja', 'Employee type'), types()),
      W('name', t('Nama mengikut dokumen', 'Document name')),
      !foreign || w.forms.includes('S2')
        ? W('id', t('No. kad pengenalan', 'Identity number'))
        : '',
      D('dob', t('Tarikh lahir', 'Birth date')),
      D('start', t('Tarikh mula kerja', 'Start date')),
      W('job', t('Pekerjaan', 'Occupation')),
      W('sex', t('Jantina', 'Sex'), {
        L: t('Lelaki', 'Male'),
        P: t('Perempuan', 'Female'),
      }),
      dom || pa ? W('country', t('Kewarganegaraan', 'Nationality')) : '',
    ) +
    (foreign
      ? title(t('Pasport dan permit', 'Passport and permit')) +
        grid(
          W('pass', t('No. pasport', 'Passport number')),
          W('permit', t('Permit / Pas', 'Permit / Pass')),
          D('passFrom', t('Pasport dari', 'Passport from')),
          D('passTo', t('Pasport hingga', 'Passport to')),
          D('permitFrom', t('Permit dari', 'Permit from')),
          D('permitTo', t('Permit hingga', 'Permit to')),
        )
      : '') +
    (dom || pa
      ? grid(
          W(
            'address',
            dom
              ? t('Alamat kediaman', 'Residential address')
              : t('Alamat surat-menyurat', 'Mailing address'),
          ),
          W('phone', t('Bimbit', 'Mobile')),
          pa ? W('post', t('Poskod', 'Postcode')) : '',
          pa ? W('state', t('Negeri', 'State')) : '',
          pa ? W('email', t('E-mel', 'Email')) : '',
        )
      : '') +
    (dom
      ? title(t('Pekerjaan domestik', 'Domestic work')) +
        C(
          'sameSite',
          t('Alamat kerja sama dengan majikan', 'Work at employer address'),
        ) +
        grid(
          !w.sameSite ? W('site', t('Alamat kerja', 'Work address')) : '',
          W(
            'link',
            t('Hubungan majikan dengan pekerja', 'Employer relationship'),
          ),
          D('contractFrom', t('Kontrak dari', 'Contract starts')),
          D('contractTo', t('Kontrak hingga', 'Contract ends')),
          W('from', t('Mula (HHMM)', 'From (HHMM)')),
          W('to', t('Tamat (HHMM)', 'To (HHMM)')),
          W('contract', t('Jenis kontrak', 'Contract'), {
            written: t('Bertulis', 'Written'),
            oral: t('Lisan', 'Verbal'),
          }),
          w.contract === 'oral'
            ? W('scope', t('Skop kerja', 'Work scope'))
            : '',
        ) +
        note(
          t(
            'Semak penanda am/pm pada cetakan.',
            'Check am/pm on the printed form.',
          ),
        )
      : '') +
    (dom || pa
      ? title(t('Waris', 'Next of kin')) +
        grid(
          W('kin', t('Nama waris', 'Name')),
          W('kinAddress', t('Alamat waris', 'Address')),
          W('kinPhone', t('Telefon waris', 'Phone')),
          W('relation', t('Hubungan', 'Relationship')),
          pa ? W('kinEmail', t('E-mel waris', 'Email')) : '',
        ) +
        block(
          t('Maklumat tambahan', 'Additional details'),
          W('home', t('Telefon rumah', 'Home phone')),
        )
      : '') +
    title(t('Borang untuk pekerja ini', 'Forms for this worker')) +
    '<div class="actions">' +
    ['B2', 'S2', 'PA', 'DOM']
      .filter((f) =>
        f === 'DOM'
          ? dom
          : f === 'PA'
            ? foreign
            : f === 'S2'
              ? true
              : w.type === 'local',
      )
      .map(
        (f) =>
          '<label class="check"><input type="checkbox" data-assignment="' +
          w.uid +
          '" value="' +
          f +
          '" ' +
          (w.forms.includes(f) ? 'checked' : '') +
          '>' +
          f +
          '</label>',
      )
      .join('') +
    '</div>' +
    (w.forms.some((f) => ['B2', 'S2'].includes(f))
      ? block(
          t(
            'Butiran jadual dan tanda gaji manual',
            'Table details and manual salary marks',
          ),
          grid(
            W('kind', t('Jenis kad (maks. 5)', 'ID type (max. 5)')),
            W('race', t('Kod bangsa (maks. 3)', 'Race code (max. 3)')),
            w.forms.includes('B2')
              ? C(
                  'B2mark',
                  t('B2 · Tanda melebihi RM3,000', 'B2 · Mark over RM3,000'),
                )
              : '',
            w.forms.includes('S2')
              ? C(
                  'S2mark',
                  t('S2 · Tanda melebihi RM4,000', 'S2 · Mark over RM4,000'),
                )
              : '',
          ),
        )
      : '') +
    btn(
      'del-' + w.uid,
      t('Padam pekerja', 'Remove worker'),
      'Trash2',
      'danger',
    ) +
    '</div>'
  )
}
const headers = [
  'name',
  'type',
  'id',
  'dob',
  'start',
  'job',
  'sex',
  'pass',
  'permit',
  'country',
  'phone',
  'address',
  'kin',
  'kinPhone',
]
async function workbook(file) {
  const fail = () => {
    throw Error(
      t(
        'Semak format fail, tajuk lajur, data pendua, tarikh atau formula.',
        'Check file format, columns, duplicates, dates or formulas.',
      ),
    )
  }
  if (file.size > 3000000) fail()
  const z = await JSZip.loadAsync(await file.arrayBuffer())
  if (
    Object.values(z.files).reduce(
      (n, f) => n + (f._data?.uncompressedSize || 0),
      0,
    ) > 15000000 ||
    Object.keys(z.files).length > 200
  )
    fail()
  async function xml(n) {
    const a = z.file('xl/' + n + '.xml')
    if (!a) fail()
    const s = await a.async('string')
    if (/<!DOCTYPE/i.test(s)) fail()
    const doc = new DOMParser().parseFromString(s, 'application/xml')
    if (
      doc.querySelector('parsererror, f') ||
      doc.getElementsByTagName('f').length
    )
      fail()
    return doc
  }
  const shared = z.file('xl/sharedStrings.xml')
    ? Array.from(
        (await xml('sharedStrings')).querySelectorAll('si'),
        (e) => e.textContent,
      )
    : []
  if (
    Object.keys(z.files).filter((x) =>
      /^xl\/worksheets\/sheet\d+\.xml$/.test(x),
    ).length !== 1
  )
    fail()
  const numeric = new Set()
  const rows = Array.from(
    (await xml('worksheets/sheet1')).querySelectorAll('row'),
    (row) => {
      const cells = []
      for (const c of row.querySelectorAll('c')) {
        let col = 0
        for (const l of (c.getAttribute('r') || '').match(/^[A-Z]+/)?.[0] || '')
          col = col * 26 + l.charCodeAt(0) - 64
        if (!col || col > 100) fail()
        const type = c.getAttribute('t'),
          v = c.querySelector('v')?.textContent ?? ''
        if (!['s', 'inlineStr', 'str', null, 'n'].includes(type)) fail()
        const val =
          type === 's'
            ? shared[Number(v)]
            : type === 'inlineStr'
              ? c.querySelector('is')?.textContent
              : v
        if (val == null || String(val).length > 256) fail()
        if ((type === null || type === 'n') && v) numeric.add(col - 1)
        cells[col - 1] = strings(val)
      }
      return cells
    },
  ).filter((r) => r.some(Boolean))
  const keys = rows
    .shift()
    ?.map((v) => headers.find((h) => h.toLowerCase() === v.toLowerCase()))
  if (
    !keys?.includes('name') ||
    [...numeric].some((j) =>
      ['id', 'phone', 'pass', 'permit', 'kinPhone'].includes(keys[j]),
    ) ||
    new Set(keys).size !== keys.length ||
    keys.some((v) => !headers.includes(v)) ||
    !rows.length ||
    rows.length > 500
  )
    fail()
  const seen = new Set(workers.map((w) => w.id || w.pass).filter(Boolean))
  return rows.map((r) => {
    if (r.some((v, i) => v && !keys[i])) fail()
    const obj = Object.fromEntries(keys.map((k, i) => [k, r[i] || '']))
    if (obj.id && /^\d+(\.\d+)?e[+-]?\d+$/i.test(obj.id)) fail()
    for (const k of Object.keys(obj)) obj[k] = normalizeField(k, obj[k])
    obj.type = obj.type || 'local'
    if (
      (obj.id && /^\d+(\.\d+)?e[+-]?\d+$/i.test(obj.id)) ||
      !obj.name ||
      !Object.hasOwn(types(), obj.type) ||
      (obj.sex && !['L', 'P'].includes(obj.sex))
    )
      fail()
    for (const k of ['dob', 'start'])
      if (obj[k]) {
        if (/^\d{5}$/.test(obj[k]))
          obj[k] = new Date((Number(obj[k]) - 25569) * 86400000)
            .toISOString()
            .slice(0, 10)
        if (
          !/^\d{4}-\d\d-\d\d$/.test(obj[k]) ||
          new Date(obj[k]).toISOString().slice(0, 10) !== obj[k]
        )
          fail()
      }
    const id = obj.id || obj.pass
    if (id && seen.has(id)) fail()
    if (id) seen.add(id)
    return obj
  })
}
function staff() {
  return (
    note(
      t(
        'Semak setiap tugasan borang. Pilihan individu boleh diubah sebelum penjanaan.',
        'Review each assignment. You can change worker forms before generating.',
      ),
    ) +
    '<div class="bar">' +
    btn('add', t('Tambah pekerja', 'Add worker'), 'Plus', 'primary') +
    '<label class="btn">' +
    icon('Upload') +
    t('Import Excel', 'Import Excel') +
    '<input id="excel" type="file" accept=".xlsx" hidden></label></div>' +
    detail(
      t('Panduan import .xlsx', 'Import instructions'),
      '<p>' +
        t(
          'Satu helaian, maksimum 500 baris data. Guna nama lajur berikut. Hanya name diperlukan untuk import. Simpan ID dan telefon sebagai teks, tarikh YYYY-MM-DD.',
          'One sheet, up to 500 rows. Use these header names. Only name is required for import. Use text for IDs and phones and YYYY-MM-DD dates.',
        ) +
        '</p><p>' +
        headers.join(', ') +
        '</p><p>type = local / foreign / dom / domForeign · sex = L / P</p>',
    ) +
    (staged.length
      ? '<div class="panel">' +
        title(t('Semak sebelum terima', 'Review before accepting')) +
        '<div class="scroll"><table><thead><tr>' +
        headers.map((h) => '<th>' + h + '</th>').join('') +
        '</tr></thead><tbody>' +
        staged
          .map(
            (w) =>
              '<tr>' +
              headers.map((k) => '<td>' + esc(w[k]) + '</td>').join('') +
              '</tr>',
          )
          .join('') +
        '</tbody></table></div><div class="actions">' +
        btn(
          'accept',
          t('Terima', 'Accept') + ' (' + staged.length + ')',
          'Check',
          'primary',
        ) +
        btn('cancel', t('Batal', 'Cancel')) +
        '</div></div>'
      : '') +
    title(t('Senarai pekerja', 'Worker list') + ' (' + workers.length + ')') +
    workers.map(employee).join('')
  )
}
function review() {
  const a = plan(m, workers, chosen, t)
  const missing = workers.filter(
    (w) => !w.forms.some((f) => chosen.includes(f)),
  )
  const duplicates = workers.filter(
    (w, i) =>
      (w.id || w.pass) &&
      workers.slice(0, i).some((r) => (r.id || r.pass) === (w.id || w.pass)),
  )
  return (
    '<div class="bar"><strong>' +
    esc(m.employer || m.company || '—') +
    '</strong><span>' +
    workers.length +
    t(' pekerja', ' workers') +
    '</span></div>' +
    note(disclaimer()) +
    detail(
      t('Ringkasan maklumat', 'Details summary'),
      '<p>' +
        [modes()[m.mode], entities()[m.entity], m.reg, m.code, m.address]
          .filter(Boolean)
          .map(esc)
          .join(' · ') +
        '</p>' +
        workers
          .map(
            (w, i) =>
              '<p>' +
              (i + 1) +
              '. ' +
              esc(w.name) +
              ' · ' +
              types()[w.type] +
              ' · ' +
              esc(w.forms.filter((x) => chosen.includes(x)).join(', ')) +
              '</p>',
          )
          .join(''),
    ) +
    formChecks() +
    btn('suggest', t('Pulihkan cadangan', 'Restore suggestions'), 'RotateCcw') +
    '<div class="list">' +
    a.jobs
      .map(
        (j) =>
          '<div class="pair"><b>' +
          j.f +
          '</b>' +
          nameOf(j.f) +
          ' · ' +
          j.pages.length +
          t(' hlm.', ' pp.') +
          '</div>',
      )
      .join('') +
    '</div>' +
    (duplicates.length
      ? note(
          t(
            'ID berulang. Semak senarai pekerja.',
            'Repeated IDs. Check employee list.',
          ),
          'warn',
        )
      : '') +
    (missing.length
      ? note(
          t('Tidak disertakan dalam PDF', 'Not in selected PDFs') +
            ' — ' +
            missing
              .map((w) => esc(w.name || '#' + (workers.indexOf(w) + 1)))
              .join(', '),
          'warn',
        )
      : '') +
    (a.warnings.length ? note(a.warnings.map(esc).join('<br>'), 'warn') : '') +
    (a.errors.length ? note(a.errors.map(esc).join('<br>'), 'error') : '') +
    (m.esig && m.esigData
      ? note(
          t(
            'Tandatangan elektronik akan disertakan pada setiap borang yang dipilih. Status draf tempatan; penerimaan PERKESO belum disahkan.',
            'The electronic signature will be embedded in every selected form. Local draft status; PERKESO acceptance is unverified.',
          ),
        )
      : '') +
    '<p class="small">' +
    t(
      'Medan pilihan boleh kosong. Semak syarat pengemukaan, tandatangan dan cap sebelum menyerahkan dokumen.',
      'Optional fields may remain blank. Check submission rules, signatures and stamps before submitting.',
    ) +
    '</p>'
  )
}
async function generate() {
  const planData = plan(m, workers, chosen, t)
  if (!chosen.length) {
    msg = t(
      'Pilih sekurang-kurangnya satu borang.',
      'Select at least one form.',
    )
    draw()
    return
  }
  if (planData.errors.length) {
    draw()
    return
  }
  if (m.esig) {
    if ((m.esigMode || 'draw') === 'type' && String(m.esigName || '').trim()) {
      const generated = typedSignature(m.esigName)
      if (generated) m.esigData = generated
    }
    if (!m.esigData) {
      msg = t(
        'Lukis, taip atau muat naik tandatangan elektronik dahulu.',
        'Draw, type or upload the electronic signature first.',
      )
      draw()
      return
    }
  }
  const sig =
    m.esig && m.esigData
      ? {
          bytes: dataURLBytes(m.esigData),
          kind: /^data:image\/jpe?g/.test(m.esigData) ? 'jpg' : 'png',
          name: String(m.esigName || m.sign || m.rep || '').trim(),
          at: new Date().toISOString(),
        }
      : undefined
  invalidate()
  const id = revision
  busy = true
  draw()
  const result = []
  try {
    for (const job of planData.jobs) {
      const bytes = await makePDF(job, sig)
      if (revision !== id) return
      result.push({ f: job.f, n: job.pages.length, bytes })
    }
    const surat = result.filter((r) => r.f === 'Surat'),
      forms = result.filter((r) => r.f !== 'Surat')
    previews = surat.concat(forms).map((r) => ({
      ...r,
      url: URL.createObjectURL(
        new Blob([r.bytes], { type: 'application/pdf' }),
      ),
    }))
    step = 5
  } catch (err) {
    msg = t(
      'PDF gagal dijana. Semak pelayar atau integriti templat.',
      'PDF generation failed. Check browser support and template integrity.',
    )
  } finally {
    if (id === revision) {
      busy = false
      draw()
      scrollTo(0, 0)
    }
  }
}
async function zipped(list) {
  const zip = new JSZip()
  for (const o of list) zip.file(o.f + '.pdf', o.bytes)
  return zip.generateAsync({ type: 'uint8array' })
}
function preview() {
  const p = previews[active]
  return (
    '<div class="actions">' +
    previews
      .map((o, i) =>
        btn(
          'view-' + i,
          o.f + ' (' + o.n + ')',
          '',
          i === active ? 'primary' : '',
        ),
      )
      .join('') +
    '</div>' +
    title(nameOf(p.f) + ' · ' + p.n + t(' halaman', ' pages')) +
    (p.f === 'B1'
      ? note(
          t(
            'Tajuk asal bertindih. Semakan sahaja.',
            'Original title overlaps. Review only.',
          ),
          'warn',
        )
      : '') +
    (p.f === 'Surat'
      ? note(
          t(
            'Surat dan peta lakaran dijana tempatan. Bukan dokumen rasmi PERKESO.',
            'The letter and sketch map are generated locally. Not an official PERKESO document.',
          ),
          'warn',
        )
      : '') +
    (m.esig
      ? note(
          t(
            'PDF ini mengandungi tandatangan elektronik imej. Bukan tandatangan digital bertauliah.',
            'This PDF contains an image electronic signature. Not a certified digital signature.',
          ),
          'warn',
        )
      : '') +
    '<div class="actions"><a class="btn primary" id="download" href="' +
    p.url +
    '" download="' +
    p.f +
    '.pdf">' +
    icon('Download') +
    ' PDF</a>' +
    btn('zip', t('Semua PDF (ZIP)', 'All PDFs (ZIP)'), 'Files') +
    '<a class="btn" id="print" href="' +
    p.url +
    '" target="_blank" rel="noopener">' +
    icon('Printer') +
    t('Buka & cetak', 'Open & print') +
    '</a></div>' +
    note(
      t(
        'Pilih Buka & cetak, kemudian Cetak dalam pembaca PDF. Gunakan Letter 100%. Untuk A4 semak tepi dan skala Fit dahulu.',
        'Choose Open & print, then Print in the PDF reader. Use Letter at 100%. For A4 check margins and Fit scale first.',
      ),
    ) +
    '<iframe title="PDF" src="' +
    p.url +
    '"></iframe>'
  )
}
function draw() {
  document.documentElement.lang = en ? 'en' : 'ms'
  if (!manual)
    chosen = [
      ...new Set([
        ...suggest(m, workers).filter(
          (f) => !workers.length || ['ID', 'S1', 'B1'].includes(f),
        ),
        ...(m.mode === 'portal' ? [] : workers.flatMap((w) => w.forms)),
      ]),
    ]
  const names = [
    t('Urusan dan borang', 'Service and forms'),
    t('Maklumat majikan', 'Employer details'),
    t('Wakil dan perakuan', 'Representative and declaration'),
    t('Maklumat pekerja', 'Employee details'),
    t('Semak draf', 'Review draft'),
    t('Pratonton PDF', 'PDF preview'),
  ]
  const showWorker =
    chosen.some((f) => ['B2', 'S2', 'DOM', 'PA'].includes(f)) ||
    m.mode !== 'portal'
  const steps = names.map((_, i) => i).filter((i) => showWorker || i !== 3)
  const n = steps.indexOf(step) + 1
  root.innerHTML =
    header() +
    (step < 0
      ? landing()
      : '<main class="wrap wizard"><div class="bar"><strong>' +
        t('Langkah ', 'Step ') +
        n +
        ' / ' +
        steps.length +
        '</strong>' +
        btn('menu', t('Ubah urusan', 'Change service'), 'PenLine', 'plain') +
        '</div><div class="progress">' +
        steps
          .map((i) => '<div class="' + (step >= i ? 'done' : '') + '"></div>')
          .join('') +
        '</div><div class="panel"><h1>' +
        names[step] +
        '</h1>' +
        [intro, employer, people, staff, review, preview][step]() +
        (msg ? note(esc(msg), 'error') : '') +
        '</div><div class="bar actions">' +
        btn(
          'back',
          step === 0 ? t('Utama', 'Home') : t('Kembali', 'Back'),
          'ArrowLeft',
        ) +
        (step === 5
          ? btn('reset', t('Tamat & reset', 'Finish & reset'), 'RotateCcw')
          : step === 4
            ? btn(
                'generate',
                busy
                  ? t('Menjana…', 'Generating…')
                  : t('Jana draf PDF', 'Generate PDF'),
                'FileCheck',
                'primary',
              )
            : btn(
                'next',
                t('Seterusnya', 'Continue') + icon('ArrowRight'),
                '',
                'primary',
              )) +
        '</div></main>') +
    '<footer><div class="wrap">Daftar Pintar PERKESO · ' +
    t(
      'Versi ujian tempatan. Gunakan data rekaan sahaja.',
      'Local test version. Use synthetic data only.',
    ) +
    '</div></footer>'
  if (busy)
    root
      .querySelectorAll('button,input,select')
      .forEach((x) => (x.disabled = true))
  wireSignature()
}
function gotoStep(i) {
  if (
    i === 3 &&
    m.mode === 'portal' &&
    !chosen.some((f) => ['B2', 'S2', 'PA', 'DOM'].includes(f))
  )
    i = step === 4 ? 2 : 4
  if (step === 5 && i !== 5) invalidate()
  step = i
  msg = ''
  draw()
  scrollTo(0, 0)
}
function appendWorker(data) {
  const w = {}
  for (const [k, v] of Object.entries(data))
    w[k] =
      typeof v === 'string' || typeof v === 'number' ? normalizeField(k, v) : v
  workers.push({ ...w, uid: ++uid, forms: formsFor(w.type) })
}
function normalizeInput(k, v) {
  return k === 'reg' && m.method === 'kp' && /^[\d\s-]+$/.test(v)
    ? icFormat(v)
    : normalizeField(k, v)
}
root.addEventListener('input', (ev) => {
  const el = ev.target,
    k = el.dataset.field
  if (!k || el.tagName === 'SELECT' || el.type === 'checkbox') return
  const o =
    el.dataset.owner === 'm'
      ? m
      : workers.find((w) => w.uid == el.dataset.owner)
  const raw = el.value
  const value = normalizeInput(k, raw)
  const shown = /\s$/.test(raw) && !/\s$/.test(value) ? value + ' ' : value
  if (shown !== raw) {
    const at = el.selectionStart
    el.value = shown
    if (at != null && el.setSelectionRange) {
      const p = Math.max(
        0,
        Math.min(shown.length, at + shown.length - raw.length),
      )
      el.setSelectionRange(p, p)
    }
  }
  o[k] = value
  invalidate()
  if (k === 'name' && o !== m)
    el.closest('.employee').querySelector('.employee-head span').textContent =
      o.name || t('Pekerja', 'Worker')
})
root.addEventListener('focusout', (ev) => {
  const el = ev.target
  if (
    !el.dataset.field ||
    el.tagName === 'SELECT' ||
    el.type === 'checkbox' ||
    el.type === 'date'
  )
    return
  const value = normalizeInput(el.dataset.field, el.value)
  if (value !== el.value) el.value = value
})
root.addEventListener('change', async (ev) => {
  const el = ev.target,
    ds = el.dataset
  if (el.id === 'excel') {
    if (!el.files[0]) return
    invalidate()
    const id = revision
    staged = []
    try {
      const rows = await workbook(el.files[0])
      if (id !== revision || step !== 3) return
      staged = rows
    } catch (err) {
      if (id !== revision) return
      msg = t(
        'Import ditolak. Semak helaian, lajur, formula, tarikh dan ID berulang. Format ID dan telefon sebagai teks.',
        'Import rejected. Check sheet, headers, formulas, dates and repeated IDs. Format IDs and phones as text.',
      )
    }
    draw()
    return
  }
  if (el.id === 'sigfile') {
    const file = el.files && el.files[0]
    if (!file) return
    if (file.size > 2 * 1024 * 1024) {
      msg = t(
        'Imej tandatangan terlalu besar. Had 2 MB.',
        'Signature image is too large. Limit 2 MB.',
      )
      draw()
      return
    }
    const kind = file.type === 'image/png' ? 'png' : file.type === 'image/jpeg' ? 'jpg' : ''
    if (!kind) {
      msg = t('Gunakan imej PNG atau JPG.', 'Use a PNG or JPG image.')
      draw()
      return
    }
    const buf = new Uint8Array(await file.arrayBuffer())
    const ok =
      kind === 'png'
        ? buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47
        : buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff
    if (!ok) {
      msg = t('Fail imej tidak sah.', 'Invalid image file.')
      draw()
      return
    }
    let bin = ''
    for (let i = 0; i < buf.length; i += 0x8000)
      bin += String.fromCharCode(...buf.subarray(i, i + 0x8000))
    const url = 'data:image/' + kind + ';base64,' + btoa(bin)
    invalidate()
    const trimmed = await trimSignatureURL(url)
    if (!trimmed) {
      msg = t(
        'Imej tandatangan terlalu besar untuk diproses.',
        'Signature image is too large to process.',
      )
    } else m.esigData = trimmed
    draw()
    return
  }
  if (el.type !== 'checkbox' && el.tagName !== 'SELECT') return
  invalidate()
  if (ds.form) {
    manual = true
    chosen = codes.filter((k) =>
      k === ds.form ? el.checked : chosen.includes(k),
    )
  }
  if (ds.assignment) {
    const w = workers.find((w) => w.uid == ds.assignment)
    w.forms = el.checked
      ? [...new Set([...w.forms, el.value])]
      : w.forms.filter((f) => f !== el.value)
  }
  if (ds.field) {
    const o = ds.owner === 'm' ? m : workers.find((w) => w.uid == ds.owner)
    if (['mode', 'type'].includes(ds.field) && !el.value) {
      draw()
      return
    }
    o[ds.field] = el.type === 'checkbox' ? el.checked : el.value
    if (ds.field === 'esig' && el.checked && !m.esigMode) m.esigMode = 'draw'
    if (ds.field === 'esigMode') m.esigData = ''
    if (ds.field === 'mode') {
      manual = false
      staged = []
    }
    if (ds.field === 'type' && o !== m) {
      o.forms = formsFor(o.type)
      o.B2mark = false
      o.S2mark = false
    }
    if (ds.field === 'entity') {
      m.other = ''
      m.registry = ''
    }
    if (
      ds.field === 'method' &&
      o === m &&
      el.value === 'kp' &&
      /^[\d\s-]+$/.test(m.reg || '')
    )
      m.reg = icFormat(m.reg)
  }
  draw()
})
root.addEventListener('click', async (ev) => {
  const el = ev.target.closest('[data-act]')
  if (!el || busy) return
  const [act, arg] = el.dataset.act.split('-')
  if (act === 'home') return gotoStep(-1)
  if (act === 'menu') return gotoStep(0)
  if (act === 'start') {
    if (arg === 'new' && m.mode) gotoStep(0)
    else {
      start(arg)
      gotoStep(0)
    }
    return
  }
  if (act === 'lang') en = !en
  if (act === 'help') {
    document.getElementById('help').scrollIntoView()
    return
  }
  if (act === 'reset') {
    if (confirm(t('Padam semua data sesi ini?', 'Clear all session data?'))) {
      reset()
      gotoStep(-1)
    }
    return
  }
  if (act === 'back') return gotoStep(step - 1)
  if (act === 'next') {
    if (staged.length && step === 3) {
      msg = t(
        'Terima atau batalkan import dahulu.',
        'Accept or cancel import first.',
      )
      draw()
      return
    }
    return gotoStep(step + 1)
  }
  if (act === 'suggest') {
    invalidate()
    manual = false
  }
  if (act === 'add') {
    invalidate()
    appendWorker({ type: m.type || 'local' })
  }
  if (
    act === 'del' &&
    confirm(t('Padam pekerja ini?', 'Remove this worker?'))
  ) {
    invalidate()
    workers = workers.filter((w) => w.uid != arg)
  }
  if (act === 'accept') {
    invalidate()
    staged.forEach((w) => appendWorker(w))
    staged = []
  }
  if (act === 'cancel') {
    staged = []
    msg = ''
  }
  if (act === 'sigclear') {
    invalidate()
    m.esigData = ''
  }
  if (act === 'sigtype') {
    invalidate()
    const typed = typedSignature(m.esigName || m.sign || m.rep || '')
    if (typed) m.esigData = typed
    else
      msg = t(
        'Taip nama atau lukis tandatangan dahulu.',
        'Type a name or draw the signature first.',
      )
  }
  if (act === 'generate') return generate()
  if (act === 'view') active = Number(arg)
  if (act === 'zip') {
    const id = revision,
      bytes = await zipped(previews)
    if (id !== revision) return
    const link = document.createElement('a')
    link.href = URL.createObjectURL(
      new Blob([bytes], { type: 'application/zip' }),
    )
    link.download = 'Daftar-Pintar.zip'
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 2000)
    return
  }
  draw()
  if (act === 'add')
    root
      .querySelector('[data-emp="' + uid + '"]')
      ?.scrollIntoView({ block: 'center' })
})
window.addEventListener('pagehide', () => {
  reset()
  draw()
})
draw()
