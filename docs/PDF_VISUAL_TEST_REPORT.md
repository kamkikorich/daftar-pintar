# Laporan visual Fasa 1 · 13 Disember 2026

22 PDF contoh, 25 halaman, 2,318 kawasan isian bukan kosong. Poppler RGB 300 DPI pada kedua-dua sisi. B1/S1 2550 × 3300, B2 3300 × 2550. MediaBox dan CropBox [0 0 612 792] pt serta putaran 0°, 0°, 90° dipelihara.

Senario | Templat | Halaman | Hasil
---|---|---:|---
Tunggal lesen Sabah | B1 S1 B2 | 3 | PASS
Individu kad pengenalan | B1 S1 B2 | 3 | PASS
Sdn Bhd | B1 S1 B2 | 3 | PASS
Tanpa kod | B1 S1 B2 | 3 | PASS
Nama 50 aksara dan alamat tiga baris | B1 S1 B2 | 3 | PASS
Tanpa butiran tambahan | B1 S1 B2 | 3 | PASS
1 pekerja | B2 | 1 | PASS
10 pekerja | B2 | 1 | PASS
11 pekerja | B2 | 2 | PASS
21 pekerja | B2 | 3 | PASS

Setiap halaman dibandingkan dengan templat kosong. 25/25 PASS, sifar piksel berubah di luar kawasan. Setiap kawasan mesti mengandungi perubahan tanpa menyentuh sempadan, bertindih dengan kawasan lain atau meliputi dakwat asal di bawah ambang RGB 230. Bilangan halaman dan kemunculan tunggal setiap nama pekerja diuji. Ruang rasmi, tanda gaji dan pilihan tanpa data di luar topeng kekal sama.

Larian awal FAIL kerana topeng terlalu dekat garisan. Selepas pelarasan inset dan jarak pengepala B2, kawasan dibekukan dan diuji semula. Baseline ini berasal daripada sampel yang ditentukur, belum diluluskan penyemak bebas. Pemeriksaan visual sampel merangkumi kedua-dua pilihan entiti, nama/alamat panjang dan jadual penuh. Fail *-diff.png menunjukkan perubahan dibenarkan dalam biru dan luar kawasan dalam merah atas putih, untuk contoh panjang B1/S1 dan halaman pertama pekerja21 B2.

Ujian tambahan | Status
---|---
Perubahan nama di tiga unjuran medan | PASS
Enam kes melebihi kapasiti bagi nama, alamat dan pendaftaran | PASS
Kod kosong berserta peringatan bagi dua sampel | PASS
Hash tujuh PDF | PASS
Pemetaan semua 189 medan, kesahihan pengemukaan dan enjin PDF kedua | NOT VERIFIED
Pencetak sebenar | NOT VERIFIED

Bukti dalam artifacts/pdf-poc/results. Perbandingan piksel tidak mengesahkan maksud data setiap medan atau keseragaman fon pengganti pada pencetak lain.

## Pembetulan selepas semakan pemilik · B1

Status kebolehbacaan tajuk asal pada saiz kecil FAIL. Ujian kesamaan piksel dahulu tidak menilai jarak baris sedia ada. Enam salinan cadangan dalam artifacts/pdf-poc/semakan-tajuk mengubah kedudukan menegak tajuk sahaja. Ujian semak.py pada 300 DPI menunjukkan sela dakwat 15, 16 dan 14 piksel, sifar perubahan di luar tajuk berbanding sampel berisi, serta urutan perkataan ekstrak sama. Salinan ini memerlukan kelulusan penyimpangan susun atur sebelum digunakan. Versi rasmi asal dan keluaran POC terdahulu dikekalkan. Cetakan fizikal NOT VERIFIED.
