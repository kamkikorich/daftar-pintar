# Tandatangan elektronik (imej) · pilihan draf tempatan

Tarikh keputusan pemilik: 15 Disember 2026
Skop: aplikasi luar talian, data sintetik, draf tempatan. Bukan kelulusan penggunaan rasmi.

## Keputusan

1. Pengguna boleh memilih untuk menyertakan tandatangan pada PDF sebagai ganti tandatangan selepas cetak.
2. Kaedah input: lukis pada kanvas, taip nama (fons skrip), atau muat naik PNG/JPG.
3. Tandatangan digunakan pada semua borang yang dipilih dalam sesi, termasuk Surat dan halaman peta lakaran.
4. PDF yang dijana menggantikan output biasa; tiada salinan kedua dijana.

Label produk ialah "tandatangan elektronik (imej)". Ini **bukan** tandatangan digital bertauliah di bawah Akta Tandatangan Digital 1997 dan **belum disahkan** untuk penerimaan PERKESO. Borang PA dan DOM sendiri mencetak notis bahawa tandatangan tidak diperlukan bagi penghantaran melalui medium elektronik tertakluk kepada pengesahan PERKESO; notis itu kekal tidak berubah.

## Pelaksanaan

- `web/pdf.js`: `sigBox`, `sigRect`, `fitSignature`, `sigMatrix`; `makePDF(job, sig)` dan `makeSurPDF(pages, sig)`.
- `web/app.js`: state `esig`, `esigMode`, `esigName`, `esigData`; UI dalam langkah wakil; `sigfile`, `sigclear`, `sigtype`.
- Imej disimpan dalam memori sahaja (data URL). Tiada `localStorage`, rangkaian atau muat naik pelayan. Had fail 2 MB dan had 25 megapiksel; imej dipangkas dan dikecilkan kepada maksimum 1600 px.
- Pada templat rasmi, imej dilukis melalui aliran kandungan **tambahan** (aliran keempat) dan XObject `/Sig`. Tiga aliran asal kekal byte-identik. Laluan tanpa tandatangan menghasilkan PDF yang sama byte demi byte dengan versi sebelumnya (disemak untuk 7 borang dan Surat).
- B2/S2 mempunyai halaman berputar 90°; matriks `[0, w, -h, 0, y+h, x]` digunakan. Surat menambah jarak 19 pt pada blok pengesahan dan 16 pt sebelum baris "Dilakar oleh" hanya apabila tandatangan diaktifkan, supaya imej tidak bertindih teks.
- Metadata PDF (`/Subject`, `/Keywords`) merekod nama penandatangan dan masa ISO. Tiada perubahan visual tambahan.

## Koordinat

Kotak dalam pt paparan (asalan kiri atas, 612 × 792). Diukur daripada templat tersemat pada 300 DPI dan disilang dengan kedudukan garisan/teks Poppler. Imej dikecilkan 92% dan ditengahkan dalam kotak.

| Borang | x | y | w | h | Putaran | Rujukan |
|---|---|---|---|---|---|---|
| B1 | 89.1 | 576.5 | 133.2 | 24.5 | 0 | Garisan 601.7, x 89.1–222.3 |
| S1 | 88.9 | 602.5 | 132.7 | 24.5 | 0 | Garisan 628.1, x 88.9–221.6 |
| B2 | 84.4 | 466.0 | 137.8 | 17.5 | 90 | Garisan 484.0, x 84.4–222.2 |
| S2 | 84.4 | 466.0 | 137.0 | 17.5 | 90 | Garisan 484.2, x 84.4–221.4 |
| ID | 55.5 | 566.0 | 115.7 | 24.0 | 0 | Garisan 591.1, x 55.5–171.2 |
| PA | 255.2 | 686.5 | 244.4 | 12.5 | 0 | Garisan 700.2, x 255.2–499.8 |
| DOM | 242.3 | 710.0 | 182.0 | 12.5 | 0 | Garisan 723.2, x 243.0–425.1 |

