# Punca pertindihan Borang 1 · 13 Disember 2026

**FAIL bagi kebolehbacaan tajuk.** Dalam salinan tempatan berhash 4f5ad8e4972f47be93919905b70b6d5ce8aa2e34f42346bebf6a1eddebe1e131, kaki kurungan penutup selepas AM bertemu bahagian atas P dalam (Peraturan 10). Tiada persilangan dakwat dikesan antara baris 1 dan 2 atau 2 dan 3 pada 300 dan 600 DPI. Jangan generalisasi kepada semua edisi. S09 dalam SOURCE_REGISTER ialah rujukan penerbit. Muat turun semula tidak dibenarkan oleh pelayar dalam sesi terdahulu. Kesamaan dengan fail semasa di pelayan NOT VERIFIED.

## Pembuktian

Semua laluan bukti relatif kepada artifacts/pdf-quality-audit. Sumber binari dan render asal ialah dua bentuk rujukan yang sama. crops/title-{pop,mu}-{dpi}.png menyusun enam render dari atas ke bawah. reports/title.json membandingkan setiap satu dengan render sumber dalam enjin dan resolusi sama. Kawasan 185–485 pt dari kiri dan 18–65 pt dari atas. Lima resolusi ialah 72, 96, 150, 300 dan 600 DPI.

Tahap | Piksel berbeza Poppler 300 | MuPDF 300 | Keputusan kesetiaan tajuk
---|---:|---:|---
Asal tanpa transformasi tambahan | 0 | 0 | Rujukan
Baca dan simpan semula | 0 | 0 | PASS
Enjin dengan semua data kosong | 0 | 0 | PASS
Enjin dengan data sintetik | 0 | 0 | PASS
Contoh Sabah terdahulu | 0 | 0 | PASS
Semakan Sabah diubah jarak | 35,992 | 34,723 | FAIL

Kelima-lima resolusi dalam kedua-dua enjin mengesahkan tajuk sama bagi semua tahap sebelum pelarasan. Enam salinan Semakan dipisahkan sebagai bukti ditolak. Pengubahan terdahulu mengalihkan garis dasar kepada 762, 752, 742, 732 pt. Pelarasan ini tidak digunakan dalam enjin audit.

## Analisis teknikal

reports/B1.stream bermula dengan skala 0.12 dan 8.33333, hasil hampir 1. Helvetica-Bold subset WMTKYW, /R9 dengan FontFile3 terbenam. FontBBox [0 −218 824 741], ascent 741, descent −218. Bagi 8.04 pt, julat metrik kira-kira 7.71 pt. Tiada petunjuk fon tajuk diganti. Nama fon dan saiz program dalam reports/B1-source.json. Courier pada lapisan data tidak terbenam dan boleh berbeza mengikut pembaca. Lapisan itu tiada pada sumber.

Baris | Saiz pt | Garis dasar PDF dari bawah | Jarak ke baris seterusnya
---|---:|---:|---:
BORANG 1 | 8.04 | 757.44 | 6.96
BORANG PENDAFTARAN MAJIKAN | 8.04 | 750.48 | 6.84
PERATURAN…1971 | 8.04 | 743.64 | 6.24
(Peraturan 10) | 6.96 | 737.40 | —

Tm menggunakan skala mendatar 0.998075 dan 0.998052, skala menegak 1. Td menggerakkan baris 2 dan 3. Tahun 1971 berada dalam arahan berasingan pada garis dasar sama. Baris keempat menggunakan Tm baharu. Hanya satu set empat baris dalam blok BT/ET itu. /R7 menetapkan OPM 1, tiada alfa separa atau clipping pada blok tajuk. W* pertama selepas blok. Tiada bukti lapisan teks berganda. MediaBox dan CropBox [0 0 612 792], rotation 0. Koordinat PDF bermula kiri bawah, raster kiri atas.

Metrik sahaja tidak membuktikan persentuhan. ink.py mengasingkan empat baris dalam RAM melalui mod teks tidak kelihatan bagi baris lain. Kedudukan dan fon asal dikekalkan. reports/ink.json menyimpan enjin, DPI, ambang kelabu, tiga kiraan persilangan dan tiga sela menegak. Ambang kelabu <128 memberikan persilangan baris 3–4 sebanyak 7 piksel setiap enjin pada 300 DPI dan 20 Poppler serta 19 MuPDF pada 600 DPI. Ambang <225 memberikan 31 bagi kedua-duanya pada 600 DPI. Lihat crops/contact-pop.png dan contact-mu.png. Kesan antialiasing berubah mengikut resolusi. Punca tempatan ialah kedudukan glif bercetak dan jarak garis dasar asal. Ujian lama hanya mengesan perubahan berbanding asas yang sama dan terlepas kecacatan ini.
