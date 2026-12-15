# Pelaksanaan terkawal · 13 Disember 2026

## Versi lokal

Daftar-Pintar.html mengandungi antara muka BM/EN, tujuh templat asal, jadual medan dan kebergantungan. Lihat artifacts/web/app.sha256. Buka terus daripada cakera pada desktop. Tiada backend, pangkalan data, akaun, push atau deployment. Salinan rasmi alternatif B1 belum dapat disahkan.

## Komponen

- web/app.js mengurus empat jenis urusan, pilihan borang, entiti, identiti, alamat, peranan dan senarai pekerja. Pengguna boleh mengubah atau memadam pekerja dan mengimport fail XLSX selepas menyemak jadual. Skrin semakan menyenaraikan borang dan halaman. Peringatan dan perakuan kekal di luar lapisan PDF.
- build.py membaca fungsi project dalam engine.py audit menggunakan AST. Pengumpul koordinat menggantikan penerima data sintetik ketika binaan sahaja. Kod sumber audit asal kekal sama. Fail web/layout.json menyediakan jadual sel bagi 166 medan data, berpandukan matriks CSV. 23 medan lain tiada laluan tindihan.
- Pelayar tidak menjalankan pypdf secara natif. web/pdf.js menggunakan pdf-lib tempatan untuk menyalin halaman dan menambah aliran Courier WinAnsi tepat seperti kontrak stream prototaip. Struktur, translasi rotation, SHA-256 dan saiz dikawal. Nilai tanpa ruang mencukupi dilaporkan dengan ID medan. Cadangan tanda kategori tambahan diuji terhadap ruang kosong, belum diluluskan secara rasmi.
- Pratonton menggunakan URL Blob PDF yang sama dengan pautan muat turun. ZIP mengandungi bait yang sama. Cetak membuka PDF dalam pembaca peranti untuk arahan cetak pengguna.

## Batasan

Paparan asli PDF, semakan trafik dan ujian desktop/mudah alih memerlukan pelayar yang boleh bermula. Pelaksanaan semasa terhad kepada aksara ASCII boleh cetak. Aplikasi menolak input yang melimpah dan tidak memotong nilai secara senyap. Pembetulan manual masih diperlukan bagi perkongsian S1 dan am/pm DOM. Excel hanya satu helaian standard sheet1.xml, tanpa formula, maksimum 500 baris dan 3 MB. Kapasiti memori untuk 500 pekerja belum diuji. Data belum disimpan selepas muat semula. Tiada fungsi permohonan rasmi.

## Keputusan

GO bersyarat untuk percubaan manusia lokal dengan data rekaan sahaja. HAT penuh belum diterima. Produksi NO-GO. Lihat RELEASE_GATE.md dan E2E_TEST_REPORT.md.

## Kemas kini 14 Disember 2026

