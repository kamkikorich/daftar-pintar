# Pelaksanaan data sesi

web/app.js menyimpan m, workers dan pilihan dokumen dalam memori. Setiap pekerja mempunyai uid sesi, type, forms dan medan peribadi, waris, pasport, permit serta kontrak. web/pdf.js memproyeksi data mengikut peranan melalui mapped(). sameName, sameApplicant, sameSigner, sameAddress dan sameSite ialah pautan pilihan. Alamat premis sama mengekalkan A3 kosong. Tiada tekaan berdasarkan nama individu. Hubungan wakil, pemohon, penandatangan dan majikan domestik berasingan. Perubahan memanggil invalidate() untuk menarik balik URL lama. Jana semula selepas semakan, fail di luar aplikasi tidak berubah.

B2 dan S2 mengikut urutan pekerja yang ditanda, sepuluh setiap halaman. PA dan DOM satu rekod setiap halaman. Kod majikan yang tiada tidak digantikan secara automatik. web/layout.json ialah hasil binaan, bukan sumber untuk suntingan manual. Subset ASCII boleh cetak dan kapasiti konservatif digunakan.

---

# Pemetaan induk calon

Satu lajur setiap borang. Hanya guna semula jika rekod, peranan, jenis dokumen dan maksud sepadan. Kekalkan nilai kosong dan pilihan semak semula setiap destinasi.

m majikan, e perusahaan, p pemohon portal, r wakil atau penandatangan, w pekerja mengikut penggajian, k waris pekerja, g penanda gaji, id permohonan. Waris bukan senarai tanggungan. Butiran hubungan di pengesahan B2/S2 diasingkan daripada perusahaan sehingga pemilik mengesahkan. Tarikh dan tandatangan berasingan bagi setiap perakuan.

m.daftar hanya untuk jenis pengenalan sama, termasuk alternatif ID jika sesuai. m.kodAtauMyCo memerlukan pilihan jenis, jangan salin m.kod secara buta. Nama kad dan nama pasport perlu sama dengan dokumen sasaran. Alamat majikan perlu disemak mengikut jenis alamat. Jangan gabung p.emel, r.emel, e.emel atau m.emel.

