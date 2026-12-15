# Pembaikan Seksyen C · Perakuan Majikan (borang ID)

Tarikh: 15 Disember 2026
Status Seksyen C: **PASS** (draf tempatan, data sintetik)
Status rasmi PERKESO: **NOT VERIFIED / NO-GO** (tidak berubah)

## Punca sebenar

1. **Tandatangan bertindih nama.** Nama `C2` dan imej tandatangan menggunakan ruang kosong yang sama di atas garisan: `sigBox.ID` bermula `y 566` dengan tinggi 24 pt, manakala baseline nama ialah 585.14 pt. Imej tandatangan menutup nama.
2. **Nama tidak berpusat.** Slot `C2` bermula pada x 69 (skala 800) dengan langkah 5.61 pt, bukan berdasarkan titik tengah garisan `x 55.5–171.2`.
3. **Tarikh tersebar dan melepasi garisan.** Tarikh menggunakan 8 slot kotak (`manualDate.ID = [488,581]`, langkah 13.6 unit) yang direka untuk kotak tulisan tangan. Garisan tarikh sebenar hanya `x 483.1–548.9`, jadi digit terakhir melepasi hujung kanan dan baseline 581 terlalu tinggi.
4. **Tiada bounding box berasingan** untuk imej dan nama; `fitSignature` mengecilkan imej ke seluruh ruang termasuk zon nama.

## Perubahan

Fail diubah:

- `web/pdf.js` — `idSectionC`, `glyphSlots`, `sigBox.ID`; pusat nama C2 dan tarikh C5; tiada perubahan templat.
- `tests/unit.mjs`, `tests/sectionc.mjs`, `tests/sectionc.py`, `tests/png.mjs`.
- `Daftar-Pintar.html` (binaan), `artifacts/web/app.sha256`.
- `docs/DIGITAL_SIGNATURE.md`, `docs/IMPLEMENTATION_REPORT.md`, `docs/RELEASE_GATE.md`, `README.md`, `.gitignore`.

### Koordinat sebelum / selepas (pt paparan, asalan kiri atas)

| Elemen | Sebelum | Selepas |
|---|---|---|
| Kotak tandatangan ID | x 55.5, y 566, w 115.7, h 24 | x 58.35, y 558, w 110, h 19.5 |
| Baseline nama | 585.14; slot x 69; langkah 5.61 | 586.5; berpusat 113.35; langkah fon 4.2 |
| Tarikh | 8 digit; x 488; langkah 13.6; y 581 | `15/12/2026`; berpusat 516.0; baseline 586.0 |
| Garisan rujukan | — | Tandatangan `x 55.5–171.2, y 591.12`; tarikh `x 483.1–548.9, y 590.64` |

Hasil sebenar (PyMuPDF, selepas):

- Nama bbox `75.55–151.15 × 579.98–588.72`; pusat 113.35; bawah 2.4 pt di atas garisan.
- Imej `86.44–140.26 × 558.78–576.72`; pusat 113.35; 3.26 pt di atas nama; nisbah aspek 3.0 dikekalkan.
- Tarikh bbox `495.0–537.0 × 579.48–588.22`; pusat 516.0; lebar 42 pt dalam garisan 65.8 pt; jarak ke garisan 2.42 pt bbox (4.6 pt baseline).

## Ujian

- Variasi dijana: nama pendek, sederhana, panjang (18), tandatangan kecil, besar, berpadding, nama panjang + padding, nama/tarikh tanpa tandatangan.
- `node tests/unit.mjs` — 41 PASS.
- `node tests/sectionc.mjs` + `python tests/sectionc.py` — 25 PASS: bbox, pusat, jarak garisan, lebar, aspek, tiada pertindihan, Poppler + MuPDF pada 300 dan 600 DPI.
- `node tests/dom.mjs` 19 PASS; `node tests/signature.mjs` + `python tests/signature.py` 15 PASS; `node tests/isolate.mjs` PASS; `tests/slots.py` 9928 PASS; `tests/e2e.cjs` desktop/mobile PASS; `tests/xlsx.py` PASS.
- Borang B1, S1, B2, S2, PA, DOM dan Surat kekal byte-identik dengan commit `79e26c9`. Hanya PDF ID berubah seperti dimaksudkan.

## Bukti

- `artifacts/web/signature/sectionC-before-after.png` — perbandingan 300 DPI.
- `artifacts/web/sectionc/sectionC-before-after-300-600.png` — perbandingan 300 dan 600 DPI.
- `artifacts/web/sectionc/*.pdf` — 8 PDF contoh; render `*-pop-*.png` (Poppler) dan `*-mupdf-*.png` (MuPDF).
- `artifacts/web/signature/ID-before.pdf` dan `ID-current.pdf`.

## Batasan

Gate penuh `run.sh` dan `tests/pdf.py` masih gagal pada isu sedia ada (`missing or clipped` dan `protected zone B5`), tidak berkaitan Seksyen C dan tidak melibatkan kod ini; baseline tidak diubah. Penerimaan PERKESO, tandatangan sebenar dan cetakan fizikal kekal NOT VERIFIED. Pembaikan disahkan pada PDF sebenar sebelum commit; deploy GitHub Pages dibuat atas arahan pemilik.
