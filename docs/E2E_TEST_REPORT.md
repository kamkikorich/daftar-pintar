# Pengesahan aplikasi lokal

## Kiraan pemeriksaan

Kumpulan | PASS | FAIL | NOT VERIFIED | Bukti
---|---:|---:|---:|---
Unit | 14 | 0 | 0 | artifacts/web/unit.json
Aliran simulasi DOM termasuk ZIP, import dan pagination | 17 | 0 | 0 | artifacts/web/dom.json
Skrip HTML tanpa pindaan dalam VM | 1 | 0 | 0 | artifacts/web/isolate.log
Ruang glif merentasi dua render asal | 1 | 0 | 0 | tests/slots.py, 9,924 semakan lokasi
Perbandingan PDF melalui kod aplikasi | 64 | 0 | 0 | artifacts/web/visual.json
Visual sumber B1 dan S1 | 0 | 2 | 0 | KNOWN_TEMPLATE_DEFECTS.md
Desktop, mudah alih, pratonton natif, muat turun sebenar, trafik, cetakan, peraturan rasmi | 0 | 0 | 7 | Senarai semak rintis
Jumlah | 97 | 2 | 7 | Tidak termasuk pengiraan ujian sejarah

Kiraan ialah pemeriksaan pada aras berbeza, bukan kadar kejayaan pengguna. Status pelancaran Playwright FAIL pada persekitaran, jadi ujian yang memerlukan pelayar tidak diberi PASS. Kedua-dua Chrome dan Chrome Headless Shell berhenti di sandbox_host_linux.cc dengan shutdown: Operation not permitted. Socket tempatan juga ditolak. Pelayar terurus tidak membenarkan file:. tests/e2e.cjs telah disemak sintaks, belum berjaya dijalankan hujung ke hujung.

## Apa yang dijalankan

tests/dom.mjs menggunakan LinkeDOM dan skrip dalam HTML siap bina dengan pengikatan global pustaka untuk Node serta akses ujian kepada keadaan sesi. Klik dan perubahan medan dalam DOM simulasi menjana tujuh fail di artifacts/web. Kod PDF yang sama digunakan. tests/isolate.mjs menjalankan skrip inline asal tanpa suntingan dalam VM tanpa penjanaan kod dinamik dan menguji satu PDF serta ZIP. Kedua-duanya tidak menggantikan Chrome sebenar.

Tujuh contoh satu halaman × dua enjin × 300 dan 600 DPI menghasilkan 28 perbandingan. Dua jadual × sembilan halaman setiap satu bagi bilangan 1, 10, 11, 20 dan 21 × dua enjin pada 300 DPI menghasilkan 36 perbandingan. Sifar piksel luar topeng untuk 64 perbandingan. tests/pdf.py membandingkan arahan aliran, ekstrak glif, geometry dan dakwat dengan verifier lama. Pengekodan hex serta pembundaran kedudukan pada mulanya berbeza daripada kontrak Python dan dibetulkan dalam pembina web. Verifier asal tidak dilonggarkan.

## Belum selesai

Ikut README untuk menjalankan tests/e2e.cjs di komputer tempatan yang membenarkan Chromium. Ujian menyediakan dua viewport, memeriksa fail yang dimuat turun dan memerhati permintaan rangkaian. Hanya selepas berjaya, gunakan tests/pdf.py desktop dan tests/pdf.py mobile untuk pengesahan visual fail muat turun. Rujuk PRINT_ACCEPTANCE_TEST.md bagi cetakan.

## Kemas kini 15 Disember 2026

tests/e2e.cjs berjaya dijalankan pada Chromium Playwright 1.66 untuk desktop 1440×900 dan mobile 390×844. Dalam persekitaran ini Chromium memuat turun PDF iframe secara automatik, jadi pembantu `save` menapis peristiwa muat turun mengikut nama fail yang diminta sebelum membandingkan bait; assert kandungan tidak dilonggarkan. Aliran baharu tandatangan elektronik diuji: taip nama + jana, lukis pada kanvas, muat naik PNG berpadding transparan (padding dibuang sebelum PDF; `/Width 1200` dan `/Height 600` tidak muncul), jana PDF, ZIP dua fail dan tiada rangkaian atau storan. Ujian `verify.py`/`tests/pdf.py` masih gagal pada isu sedia ada (glyph clipping dan protected zone B5) seperti dicatat dalam RELEASE_GATE.
