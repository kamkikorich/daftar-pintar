# Tambahan aplikasi lokal

Verifier terdahulu berjalan hingga exit 2 pada B1. Lihat artifacts/web/legacy.log. Tiada perubahan verifier asal. tests/pdf.py menggunakan structure, inspect_page dan validate terhadap fail JS dalam simulasi DOM. 64 perbandingan PASS dengan Poppler dan MuPDF. Tiada perubahan luar topeng dalam sampel. Data baris sasaran bagi pagination dibandingkan dengan project() lama, sementara tujuh contoh menggunakan koordinat pelan aplikasi. Rujukan pelan yang sama tidak membuktikan setiap maksud medan. Visual browser sebenar NOT VERIFIED. Isu tambahan S1-001 direkod berasingan.

---

# Audit kesetiaan digital · NO-GO

13 Disember 2026. Skop ialah tujuh PDF sumber satu halaman di akar projek, 22 PDF contoh lama dan enam salinan Semakan. Salinan dalam arkib tidak dikira sebagai templat tambahan. Lokasi bukti ialah artifacts/pdf-quality-audit.

Pemeriksaan | Status | Bukti
---|---|---
Hash sumber dan salinan | PASS | original.sha256, common.pre, original/
Kandungan asal, geometri, rotation dan render kosong | PASS | verify.structure, reports/*-source.json, *-history.json dan *-qa.json
Tajuk B1 asal boleh dibaca tanpa persilangan | FAIL | reports/ink.json dan crops/contact-*.png
Enam pelarasan tajuk dahulu mematuhi templat | FAIL | reports/B1-history.json dan compare/rejected-title-*.png
Data baharu terhad kepada topeng teknikal | PASS | reports/*-qa.json, boxes dan masks
Liputan seluruh matriks bagi sampel ditetapkan | PASS | reports/fields.csv dan gate.py
Kelulusan topeng oleh pemilik, kesahan versi pelayan dan cetakan | NOT VERIFIED | Tiada kelulusan, hash pelayan atau sampel fizikal

Tujuh templat menggunakan Letter. B2 dan S2 berputar 90°. DOM mempunyai anotasi FreeText asal di [507.75 780 576.75 792]. Kedudukannya dikekalkan. Program fon sumber yang disenaraikan boleh diekstrak. Jejak teks yang diperiksa menggunakan kelegapan 1. Setiap halaman baharu mengekalkan bait stream asal selepas penyahmampatan di antara q dan Q, diikuti arahan teks terkawal sahaja. Tidak ada pembinaan semula halaman, pengepala web, watermark atau lapisan data pada perakuan bercetak.

Pemeriksaan visual merangkumi paparan penuh ketujuh-tujuh contoh dan kawasan terpilih pada pembesaran tambahan. Semakan automatik meliputi semua halaman ujian. Pemeriksaan mata manusia setiap variasi belum selesai. Semakan digital tidak membuktikan semua fon pengganti atau pencetak menghasilkan rupa serupa. Tiada peraturan pendaftaran rasmi diputuskan daripada ujian.
