# Penyelidikan: Kod Majikan, Nama Majikan dan Nama Perusahaan pada Borang PERKESO

**Tarikh penyelidikan:** 2026-12-14 (UTC)
**Skop:** Borang 1 / Borang 2 (AKSP 1969, Peraturan-Peraturan (Am) Keselamatan Sosial Pekerja 1971), Borang SIP 1 / SIP 2 / SIP 1A (ASIP 2017), Borang Pendaftaran Pekerja Domestik dan Pekerja Asing, Portal ASSIST (Portal ID + Pendaftaran Majikan/Pekerja).
**Kaedah:** Sumber primer diambil terus dari `perkeso.gov.my` (PDF borang, panduan mengisi, QRG ASSIST, dokumen spesifikasi format) dan dibaca melalui `pdftotext -layout` serta render imej untuk halaman yang merupakan imbasan. Halaman HTML dibaca melalui pelayar (Chrome DevTools) kerana `web_fetch` biasa menerima 521/504 daripada pelayan PERKESO; `curl` dengan User-Agent pelayar menerima 200. Satu contoh borang terisi (Borang 2) diambil daripada laman kerajaan negeri untuk melihat amalan pengisian. Tiada kod atau fail lain diubah.

**Ringkasan jawapan**

| Soalan | Jawapan ringkas | Status |
|---|---|---|
| 1. Adakah Kod Majikan wajib untuk pendaftaran majikan baharu? | **Tidak.** Kod Majikan bukan medan pemohon pada Borang 1 / SIP 1; ia berada di blok "KEGUNAAN PERKESO" dan hanya muncul sebagai medan carian untuk majikan **sedia ada** dalam Portal ASSIST. Andaian aplikasi **disahkan**. | DISAHKAN (sumber primer) |
| 2. Bezanya "Nama Majikan" dan "Nama Perusahaan"? | Pada borang, **Nama Majikan / Nama Wakil Majikan** = nama **orang** yang mengesahkan (ada No. KPPN + Jawatan); **Nama Perusahaan** = nama **perniagaan/entiti**. Kedua-duanya berasingan pada Borang 2 / SIP 2; Borang 1 hanya mempunyai "Nama Perusahaan". | DISAHKAN (sumber primer + contoh terisi) |
| 3. Apa diisi dalam "Kod Majikan" semasa mendaftar, dan bolehkah Borang 2 dihantar sebelum kod dikeluarkan? | Tiada arahan rasmi untuk mengisi kod (kerana belum wujud). Ruangan kepala Borang 2 / SIP 2 berbunyi **"NO KOD MAJIKAN / MyCoID"**, jadi MyCoID diterima sebagai alternatif. Borang majikan dan pekerja dihantar dalam **langkah yang sama** dalam ASSIST. Pernyataan rasmi berterus-terang "boleh dihantar sebelum kod dikeluarkan" **tidak ditemui**. | Sebahagian DISAHKAN, sebahagian **TIDAK DISAHKAN** |

---

## 1. Adakah "Kod Majikan" diperlukan untuk pendaftaran majikan baharu?

**Dapatan: TIDAK. Andaian aplikasi adalah betul.** Kod Majikan ialah output pendaftaran (dikeluarkan/dikaitkan oleh PERKESO), bukan input pemohon.

### 1.1 Borang 1 — "Kod Majikan" berada dalam kawasan kegunaan PERKESO

Sumber: <https://www.perkeso.gov.my/images/borang2017/Borang_Pendaftaran_Caruman/Pendaftaran_Majikan_Pekerja/Borang_1_Pendaftaran_Majikan.pdf>

- Ruangan di bahagian atas borang (yang diisi pemohon) ialah **nombor pendaftaran entiti**, bukan kod majikan:

  > "BORANG 1 - PENDAFTARAN MAJIKAN
  > Nombor Pendaftaran (No.SSM/MyColD, Badan Profesional, Pertubuhan, Persatuan, Koperasi); atau
  > Nombor Pengenalan Diri Majikan (yang tidak berdaftar dengan SSM dan agensi lain); atau
  > Nombor PTJ Kerajaan Persekutuan atau Kerajaan Negeri"

- Bahagian A ialah "MAKLUMAT PERUSAHAAN" (A1 Nama Perusahaan … A9 Kaedah Bayaran Caruman).
- Satu-satunya tempat "Kod Majikan" muncul ialah blok bawah, di bawah tajuk **"KEGUNAAN PERKESO"**:

  > "KEGUNAAN PERKESO
  > Kod Majikan | Kod Perusahaan | Tarikh Liabiliti"

  Ia bersebelahan "Kod Perusahaan" dan "Tarikh Liabiliti" — tiga medan yang jelas diisi oleh pejabat PERKESO selepas borang diterima.

### 1.2 Borang SIP 1 — struktur yang sama