Surat: kedudukan dikira daripada label "Tandatangan:"/"Signature:" pada baris pengesahan dan baris "Dilakar oleh". Bukti ukuran: `artifacts/web/signature/templates/` (7 PDF diekstrak daripada templat tersemat, hash sepadan `original.sha256`) dan crop dalam `artifacts/web/signature/crops/`.

## Seksyen C borang ID · pembaikan 15 Disember 2026

Kecacatan: imej tandatangan bertindih nama (`C2`) kerana kedua-duanya menggunakan ruang yang sama, dan tarikh menggunakan 8 slot kotak yang tersebar melepasi garisan. Geometri sebenar templat: garisan tandatangan/nama `x 55.5–171.2, y 591.12`; garisan tarikh `x 483.1–548.9, y 590.64`; teks perakuan berakhir pada `y 555.9`.

| Elemen | Sebelum | Selepas |
|---|---|---|
| Kotak tandatangan | x 55.5, y 566, w 115.7, h 24 (bertindih nama) | x 58.35, y 558, w 110, h 19.5 (atas nama) |
| Baseline nama | 585.14, slot bermula x 69, langkah 5.61 pt | 586.5, berpusat pada 113.35, langkah fon 4.2 pt |
| Tarikh | 8 digit, langkah 13.6, y 581, melepasi 548.9 | `DD/MM/YYYY`, berpusat pada 516.0, baseline 586.0 |

- Imej ditengahkan pada titik tengah garisan; nisbah aspek dikekalkan melalui `fitSignature`.
- Nama 18 aksara berpusat tanpa mengubah saiz fon; had C2 kekal 18.
- Tarikh `15/12/2026` berpusat, lebar 42 pt dalam garisan 65.8 pt, jarak baseline ke garisan 4.6 pt.
- Jawatan `C3` disemak berada dalam garisan `x 204.3–306.1`; `C4` (cap) kekal manual. Tiada perubahan pada label, garisan atau bahagian UNTUK KEGUNAAN PERKESO.
- Borang lain disemak byte-identik dengan commit sebelumnya; hanya PDF ID berubah seperti yang dimaksudkan.

Bukti: `artifacts/web/sectionc/` (8 variasi, render Poppler + MuPDF 300/600 DPI) dan `artifacts/web/signature/sectionC-before-after.png`.

## Ujian

- `node tests/unit.mjs` — 41 PASS (termasuk matriks, nisbah aspek, liputan kotak, had nama dan pusat Seksyen C).
- `node tests/sectionc.mjs` + `python tests/sectionc.py` — 25 PASS: bbox, pusat, jarak garisan, aspek, tiada pertindihan, dua enjin pada 300/600 DPI.
- `node tests/dom.mjs` — 19 PASS (muat naik sintetik + XObject imej).
- `node tests/signature.mjs` + `python tests/signature.py` — 15 PASS: struktur, tiga aliran asal byte-identik, XObject, pusat kotak, piksel hanya berubah dalam kotak (300 DPI).
- `node tests/e2e.cjs` — desktop dan mobile PASS: taip, lukis pada kanvas, jana PDF, ZIP; tiada rangkaian/storan.
- `python tests/slots.py` — 9928 slot lulus (laluan tanpa tandatangan).
- Had nama `ID C2` dinaikkan 16 → 18 aksara kerana 18 aksara masih berada dalam garisan templat; 19 aksara ditolak tanpa pemotongan senyap. Disemak visual pada 200 DPI dan melalui ujian unit.
- `python build.py` dan `tests/isolate.mjs` lulus.

Batasan yang direkod:
- `bash artifacts/pdf-quality-audit/run.sh` gagal dalam persekitaran ini pada `verify.py` ("missing or clipped" untuk glif kurungan) dan `tests/pdf.py` pada zon terlindung `B5` (tindihan tarikh sedia ada). Kedua-duanya melibatkan laluan tanpa tandatangan dan tidak membaca kod tandatangan; kegagalan ini sudah wujud dan bukan disebabkan ciri ini. Baseline, `locked.json` dan `original.sha256` tidak diubah.
- Penerimaan PERKESO, cetakan fizikal dan kualiti tandatangan sebenar belum disahkan. Status: **NOT VERIFIED**.
