# Mandat terkini · pembangunan lokal terkawal

Pembangunan dan HAT tempatan dengan data sintetik dibenarkan. Arahan ini menggantikan sekatan skop Fasa 1 lama di bawah. Tiada deployment, push, data sebenar atau pelepasan produksi. B1-001 kekal KNOWN_SOURCE_TEMPLATE_DEFECT dan status visual FAIL. Rekod juga S1-001. Larangan mengubah reka bentuk asal kekal. Jangan jadikan keputusan pembangunan tempatan sebagai kelulusan penggunaan rasmi.

Baca HANDOVER, RELEASE_GATE dan IMPLEMENTATION_REPORT. Bina melalui python build.py, semak templat dan jalankan ujian dalam README. Jangan melonggarkan verifier atau mengemas kini baseline untuk mengejar PASS. Kecacatan sumber tidak menyekat pembangunan lokal. Jangan menggabungkan kategori majikan dengan kategori pekerja.

15 Disember 2026: pemilik membenarkan pilihan tandatangan elektronik imej pada draf PDF tempatan (lukis, taip atau muat naik). Pelaksanaan hanya menambah aliran kandungan/XObject baharu; aliran asal dan templat tidak diubah. Penggunaan rasmi, tandatangan digital bertauliah dan penerimaan PERKESO kekal NOT VERIFIED / NO-GO. Lihat docs/DIGITAL_SIGNATURE.md.

---

# Daftar Pintar PERKESO

Fasa 1 dibenarkan untuk draf PRD, pemetaan dan prototaip PDF sahaja. Baca HANDOVER.md dan docs/SOURCE_REGISTER.md. Jangan bina aplikasi, ubah templat, timpa fail, push atau deploy tanpa mandat. Kekalkan checksum dan sejarah keputusan.

Asingkan fakta cetakan, bukti panduan, keputusan pemilik dan cadangan. Jangan jadikan bintang atau kehadiran medan sebagai sekatan automatik. Biarkan pilihan kosong. Lindungi ruang pejabat dan perakuan. Gunakan data sintetik sahaja, tiada penghantaran data peribadi. Catat ujian belum dibuat dengan jelas.

Gunakan docs/PRD.md dan docs/PDF_PROOF_OF_CONCEPT.md bagi Fasa 1. Jangan sekat draf kerana data pilihan, kod belum tersedia atau status belum disahkan. Bekukan baseline dan semak setiap hash sebelum ujian. Asingkan keputusan simulasi dan cetakan fizikal. Tiada pembangunan web, push atau deploy sehingga mandat baharu.

## Peraturan kekal · Original Template + Data Overlay Only

Jangan ubah tajuk, logo, peraturan, perakuan, fon, jarak, warna, margin, garisan, jadual, kotak, dimensi, putaran, tandatangan atau ruang pejabat. Tambahan hanya pada medan data yang dipetakan. Kecacatan asal direkodkan berasingan dan menghalang pelepasan. Salinan semakan-tajuk lama dilarang sebagai templat. Jangan ubah baseline atau hash tanpa semakan pemilik. Rekod sumber, versi dan hash sebarang pengganti.

Setiap perubahan enjin atau pemetaan memerlukan bash artifacts/pdf-quality-audit/run.sh, pemeriksaan visual mandiri dan rekod status dalam docs/RELEASE_GATE.md. Tiada pelepasan jika terdapat FAIL atau bukti kritikal NOT VERIFIED. Jangan anggap tiada perbezaan piksel bermakna templat bebas kecacatan.