Sumber: <https://www.perkeso.gov.my/images/borang2017/Borang_SIP/Borang_SIP_1-Borang_Pendaftaran_Majikan.pdf>

Borang SIP 1 ([Peraturan 2(1)](https://www.perkeso.gov.my/images/borang2017/Borang_SIP/Borang_SIP_1-Borang_Pendaftaran_Majikan.pdf)) juga berakhir dengan:

> "KEGUNAAN PERKESO
> Kod Majikan | Kod Perusahaan | Tarikh Liabiliti"

Tiada medan kod majikan di Bahagian A atau B.

### 1.3 Panduan rasmi mengisi Borang 1 tidak menyebut kod majikan

Sumber: <https://perkeso.gov.my/images/borang2017/Borang_Pendaftaran_Caruman/Pendaftaran_Majikan_Pekerja/Panduan_Borang_1versi2.pdf>

Panduan itu menyenaraikan langkah 1–5 sahaja:

> "1. Sila masukkan No. Pendaftaran yang berkaitan di ruangan atas.
> 2. Badan Berkanun dan Pihak Berkuasa Tempatan, Perwakilan dan Kedutaan perlu membuat pendaftaran di kaunter PERKESO.
> 3. MAKLUMAT PERUSAHAAN: a) Bahagian A8.1 … b) Bahagian A8.2 … c) Bahagian A.9 …
> 4. PENGESAHAN MAJIKAN : Bahagian B hendaklah dilengkapkan oleh majikan / wakil majikan yang diberikuasa.
> 5. Tandatangan tidak diperlukan sekiranya borang ini dihantar melalui medium elektronik …"

Tiada satu pun langkah merujuk kepada pengisian kod majikan.

### 1.4 Portal ASSIST: kod majikan hanya diminta bagi majikan SEDIA ADA

Sumber (PDF arahan rasmi PERKESO, "Portal ID Registration"):

- Majikan baharu — <https://www.perkeso.gov.my/images/dokumen/110825-Portal%20ID%20Registration%20new%20employer.pdf>

  > "I. Fill up Employer information : 1. Application Type : New Employer 2. Name 3. Postal Address"
  > "II. Fill up Owner/Representative information : 1. Full Name 2. Identification No. 3. Contact No. 4. Email 5. Security Phrase"

  **Tiada medan Employer Code.**

- Majikan sedia ada — <https://www.perkeso.gov.my/images/dokumen/110825-Portal%20ID%20Registration%20existing%20employer.pdf>

  > "I. Fill up Employer information : 1. Application Type : Existing Employer 2. Employer Code 3. Search"

  Medan **Employer Code** muncul hanya untuk "Existing Employer".

### 1.5 QRG Pendaftaran Majikan dalam ASSIST tidak mempunyai medan kod majikan

Sumber: <https://www.perkeso.gov.my/images/panduan/qrg/080323_-_QRG_PENDAFTARAN_MAJIKAN.pdf>

Langkah 3–5 (berdasarkan tangkapan skrin sistem sebenar):

> "3 Maklumat Pendaftaran Perniagaan. Pilih dan lengkapkan maklumat pendaftaran: i) Entiti Perniagaan ii) Entiti Sub-Perniagaan iii) Senarai Entiti Sub-Perniagaan iv) No. Pendaftaran (BRN)
> 4 Maklumat Majikan. Pilih dan lengkapkan maklumat majikan
> 5 Maklumat Induksi. Pilih tempat induksi. Klik SIMPAN & TERUSKAN"

Skrin "Maklumat Industri Majikan" dalam QRG memaparkan medan `Nama*`, `Alamat*`, `No. Pendaftaran (BRN)*`, `Kod Induk*`/`Kod Sub Induk`, `E-mel`, `Kaedah Pembayaran Caruman*` — tiada medan kod majikan. Proses berakhir dengan "PENDAFTARAN BERJAYA".

### 1.6 Halaman rasmi "Pendaftaran Majikan" juga tidak meletakkan kod majikan sebagai syarat

Sumber: <https://www.perkeso.gov.my/perkhidmatan-kami/majikan-pekerja/pendaftaran-majikan.html>

> "Langkah 1: Daftar ID Portal — Layari Portal ASSIST dan lengkapkan pendaftaran ID portal."
> "Langkah 2: Pendaftaran Majikan — Log masuk Portal Assist dan lengkapkan butiran majikan dan pekerja. Muatnaik borang-borang yang diimbas serta dokumen sokongan."

Kod majikan tidak disenaraikan sebagai keperluan pada mana-mana langkah.

### 1.7 PENGECUALIAN PENTING: Borang SIP 1A memang memerlukan kod majikan

Sumber: <https://perkeso.gov.my/images/borang2017/Borang_SIP/Borang_SIP_1A_-_Borang_Pemberitahuan_Majikan.pdf>