- Normalisasi input: medan teks nama/alamat/jawatan menggunakan Title Case; kod SSM/pasport/poskod dihuruf besar atau digit; e-mel dihuruf kecil; ruang berlebihan dikemaskan.
- Kad pengenalan Malaysia diformat sebagai `900101-14-5678` semasa menaip dan import XLSX. Medan templat yang hanya mempunyai 12 kotak (DOM A10, ID A1/B2) menerima digit sahaja; medan 14 kotak atau lebih mengekalkan sengkang. Nilai lebih 12 digit tidak dipotong.
- Telefon Malaysia dinormalisasi ke format tempatan `012-3456789` (+60/60 dibuang). Medan yang templatnya sudah mempunyai sengkang/ruang fizikal mencetak digit sahaja supaya tiada sengkang berganda; bilangan kotak tidak diwajibkan penuh. Medan tanpa ruang fizikal mengekalkan satu sengkang.
- Setiap medan teks mempunyai contoh placeholder. Nota menjelaskan nama majikan (entiti) berbanding nama perusahaan, dan bahawa "Nama majikan / wakil majikan" pada borang ialah penandatangan. Medan nama entiti diisi sekali: kotak "Nama perusahaan sama dengan nama majikan" ditanda secara lalai, dan nama perusahaan kosong menggunakan nama entiti. Amaran "Kod majikan / MyCoID kosong" serta medan kod bertanda bintang PA/DOM B1 tidak dikira hilang dalam mod majikan baharu.
- Penyelidikan sumber rasmi PERKESO: `docs/PERKESO_EMPLOYER_CODE_RESEARCH.md`. Kod majikan ialah output pendaftaran, bukan medan pemohon pada Borang 1/SIP 1; Borang 2/SIP 2 menerima MyCoID sebagai alternatif. Label medan kod ialah "No. kod majikan / MyCoID".
- Butiran pekerja dipaparkan terus tanpa `<details>` tersembunyi. Medan jenis kad, kod bangsa dan telefon rumah sentiasa kelihatan.
- Tarikh borang (default hari ini, boleh ubah) dicetak pada B1/S1 B5, B2/S2 B2, PA D4, DOM D3, ID C5 dan Surat. Koordinat overlay berdasarkan analisis medan; tandatangan dan cap kekal manual (kecuali pilihan tandatangan elektronik imej 15 Dis, lihat di bawah).
- Ujian: `node tests/unit.mjs` 32 PASS; `node tests/dom.mjs` 18 PASS; `node tests/isolate.mjs` PASS. `tests/e2e.cjs` tidak dijalankan kerana Playwright/Chromium tiada. `tests/slots.py` dan `tests/pdf.py` tidak dijalankan kerana PDF sumber asal tiada dalam clone ini.
- `Daftar-Pintar.html` dibina semula daripada objek templat tersemat dan sumber web semasa kerana `build.py` memerlukan PDF asal serta Pillow yang tiada. Hash direkodkan dalam `artifacts/web/app.sha256`.
- Status gate tidak berubah: FAIL / NO-GO.

## Kemas kini 15 Disember 2026 · tandatangan elektronik (imej)

- Pilihan "Tandatangan elektronik (pilihan)" dalam langkah wakil: aktifkan kotak, pilih kaedah lukis/taip/muat naik, kemudian jana PDF seperti biasa. Semua borang dipilih termasuk Surat menerima imej; B2/S2 setiap halaman.
- Templat rasmi: imej ditambah sebagai aliran kandungan keempat + XObject `/Sig`; tiga aliran asal kekal byte-identik. Surat menambah jarak 19 pt (blok pengesahan) dan 16 pt (baris "Dilakar oleh") hanya apabila tandatangan aktif.
- Laluan tanpa tandatangan disemak byte-identik dengan `Daftar-Pintar.html` HEAD untuk 7 borang dan Surat. `locked.json`, `original.sha256` dan `controls.sha256` tidak diubah. Satu-satunya perubahan `build.py`/`web/layout.json` ialah had nama ID C2 di bawah.
- Had nama `ID C2` dinaikkan 16 → 18 aksara (ruang garisan templat membenarkan 18; 19 masih ditolak) selepas laporan "17/16 aksara". Tiada perubahan templat atau baseline; slot baharu disahkan kosong oleh `tests/slots.py` (9928).
- Seksyen C borang ID dibetulkan: kotak tandatangan dipisahkan ke atas (`y 558–577.5`), nama berpusat pada garisan dengan baseline 586.5, dan tarikh dicetak `DD/MM/YYYY` berpusat pada garisan tarikh (baseline 586.0). Bukti sebelum/selepas: `artifacts/web/signature/sectionC-before-after.png`.
- Ujian: unit 41 PASS, DOM 19 PASS, isolate PASS, signature 15 PASS, Section C 25 PASS (dua enjin 300/600 DPI), e2e desktop/mobile PASS, slots 9928 PASS, xlsx PASS. Borang lain kekal byte-identik dengan commit sebelumnya. `run.sh` gagal dalam persekitaran ini pada `verify.py` ("missing or clipped") dan `tests/pdf.py` pada zon terlindung `B5` (tindihan tarikh sedia ada); kegagalan ini tidak melibatkan kod tandatangan dan baseline tidak diubah.
- Hash binaan baharu direkodkan dalam `artifacts/web/app.sha256`. Status penerimaan PERKESO bagi tandatangan imej: NOT VERIFIED. Gate kekal FAIL / NO-GO.
