# Prototaip PDF tempatan

Jalankan dari akar projek menggunakan Python 3, pypdf 6.19.0, Pillow 13.0.0, numpy 2.5.5 dan Poppler dengan pdftoppm serta pdftotext.

```bash
python artifacts/pdf-poc/poc.py
python artifacts/pdf-poc/scale.py
sha256sum -c artifacts/pdf-poc/original.sha256
```

Larian menulis semula hasil sintetik dalam results sahaja. Fail baseline.json ialah kawasan dan nilai ujian yang dibekukan selepas penentukuran. Jangan bina semula baseline daripada keluaran gagal. Periksa templat dan lokasi dahulu. Folder phase0 menyimpan matriks asal.

poc.py memeriksa hash tujuh PDF, menyalin halaman asal dengan pypdf dan menambah aliran teks baharu. Grafik asal diasingkan dengan q/Q. Tiada raster sebagai latar PDF. B2 menyalin halaman setiap sepuluh pekerja. Semakan nama pekerja menggunakan pdftotext. Nama fail menunjukkan senario dan templat.

- sabah, individual, company, nocode, panjang, blank masing-masing menghasilkan B1, S1 dan B2. blank mengandungi nama perusahaan dan pekerja, dengan nombor pendaftaran, kod, alamat serta telefon kosong.
- pekerja1, pekerja10, pekerja11 dan pekerja21 menghasilkan B2 sahaja.
- checks.json merekodkan ujian perubahan nama, amaran dan penolakan nilai berlebihan. report.json ialah keputusan setiap halaman. regions.json ialah koordinat keluaran. scale.csv melaporkan simulasi kertas.

Semua identiti sintetik. Draf tidak membuktikan kelayakan kategori. Kod Python ini tidak mengendalikan input awam. Teks melimpah menghasilkan ralat jelas dalam ujian, tiada potongan. Pembalutan alamat bebas dan pemulihan interaktif belum dibina.