Borang SIP 1A (Pemberitahuan Majikan, [Peraturan 2(2)](https://perkeso.gov.my/images/borang2017/Borang_SIP/Borang_SIP_1A_-_Borang_Pemberitahuan_Majikan.pdf)) mempunyai Bahagian B yang **diisi oleh majikan** (bukan di bawah "KEGUNAAN PERKESO"):

> "B. KOD MAJIKAN / KOD PERUSAHAAN
> Kod Majikan | Kod Perusahaan"

Ini konsisten dengan logik di atas: SIP 1A ialah pemberitahuan bagi majikan yang **sudah** berdaftar di bawah AKSP dan kini mendaftar untuk EIS — jadi kod majikan sudah ada dan boleh dinyatakan. Borang 1/SIP 1 (pendaftaran pertama) tidak memerlukan kod.

**Kesimpulan Q1:** "Kod Majikan" tidak wajib dan tidak boleh dijadikan wajib untuk mod "Majikan baharu". Istilah yang betul ialah kod itu **dikeluarkan/dipautkan oleh PERKESO selepas pendaftaran** (dalam ASSIST ia terus muncul pada akaun/menu caruman: lihat *User Manual SOCSO + EIS Contribution*, <https://www.perkeso.gov.my/images/panduan/280722_-_User_Manual_-_Combine_Contribution__Payment_-_External_User_v1.pdf>: "System will display Employer Name and Employer Code in the green box … System will list down the employer code (s) linked to the login account").

---

## 2. Beza "Nama Majikan" dan "Nama Perusahaan"

**Dapatan: kedua-duanya bukan sinonim.** Pada borang bercetak, "Nama Majikan / Nama Wakil Majikan" merujuk kepada **orang** yang mengesahkan borang (ada No. KPPN dan Jawatan di sebelahnya), manakala "Nama Perusahaan" merujuk kepada **perniagaan/entiti**.

### 2.1 Borang 2 / SIP 2 — kedua-dua medan muncul serentak, di bahagian yang berbeza

Sumber: <https://www.perkeso.gov.my/images/borang2017/Borang_Pendaftaran_Caruman/Pendaftaran_Majikan_Pekerja/Borang_2_Pendaftaran_Pekerja.pdf> dan <https://www.perkeso.gov.my/images/borang2017/Borang_SIP/Borang_SIP_2-Borang_Pendaftaran_Pekerja.pdf>

Bahagian B kedua-dua borang:

> "B. PENGESAHAN MAJIKAN / WAKIL MAJIKAN
> Tandatangan: ____________ Tarikh: ____
> Nama Majikan/Nama Wakil Majikan: ______________
> Nama Perusahaan: ______________
> No. KPPN: ______________ Jawatan: ______________
> No. Telefon Pejabat/No. Telefon Bimbit ______ No. Faks: ______ E-mel: ______"

Susunan ini menunjukkan "Nama Majikan/Nama Wakil Majikan" adalah nama **penandatangan** (berpasangan dengan No. KPPN + Jawatan), dan "Nama Perusahaan" adalah nama **perniagaan**.

### 2.2 Borang 1 / SIP 1 — hanya "Nama Perusahaan" dalam maklumat perusahaan

Sumber: <https://www.perkeso.gov.my/images/borang2017/Borang_Pendaftaran_Caruman/Pendaftaran_Majikan_Pekerja/Borang_1_Pendaftaran_Majikan.pdf>

> "A. MAKLUMAT PERUSAHAAN
> A1. Nama Perusahaan"

Bahagian B pula:

> "Nama Majikan/Nama Wakil Majikan: ____ Tarikh ____ No. KPPN: ____ Jawatan: ____"

Jadi pada borang pendaftaran majikan, **nama entiti perniagaan** diisi di A1 (Nama Perusahaan); "Nama Majikan" hanya digunakan sebagai nama orang yang mengesahkan.

### 2.3 Terjemahan rasmi mengesahkan maksud kedua-dua istilah

- Borang Pendaftaran Pekerja Asing, B1/B2 — <https://www.perkeso.gov.my/images/pekerja_asing/bm/borang/1.Borang_Pendaftaran_Pekerja_Asing_pindaan-mac2020.pdf>

  > "B. BUTIR-BUTIR MAJIKAN / PARTICULARS OF EMPLOYER
  > B1. No. Kod Majikan * / Employer's Code No.
  > B2. Nama Perusahaan / Name of Industry / Business"

  "Nama Perusahaan" diterjemah sebagai *Name of Industry / Business* — nama industri/perniagaan, bukan nama orang.

- Borang Pendaftaran Pekerja Domestik, B3 — <https://www.perkeso.gov.my/images/borang/pekerja_domestik/Borang_Pendaftaran_Pekerja_DomestikLampiran_C.pdf>

  > "B. BUTIR-BUTIR MAJIKAN / PARTICULAR OF EMPLOYER
  > B1. No. Kod Majikan * / Employer's Code No.
  > B3. Nama Majikan / Employer's Name"

  Bagi majikan isi rumah, "Nama Majikan" = nama **individu**; tiada medan "Nama Perusahaan" sama sekali.

### 2.4 Contoh konkrit di mana kedua-duanya BERBEZA (borang terisi)

Sumber (contoh Borang 2 yang telah diisi, dimuat turun di portal Kerajaan Negeri Pulau Pinang): <https://penang.anm.gov.my/images/JANM/AO/Penang/06-Muat-Turun/Gaji/Lampiran_A_Cth_Borang_Pendaftaran.pdf> — halaman 2, borang "BORANG 2 – PENDAFTARAN PEKERJA … (Peraturan 10, 12 dan 12A)":

> "Nama Majikan/Nama Wakil Majikan: **AZILA BINTI OTHMAN**
> Nama Perusahaan: **BAHAGIAN PENDIDIKAN ISLAM**
> No. KPPN: 790909-14-5068   Jawatan: PENOLONG KANAN"

Orang (pegawai) berbeza daripada organisasi. Nota: header "NO KOD MAJIKAN / MyCoID" pada borang terisi itu **dibiarkan kosong**.

### 2.5 Bila kedua-duanya SAMA

- **Majikan individu / pekerja domestik:** contohnya "Nama Majikan: Ahmad bin Ali" untuk majikan isi rumah; tiada entiti perniagaan berasingan (borang domestik hanya mempunyai "Nama Majikan").
- **Tuanpunya tunggal yang mendaftar perniagaan atas namanya sendiri:** contohnya perniagaan bernama "Kedai Kopi Ahmad bin Ali" — A1 Nama Perusahaan dan nama penandatangan boleh sama teksnya.
- **Penandatangan ialah pemilik yang menggunakan namanya sebagai nama perniagaan.** Dalam ASSIST, rekod majikan disimpan pada peringkat perniagaan dengan hanya satu medan `Nama*` (lihat QRG di §1.5), jadi dalam sistem dalam talian kedua-dua konsep ini bergabung.

### 2.6 Bila kedua-duanya BERBEZA (senarai)

| Situasi | Nama Majikan (orang) | Nama Perusahaan (entiti) |
|---|---|---|
| Sdn Bhd / Berhad | Pengarah/pegawai yang menandatangani, cth "Ali bin Abu" | "Syarikat ABC Sdn Bhd" |
| Jabatan kerajaan / badan berkanun | Pegawai pengesah | "BAHAGIAN PENDIDIKAN ISLAM" |
| Koperasi / pertubuhan / persatuan | Setiausaha/ahli lembaga | "Koperasi X Berhad" |
| Tuanpunya tunggal berniaga guna nama dagang | "Tan Ah Seng" | "Kedai Kopi Ah Seng" |
| Pekerja domestik (isi rumah) | Individu majikan | Tiada medan berasingan |
| Pekerja asing | Ditandatangani majikan/wakil | "Nama Perusahaan" sahaja yang diminta |

---

## 3. Apa diisi dalam "Kod Majikan" semasa majikan baharu mendaftar; bolehkah Borang 2 dihantar dahulu?

### 3.1 Tiada arahan rasmi untuk "mengisi" kod majikan semasa mendaftar

Tiada satu pun dokumen rasmi yang disemak memberi nilai atau format untuk medan kod majikan bagi pemohon baharu:

- Panduan Borang 1 (§1.3) — senyap sepenuhnya tentang kod majikan.
- Panduan Borang 2 (<https://www.perkeso.gov.my/images/borang2017/Borang_Pendaftaran_Caruman/Pendaftaran_Majikan_Pekerja/Panduan_Borang_2.pdf>) — hanya menerangkan kod jenis kad pengenalan (B/L/T/P/PR/SSN), kod bangsa (01–06), tanda (/) di ruangan (9), dan "Di ruangan B : Hendaklah dilengkapkan oleh majikan / Wakil majikan yang diberikuasa." **Senyap tentang ruangan kepala "No. Kod Majikan / MyCoID".**
- QRG/Portal ID ASSIST (§1.4, §1.5) — medan kod majikan tidak wujud untuk majikan baharu.

Rumusan praktikal: bagi majikan baharu, ruangan kod majikan **dibiarkan kosong** dan kod diisi/dipaparkan oleh PERKESO selepas pendaftaran. Status: **disokong kuat oleh sumber primer, tetapi tiada ayat rasmi yang menyatakan "biarkan kosong" secara literal**.

### 3.2 Borang 2 / SIP 2 membenarkan MyCoID sebagai alternatif dalam ruangan kepala

Sumber: Borang 2 <https://www.perkeso.gov.my/images/borang2017/Borang_Pendaftaran_Caruman/Pendaftaran_Majikan_Pekerja/Borang_2_Pendaftaran_Pekerja.pdf> (dan SIP 2, halaman yang sama strukturnya)

> "NO KOD MAJIKAN / MyCoID"

Dokumen spesifikasi PERKESO "COMBINE SOCSO + EIS CONTRIBUTION TEXT FILE FORMAT" v2.1 (13 Februari 2026), <https://www.perkeso.gov.my/images/borang/lindung24jam/28072026-formatteksfail.pdf>, mengesahkan dua medan ini **berasingan**:

| Medan | Panjang | Wajib | Catatan |
|---|---:|---|---|
| `Employer Code` | 12 | Y | "Verify employer code using check digit checking. Left justified" |
| `MyCoID/SSM Number` | 20 | N | "ROB. ROC. Left justified" |

Implikasi: **Kod Majikan ≠ No. SSM/MyCoID.** Kod majikan ialah 12 aksara alfanumerik dengan digit semak; MyCoID/SSM ialah 20 aksara dan **tidak wajib**. Kerana ruangan kepala Borang 2/SIP 2 ditulis "No. Kod Majikan / MyCoID", majikan baharu yang sudah mempunyai MyCoID/BRN boleh mengisi nombor itu, atau membiarkannya kosong (seperti pada contoh terisi di §2.4).

**Yang tidak disahkan:** sama ada PERKESO lebih suka MyCoID diisi atau ruangan itu dibiarkan kosong bagi permohonan baharu. Tiada dokumen yang menyatakannya.

### 3.3 Bolehkah Borang 2 / SIP 2 dihantar sebelum kod dikeluarkan?

Bukti yang menyokong **boleh** (borang majikan dan pekerja dihantar serentak):

- Halaman rasmi meletakkan kedua-duanya dalam **satu langkah**: "Langkah 2: Pendaftaran Majikan — Log masuk Portal Assist dan lengkapkan butiran **majikan dan pekerja**" (<https://www.perkeso.gov.my/perkhidmatan-kami/majikan-pekerja/pendaftaran-majikan.html>).
- Senarai borang yang perlu dimuat naik dalam langkah yang sama termasuk Borang 1, Borang 2, SIP 1, SIP 2 (halaman yang sama) — bermakna Borang 2 disediakan sebelum kod majikan wujud.
- QRG Pendaftaran Majikan menyambung terus ke "Senarai Pekerja Baharu → TAMBAH PEKERJA" dalam aliran pendaftaran yang sama, sebelum apa-apa pengesahan/kod dikeluarkan (§1.5).
- Ruangan kepala Borang 2/SIP 2 menerima MyCoID sebagai alternatif (§3.2).
- Contoh Borang 2 terisi yang diterima mempunyai ruangan kepala itu kosong (§2.4).

**Yang tidak disahkan:** tiada ayat rasmi (peraturan, garis panduan atau QRG) yang menyatakan secara literal "Borang 2 boleh dihantar sebelum kod majikan dikeluarkan". Untuk saluran **kertas di kaunter**, sama ada pegawai menerima Borang 2 sebelum kod dikeluarkan **tidak dapat disahkan** daripada sumber dalam talian.

---

## 4. Cadangan untuk aplikasi Daftar Pintar

Kedudukan sekarang (rujukan kod, untuk konteks sahaja — tiada kod diubah):

- `web/app.js:516-535` — medan `code` hanya dipaparkan jika ada borang selain B1/S1; label bertukar kepada "Kod majikan (kosongkan jika majikan baharu)" untuk `mode === 'new'`, dan satu nota dipaparkan.
- `web/app.js:474-479` — nota "Pilih 'Majikan baharu' jika belum mempunyai kod majikan…".
- `web/app.js:506`, `547`, `562-567` — label "Nama majikan" / "Nama perusahaan" dan nota penerangan.
- `web/pdf.js:170` (H1 = `m.code` untuk B2/S2) dan `web/pdf.js:197-199` (H1 = nombor pendaftaran untuk B1/S1).

### 4.1 Medan "Kod majikan" — jangan wajibkan, jangan sekat

1. **Kekalkan sebagai pilihan (optional) dalam semua mod.** Ini disokong sumber primer (§1) dan juga peraturan projek dalam `AGENTS.md`: "Jangan sekat draf kerana data pilihan, kod belum tersedia atau status belum disahkan."
2. **Mod "Majikan baharu": jangan sekali-kali tanda wajib atau menyekat eksport.** Jika hanya B1/S1 dipilih, medan ini wajar **disembunyikan sepenuhnya** (seperti sekarang) kerana borang itu memang tiada ruangan kod majikan.
3. **Jika mod "Majikan baharu" tetapi B2/S2/PA/DOM dipilih** (kes biasa: majikan mendaftar sekali dengan pekerjanya), kekalkan medan tetapi tukar **label** supaya sepadan dengan borang: cadangan `"No. kod majikan / MyCoID (kosongkan jika belum ada)"`, dengan teks bantuan:
   > "Borang 2/SIP 2 mempunyai ruangan 'No. Kod Majikan / MyCoID'. Majikan baharu belum mempunyai kod majikan — masukkan MyCoID/No. pendaftaran perniagaan jika ada, atau biarkan kosong. Kod majikan dikeluarkan oleh PERKESO selepas pendaftaran."
4. **Amaran lembut (bukan blok) jika kod diisi dalam mod "Majikan baharu"** — bercanggah dengan premis mod; pengguna mungkin silap pilih mod. Contoh: "Anda memilih Majikan baharu tetapi mengisi kod majikan. Sahkan pilihan mod." Ini sesuai dengan prinsip projek: amaran, bukan sekatan automatik.
5. **Mod "Majikan sedia ada"**: kod majikan wajar diberi penekanan (ruangan "No. Kod Majikan *" pada borang PA/DOM memang bertanda wajib), tetapi kekalkan sebagai **amaran** dan bukan blok eksport.
6. **Pertimbangkan sandaran MyCoID untuk B2/S2:** kerana borang bercetak membenarkan "No. Kod Majikan / MyCoID", pemetaan H1 boleh jatuh balik kepada nombor pendaftaran/MyCoID jika `code` kosong. Ini perlu keputusan pemilik produk; ia mengubah pemetaan PDF, bukan peraturan pendaftaran.

### 4.2 Label "Nama majikan" / "Nama perusahaan" — perlu diperhalusi

Nota sedia ada (`web/app.js:562-567`) menyatakan "Nama majikan ialah pihak yang mendaftar dengan PERKESO (individu atau syarikat)". Menurut borang, ini tidak tepat sepenuhnya: pada Borang 1/SIP 1 dan Borang 2/SIP 2, "Nama Majikan / Nama Wakil Majikan" ialah **nama orang** yang menandatangani (berpasangan dengan No. KPPN dan Jawatan), manakala nama syarikat/perniagaan diisi sebagai **Nama Perusahaan**.

Cadangan:

- Label medan `employer`: `"Nama majikan / wakil majikan"` (bukan sekadar "Nama majikan").
- Label medan `company`: `"Nama perusahaan (nama perniagaan berdaftar)"`.
- Teks bantuan baharu (menggantikan §562-567):
  > "Nama majikan/wakil majikan ialah nama orang yang mengesahkan borang (ada No. KPPN dan jawatan). Nama perusahaan ialah nama perniagaan atau entiti, cth 'Syarikat ABC Sdn Bhd'. Bagi Sdn Bhd/Berhad, nama syarikat diisi sebagai Nama Perusahaan, bukan Nama Majikan."
- Kotak `sameName` ("Nama perusahaan sama dengan nama majikan") dikekalkan, tetapi bantuan hendaklah menyatakan ia lazimnya terpakai untuk **majikan individu / tuanpunya tunggal / majikan domestik**, bukan syarikat.
- Bagi borang PA (pekerja asing) dan DOM (pekerja domestik) — borang hanya meminta satu nama sahaja (PA: "Nama Perusahaan"; DOM: "Nama Majikan"), jadi aplikasi tidak perlu memaksa kedua-dua medan untuk kes tersebut.

### 4.3 Ringkasan tindakan (untuk keputusan pemilik produk)

| # | Perubahan | Keutamaan | Justifikasi |
|---|---|---|---|
| 1 | Kekalkan `code` sebagai pilihan; tiada blok | — (sudah betul) | §1 |
| 2 | Label `code` → "No. kod majikan / MyCoID (kosongkan jika belum ada)" + bantuan MyCoID | Sederhana | §3.2 |
| 3 | Amaran lembut jika kod diisi dalam mod baharu | Rendah | §4.1(4) |
| 4 | Label `employer` → "Nama majikan / wakil majikan"; bantuan baharu | Tinggi (ketepatan) | §2 |
| 5 | Sandaran MyCoID untuk H1 B2/S2 | Keputusan pemilik | §4.1(6), §3.2 |

---

## 5. Glosari

| Istilah | Takrif berasaskan sumber | Sumber |
|---|---|---|
| **Majikan** | Pihak yang bertanggungjawab mendaftar dan membayar caruman di bawah AKSP 1969 / ASIP 2017. Boleh individu (termasuk majikan isi rumah) atau organisasi. Pada borang, ruangan "Nama Majikan/Nama Wakil Majikan" merujuk kepada **orang** yang mengesahkan, atau wakil yang diberi kuasa. | Halaman Pendaftaran Majikan; Bahagian B Borang 1/2/SIP 1/SIP 2; Panduan Borang 1 langkah 4 |
| **Perusahaan** | Perniagaan/industri yang dijalankan oleh majikan. "Nama Perusahaan" = nama perniagaan/entiti (terjemahan rasmi: *Name of Industry / Business*). Bahagian A borang pendaftaran majikan bertajuk "MAKLUMAT PERUSAHAAN". | Borang 1 A1; Borang Pekerja Asing B2; QRG ASSIST ("Maklumat Industri Majikan", `Kod Induk/Sub Induk`) |
| **Kod Majikan** | Kod 12 aksara alfanumerik (dengan digit semak) yang dikeluarkan/dipautkan oleh PERKESO kepada akaun majikan; digunakan untuk caruman dan borang pekerja. Bukan sama dengan No. SSM/MyCoID. Pada Borang 1/SIP 1 ia berada di bawah "KEGUNAAN PERKESO"; pada SIP 1A, Borang 2/SIP 2 dan borang PA/DOM ia dinyatakan oleh majikan. | Spesifikasi Format Teks v2.1; Borang 1/SIP 1; SIP 1A; Borang 2/SIP 2; Borang PA/DOM |
| **Majikan Baharu** | Majikan yang belum mempunyai kod majikan dan belum berdaftar dengan PERKESO. Dalam ASSIST sepadan dengan "Application Type: New Employer" (tiada medan Employer Code) dan aliran "Pendaftaran Majikan". Bukan istilah statutori yang disahkan. | PDF Portal ID (new employer); QRG Pendaftaran Majikan |
| **Majikan Sedia Ada** | Majikan yang sudah mempunyai kod majikan / rekod PERKESO. Dalam ASSIST sepadan dengan "Application Type: Existing Employer" (medan Employer Code + Search) dan aliran "Tambah Pekerja Baru". Bagi EIS, majikan AKSP sedia ada menggunakan Borang SIP 1A (pemberitahuan) dan menyatakan Kod Majikan di Bahagian B. | PDF Portal ID (existing employer); QRG Penambahan Pekerja; SIP 1A |

---

## 6. Tidak disahkan / soalan terbuka

1. **Nilai yang dijangka dalam ruangan kepala "No. Kod Majikan / MyCoID" bagi permohonan baharu** (kosong vs MyCoID/BRN). Panduan rasmi Borang 2 senyap; contoh terisi membiarkannya kosong. **TIDAK DISAHKAN.**
2. **Kebenaran eksplisit menghantar Borang 2/SIP 2 sebelum kod majikan dikeluarkan**, khususnya saluran kertas di kaunter. Bukti yang ada hanya menunjukkan kedua-dua borang dihantar dalam langkah yang sama. **TIDAK DISAHKAN secara literal.**
3. **Sama ada "Nama Majikan" pada Bahagian B Borang 1 bagi tuanpunya tunggal mesti nama pemilik sendiri** (bukan wakil). Panduan hanya menyatakan Bahagian B dilengkapkan oleh "majikan / wakil majikan yang diberikuasa". **TIDAK DISAHKAN.**
4. **Takrif statutori "perusahaan"** dalam Akta Keselamatan Sosial Pekerja 1969 s.2 tidak disemak (teks akta tidak diambil dalam penyelidikan ini). Takrif dalam glosari di atas adalah berdasarkan penggunaan pada borang. **TIDAK DISAHKAN.**
5. **Corak/format penuh kod majikan** (huruf awalan, akhiran cawangan, contoh nilai). Hanya panjang 12 aksara + semakan digit yang disahkan. **TIDAK DISAHKAN.**
6. **Kaedah & tempoh pengeluaran kod majikan** (serta-merta di kaunter, melalui e-mel, atau hanya apabila permohonan diluluskan) tidak dinyatakan dalam dokumen yang disemak. **TIDAK DISAHKAN.**
7. **Skrin ASSIST secara langsung** tidak diperiksa dalam sesi pengguna (mengelak daripada menyentuh akaun sebenar); keterangan ASSIST di atas berdasarkan QRG/PDF rasmi PERKESO bertarikh 08/03/2023 dan 11/08/2025. Perubahan UI selepas tarikh itu tidak dapat dikesan. **TERHAD.**
8. **Borang 1A, SIP 3, dan borang pemberhentian** tidak disemak kerana di luar skop soalan.

---

## 7. Senarai sumber

**Sumber primer — PERKESO (semua diakses 2026-12-14)**

1. Borang 1 — Pendaftaran Majikan (Peraturan 10, AKSP 1971): <https://www.perkeso.gov.my/images/borang2017/Borang_Pendaftaran_Caruman/Pendaftaran_Majikan_Pekerja/Borang_1_Pendaftaran_Majikan.pdf>
2. Panduan Borang 1: <https://perkeso.gov.my/images/borang2017/Borang_Pendaftaran_Caruman/Pendaftaran_Majikan_Pekerja/Panduan_Borang_1versi2.pdf>
3. Borang 2 — Pendaftaran Pekerja (Peraturan 10, 12, 12A): <https://www.perkeso.gov.my/images/borang2017/Borang_Pendaftaran_Caruman/Pendaftaran_Majikan_Pekerja/Borang_2_Pendaftaran_Pekerja.pdf>
4. Panduan Borang 2: <https://www.perkeso.gov.my/images/borang2017/Borang_Pendaftaran_Caruman/Pendaftaran_Majikan_Pekerja/Panduan_Borang_2.pdf>
5. Borang SIP 1 — Pendaftaran Majikan (Peraturan 2(1), ASIP 2017): <https://www.perkeso.gov.my/images/borang2017/Borang_SIP/Borang_SIP_1-Borang_Pendaftaran_Majikan.pdf>
6. Borang SIP 2 — Pendaftaran Pekerja (Peraturan 4): <https://www.perkeso.gov.my/images/borang2017/Borang_SIP/Borang_SIP_2-Borang_Pendaftaran_Pekerja.pdf>
7. Borang SIP 1A — Pemberitahuan Majikan (Peraturan 2(2)): <https://perkeso.gov.my/images/borang2017/Borang_SIP/Borang_SIP_1A_-_Borang_Pemberitahuan_Majikan.pdf>
8. Borang Pendaftaran Pekerja Domestik (Lampiran C): <https://www.perkeso.gov.my/images/borang/pekerja_domestik/Borang_Pendaftaran_Pekerja_DomestikLampiran_C.pdf>
9. Borang Pendaftaran Pekerja Asing: <https://www.perkeso.gov.my/images/pekerja_asing/bm/borang/1.Borang_Pendaftaran_Pekerja_Asing_pindaan-mac2020.pdf>
10. Senarai Semak Dokumen Permohonan Pendaftaran Majikan dan Pekerja: <https://www.perkeso.gov.my/images/borang/Pendaftaran%20Majikan%20Dan%20Pekerja/040621_-_Senarai_Semak_Dokumen_Majikan.pdf>
11. Halaman "Pendaftaran Majikan": <https://www.perkeso.gov.my/perkhidmatan-kami/majikan-pekerja/pendaftaran-majikan.html>
12. Halaman "Panduan Portal ASSIST": <https://www.perkeso.gov.my/atas-talian/untuk-majikan/portal-assist/panduan-portal-assist.html>
13. Portal ID Registration (New Employer): <https://www.perkeso.gov.my/images/dokumen/110825-Portal%20ID%20Registration%20new%20employer.pdf>
14. Portal ID Registration (Existing Employer): <https://www.perkeso.gov.my/images/dokumen/110825-Portal%20ID%20Registration%20existing%20employer.pdf>
15. QRG Pendaftaran Majikan (ASSIST): <https://www.perkeso.gov.my/images/panduan/qrg/080323_-_QRG_PENDAFTARAN_MAJIKAN.pdf>
16. QRG Penambahan Pekerja bagi Majikan Sedia Ada: <https://www.perkeso.gov.my/images/panduan/qrg/080323__-_QRG_PENDAFTARAN_PEKERJA_BARU.pdf>
17. User Manual SOCSO + EIS Contribution & Payment (External User), 22 Julai 2022: <https://www.perkeso.gov.my/images/panduan/280722_-_User_Manual_-_Combine_Contribution__Payment_-_External_User_v1.pdf>
18. Combine SOCSO + EIS Contribution Text File Format v2.1, 13 Februari 2026: <https://www.perkeso.gov.my/images/borang/lindung24jam/28072026-formatteksfail.pdf>

**Sumber kerajaan lain**

19. Contoh Borang 2 terisi (Jabatan Agama Islam Negeri Pulau Pinang): <https://penang.anm.gov.my/images/JANM/AO/Penang/06-Muat-Turun/Gaji/Lampiran_A_Cth_Borang_Pendaftaran.pdf>
20. MyGOV — Mendaftar PERKESO Sebagai Majikan: <https://www.malaysia.gov.my/my/personas/usahawan-baharu/mengurus-dan-menggaji-pekerja/mendaftar-perkeso-sebagai-majikan> (tidak menyebut kod majikan)
21. MyGOV — Pendaftaran dan Pembayaran Caruman PERKESO (Majikan): <https://www.malaysia.gov.my/my/digital-services/pendaftaran-dan-pembayaran-caruman-perkeso-majikan> (halaman tidak dapat dimuatkan semasa penyelidikan — status 521; **tidak digunakan** sebagai bukti)

**Tiada sumber sekunder (blog/forum/agensi) digunakan untuk sebarang dakwaan.** Semua dakwaan di atas bertumpu pada sumber primer di atas, kecuali contoh terisi (item 19) yang dilabel sebagai contoh amalan, bukan peraturan.
