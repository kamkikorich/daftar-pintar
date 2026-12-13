# Pelan penerimaan cetakan

Semua kes NOT TESTED. Pemeriksaan visual templat kosong bukan ujian hasil atau cetakan.

Kes | Bahan | Tetapan | Kriteria
---|---|---|---
P1 | PA, DOM, ID, S1 | Letter potret 100% | Ukuran asal, tiada tepi hilang
P2 | B2, S2 | Letter landskap 100% | Tiada putaran kedua, baris 1 dan 10 sejajar
P3 | Kedua-dua orientasi | A4 100% tengah | Semak potongan kerana sisi pendek A4 lebih kecil
P4 | Kedua-dua orientasi | A4 Fit dan Shrink berasingan | Rekod skala dan kelulusan, bukan bukti saiz asal
P5 | Semua | Letter Fit dan 95% | Banding P1/P2, kesan skala pemacu berganda
P6 | B2 dan S2 | 1, 9, 10, 11, 20, 21 rekod | 1, 1, 1, 2, 2, 3 halaman tanpa pendua atau tercicir
P7 | Semua | Kosong, tepat muat, lebih satu sel, nama panjang, aksen, pilihan kosong | Tiada pemotongan senyap, perubahan perakuan atau tanda liar

Gunakan data rekaan jelas seperti UJIAN A dan token huruf. Cetak asal kosong dan sampel pada tetapan sama. Ukur jarak dua garis rujukan mendatar dan menegak, tindih helaian dengan cahaya dan periksa empat penjuru serta tengah. Cadangan toleransi pusat sel ±0.5 mm tanpa menyentuh garis, tertakluk kelulusan. Bezakan anjakan kertas daripada anjakan teks terhadap sel.

Log setiap larian dengan ID, hash sumber dan hasil, tarikh, operator, pembaca, versi pemacu, model, dulang, saiz, orientasi, skala aplikasi dan pemacu, ukuran X/Y, bukti, keputusan dan pengesah. Gagal jika terpotong, bertindih atau halaman salah. Jangan luluskan mod A4 hanya kerana muat.

## Fasa 1 · kemas kini ujian

P6 digital bagi 1, 10, 11 dan 21 pekerja B2 PASS. Ujian fizikal P1–P7 NOT VERIFIED. Simulasi scale.py menggunakan dua contoh potret dan satu landskap, Letter/A4 dan Actual/Fit/95%. Kesemua 18 kombinasi PASS untuk sempadan dakwat sahaja. Andaian kertas berpusat, margin perkakasan sifar. Pada A4 100%, tepi kosong halaman Letter boleh terpotong. Fit A4 97.255% berdasarkan raster 300 DPI mengubah ukuran.

1. Cetak templat kosong dan sampel pada Letter 8.5 × 11 inci. Pilih Actual Size 100%, satu halaman setiap helaian. Matikan Fit, Shrink, pengepala dan penskalaan tambahan pada pemacu.
2. Sahkan B1 dan S1 potret serta B2 landskap dalam pratonton. Elakkan putaran manual berganda.
3. Ulang pada A4 dengan 100% dan Fit secara berasingan. Rekod skala sebenar pemacu serta sebarang amaran margin. Banding dengan ukuran Letter.
4. Uji halaman kedua dan ketiga B2. Catat keputusan fizikal dengan log di atas sebelum kelulusan. Tiada dakwaan ketepatan 100%.

## Audit ketat · tujuh templat

reports/print.csv dalam artifacts/pdf-quality-audit menguji sempadan dakwat penuh tujuh sampel full dalam dua enjin pada Letter dan A4 secara berpusat, setiap satu Actual dan Fit. 56/56 PASS bagi simulasi margin perkakasan sifar. Nilai minimum dalam piksel setara 300 DPI. Geometri PDF asal tidak diskala oleh enjin. Header dan footer pelayar, watermark dan teks luar medan tidak ditambah. Cetakan fizikal NOT VERIFIED.

### Letter

Pilih Letter 8.5 × 11 inci sepadan dulang sebenar, satu halaman, Actual Size 100%, matikan skala pemacu, pengepala dan pengaki. Periksa pratonton potret B1/S1/ID/PA/DOM dan landskap B2/S2 tanpa putaran kali kedua. Cetak pasangan asal serta contoh dan tindih. Periksa sela tajuk, sel tepi dan baris pertama/akhir pada setiap halaman.

### A4

Gunakan 210 × 297 mm. Uji Actual Size berpusat dahulu, kenal pasti risiko pemotongan sisi pendek kerana Letter lebih lebar. Ulang Fit sebagai ujian berasingan. Anggaran 97.25% bagi kawasan kertas penuh, pemacu boleh mengecilkan lagi. Rekod model dan margin boleh cetak. Jangan menganggap Fit mengekalkan panjang ukuran asal. Kegagalan mana-mana bahagian menghalang penerimaan.
