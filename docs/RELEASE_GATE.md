# Tujuh keputusan terkini · 13 Disember 2026

Dimensi | Status | Bukti dan batasan
---|---|---
Source Template Integrity | PASS | SHA-256 7/7 terhadap salinan tempatan, bukan pengesahan versi pelayan
Source Template Visual Quality | FAIL | B1-001 dan S1-001 terbuka; S1-002 dicatat 13 Dis (label A8.1 satu baris atas kotak, reka bentuk asal)
Generated Output Fidelity | PASS | 64 perbandingan dua enjin untuk sampel JS simulasi. Muat turun browser NOT VERIFIED
Tandatangan elektronik (imej) | NOT VERIFIED | 15 lulusan struktur/piksel (7 borang + Surat), unit/DOM/e2e lulus. Penerimaan PERKESO dan tandatangan sebenar belum disahkan. Lihat docs/DIGITAL_SIGNATURE.md
Data Mapping Accuracy | NOT VERIFIED | Ujian sampel lulus. Semakan bebas semua cabang dan data sebenar belum dibuat
Registration Rules Accuracy | NOT VERIFIED | Pilihan manual serta amaran, belum disahkan pemilik
Physical Print Acceptance | NOT VERIFIED | Tiada cetakan fizikal
Production Release Readiness | FAIL | NO-GO, tiada kelulusan penerbit, HAT atau ujian browser selesai

Mandat baharu membenarkan pembangunan lokal dan percubaan awal HAT sintetik dengan syarat. Bukan kelulusan operasi. Keputusan terdahulu dan exit 2 dikekalkan. Jangan ubah kod keluar untuk meluluskan produksi.

Nota enjin janaan (13 Disember 2026): dokumen "Surat" (surat pengesahan + halaman peta lakaran) ditambah untuk urusan majikan baharu. Dokumen ini dijana terus oleh aplikasi — bukan templat PERKESO, tiada hash sumber, tiada baris FIELD_VALIDATION_MATRIX, tidak diproses verify.py/gate.py — dan ditanda DRAF pada setiap halaman. Pakej ZIP menjadi 8 fail (uji unit 14 PASS, DOM 17 PASS termasuk kiraan baharu, isolate PASS, xlsx PASS, run.sh exit 2 yang diketahui iaitu B1-001). Output visual Surat disemak pada 100 DPI (artifacts/web/Surat.pdf): susun atur, kotak semak dan bingkai peta selari. Kedudukan gate tiada perubahan: kekal FAIL/NO-GO.

Nota tandatangan elektronik (15 Disember 2026): pilihan imej tandatangan ditambah dalam langkah wakil (lukis/taip/muat naik). Laluan tanpa tandatangan kekal byte-identik dengan HEAD untuk 7 borang dan Surat. Ujian `tests/signature.mjs` + `tests/signature.py` 15 PASS (struktur, XObject, pusat kotak, piksel hanya dalam kotak 300 DPI); unit 41, DOM 19, e2e desktop/mobile lulus. Had nama ID C2 dinaikkan 16→18 (garisan templat memuatkan 18; 19 ditolak); slots 9928 lulus. Seksyen C ID: imej, nama dan tarikh dipisahkan/berpusat; `tests/sectionc` 25 PASS pada Poppler + MuPDF 300/600 DPI; borang lain byte-identik. Dalam persekitaran ini `run.sh` berhenti pada `verify.py` ("missing or clipped" glif kurungan) dan `tests/pdf.py` pada `protected zone B5` (tindihan tarikh sedia ada). Kedua-duanya melibatkan laluan tanpa tandatangan, tidak membaca kod tandatangan dan bukan regresi ciri ini; baseline, `locked.json` dan `original.sha256` tidak diubah. Penerimaan PERKESO bagi tandatangan imej kekal NOT VERIFIED dan pelepasan kekal NO-GO.

Deploy 15 Disember 2026: pemilik mengarahkan push dan penerbitan GitHub Pages secara eksplisit walaupun mandat melarang deploy. Pembaikan Seksyen C ID turut disahkan pada PDF sebenar (Poppler + MuPDF 300/600 DPI) sebelum diterbitkan. Laman awam memaparkan draf ini; kelulusan rasmi dan pelepasan produksi kekal NO-GO.

---

# Keputusan pelepasan · FAIL / NO-GO

Jalankan dari akar projek

```bash
bash artifacts/pdf-quality-audit/run.sh
```

Skrip menjana semula laporan dan render. Fail sumber, baseline Fasa 1 dan 28 PDF lama diperlukan. Rujuk README dalam folder audit. Tiada langkah rangkaian.

Pemeriksaan | Status | Bukti di artifacts/pdf-quality-audit
---|---|---
Tujuh hash, stream asal, MediaBox, CropBox dan rotation | PASS | original.sha256, verify.py dan reports/*-qa.json
Lapisan data medan sintetik dan halaman pekerja | PASS | reports/fields.csv, summary.json, gate.py
Regresi visual dalam dua enjin | PASS | reports/*-qa.json dan compare/
Kawalan negatif | PASS | reports/negative.json
Kebolehbacaan tajuk asal | FAIL | reports/ink.json
Salinan Semakan terdahulu | FAIL | reports/B1-history.json
Pengesahan pemilik, sumber pelayan terkini dan cetakan fizikal | NOT VERIFIED | Belum ada bukti penerimaan
Pelepasan | FAIL | reports/gate.log

run.sh memeriksa controls.sha256 sebelum menguji. Digest locked.json mengikat koordinat serta data semua senario. Setiap perubahan tidak dijangka mesti gagal. Jika kes ujian perlu berubah, sediakan cadangan baseline berasingan untuk semakan. Jangan kemas kini kunci semata-mata untuk lulus. Topeng teknikal tidak memberi kelulusan rasmi. Ujian negatif dilaksanakan selepas ujian visual. gate.py menyemak laporan semasa dan bukan pengganti larian penuh.

Kod bukan sifar menandakan gagal atau belum layak. Kod 2 daripada gate.py menunjukkan persilangan dakwat sumber B1, kod 3 bermaksud semakan manusia dan cetakan belum lengkap. Ralat pemeriksaan lain turut menyebabkan skrip berhenti bukan sifar. Tiada GO automatik. Selepas kelulusan templat baharu, semak semula lokasi dan kaedah pemeriksaan tajuk sebelum menggunakannya.