Kunci|PA|ID|B2|DOM|S1|S2|B1
---|---|---|---|---|---|---|---
e.bayar|—|—|—|—|A9|—|A9
e.beg|—|—|—|—|A2b|—|A2b
e.begL|—|—|—|—|A3b|—|A3b
e.emel|B5|—|—|—|A7|—|A7
e.entiti|—|—|—|—|A8.1|—|A8.1
e.faks|B4|—|—|—|A6|—|A6
e.hp1|—|—|—|—|A5a|—|A5
e.hp2|—|—|—|—|A5b|—|—
e.jenis|—|—|—|—|A8|—|A8
e.lain|—|—|—|—|A8.2|—|A8.2
e.lokasi|—|—|—|—|A3|—|A3
e.nama|B2|—|B4|—|A1|B4|A1
e.negeri|—|—|—|—|A2n|—|A2n
e.negeriL|—|—|—|—|A3n|—|A3n
e.peti|—|—|—|—|A2s|—|A2s
e.petiL|—|—|—|—|A3s|—|A3s
e.pos|—|—|—|—|A2p|—|A2p
e.posL|—|—|—|—|A3p|—|A3p
e.surat|—|—|—|—|A2|—|A2
e.tel|B3|—|—|—|A4|—|A4
e.wdt|—|—|—|—|A2w|—|A2w
e.wdtL|—|—|—|—|A3w|—|A3w
g.3000|—|—|A9|—|—|—|—
g.4000|—|—|—|—|—|A9|—
id.jenis|—|T1|—|—|—|—|—
k.emel|C5|—|—|—|—|—|—
k.hub|C4|—|—|C4|—|—|—
k.nama|C1|—|—|C1|—|—|—
k.surat|C2|—|—|C2|—|—|—
k.tel|C3|—|—|C3|—|—|—
m.alamat|—|A5|—|B6|—|—|—
m.bandar|—|A5b|—|—|—|—|—
m.daftar|—|A1|—|—|H1|—|H1
m.diri|—|—|—|B5|—|—|—
m.emel|—|—|—|B2|—|—|—
m.hub|—|—|—|B8|—|—|—
m.kategori|—|A3|—|—|—|—|—
m.kod|B1|A2|—|B1|—|—|—
m.kodAtauMyCo|—|—|H1|—|—|H1|—
m.nama|—|A4|—|B3|—|—|—
m.negara|—|—|—|B4|—|—|—
m.negeri|—|A5n|—|—|—|—|—
m.pos|—|A5p|—|—|—|—|—
m.tel|—|—|—|B7|—|—|—
p.diri|—|B2|—|—|—|—|—
p.emel|—|B4|—|—|—|—|—
p.nama|—|B1|—|—|—|—|—
p.tel|—|B3|—|—|—|—|—
r.emel|—|—|B9|—|—|B9|—
r.faks|—|—|B8|—|—|B8|—
r.jawatan|D3|C3|B6|—|B4|B6|B4
r.kppn|—|—|B5|—|B3|B5|B3
r.nama|D2|C2|B3|D2|B2|B3|B2
r.tel|—|—|B7|—|—|B7|—
w.bangsa|—|—|A6|—|—|A6|—
w.bimbit|A12|—|—|A8|—|—|—
w.emel|A13|—|—|—|—|—|—
w.jamD|—|—|—|A17a|—|—|—
w.jamH|—|—|—|A17b|—|—|—
w.jantina|A9|—|A5|A5|—|A5|—
w.jenisID|—|—|A1|—|—|A1|—
w.kad|—|—|A2|A10|—|A2|—
w.kerja|A8|—|A8|A4|—|A8|—
w.kontrak|—|—|—|A18|—|—|—
w.kontrakD|—|—|—|A16a|—|—|—
w.kontrakH|—|—|—|A16b|—|—|—
w.lahir|A7|—|A3|A3|—|A3|—
w.lokasi|—|—|—|A9|—|—|—
w.mula|A14|—|A7|A14|—|A7|—
w.nama|A1|—|A4|A1|—|A4|—
w.negara|A6|—|—|A2|—|—|—
w.negeri|A10n|—|—|—|—|—|—
w.pas|A2|—|—|A11|—|—|—
w.pasD|A3a|—|—|A12a|—|—|—
w.pasH|A3b|—|—|A12b|—|—|—
w.permit|A4|—|—|A13|—|—|—
w.permitD|A5a|—|—|A15a|—|—|—
w.permitH|A5b|—|—|A15b|—|—|—
w.pos|A10p|—|—|—|—|—|—
w.rumah|A11|—|—|A7|—|—|—
w.skop|—|—|—|A18s|—|—|—
w.surat|A10|—|—|—|—|—|—
w.tinggal|—|—|—|A6|—|—|—

## Fasa 1 · struktur data induk yang dicadangkan

53 kunci dikongsi. B1 H1 juga mempunyai pilihan PTJ. Gunakan jenis pengenalan eksplisit, jangan hantar PTJ ke destinasi yang tidak menyokongnya. B1 A5 satu baris, S1 A5b kekal berasingan.

Rekod | Hubungan dan kawalan
---|---
Sesi | revision, employerId, enterpriseId, pilihan borang dan senarai assignmentId mengikut borang
Majikan | jenis entiti, status pemastautin jika individu, identifiers mengikut jenis dan agensi, kod PERKESO berasingan
Perusahaan | nama, jenis, employerId, alamat surat dan premis berasaskan addressId. Jika sama, rujuk satu rekod dan tinggalkan A3 kosong mengikut nota
Orang | personId, nama mengikut dokumen, senarai dokumen dan hubungan mengikut tujuan
Peranan | personId bagi pemilik, wakil, pemohon atau penandatangan setiap perakuan. Salin peranan hanya selepas pengesahan
Pekerja | workerId, personId, pasport, tempoh sah dan waris dengan workerId sendiri
Penggajian | assignmentId, workerId, enterpriseId, tarikh mula, kerja, lokasi, kontrak dan permit berkaitan pekerja yang sama
Eksport | revision, hash templat, pilihan peranan dan susunan rekod. Tolak pratonton lapuk apabila revision berubah

Jana semula nilai melalui kunci pada setiap eksport. Tiada padanan berdasarkan nama atau indeks baris. Jika pekerja dipadam, keluarkan semua rujukan baris dan jana halaman semula. Prototaip menguji perubahan nama sahaja, struktur penuh ini masih cadangan.
