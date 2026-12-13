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
